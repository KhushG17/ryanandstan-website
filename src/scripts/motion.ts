import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isDesktop = window.matchMedia('(min-width: 768px)').matches;
// Safari (Mac and iPad) already has smooth, momentum scrolling; adding Lenis on top makes it feel laggy
const isSafari = /^((?!chrome|chromium|crios|fxios|edg|android).)*safari/i.test(navigator.userAgent);

// iPhone/iPad: the address bar showing and hiding resizes the viewport; do not recalculate every trigger
// (that made animations jump mid-scroll in Safari)
ScrollTrigger.config({ ignoreMobileResize: true });

// play when an element scrolls into view from either direction, rewind once it is fully off-screen,
// so animations replay scrolling down and scrolling back up
// touch screens: play once and stay, so fast flick-scrolling never blanks content out and back in
const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
const BOTH_WAYS = isTouch ? 'play none none none' : 'restart reset restart reset';
// sticky elements stay on screen while their container scrolls, so time them to the container,
// not to their starting position (otherwise they reset while still visible)
const scope = (el: Element): Element => {
  for (let x: Element | null = el; x && x !== document.body; x = x.parentElement) {
    if (getComputedStyle(x).position === 'sticky') return x.parentElement || x;
  }
  return el;
};
const both = (trigger: Element, start: string) => ({ trigger: scope(trigger), start, end: 'bottom top', toggleActions: BOTH_WAYS });

/* ---- Lenis smooth scroll (desktop, motion allowed) ---- */
function initSmoothScroll() {
  if (reduceMotion || !isDesktop || isSafari) return;

  const lenis = new Lenis({
    duration: 0.8,
    smoothWheel: true,
    easing: (t: number) => 1 - Math.pow(1 - t, 3),
  });

  (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time: number) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // anchor links scroll through Lenis
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target as HTMLElement, { offset: -90 });
      }
    });
  });
}

/* ---- generic scroll reveals ---- */
function initReveals() {
  if (reduceMotion) {
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'));
    return;
  }

  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    const delay = parseFloat(el.dataset.revealDelay || '0');
    gsap.fromTo(
      el,
      { y: 16, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.65,
        delay,
        ease: 'power3.out',
        onStart: () => el.classList.add('is-in'),
        scrollTrigger: both(el, 'top 94%'),
      }
    );
  });

  // staggered groups: parent [data-reveal-group] animates children
  gsap.utils.toArray<HTMLElement>('[data-reveal-group]').forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
    gsap.fromTo(
      items,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.07,
        scrollTrigger: both(group, 'top 90%'),
      }
    );
  });
}

/* ---- scroll-linked word fill (the "wow" statement) ---- */
function initFillStatement() {
  const els = gsap.utils.toArray<HTMLElement>('[data-fill]');
  if (!els.length) return;
  if (reduceMotion) {
    gsap.set(els, { opacity: 1 });
    return;
  }

  els.forEach((el) => {
    SplitText.create(el, {
      type: 'words',
      wordsClass: 'fill-word',
      autoSplit: true,
      onSplit: (self) => {
        gsap.set(el, { opacity: 1 });
        return gsap.fromTo(
          self.words,
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.3,
            scrollTrigger: {
              trigger: el,
              start: 'top 80%',
              end: 'bottom 62%',
              scrub: 0.5,
            },
          }
        );
      },
    });
  });
}

/* ---- SplitText headline line reveals ---- */
function initSplitHeadlines() {
  if (reduceMotion) {
    // never leave headlines hidden when motion is reduced
    gsap.set('[data-split]', { opacity: 1 });
    return;
  }

  gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'split-line',
      autoSplit: true,
      onSplit: (self) => {
        gsap.set(el, { opacity: 1 });
        return gsap.from(self.lines, {
          yPercent: 100,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: both(el, 'top 88%'),
        });
      },
    });
  });
}

