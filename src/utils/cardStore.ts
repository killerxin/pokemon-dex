// This is a disposable, origin-local cache. It never shares a database with
// user data. Bump the DB version to reset an incompatible on-disk layout.
const limits = {
  albums: { entries: 40, bytes: 6 * 1024 * 1024 },
  covers: { entries: 120, bytes: 12 * 1024 * 1024 },
};
type Store = keyof typeof limits;
type Usage = {
  key: string;
  lastUsed: number;
  bytes: number;
  expiresAt: number;
};
let connection: Promise<IDBDatabase | undefined> | undefined;

function database() {
  return (connection ??= new Promise<IDBDatabase | undefined>((resolve) => {
    const request = indexedDB.open('dex-card-cache-v1', 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      for (const name of Object.keys(limits)) {
        // Eviction scans only the small metadata rows, never the image bodies.
        for (const table of [name, name + '-usage']) {
          if (db.objectStoreNames.contains(table)) db.deleteObjectStore(table);
          db.createObjectStore(table, { keyPath: 'key' });
        }
      }
    };
    let stopped = false;
    request.onerror = request.onblocked = () => {
      stopped = true;
      resolve(undefined);
    };
    request.onsuccess = () => {
      const db = request.result;
      if (stopped) return db.close();
      db.onversionchange = db.onclose = () => {
        db.close();
        connection = undefined;
      };
      resolve(db);
    };
  }).catch(() => undefined));
}

async function transaction<T>(
  store: Store,
  run: (data: IDBObjectStore, usage: IDBObjectStore, hit: (value: T) => void) => void,
) {
  const db = await database();
  if (!db) return;
  return new Promise<T | undefined>((resolve) => {
    const meta = store + '-usage';
    const tx = db.transaction([store, meta], 'readwrite');
    let value: T | undefined;
    tx.oncomplete = () => resolve(value);
    tx.onabort = () => resolve(undefined);
    run(tx.objectStore(store), tx.objectStore(meta), (v) => {
      value = v;
    });
  }).catch(() => undefined);
}

export async function readCache<T>(store: Store, key: string): Promise<T | undefined> {
  // A suspended/blocked storage process must not prevent a network request.
  let timer: ReturnType<typeof setTimeout> | undefined;
  const read = transaction<T>(store, (data, usage, hit) => {
    const request = data.get(key);
    request.onsuccess = () => {
      const row = request.result;
      if (!row) return;
      const now = Date.now();
      if (!(row.expiresAt > now)) {
        data.delete(key);
        usage.delete(key);
        return;
      }
      usage.put({
        key,
        lastUsed: now,
        bytes: row.bytes,
        expiresAt: row.expiresAt,
      });
      hit(row.value);
    };
  });
  return Promise.race([
    read,
    new Promise<undefined>((resolve) => {
      timer = setTimeout(() => resolve(undefined), 300);
    }),
  ]).finally(() => clearTimeout(timer));
}

export async function writeCache<T>(store: Store, key: string, value: T, bytes: number, expiresAt: number) {
  const limit = limits[store];
  if (
    !Number.isSafeInteger(bytes) ||
    bytes < 1 ||
    bytes > limit.bytes ||
    !Number.isFinite(expiresAt) ||
    expiresAt <= Date.now()
  )
    return;
  await transaction(store, (data, usage) => {
    const now = Date.now();
    data.put({ key, value, bytes, expiresAt });
    usage.put({ key, bytes, expiresAt, lastUsed: now });
    const records = usage.getAll();
    records.onsuccess = () => {
      const rows: Usage[] = records.result;
      // Keep the just-written item first even on clocks with coarse resolution.
      rows.sort((a, b) => (a.key === key ? -1 : b.key === key ? 1 : b.lastUsed - a.lastUsed));
      let total = 0,
        count = 0;
      for (const row of rows) {
        if (row.expiresAt <= now || ++count > limit.entries || (total += row.bytes) > limit.bytes) {
          usage.delete(row.key);
          data.delete(row.key);
        }
      }
    };
  });
}

export async function dropCache(store: Store, key: string) {
  await transaction(store, (data, usage) => {
    data.delete(key);
    usage.delete(key);
  });
}
