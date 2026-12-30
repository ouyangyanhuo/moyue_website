import { createLens } from './segmentLens';

// 保留原生按钮的焦点和键盘语义，滑过的中间选项不触发主题切换或图片解码。
export function bindSegments(buttons: HTMLButtonElement[], choose: (button: HTMLButtonElement, index: number) => void) {
  const track = buttons[0].closest<HTMLElement>('.segmented')!;
  const last = buttons.length - 1;
  let active = buttons.findIndex(button => button.ariaPressed === 'true');
  const lens = createLens(track, buttons.length, active);
  let press: PointerEvent | null = null;
  let dragged = false;
  let origin = 0;
  let step = 0;
  let contact = 0;

  function set(index: number) {
    active = index;
    buttons.forEach((button, i) => { button.ariaPressed = String(i === index); });
    lens.move(index, false);
  }

  function commit(index: number) {
    buttons[index].focus({ preventScroll: true });
    if (active !== index) choose(buttons[index], index);
    set(index);
  }

  function cancel() {
    if (!press) return;
    press = null;
    dragged = true;
    delete track.dataset.dragging;
    lens.move(active, false);
  }

  buttons.forEach((button, index) => {
    button.addEventListener('click', event => {
      // 松开拖动后浏览器还会派发 click。保留键盘和辅助功能激活。
      if (!dragged || !event.detail) commit(index);
    });
    button.addEventListener('keydown', event => {
      if (event.key === 'Escape') return cancel();
      if (press) return;
      switch (event.key) {
        case 'ArrowLeft': commit(Math.max(0, index - 1)); break;
        case 'ArrowRight': commit(Math.min(last, index + 1)); break;
        case 'Home': commit(0); break;
        case 'End': commit(last); break;
        default: return;
      }
      event.preventDefault();
    });
    button.addEventListener('pointerdown', event => {
      if (press || !event.isPrimary || event.button !== 0) return;
      press = event;
      dragged = false;
      const bounds = track.getBoundingClientRect();
      step = bounds.width / buttons.length;
      contact = (event.clientX - bounds.left) / step - .5;
      const grabbed = Math.abs(contact - lens.position) <= .55;
      origin = grabbed ? lens.position : index;
      button.setPointerCapture(event.pointerId);
      if (grabbed) lens.move(origin, true, contact - origin);
    });
  });

  function position(x: number) {
    return origin + (x - press!.clientX) / step;
  }

  track.addEventListener('pointermove', event => {
    if (event.pointerId !== press?.pointerId) return;
    if (!dragged) {
      const dx = Math.abs(event.clientX - press.clientX);
      const dy = Math.abs(event.clientY - press.clientY);
      if (Math.max(dx, dy) < 4) return;
      if (dy > dx) return cancel();
      dragged = true;
      track.dataset.dragging = '';
    }
    // 两端保留少量弹性行程，松开时只能落在有效选项上。
    const value = position(event.clientX);
    const edge = Math.max(0, Math.min(last, value));
    const offset = edge + .16 * Math.tanh((value - edge) * 2.2);
    lens.move(offset, true, contact - origin + value - offset, event.clientY - press.clientY);
  });

  track.addEventListener('pointerup', event => {
    if (event.pointerId !== press?.pointerId) return;
    const index = Math.max(0, Math.min(last, Math.round(position(event.clientX))));
    press = null;
    delete track.dataset.dragging;
    if (dragged) commit(index);
    else lens.move(active, false);
  });
  for (const type of ['pointercancel', 'lostpointercapture'] as const) {
    track.addEventListener(type, event => {
      if (event.pointerId === press?.pointerId) cancel();
    });
  }
  window.addEventListener('blur', cancel);
  return set;
}