/* ---- count-up numbers ---- */
function initCounters() {
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const raw = el.dataset.count || el.textContent || '';
    const match = raw.match(/^([^0-9]*)([0-9.,]+)(.*)$/);
    if (!match) return;
    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr.replace(/,/g, ''));
    if (isNaN(target)) return;
    const hasDecimal = numStr.includes('.');

    if (reduceMotion) {
      el.textContent = prefix + numStr + suffix;
      return;
    }

    const obj = { v: 0 };
    el.textContent = prefix + '0' + suffix;
    gsap.to(obj, {
      v: target,
      duration: 1.2,
      ease: 'power1.out',
      scrollTrigger: both(el, 'top 90%'),
      onUpdate: () => {
        const cur = hasDecimal ? obj.v.toFixed(1) : Math.floor(obj.v).toLocaleString();
        el.textContent = prefix + cur + suffix;
      },
    });
  });
}

function revealAllFallback() {
  document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'));
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => { el.style.opacity = '1'; });
  document.querySelectorAll<HTMLElement>('[data-fill]').forEach((el) => { el.style.opacity = '1'; });
  document.querySelectorAll<HTMLElement>('.pstep').forEach((el) => {
    el.classList.add('is-on');
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
  document.querySelectorAll<HTMLElement>('.pstep__fill').forEach((el) => { el.style.transform = 'none'; });
  document.querySelectorAll('[data-seq], [data-seq-item]').forEach((el) => el.classList.add('is-on'));
  document.querySelectorAll<HTMLElement>('[data-draw]').forEach((el) => { el.style.transform = 'none'; });
}

/* ---- process cards: rise in, then light up 01 → 04 as each bar fills ---- */
function initProcess() {
  document.querySelectorAll<HTMLElement>('[data-process]').forEach((list) => {
    const steps = Array.from(list.querySelectorAll<HTMLElement>('.pstep'));
    if (reduceMotion) {
      steps.forEach((s) => s.classList.add('is-on'));
      return;
    }

    const fills = steps.map((s) => s.querySelector<HTMLElement>('.pstep__fill'));
    gsap.set(steps, { y: 40, opacity: 0 });
    gsap.set(fills, { scaleX: 0 });

    const off = () => steps.forEach((s) => s.classList.remove('is-on'));
    const tl = gsap.timeline({ scrollTrigger: isTouch ? { ...both(list, 'top 80%') } : { ...both(list, 'top 80%'), onLeave: off, onLeaveBack: off } });
    tl.to(steps, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.12, clearProps: 'transform' });
    steps.forEach((step, i) => {
      tl.call(() => step.classList.add('is-on'), undefined, i === 0 ? '-=0.35' : '>');
      tl.to(fills[i], { scaleX: 1, duration: 0.5, ease: 'power2.inOut' }, '<');
    });
  });
}

/* ---- sequences: [data-seq] wrapper, [data-seq-item] children light up in turn ---- */
function initSequences() {
  document.querySelectorAll<HTMLElement>('[data-seq]').forEach((wrap) => {
    const items = Array.from(wrap.querySelectorAll<HTMLElement>('[data-seq-item]'));
    const done = () => { wrap.classList.add('is-on'); items.forEach((it) => it.classList.add('is-on')); };
    if (reduceMotion) { done(); return; }
    const step = parseFloat(wrap.dataset.seq || '') || 0.2;
    let timers: number[] = [];
    const play = () => {
      timers.forEach(clearTimeout);
      wrap.classList.add('is-on');
      timers = items.map((it, i) => window.setTimeout(() => it.classList.add('is-on'), i * step * 1000));
    };
    const reset = () => {
      timers.forEach(clearTimeout);
      timers = [];
      wrap.classList.remove('is-on');
      items.forEach((it) => it.classList.remove('is-on'));
    };
    ScrollTrigger.create({
      trigger: wrap,
      start: 'top 80%',
      end: 'bottom top',
      onEnter: play,
      onEnterBack: play,
      onLeave: isTouch ? undefined : reset,
      onLeaveBack: isTouch ? undefined : reset,
      once: isTouch,
    });
  });
}

