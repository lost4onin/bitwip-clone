/**
 * Decoding labels: the first time an `.eyebrow` scrolls into view, its text
 * flickers through random characters and settles letter by letter, left to
 * right.
 *
 * The animated copy is hidden from assistive technology and a visually hidden
 * copy holds the real text, so screen readers never hear the noise. Its width
 * is locked while it runs, so nothing around it shifts. Nothing happens with
 * reduced motion or without JavaScript.
 */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=/<>';
const DURATION = 750;

function scramble(el: HTMLElement, text: string) {
  const width = el.getBoundingClientRect().width;
  el.style.display = 'inline-block';
  el.style.width = `${width}px`;
  el.style.whiteSpace = 'nowrap';
  el.style.overflow = 'hidden';

  const start = performance.now();
  let last = 0;

  const step = (now: number) => {
    const progress = Math.min((now - start) / DURATION, 1);
    // ~25 updates a second reads as flicker without being frantic.
    if (now - last > 40 || progress === 1) {
      last = now;
      const settled = Math.floor(progress * text.length);
      el.textContent = [...text]
        .map((char, i) =>
          i < settled || char === ' ' || /[^\p{L}\p{N}]/u.test(char)
            ? char
            : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
        )
        .join('');
    }
    if (progress < 1) requestAnimationFrame(step);
    else el.removeAttribute('style');
  };

  requestAnimationFrame(step);
}

export function initScramble(selector = '.eyebrow'): void {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduceMotion.matches || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        const visual = entry.target as HTMLElement;
        scramble(visual, visual.dataset.text!);
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  );

  document.querySelectorAll<HTMLElement>(selector).forEach((label) => {
    const node = Array.from(label.childNodes).find(
      (n): n is Text => n.nodeType === Node.TEXT_NODE && n.textContent!.trim() !== '',
    );
    if (!node) return;

    const text = node.textContent!.trim();
    const visual = document.createElement('span');
    visual.setAttribute('aria-hidden', 'true');
    visual.dataset.text = text;
    visual.textContent = text;
    const spoken = document.createElement('span');
    spoken.className = 'visually-hidden';
    spoken.textContent = text;
    node.replaceWith(visual, spoken);
    observer.observe(visual);
  });
}
