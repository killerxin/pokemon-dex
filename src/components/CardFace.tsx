import { useCallback, useEffect, useRef, useState } from 'react';
import { ImageOff } from 'lucide-react';
import type { Card, Language } from '../types/card';
import { coverKey, forgetCover, requestCover, thumbnail } from '../utils/cardCovers';

// Hundreds of cards share one scroll container. Cancel unfinished requests when
// a fast scroll takes their covers out of range; already displayed images stay put.
type Watch = (near: boolean) => void;
const observers = new WeakMap<Element, { observer: IntersectionObserver; jobs: Map<Element, Watch> }>();
function onApproach(el: Element, update: Watch) {
  const root = el.closest('.sheet-body');
  if (!root) {
    update(true);
    return;
  }
  let group = observers.get(root);
  if (!group) {
    const jobs = new Map<Element, Watch>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) jobs.get(entry.target)?.(entry.isIntersecting);
      },
      { root, rootMargin: '120px 0px' },
    );
    group = { observer, jobs };
    observers.set(root, group);
  }
  const { observer, jobs } = group;
  jobs.set(el, update);
  observer.observe(el);
  return () => {
    observer.unobserve(el);
    jobs.delete(el);
    if (!jobs.size) {
      observer.disconnect();
      observers.delete(root);
    }
  };
}

type Props = { card: Card; small?: boolean; priority?: boolean; language: Language; id: number };

export default function Face({ card, language, id, small = false, priority = false }: Props) {
  const thumb = thumbnail(card);
  const cacheKey = coverKey(id, language, card, thumb || card.image || '');
  // Never carry a blob or an error state over to another printing or language.
  return <Picture key={cacheKey} {...{ card, small, priority, thumb, cacheKey }} />;
}

function Picture({
  card,
  small,
  priority,
  thumb,
  cacheKey,
}: Pick<Props, 'card' | 'small' | 'priority'> & {
  thumb?: string;
  cacheKey: string;
}) {
  const box = useRef<HTMLSpanElement>(null);
  const [near, setNear] = useState(false);
  const [src, setSrc] = useState<string | Blob>();
  const [fallback, setFallback] = useState(false);
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(false);
  const nativeLazy = small && !priority && !('IntersectionObserver' in window);
  const visible = !!src || !small || priority || near || nativeLazy;
  const preview = small || fallback ? thumb : undefined;
  const url = preview ? (nativeLazy ? preview : src) : card.image;

  useEffect(() => {
    if (!small || priority || nativeLazy || !card.image || src || !box.current) return;
    return onApproach(box.current, setNear);
  }, [small, priority, nativeLazy, card.image, src]);

  useEffect(() => {
    if (!visible || !preview || nativeLazy || src || failed) return;
    let disposed = false;
    const job = requestCover(cacheKey, preview, !!priority);
    job.result.then((data) => {
      if (disposed) return;
      if (data) setSrc(data);
      else setFailed(true);
    });
    return () => {
      disposed = true;
      job.release();
    };
  }, [visible, preview, nativeLazy, cacheKey, priority, src, failed]);

  useEffect(() => {
    if (!failed || !visible) return;
    const reconnect = () => {
      setSrc(undefined);
      setFailed(false);
    };
    window.addEventListener('online', reconnect);
    return () => window.removeEventListener('online', reconnect);
  }, [failed, visible]);

  // Tie object URLs to the actual <img>, not priority changes after filtering.
  const attach = useCallback(
    (node: HTMLImageElement | null) => {
      if (!node || !(url instanceof Blob)) return;
      const objectUrl = URL.createObjectURL(url);
      node.src = objectUrl;
      return () => URL.revokeObjectURL(objectUrl);
    },
    [url],
  );

  function onError() {
    if (!small && !fallback && thumb) {
      setFallback(true);
      return;
    }
    if (url instanceof Blob) {
      forgetCover(cacheKey);
      if (!retry) {
        setSrc(undefined);
        setRetry(true);
        return;
      }
    }
    setFailed(true);
  }

  return (
    <span className="face-wrap" ref={box}>
      {!card.image || failed ? (
        <span className="missing">
          <ImageOff size={20} />
          暂无卡图
        </span>
      ) : (
        visible &&
        url && (
          <img
            alt={small ? '' : card.name + ' ' + card.set + ' ' + card.number}
            decoding="async"
            width="245"
            height="337"
            loading={nativeLazy ? 'lazy' : 'eager'}
            fetchPriority={priority ? 'high' : 'auto'}
            ref={attach}
            src={typeof url === 'string' ? url : undefined}
            onError={onError}
          />
        )
      )}
    </span>
  );
}