/* ---- line draw: [data-draw="y|x"] scales in with scroll across its parent ---- */
function initDraw() {
  document.querySelectorAll<HTMLElement>('[data-draw]').forEach((el) => {
    const axis = el.dataset.draw === 'x' ? 'scaleX' : 'scaleY';
    if (reduceMotion) { gsap.set(el, { [axis]: 1 }); return; }
    gsap.fromTo(el, { [axis]: 0 }, {
      [axis]: 1,
      ease: 'none',
      scrollTrigger: { trigger: el.parentElement || el, start: 'top 70%', end: 'bottom 65%', scrub: 0.4 },
    });
  });
}

/* ---- switchers: [data-switch] with [data-switch-btn] and [data-switch-panel] ---- */
function initSwitches() {
  document.querySelectorAll<HTMLElement>('[data-switch]').forEach((root) => {
    const btns = Array.from(root.querySelectorAll<HTMLElement>('[data-switch-btn]'));
    const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-switch-panel]'));
    const set = (i: number, focus = false) => {
      btns.forEach((b, j) => {
        b.setAttribute('aria-selected', j === i ? 'true' : 'false');
        b.setAttribute('tabindex', j === i ? '0' : '-1');
      });
      panels.forEach((p, j) => p.setAttribute('data-active', j === i ? 'true' : 'false'));
      if (focus) btns[i]?.focus();
      if (!reduceMotion && panels[i]) {
        gsap.fromTo(panels[i], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' });
      }
      ScrollTrigger.refresh();
    };
    btns.forEach((b, i) => {
      b.addEventListener('click', () => set(i));
      b.addEventListener('keydown', (e) => {
        const k = (e as KeyboardEvent).key;
        if (k === 'ArrowRight' || k === 'ArrowDown') { e.preventDefault(); set((i + 1) % btns.length, true); }
        if (k === 'ArrowLeft' || k === 'ArrowUp') { e.preventDefault(); set((i - 1 + btns.length) % btns.length, true); }
      });
    });
  });
}

/* ---- filter chips: [data-filter] with [data-filter-btn="x"] and items [data-cat="x y"] ---- */
function initFilters() {
  document.querySelectorAll<HTMLElement>('[data-filter]').forEach((root) => {
    const chips = Array.from(root.querySelectorAll<HTMLElement>('[data-filter-btn]'));
    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-cat]'));
    chips.forEach((chip) =>
      chip.addEventListener('click', () => {
        const f = chip.dataset.filterBtn || 'all';
        chips.forEach((c) => c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'));
        const shown: HTMLElement[] = [];
        items.forEach((it) => {
          const ok = f === 'all' || (it.dataset.cat || '').split(' ').includes(f);
          it.hidden = !ok;
          if (ok) shown.push(it);
        });
        if (!reduceMotion) gsap.fromTo(shown, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.06 });
        ScrollTrigger.refresh();
        // the bar is pinned under the header: if it is stuck, bring the start of the list back under it
        const bar = chip.parentElement;
        if (bar) {
          const stick = parseFloat(getComputedStyle(bar).top) || 0;
          if (bar.getBoundingClientRect().top <= stick + 1) {
            const y = root.getBoundingClientRect().top + window.scrollY - stick;
            const w = window as unknown as { __lenis?: { scrollTo: (y: number) => void } };
            if (w.__lenis) w.__lenis.scrollTo(y);
            else window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
          }
        }
      })
    );
  });
}

