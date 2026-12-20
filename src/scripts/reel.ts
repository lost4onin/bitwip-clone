/**
 * Project reel: cuts between the case-study photos in step with their captions.
 *
 * Markup, inside a `data-reel="<ms per shot>"` container:
 * - `data-reel-media`   the frame; clicking it follows the current caption's link
 * - `data-reel-shot`    one photo per project (`data-tint`, `data-vt`)
 * - `data-reel-item`    one caption per project, with its link
 * - `data-reel-bar`     one progress bar per project; its fill is the clock
 * - `data-reel-toggle`  the pause / play button
 * - `data-reel-hold`    areas where hovering or focusing holds the current
 *                       shot, so a link never changes under the pointer
 *
 * It only runs while on screen, and starts paused with reduced motion.
 */
function setUp(root: HTMLElement): void {
  const all = (name: string) => Array.from(root.querySelectorAll<HTMLElement>(`[data-reel-${name}]`));
  const media = root.querySelector<HTMLElement>('[data-reel-media]');
  const toggle = root.querySelector<HTMLButtonElement>('[data-reel-toggle]');
  const shots = all('shot');
  const items = all('item');
  const bars = all('bar');
  if (!media || !toggle || shots.length < 2) return;

  const duration = Number(root.dataset.reel) || 2000;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const holds = new Set<string>();
  let paused = reduceMotion.matches;
  let visible = false;
  let index = 0;
  let clock: Animation | null = null;

  const sync = () => {
    toggle.classList.toggle('is-paused', paused);
    toggle.setAttribute('aria-label', paused ? toggle.dataset.labelPlay! : toggle.dataset.labelPause!);
    if (!clock) return;
    if (paused || !visible || holds.size) clock.pause();
    else clock.play();
  };

  const show = (next: number) => {
    shots.forEach((shot, i) => {
      shot.classList.toggle('is-current', i === next);
      shot.classList.toggle('is-previous', i === index && i !== next);
    });
    items.forEach((item, i) => item.classList.toggle('is-current', i === next));
    bars.forEach((bar, i) => bar.classList.toggle('is-done', i < next));
    index = next;

    const { tint, vt } = shots[index].dataset;
    root.style.setProperty('--tint', tint!);
    // The page transition morphs the frame into the case study's cover.
    media.dataset.vtName = vt;

    clock?.cancel();
    clock = bars[index].animate({ scale: ['0 1', '1 1'] }, { duration, fill: 'both' });
    clock.onfinish = advance;
    sync();
  };

  const advance = async () => {
    const next = (index + 1) % shots.length;
    const photo = shots[next] as HTMLImageElement;
    photo.loading = 'eager';
    // Never cut to a photo that has not arrived yet.
    await photo.decode().catch(() => {});
    show(next);
  };

  toggle.addEventListener('click', () => {
    paused = !paused;
    sync();
  });
  reduceMotion.addEventListener('change', (event) => {
    if (event.matches) paused = true;
    sync();
  });

  all('hold').forEach((area, i) => {
    const hold = (key: string, on: boolean) => {
      if (on) holds.add(key + i);
      else holds.delete(key + i);
      sync();
    };
    area.addEventListener('pointerenter', (event) => event.pointerType === 'mouse' && hold('hover', true));
    area.addEventListener('pointerleave', () => hold('hover', false));
    area.addEventListener('focusin', () => hold('focus', true));
    area.addEventListener('focusout', () => hold('focus', false));
  });

  media.addEventListener('click', () => items[index].querySelector('a')?.click());

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(root);

  toggle.hidden = false;
  show(0);
}

document.querySelectorAll<HTMLElement>('[data-reel]').forEach(setUp);
