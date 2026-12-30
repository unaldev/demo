/*! © 2026 Ünal Öztürk. All rights reserved. */
'use strict';

const header = document.querySelector('.site-header');

// The header gathers into a capsule once the page has scrolled a little (styles: src/tailwind.css).
// Two thresholds, so it does not flicker back and forth when the scroll rests on the edge.
if (header) {
  const updateHeader = () => {
    if (window.scrollY > 28) header.toggleAttribute('data-scrolled', true);
    else if (window.scrollY < 10) header.toggleAttribute('data-scrolled', false);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
  window.addEventListener('pageshow', updateHeader);
  // Turn the transition on only after the first paint, so nothing moves while the page loads.
  requestAnimationFrame(() => requestAnimationFrame(() => header.toggleAttribute('data-ready', true)));
}

const menu = document.querySelector('[data-mobile-menu]');
const desktop = window.matchMedia('(min-width: 62rem)');

if (menu) {
  const toggle = menu.querySelector('summary');
  const close = () => {
    menu.open = false;
  };

  desktop.addEventListener('change', event => {
    if (event.matches) close();
  });
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) close();
  });
  document.addEventListener('click', event => {
    if (menu.open && !menu.contains(event.target)) close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      close();
      toggle.focus({ preventScroll: true });
    }
  });
}

for (const accordion of document.querySelectorAll('[data-accordion]')) {
  const items = [...accordion.querySelectorAll('details')];
  for (const item of items) {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      for (const sibling of items) {
        if (sibling !== item) sibling.open = false;
      }
    });
  }
}

// data-steady: the list keeps one height, whichever answer is open and also when all are closed (styles:
// src/tailwind.css). An invisible copy of the answers, all in one grid cell, is always as high as the longest one.
for (const accordion of document.querySelectorAll('[data-steady]')) {
  const summaries = [...accordion.querySelectorAll('summary')];
  const gauge = document.createElement('div');
  gauge.className = 'accordion-gauge';
  gauge.setAttribute('aria-hidden', 'true');
  for (const answer of accordion.querySelectorAll('.accordion-answer')) gauge.append(answer.cloneNode(true));
  accordion.append(gauge);

  const height = element => element.getBoundingClientRect().height;
  const measure = () => {
    const answer = Math.ceil(height(gauge));
    // 1px for the line under each question and the one above the list
    const closed = summaries.reduce((sum, summary) => sum + height(summary) + 1, 1);
    accordion.style.setProperty('--answer-height', `${answer}px`);
    accordion.style.setProperty('--steady-height', `${Math.ceil(closed + answer) + 1}px`); // + 1: rounding while sliding
  };
  const resized = new ResizeObserver(measure);
  for (const element of [gauge, ...summaries]) resized.observe(element);
}

// Medyada videos: swap the thumbnail link for the youtube-nocookie player on click. Without JS,
// or with a modifier key / middle click, the link opens the video on YouTube instead.
for (const poster of document.querySelectorAll('[data-youtube-id]')) {
  poster.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const player = document.createElement('iframe');
    player.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(poster.dataset.youtubeId)}?autoplay=1&rel=0`;
    player.title = poster.closest('.press-video')?.querySelector('h3')?.textContent.trim() || 'YouTube videosu';
    player.allow =
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.allowFullscreen = true;
    poster.replaceWith(player);
    player.focus();
  });
}

// Developer credit: touch screens have no hover, so the wave plays by itself when the footer comes into view (once per
// page, on touch screens each time) and on tap. Styles: src/tailwind.css.
const credit = document.querySelector('.developer-credit');

if (credit && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const touch = window.matchMedia('(hover: none)');
  let timer;
  let seen = false;
  let away = true;

  const play = delay => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      credit.classList.add('is-lit');
      timer = setTimeout(() => credit.classList.remove('is-lit'), 2400);
    }, delay);
  };

  new IntersectionObserver(
    entries => {
      const visible = entries.at(-1).intersectionRatio;
      if (visible === 0) away = true;
      if (visible < 0.9 || !away || (seen && !touch.matches)) return;
      seen = true;
      away = false;
      play(350);
    },
    { threshold: [0, 0.9] },
  ).observe(credit);
  credit.addEventListener('pointerdown', () => touch.matches && play(0));
}