/* ---- cursor spotlight on cards ---- */
function initSpotlight() {
  if (!window.matchMedia('(hover: hover)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-spot]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

/* ---- hero headline: one word cycles through related pain points ---- */
function initHeroRotator() {
  const el = document.querySelector<HTMLElement>('[data-rotate]');
  if (!el) return;
  const words = Array.from(el.querySelectorAll<HTMLElement>('.hero__rotate-word'));
  if (words.length < 2) return;

  // size the box to whichever word is showing (not the widest overall) so the
  // trailing text after it never sits with an odd gap once the word changes
  const widthOf = (w: HTMLElement) => Math.ceil(w.getBoundingClientRect().width);
  el.style.width = `${widthOf(words[0])}px`;
  words[0].classList.add('is-active');
  if (reduceMotion) return;

  let i = 0;
  setInterval(() => {
    const next = (i + 1) % words.length;
    el.style.width = `${widthOf(words[next])}px`;
    words[i].classList.remove('is-active');
    words[i].classList.add('is-out');
    words[next].classList.add('is-active');
    setTimeout(() => words[i].classList.remove('is-out'), 550);
    i = next;
  }, 2400);
}

/* ---- scroll-driven tabbed disciplines ---- */
function initTabs() {
  const section = document.querySelector<HTMLElement>('[data-tabs]');
  if (!section) return;
  const scroll = section.querySelector<HTMLElement>('.disciplines__scroll');
  const btns = Array.from(section.querySelectorAll<HTMLButtonElement>('[data-tab-btn]'));
  const panels = Array.from(section.querySelectorAll<HTMLElement>('[data-tab-panel]'));
  if (!btns.length || !panels.length) return;
  const n = panels.length;
  let current = 0;

  const setActive = (raw: number) => {
    const i = Math.max(0, Math.min(n - 1, raw));
    if (i === current) return;
    current = i;
    btns.forEach((b, j) => b.setAttribute('aria-selected', j === i ? 'true' : 'false'));
    panels.forEach((p, j) => p.setAttribute('data-active', j === i ? 'true' : 'false'));
  };

  const wide = window.matchMedia('(min-width: 961px)').matches;
  const pinned = !reduceMotion && wide && !!scroll;

  const goTo = (i: number) => {
    // instant feedback, then (when scroll-driven) scroll to that segment
    setActive(i);
    if (!pinned || !scroll) return;
    const rectTop = scroll.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(0, scroll.offsetHeight - window.innerHeight);
    const y = rectTop - 84 + ((i + 0.5) / n) * scrollable;
    const w = window as unknown as { __lenis?: { scrollTo: (y: number) => void } };
    if (w.__lenis) w.__lenis.scrollTo(y);
    else window.scrollTo({ top: y, behavior: 'smooth' });
  };

  btns.forEach((b, i) => b.addEventListener('click', () => goTo(i)));

  if (!pinned || !scroll) return;

  ScrollTrigger.create({
    trigger: scroll,
    start: 'top top+=84',
    end: 'bottom bottom',
    onUpdate: (self) => setActive(Math.floor(self.progress * n * 0.999)),
  });
}

/* ---- lightbox for the editorial strip ---- */
function initLightbox() {
  const triggers = Array.from(document.querySelectorAll<HTMLElement>('[data-lightbox]'));
  if (!triggers.length) return;

  const overlay = document.createElement('div');
  overlay.className = 'lightbox';
  overlay.setAttribute('aria-hidden', 'true');
  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'lightbox__close';
  closeBtn.setAttribute('aria-label', 'Close');
  closeBtn.innerHTML = '&times;';
  const img = document.createElement('img');
  img.className = 'lightbox__img';
  img.alt = '';
  overlay.append(closeBtn, img);
  document.body.appendChild(overlay);

  const lenis = () => (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;

  const open = (src: string, alt: string) => {
    img.src = src;
    img.alt = alt;
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lenis()?.stop();
  };
  const close = () => {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lenis()?.start();
  };

  // delegated, so photos cloned by the marquee open too; a drag is not a click
  document.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-lightbox]');
    if (!t) return;
    if (t.closest('[data-marquee]')?.hasAttribute('data-dragged')) return;
    const src = t.getAttribute('data-lightbox') || '';
    const inner = t.querySelector('img');
    open(src, inner?.getAttribute('alt') || '');
  });
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });
  closeBtn.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) close();
  });
}

