/**
 * Page tone: while an element with `data-tone="accent"` crosses the middle of
 * the viewport, <html> gets the same `data-tone` and the palette in
 * global.css fades the whole page to that tone. Scrolling past fades it back.
 */
export function initTone(): void {
  const sections = document.querySelectorAll<HTMLElement>('[data-tone]');
  if (!sections.length || !('IntersectionObserver' in window)) return;

  const root = document.documentElement;
  const crossing = new Set<HTMLElement>();

  // A one-pixel band across the middle of the screen.
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        if (entry.isIntersecting) crossing.add(el);
        else crossing.delete(el);
      }
      const [current] = crossing;
      if (current) root.dataset.tone = current.dataset.tone;
      else delete root.dataset.tone;
    },
    { rootMargin: '-50% 0px -49.9% 0px' },
  );

  sections.forEach((el) => observer.observe(el));
}
