/**
 * Weight lens: letters near the pointer thin out, using the variable weight
 * axis of Inter Tight, and ease back as it moves on.
 *
 * Mark a container with `data-lens="<lightest weight>"` and each letter inside
 * it with `data-lens-l`. The resting weight is the container's own
 * font-weight; `data-lens-radius` sets the reach in ems (default 1.1).
 * Fine pointers only; nothing happens with reduced motion.
 */
interface Letter {
  el: HTMLElement;
  weight: number;
}

interface Group {
  root: HTMLElement;
  rest: number;
  min: number;
  radius: number;
  letters: Letter[];
}

export function initLens(): void {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!finePointer.matches) return;

  const groups: Group[] = Array.from(document.querySelectorAll<HTMLElement>('[data-lens]')).map((root) => {
    const rest = parseFloat(getComputedStyle(root).fontWeight) || 500;
    return {
      root,
      rest,
      min: Number(root.dataset.lens) || 200,
      radius: Number(root.dataset.lensRadius) || 1.1,
      letters: Array.from(root.querySelectorAll<HTMLElement>('[data-lens-l]')).map((el) => ({ el, weight: rest })),
    };
  });
  if (!groups.length) return;

  let px = -1e4;
  let py = -1e4;
  let frame = 0;

  const tick = () => {
    let moving = false;
    for (const group of groups) {
      const box = group.root.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) continue;
      const size = parseFloat(getComputedStyle(group.root).fontSize);
      const radius = size * group.radius;

      // Read every position first, then write, to avoid layout thrashing.
      const targets = group.letters.map(({ el }) => {
        const r = el.getBoundingClientRect();
        const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
        const t = Math.min(d / radius, 1);
        const pull = (1 - t) * (1 - t);
        return group.rest - (group.rest - group.min) * pull;
      });

      group.letters.forEach((letter, i) => {
        const next = letter.weight + (targets[i] - letter.weight) * 0.2;
        if (Math.abs(next - letter.weight) > 0.5) moving = true;
        letter.weight = Math.abs(targets[i] - next) < 0.5 ? targets[i] : next;
        letter.el.style.fontWeight = String(Math.round(letter.weight));
      });
    }
    frame = moving ? requestAnimationFrame(tick) : 0;
  };

  const run = () => {
    if (!frame && !reduceMotion.matches) frame = requestAnimationFrame(tick);
  };

  window.addEventListener(
    'pointermove',
    (event) => {
      px = event.clientX;
      py = event.clientY;
      run();
    },
    { passive: true },
  );

  // Leaving the window lets every letter settle back.
  document.documentElement.addEventListener('pointerleave', () => {
    px = py = -1e4;
    run();
  });
  window.addEventListener('scroll', run, { passive: true });
}
