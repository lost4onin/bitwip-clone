/**
 * Rolling button labels: on hover the label slides up out of view while an
 * identical copy rolls in from below.
 *
 * The first text inside each `.btn` is wrapped in two stacked copies; the
 * second is hidden from assistive technology, so the accessible name is
 * unchanged. Without JavaScript the buttons simply keep their plain label.
 */
export function initRoll(selector = '.btn'): void {
  document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
    if (el.querySelector('.roll')) return;
    const text = Array.from(el.childNodes).find(
      (node): node is Text => node.nodeType === Node.TEXT_NODE && node.textContent!.trim() !== '',
    );
    if (!text) return;

    const label = text.textContent!.trim();
    const roll = document.createElement('span');
    roll.className = 'roll';
    const a = document.createElement('span');
    a.textContent = label;
    const b = document.createElement('span');
    b.textContent = label;
    b.setAttribute('aria-hidden', 'true');
    roll.append(a, b);
    text.replaceWith(roll);
  });
}
