export const root = document.documentElement;
export const reduced = matchMedia('(prefers-reduced-motion: reduce)');
export const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

export function animated() {
  return root.dataset.mode === 'paper' && !reduced.matches && !document.hidden;
}

// 位移由 CSS 过渡接管，连续点击时从当前位置转向。这里只处理玻璃的短暂拉伸。
export function select(button: HTMLButtonElement) {
  const group = button.parentElement!;
  if (button.ariaPressed === 'true') return;
  for (const item of group.querySelectorAll('button')) item.ariaPressed = String(item === button);
  if (reduced.matches || (!animated() && !root.dataset.changing)) return;
  const glass = group.querySelector<HTMLElement>('.selection')!;
  glass.getAnimations().filter(a => a.id === 'stretch').forEach(a => a.cancel());
  glass.animate([{scale:'1'}, {scale:'1.08 .98', offset:.35}, {scale:'.99 1.01'}, {scale:'1'}],
    {id:'stretch', duration:320, easing:'ease-out'});
}

export async function decode(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

export function followLight(area: HTMLElement) {
  area.addEventListener('pointermove', event => {
    if (!animated() || !finePointer.matches) return;
    const rect = area.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    area.style.setProperty('--shine', (x * 110 - 100) + 'deg');
  });
  area.addEventListener('pointerleave', () => area.style.removeProperty('--shine'));
}
