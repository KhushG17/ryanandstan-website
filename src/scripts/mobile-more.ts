/**
 * Phones only: long lists marked data-m-more="N" show their first N items, then a
 * "Show all" toggle (styled like Read more). Desktop and tablet always show everything.
 */
const ITEM = /^(LI|ARTICLE)$/;
const chevron = '<svg viewBox="0 0 256 256" aria-hidden="true"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z" fill="currentColor"/></svg>';

document.querySelectorAll<HTMLElement>('[data-m-more]').forEach((list) => {
  const n = Number(list.dataset.mMore) || 3;
  const items = Array.from(list.children).filter((c) => ITEM.test(c.tagName));
  if (items.length <= n) return;
  items.slice(n).forEach((i) => i.classList.add('m-hide'));
  const more = list.dataset.mLabel || `Show all ${items.length}`;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'm-more';
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = `<span>${more}</span>${chevron}`;
  list.after(btn);
  btn.addEventListener('click', () => {
    const open = list.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('span')!.textContent = open ? 'Show less' : more;
    // tells motion.ts to re-measure scroll animations below
    list.dispatchEvent(new Event('toggle'));
    if (!open) list.scrollIntoView({ block: 'start', behavior: 'smooth' });
  });
});
