/**
 * Contextual cursor label: over any element with `data-cursor="Label"`, a
 * round accent bubble with that label follows the pointer ("View case",
 * "Read article"). The system cursor stays visible; the bubble is purely
 * decorative (aria-hidden) and only exists for fine pointers without
 * reduced motion. Styles live in global.css under `.cursor`.
 */
export function initCursor(): void {
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canHover || reduceMotion || !document.querySelector('[data-cursor]')) return;

  const bubble = document.createElement('div');
  bubble.className = 'cursor';
  bubble.setAttribute('aria-hidden', 'true');
  const label = document.createElement('span');
  bubble.append(label);
  document.body.append(bubble);

  let tx = -100;
  let ty = -100;
  let x = tx;
  let y = ty;
  let frame = 0;
  let current: Element | null = null;

  const tick = () => {
    x += (tx - x) * 0.2;
    y += (ty - y) * 0.2;
    bubble.style.translate = `${x}px ${y}px`;
    frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(tick) : 0;
  };

  document.addEventListener(
    'pointermove',
    (event) => {
      tx = event.clientX;
      ty = event.clientY;
      const target = (event.target as Element).closest?.('[data-cursor]') ?? null;
      if (target !== current) {
        // Jump to the pointer when appearing, rather than flying in.
        if (!current && target) {
          x = tx;
          y = ty;
        }
        current = target;
        if (target) label.textContent = target.getAttribute('data-cursor');
        bubble.classList.toggle('is-active', Boolean(target));
      }
      if (!frame) frame = requestAnimationFrame(tick);
    },
    { passive: true },
  );

  document.addEventListener('pointerleave', () => {
    current = null;
    bubble.classList.remove('is-active');
  });

  // Hide at once when the page is leaving, so it is not frozen into the
  // transition snapshot; bring it back if the page is restored from cache.
  window.addEventListener('pageswap', () => {
    bubble.hidden = true;
    bubble.classList.remove('is-active');
    current = null;
  });
  window.addEventListener('pageshow', () => {
    bubble.hidden = false;
  });
}
