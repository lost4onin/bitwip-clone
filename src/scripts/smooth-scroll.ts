/**
 * Smooth wheel scrolling: mouse-wheel steps glide to their target instead of
 * jumping. It still moves the real page scroll, so sticky and pinned sections,
 * the scroll engine and anchors keep working as normal.
 *
 * It only takes over vertical wheel input on fine pointers. Touch, keyboard,
 * scrollbar dragging, ctrl + wheel (zoom), wheels over boxes that scroll on
 * their own, the open menu and reduced motion all keep native scrolling.
 */
export function initSmoothScroll(): void {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!finePointer.matches) return;

  const root = document.documentElement;
  let target = window.scrollY;
  let current = window.scrollY;
  let frame = 0;

  const maxScroll = () => root.scrollHeight - window.innerHeight;

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const tick = () => {
    current += (target - current) * 0.11;
    if (Math.abs(target - current) < 0.5) current = target;
    window.scrollTo({ top: current, behavior: 'instant' });
    frame = current === target ? 0 : requestAnimationFrame(tick);
  };

  // True when the wheel should scroll a box inside the page instead.
  const insideScroller = (start: EventTarget | null, deltaY: number) => {
    for (let el = start instanceof Element ? start : null; el && el !== document.body; el = el.parentElement) {
      if (el.scrollHeight <= el.clientHeight) continue;
      if (!/(auto|scroll)/.test(getComputedStyle(el).overflowY)) continue;
      const atTop = el.scrollTop <= 0;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
      if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) return true;
    }
    return false;
  };

  window.addEventListener(
    'wheel',
    (event) => {
      if (reduceMotion.matches || event.ctrlKey || event.defaultPrevented) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      if (root.style.overflow === 'hidden') return; // menu open
      if (insideScroller(event.target, event.deltaY)) return;

      event.preventDefault();
      if (!frame) current = target = window.scrollY;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      target = Math.max(0, Math.min(maxScroll(), target + event.deltaY * unit));
      if (!frame) frame = requestAnimationFrame(tick);
    },
    { passive: false },
  );

  // Anything else that scrolls (keys, links, scrollbar) wins straight away.
  window.addEventListener('keydown', stop);
  window.addEventListener('pointerdown', stop);
  document.addEventListener('click', (event) => {
    if ((event.target as Element | null)?.closest?.('a[href*="#"]')) stop();
  });
}
