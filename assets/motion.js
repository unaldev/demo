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
  // The pictures that exist as layers in hills/. Each layer holds only the part that can be seen: [left, top, width,
  // height] in the units of the original artwork, which is `size` wide and high. Back to front.
  const HILLS = {
    hero: {
      size: [2500, 904],
      layers: [
        [-60, 100, 2625, 425],
        [-60, 250, 2250, 400],
        [-60, 375, 1925, 375],
        [-60, 350, 2625, 500],
        [-60, 475, 2625, 425],
        [-60, 575, 2625, 375],
        [-35, 750, 2600, 200],
      ],
    },
    therapy: {
      size: [2500, 634],
      layers: [
        [-60, 50, 1425, 550],
        [990, 325, 875, 300],
        [2115, 25, 450, 450],
        [1390, 250, 1175, 375],
        [390, 400, 1225, 275],
        [-60, 325, 2625, 350],
        [-60, 450, 2625, 225],
      ],
    },
    process: {
      size: [2500, 634],
      layers: [
        [-60, 75, 1800, 525],
        [2115, 25, 450, 450],
        [1465, 250, 1100, 350],
        [-60, 300, 2625, 325],
        [390, 400, 1075, 200],
        [-60, 425, 2625, 250],
      ],
    },
    press: {
      size: [2500, 904],
      layers: [
        [-60, 100, 2525, 425],
        [-60, 175, 2625, 500],
        [-60, 375, 1850, 375],
        [-60, 350, 2625, 500],
        [-60, 475, 2625, 425],
        [-60, 575, 2625, 375],
        [265, 775, 2300, 175],
      ],
    },
    contact: {
      size: [2500, 904],
      layers: [
        [-60, 100, 1825, 600],
        [1965, 150, 600, 425],
        [365, 425, 975, 325],
        [-60, 275, 2500, 525],
        [-60, 300, 2625, 600],
        [-60, 450, 2300, 450],
        [-60, 525, 2625, 425],
      ],
    },
  };
  // File name ending: scale of the layer in that file.
  const LAYER_FILES = { 1048: 0.4, 1676: 0.64, 2620: 1 };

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
      const [artWidth, artHeight] = art.size;
      const layers = art.layers.map(([left, top, width, height], index) => {
        const layer = new Image();
        layer.alt = '';
        layer.style.left = `${(left / artWidth) * 100}%`;
        layer.style.top = `${(top / artHeight) * 100}%`;
        layer.style.width = `${(width / artWidth) * 100}%`;
        layer.style.height = `${(height / artHeight) * 100}%`;
        layer.style.setProperty('--depth', art.layers.length - 1 - index);
        layer.sizes = `calc(${picture.sizes} * ${width / artWidth})`;
        layer.srcset = Object.entries(LAYER_FILES)
          .map(([file, scale]) => `${folder}${name}-${index + 1}-${file}.webp ${width * scale}w`)
          .join(', ');
        return layer;
      });
      await Promise.all(layers.map(layer => layer.decode()));
      const stage = document.createElement('div');
      stage.className = `${picture.className} hills`;
      stage.setAttribute('aria-hidden', 'true');
      stage.style.setProperty('--art-width', artWidth);
      stage.style.setProperty('--art-height', artHeight);
      if (picture.hasAttribute('data-late')) {
        stage.toggleAttribute('data-settled', true);
        for (const layer of layers) layer.toggleAttribute('data-grown', true);
      }
      // The front layer never moves. The others share a frame, which can cut them off at the bottom.
      stage.innerHTML = '<div><div class="hills-back"><div></div></div></div>';
      const front = layers.pop();
      front.className = 'hills-front';
      stage.querySelector('.hills-back > div').append(...layers);
      stage.firstChild.append(front);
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

  // The endless movement starts when a drawing has arrived. While the page scrolls, every drawing is held exactly where
  // it is, without an animation (a paused one still costs a redraw per frame in some browsers), and then goes on from there.
  let scrollEnd;
  function hold() {
    const looping = [...document.querySelectorAll('[data-grown]:not([data-held])')].map(element => {
      const loop = element.getAnimations()[0];
      if (!loop) return { element };
      const { delay, duration } = loop.effect.getTiming();
      return { element, phase: (loop.currentTime - delay) % duration, pose: getComputedStyle(element).transform };
    });
    for (const { element, phase, pose } of looping) {
      element.toggleAttribute('data-held', true);
      if (!pose) continue;
      element.style.setProperty('--phase', `${-phase}ms`);
      element.style.transform = pose;
    }
  }
  // The header changes its size after the first scroll. The drawings wait for that too, or it would stutter.
  function rest() {
    const header = document.querySelector('.site-header');
    if (header?.getAnimations({ subtree: true }).length) scrollEnd = setTimeout(rest, 100);
    else release();
  }
  function release() {
    clearTimeout(scrollEnd);
    scrollEnd = undefined;
    for (const element of document.querySelectorAll('[data-held]')) {
      element.style.transform = '';
      element.toggleAttribute('data-held', false);
    }
  }
  addEventListener(
    'scroll',
    () => {
      if (!isOn()) return;
      if (scrollEnd === undefined) hold();
      clearTimeout(scrollEnd);
      scrollEnd = setTimeout(rest, 160);
    },
    { passive: true },
  );
  document.addEventListener('animationend', ({ animationName, target }) => {
    if (animationName === 'brush-paint') target.toggleAttribute('data-painted', true); // no longer needs its mask
    if (animationName !== 'plant-grow' && animationName !== 'hill-rise') return;
    target.toggleAttribute('data-held', scrollEnd !== undefined);
    target.toggleAttribute('data-grown', true);
  });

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
    release();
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
