export function getPokemonImageUrl(id: number, shiny = false, custom = false, pixel = false): string {
  if (custom || id < 0) return '/ball.svg';
  if (id > 10000) return '/forms/' + id + '.webp';
  const folder = pixel ? (shiny ? 'pixel-shiny' : 'pixel') : shiny ? 'shiny' : 'art';
  return '/' + folder + '/' + id + (pixel ? '.png' : '.webp');
}

let audio: HTMLAudioElement | undefined;
export function stopCry() {
  audio?.pause();
  audio = undefined;
}
export async function playCry(id: number) {
  stopCry();
  const next = (audio = new Audio('/cries/' + id + '.mp3'));
  next.volume = 0.38;
  try {
    await next.play();
  } catch {
    if (audio === next) throw Error('当前设备无法播放这段叫声');
  }
}
