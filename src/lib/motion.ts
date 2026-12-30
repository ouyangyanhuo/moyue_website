export const root = document.documentElement;
export const reduced = matchMedia('(prefers-reduced-motion: reduce)');
export const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

export function animated() {
  return root.dataset.mode === 'paper' && !reduced.matches && !document.hidden;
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
