'use strict';

// Motion for the drawings, the hills, the quote and the answers (styles: motion.css).
// It only adds to the pages: with reduced motion, after "Hareketi durdur", or without this file, the site is the
// still one that site.css and site.js make. To remove motion for good, delete the two lines that load motion.css
// and motion.js in the head of each page, then motion.css, motion.js and hills/.
//
// Loaded in the head without defer, so that the drawings are hidden before the first paint and not after it.
(() => {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const supported = CSS.supports('width', '1cqw') && CSS.supports('overflow', 'clip') && CSS.supports('selector(&)');

  // Same list as in motion.css.
  const PLANTS =
    '.introduction-leaves, .home-feature-art, .value-art, .about-leaves, .story-branch, .service-art img, .topic-resources-art, .press-brand-sprig';
  const BRUSHES = '.introduction-brush, .about-brush';
  // The pictures that exist as layers in hills/, with the size of the original artwork.
  const HILLS = {
    hero: { layers: 7, width: 2500, height: 904 },
    therapy: { layers: 7, width: 2500, height: 634 },
    process: { layers: 6, width: 2500, height: 634 },
    press: { layers: 7, width: 2500, height: 904 },
    contact: { layers: 7, width: 2500, height: 904 },
  };
  const LAYER_WIDTHS = [1048, 1676, 2620];

  // The visitor's own choice, kept for the next pages. Storage can be blocked; then it lasts for this page only.
  let stopped = false;
  try {
    stopped = localStorage.getItem('motion') === 'off';
  } catch {}

  const isOn = () => root.hasAttribute('data-motion');

  // Drawings play when they come into view.
  const arriving = new IntersectionObserver(
    entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        arriving.unobserve(target);
        if (target.matches('.quote-text')) splitQuote(target);
        target.toggleAttribute('data-seen', true);
      }
    },
    { threshold: 0.3, rootMargin: '0px 0px -5% 0px' },
  );
  // And rest while they are out of view.
  const passing = new IntersectionObserver(entries => {
    for (const { isIntersecting, target } of entries) target.toggleAttribute('data-away', !isIntersecting);
  });
  const approaching = new IntersectionObserver(
    entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        approaching.unobserve(target);
        layerHills(target);
      }
    },
    { rootMargin: '600px' },
  );

  function watch(element) {
    arriving.observe(element);
    passing.observe(element);
  }

  // Shows the same picture as separate layers. If they take longer than a second, the original appears first and the
  // layers replace it later at rest, without rising.
  async function layerHills(picture) {
    const name = picture.getAttribute('src').match(/([a-z]+)-hills-/)?.[1];
    const art = HILLS[name];
    const late = setTimeout(() => picture.toggleAttribute('data-late', true), 1000);
    try {
      const folder = new URL('hills/', picture.src);
      const layers = Array.from({ length: art.layers }, (_, index) => {
        const layer = new Image();
        layer.alt = '';
        layer.style.setProperty('--depth', art.layers - 1 - index);
        layer.sizes = picture.sizes;
        layer.srcset = LAYER_WIDTHS.map(width => `${folder}${name}-${index + 1}-${width}.webp ${width}w`).join(', ');
        return layer;
      });
      await Promise.all(layers.map(layer => layer.decode()));
      const stage = document.createElement('div');
      stage.className = `${picture.className} hills`;
      stage.setAttribute('aria-hidden', 'true');
      stage.style.setProperty('--art-width', art.width);
      stage.style.setProperty('--art-height', art.height);
      stage.toggleAttribute('data-settled', picture.hasAttribute('data-late'));
      stage.append(document.createElement('div'));
      stage.firstChild.append(...layers);
      picture.after(stage);
      picture.toggleAttribute('data-layered', true);
      if (isOn()) watch(stage);
    } catch {
      picture.toggleAttribute('data-late', true);
    } finally {
      clearTimeout(late);
    }
  }

  let restoreQuote = () => {};
  // Splits the quote where it wraps on this screen, and puts the plain text back when the last line has arrived.
  function splitQuote(quote) {
    const text = quote.textContent;
    const words = text
      .trim()
      .split(/\s+/)
      .map(word => Object.assign(document.createElement('span'), { textContent: word }));
    quote.replaceChildren(...words.flatMap(word => [word, ' ']));
    const lines = [];
    let top;
    for (const word of words) {
      if (word.offsetTop !== top) lines.push([]);
      top = word.offsetTop;
      lines.at(-1).push(word.textContent);
    }
    quote.replaceChildren(
      ...lines.map((line, index) => {
        const span = Object.assign(document.createElement('span'), {
          className: 'quote-line',
          textContent: `${line.join(' ')} `,
        });
        span.style.setProperty('--order', index);
        return span;
      }),
    );
    quote.nextElementSibling?.style.setProperty('--order', lines.length);
    restoreQuote = () => {
      quote.textContent = text;
      restoreQuote = () => {};
    };
    quote.lastElementChild.addEventListener('animationend', () => restoreQuote(), { once: true });
  }

  // Answers slide open. In a group, the open one slides shut at the same time.
  function slide(item, open) {
    const from = item.offsetHeight;
    for (const animation of item.getAnimations()) animation.cancel();
    item.toggleAttribute('data-sliding', true);
    item.toggleAttribute('data-closing', !open);
    if (open) item.open = true;
    const borders = item.offsetHeight - item.clientHeight;
    const to = open ? item.offsetHeight : item.querySelector('summary').offsetHeight + borders;
    item.animate(
      { height: [`${from}px`, `${to}px`] },
      { duration: 380, easing: 'cubic-bezier(.33, .8, .3, 1)' },
    ).onfinish = () => {
      if (!open) item.open = false;
      settle(item);
    };
  }
  function settle(item) {
    item.toggleAttribute('data-sliding', false);
    item.toggleAttribute('data-closing', false);
    const group = item.closest('[data-accordion]');
    if (!group || group.querySelector('[data-sliding]')) return;
    for (const member of group.querySelectorAll('details[data-name]')) {
      member.setAttribute('name', member.dataset.name);
      delete member.dataset.name;
    }
  }
  document.addEventListener('click', event => {
    const item = event.target.closest?.('main summary')?.parentElement;
    if (!item || !isOn() || event.defaultPrevented) return;
    event.preventDefault();
    const group = item.closest('[data-accordion]');
    const opening = !item.open || item.hasAttribute('data-closing');
    // Details that share a name are shut at once by the browser, so the name rests until the sliding ends.
    for (const member of group?.querySelectorAll('details[name]') ?? []) {
      member.dataset.name = member.getAttribute('name');
      member.removeAttribute('name');
    }
    for (const member of group?.querySelectorAll('details[open]') ?? []) if (member !== item) slide(member, false);
    slide(item, opening);
  });
  // site.js also shuts the others at once when one opens; it waits while they slide.
  document.addEventListener(
    'toggle',
    event => {
      if (event.target.closest?.('[data-accordion]')?.querySelector('[data-sliding]')) event.stopPropagation();
    },
    true,
  );

  // Only for keyboard and screen reader users, like "İçeriğe geç": out of sight until it has focus.
  const control = document.createElement('button');
  control.type = 'button';
  control.className = 'skip-link';
  control.addEventListener('click', () => {
    stopped = !stopped;
    try {
      if (stopped) localStorage.setItem('motion', 'off');
      else localStorage.removeItem('motion');
    } catch {}
    update();
  });

  function start() {
    for (const plant of document.querySelectorAll(PLANTS)) {
      const card = plant.closest('.value-card, .home-feature, .topic-resources-grid > *, .press-card');
      if (card) plant.style.setProperty('--order', [...card.parentElement.children].indexOf(card));
      watch(plant);
    }
    for (const element of document.querySelectorAll(`${BRUSHES}, .quote-text`)) arriving.observe(element);
    for (const stage of document.querySelectorAll('.hills')) watch(stage);
    for (const picture of document.querySelectorAll('img[src*="-hills-"]:not([data-layered])'))
      approaching.observe(picture);
  }
  function stop() {
    for (const observer of [arriving, passing, approaching]) observer.disconnect();
    restoreQuote();
    for (const item of document.querySelectorAll('details[data-sliding]')) {
      for (const animation of item.getAnimations()) animation.finish();
    }
  }

  let ready = false;
  function update() {
    const on = supported && !reduced.matches && !stopped;
    control.hidden = !supported || reduced.matches;
    control.textContent = stopped ? 'Hareketi başlat' : 'Hareketi durdur';
    if (on === isOn()) return;
    root.toggleAttribute('data-motion', on);
    if (!ready) return;
    if (on) start();
    else stop();
  }

  update();
  document.addEventListener('DOMContentLoaded', () => {
    ready = true;
    document.querySelector('.skip-link')?.after(control);
    if (isOn()) start();
  });
  reduced.addEventListener('change', update);
})();
