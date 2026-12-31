(() => {
  if (window.__reveal) return; window.__reveal = true;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const seen = new WeakSet();
  const kids = el => [...el.children].flatMap(c => getComputedStyle(c).display === 'contents' ? kids(c) : [c]);
  const isLayout = el => { const d = getComputedStyle(el).display; return (d.includes('grid') || d.includes('flex')) && kids(el).length > 1; };
  const io = new IntersectionObserver(entries => {
    let i = 0;
    entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
      .forEach(e => { io.unobserve(e.target); const a = e.target.__rv; if (a) setTimeout(() => a.play(), Math.min(i++, 6) * 90); });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  const add = el => {
    if (seen.has(el) || el.closest('header')) return; seen.add(el);
    const img = el.classList.contains('pic') || el.querySelector(':scope > .pic');
    const frames = img
      ? [{ opacity: 0, transform: 'translateY(40px) scale(0.97)' }, { opacity: 1, transform: 'none' }]
      : [{ opacity: 0, transform: 'translateY(32px)' }, { opacity: 1, transform: 'none' }];
    const a = el.animate(frames, { duration: img ? 900 : 700, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
    a.pause(); a.currentTime = 0; el.__rv = a; io.observe(el);
    el.querySelectorAll(':scope .pic').forEach(s => { if (!seen.has(s)) { seen.add(s); const z = s.animate([{ transform: 'scale(1.08)' }, { transform: 'none' }], { duration: 1400, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' }); z.pause(); z.currentTime = 0; const p = a.play.bind(a); a.play = () => { p(); z.play(); }; } });
  };
  const scan = () => document.querySelectorAll('section, footer').forEach(sec => {
    if (sec.closest('header') || sec.dataset.reveal === 'off') return;
    kids(sec).forEach(c => isLayout(c) && c.tagName !== 'ARTICLE' && !c.querySelector(':scope > .pic') && c.children.length < 14 ? kids(c).forEach(add) : add(c));
  });
  let t; const queue = () => { clearTimeout(t); t = setTimeout(scan, 120); };
  new MutationObserver(queue).observe(document.documentElement, { childList: true, subtree: true });
  queue();
})();
