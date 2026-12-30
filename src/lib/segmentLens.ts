import { animated, reduced, root } from './motion';

// 透镜作用于整排文字和图标。中心按比例放大，边缘逐渐弯折，外部保持原位。
function makeCurve(width: number, height: number) {
  const canvas = document.createElement('canvas');
  const w = canvas.width = Math.round(width * 2);
  const h = canvas.height = Math.round(height * 2);
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  const image = ctx.createImageData(w, h);
  const radius = height / 2;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (x + .5 - w / 2) / 2;
      const dy = (y + .5 - h / 2) / 2;
      const nx = Math.sign(dx) * Math.max(0, Math.abs(dx) - width / 2 + radius);
      const distance = Math.hypot(nx, dy);
      const depth = radius - distance;
      const i = 4 * (y * w + x);
      if (depth <= 0) continue;
      const rim = Math.max(0, 1 - depth / 8);
      const bend = 3.8 * rim * rim / Math.max(1, distance);
      const strength = 255 / 24 * Math.min(1, depth / 2);
      image.data[i] = 128 - strength * (dx * .16 + nx * bend);
      image.data[i + 1] = 128 - strength * (dy * .16 + dy * bend);
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

export function createLens(track: HTMLElement, count: number, initial: number) {
  const thumb = track.querySelector<HTMLElement>('.selection')!;
  const labels = track.querySelector<HTMLElement>('.segment-options')!;
  const filter = thumb.querySelector('filter')!;
  const curve = filter.querySelector('feImage')!;
  const distortion = filter.querySelector('feDisplacementMap')!;
  const opaque = matchMedia('(prefers-reduced-transparency: reduce), (forced-colors: active)');
  let step = 0;
  let width = 0;
  let height = 0;
  let x = initial;
  let target = x;
  let speed = 0;
  let lift = 0;
  let rise = 0;
  let contact = 0;
  let drift = 0;
  let pull = 0;
  let held = false;
  let frame = 0;
  let last = 0;

  // 纸墨切换的最后一段仍需落位，进入墨模式后停止动效。
  function moving() {
    return !opaque.matches && (animated() ||
      (root.dataset.changing === 'mode' && !reduced.matches && !document.hidden));
  }

  function measure() {
    const cell = track.getBoundingClientRect().width / count;
    if (!cell || step === cell) return;
    step = cell;
    width = step - 6;
    height = thumb.offsetHeight;
    curve.setAttribute('href', makeCurve(width, height));
  }

  // 表面和折射图使用同一个位置、宽度和高度，不靠复制文字制造放大效果。
  function paint() {
    const energy = Math.min(1, Math.abs(speed) / 10);
    const sx = 1 + .17 * lift + .13 * energy;
    const sy = 1 + .26 * lift - .07 * energy;
    const light = Math.tanh(speed / 7) * .23 + (x / (count - 1) - .5) * .28 + contact * .36;
    const style = thumb.style;
    style.setProperty('--position', String(x));
    style.setProperty('--drift', drift + 'px');
    style.setProperty('--sx', String(sx));
    style.setProperty('--sy', String(sy));
    style.setProperty('--lift', String(lift));
    style.setProperty('--angle', (-36 + light * 95) + 'deg');
    style.setProperty('--glint', (42 + light * 72) + '%');
    if (lift < .01) {
      labels.style.removeProperty('filter');
      return;
    }
    curve.setAttribute('x', String((x + .5) * step - width * sx / 2));
    curve.setAttribute('y', String(3 + drift + height * (1 - sy) / 2));
    curve.setAttribute('width', String(width * sx));
    curve.setAttribute('height', String(height * sy));
    distortion.setAttribute('scale', String(24 * lift));
    labels.style.filter = 'url(#' + filter.id + ')';
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    x = target;
    speed = lift = rise = drift = pull = 0;
    paint();
  }

  // 位置与抬升分开积分。拖动时紧跟指针，释放时延续速度，反向抓取时沿用当前状态。
  function tick(now: number) {
    if (!moving()) return stop();
    const elapsed = Math.max(0, Math.min(.05, (now - last) / 1000));
    last = now;
    drift += (pull - drift) * (1 - Math.exp(-40 * elapsed));
    const steps = Math.max(1, Math.ceil(elapsed * 240));
    const dt = elapsed / steps;
    for (let i = 0; i < steps; i++) {
      const omega = held ? 105 : 28;
      const damping = held ? 1 : .78;
      speed += ((target - x) * omega * omega - 2 * damping * omega * speed) * dt;
      x += speed * dt;
      const goal = held ? 1 : Math.min(.98, Math.abs(target - x) * 1.6 + Math.abs(speed) * .055);
      rise += ((goal - lift) * 1650 - 65 * rise) * dt;
      lift = Math.max(0, Math.min(1, lift + rise * dt));
    }
    const done = Math.abs(target - x) < .0005 && Math.abs(speed) < .015
      && Math.abs(Number(held) - lift) < .002 && Math.abs(rise) < .05 && Math.abs(pull - drift) < .01;
    if (done) {
      frame = 0;
      speed = rise = 0;
      x = target;
      lift = Number(held);
      drift = pull;
    } else frame = requestAnimationFrame(tick);
    paint();
  }

  function move(value: number, grabbed: boolean, finger = 0, dy = 0) {
    // 允许透镜略微离开轨道，但不改变命中区域。
    if (grabbed) contact = Math.tanh(finger * 2);
    pull = 3 * Math.tanh(dy / 22);
    // 快速甩动后仍保留方向，但不能让惯性把透镜甩出整个轨道。
    if (held && !grabbed) speed = Math.max(-9, Math.min(9, speed));
    held = grabbed;
    target = value;
    if (!moving()) return stop();
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  measure();
  new ResizeObserver(() => { measure(); if (lift) paint(); }).observe(track);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  reduced.addEventListener('change', stop);
  opaque.addEventListener('change', stop);
  return { move, get position() { return x; } };
}