/* ---- photo strips: auto-scroll like a marquee, and can be dragged or swiped either way ---- */
function initPhotoMarquee() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-marquee]').forEach((track) => {
    const items = Array.from(track.children) as HTMLElement[];
    if (!items.length) return;
    items.forEach((it) => {
      const c = it.cloneNode(true) as HTMLElement;
      c.setAttribute('aria-hidden', 'true');
      c.setAttribute('tabindex', '-1');
      track.appendChild(c);
    });
    track.classList.add('is-marquee');
    const vp = track.parentElement as HTMLElement;
    const SPEED = 0.04; // px per ms
    let x = 0, loop = 0, last = performance.now();
    let dragging = false, moved = 0, startX = 0, startOff = 0, vel = 0, lastX = 0, lastT = 0, hover = false;
    const measure = () => { loop = (track.children[items.length] as HTMLElement).offsetLeft - items[0].offsetLeft; };
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);
    const tick = (t: number) => {
      const dt = Math.min(t - last, 64); last = t;
      if (!dragging) {
        if (Math.abs(vel) > 0.01) { x += vel * dt; vel *= Math.pow(0.94, dt / 16); }
        else if (!hover) x += SPEED * dt;
      }
      if (loop > 0) x = ((x % loop) + loop) % loop;
      track.style.transform = `translate3d(${-x}px,0,0)`;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    vp.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hover = true; });
    vp.addEventListener('pointerleave', () => { hover = false; });
    vp.addEventListener('pointerdown', (e) => {
      dragging = true; moved = 0; startX = lastX = e.clientX; startOff = x; vel = 0; lastT = performance.now();
      track.removeAttribute('data-dragged');
    });
    vp.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const now = performance.now();
      moved = Math.max(moved, Math.abs(e.clientX - startX));
      if (moved > 6) { track.setAttribute('data-dragged', ''); vp.classList.add('is-dragging'); }
      x = startOff - (e.clientX - startX);
      if (now > lastT) vel = -(e.clientX - lastX) / (now - lastT);
      lastX = e.clientX; lastT = now;
    });
    const end = () => {
      if (!dragging) return;
      dragging = false; vp.classList.remove('is-dragging');
      if (performance.now() - lastT > 80) vel = 0;
      vel = Math.max(-2.5, Math.min(2.5, vel));
      setTimeout(() => track.removeAttribute('data-dragged'), 0);
    };
    vp.addEventListener('pointerup', end);
    vp.addEventListener('pointercancel', end);
    vp.addEventListener('pointerleave', end);
  });
}

function init() {
  document.documentElement.classList.add('js');
  try {
    initSmoothScroll();
    initReveals();
    initSplitHeadlines();
    initFillStatement();
    initCounters();
    initProcess();
    initSequences();
    initDraw();
    initSwitches();
    initFilters();
    initSpotlight();
    initHeroRotator();
    initTabs();
    initPhotoMarquee();
    initLightbox();
    ScrollTrigger.refresh();
    // images and web fonts change heights after first paint; re-measure once they are in
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    // opening or closing a Read more changes the page height: re-measure so everything below still animates
    // at the right place (otherwise sections below stay hidden or jump, worst in Safari)
    document.addEventListener('toggle', (e) => {
      if (!(e.target as HTMLElement).matches?.('details, [data-m-more]')) return;
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        (window as unknown as { __lenis?: { resize: () => void } }).__lenis?.resize();
      });
    }, true);
  } catch (err) {
    console.error('motion init failed, revealing content', err);
    revealAllFallback();
  }
}

// while the first-visit preloader is up, wait for it so the hero animates in as it lifts
function start() {
  if (document.documentElement.classList.contains('is-preloading') && !document.documentElement.classList.contains('is-preloaded')) {
    window.addEventListener('rs:preloaded', init, { once: true });
  } else {
    init();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
