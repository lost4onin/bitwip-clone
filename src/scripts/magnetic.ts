/**
 * Magnetic buttons: elements with `data-magnetic` lean toward the pointer
 * while it is over them and spring back when it leaves. Uses the `translate`
 * property so hover `transform`s still apply on top. Only for fine pointers
 * and when the visitor has not asked for reduced motion.
 */
export function initMagnetic(strength = 0.3): void {
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canHover || reduceMotion) return;

  // The easing of `translate` lives in the element's CSS transition list.
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (event) => {
      const box = el.getBoundingClientRect();
      const x = (event.clientX - (box.left + box.width / 2)) * strength;
      const y = (event.clientY - (box.top + box.height / 2)) * strength;
      el.style.translate = `${x}px ${y}px`;
    });

    el.addEventListener('pointerleave', () => {
      el.style.translate = '';
    });
  });
}
