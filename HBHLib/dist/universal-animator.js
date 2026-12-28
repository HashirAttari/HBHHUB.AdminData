(() => {
  if (window.UDA) return;

  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    const noop = { stopWatch: () => {}, reset: () => {} };
    window.UDA = { animate: () => noop, animateAll: () => noop, reset: () => {}, types: [] };
    return;
  }

  const SKIP = new Set([
    "SCRIPT", "STYLE", "LINK", "META", "NOSCRIPT", "TEMPLATE", "BR", "HR",
    "HTML", "HEAD", "BODY", "SVG", "PATH", "CIRCLE", "RECT", "LINE", "POLYGON", "G", "DEFS", "USE"
  ]);

  const TARGETS = new Set([
    "HEADER", "NAV", "MAIN", "SECTION", "ARTICLE", "ASIDE", "FOOTER",
    "H1", "H2", "H3", "H4", "H5", "H6", "P", "BLOCKQUOTE", "PRE",
    "IMG", "FIGURE", "VIDEO", "PICTURE", "UL", "OL", "LI", "TABLE",
    "BUTTON", "A", "INPUT", "CARD"
  ]);

  const ANIMATIONS = [
    "uda-pop-tilt",
    "uda-zoom-snap",
    "uda-swing-in",
    "uda-rise-blur",
    "uda-flip-edge", 
  "uda-glide-left",
  "uda-glide-right",
  "uda-drop-bounce",
  "uda-unfold-y",
  "uda-unfold-x",
  "uda-orbit-in",
  "uda-elastic-pop",
  "uda-slide-skew",
  "uda-float-settle",
  "uda-pivot-corner",
  "uda-stretch-snap",
  "uda-cascade-up",
  "uda-twirl-settle",
  "uda-expand-band",
  "uda-drift-focus",
"uda-zip-diagonal",
  "uda-squeeze-height",
  "uda-hinge-drop",
  "uda-zoom-out-settle",
  "uda-roll-horizontal",
  "uda-step-up",
  "uda-tilt-slide",
  "uda-spring-width",
  "uda-arc-sweep",
  "uda-plunge-settle",

];

  const ANIM_SET = new Set(ANIMATIONS);
  const CARD_RE = /card|box|tile|item|panel|hero|banner|btn|grid|row|col/i;

  function ensureStyle() {
    if (document.getElementById("uda-fast-css")) return;
    const host = document.head || document.documentElement;
    if (!host) return;
    const style = document.createElement("style");
    style.id = "uda-fast-css";
    style.textContent = `
      @keyframes uda-pop-tilt {
        0% { opacity: 0; transform: perspective(700px) translate3d(0, 26px, 0) rotateX(10deg) scale(0.92); }
        70% { opacity: 1; transform: perspective(700px) translate3d(0, -3px, 0) rotateX(-2deg) scale(1.015); }
        100% { opacity: 1; transform: perspective(700px) translate3d(0, 0, 0) rotateX(0deg) scale(1); }
      }
      @keyframes uda-zoom-snap {
        0% { opacity: 0; transform: scale(0.86) translate3d(0, 14px, 0); }
        75% { opacity: 1; transform: scale(1.025) translate3d(0, -2px, 0); }
        100% { opacity: 1; transform: scale(1) translate3d(0, 0, 0); }
      }
      @keyframes uda-swing-in {
        0% { opacity: 0; transform: perspective(800px) translate3d(var(--uda-x, 32px), 12px, 0) rotateY(var(--uda-y, -9deg)) scale(0.95); }
        100% { opacity: 1; transform: perspective(800px) translate3d(0, 0, 0) rotateY(0deg) scale(1); }
      }
      @keyframes uda-rise-blur {
        0% { opacity: 0; transform: translate3d(0, 22px, 0) skewY(1.5deg) scale(0.96); }
        100% { opacity: 1; transform: translate3d(0, 0, 0) skewY(0deg) scale(1); }
      }
      @keyframes uda-flip-edge {
        0% { opacity: 0; transform: perspective(750px) rotateX(18deg) translate3d(0, 18px, 0) scale(0.94); }
        100% { opacity: 1; transform: perspective(750px) rotateX(0deg) translate3d(0, 0, 0) scale(1); }
      }



@keyframes uda-glide-left {
  0% { opacity: 0; transform: translate3d(-44px, 0, 0) scale(0.96); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}

@keyframes uda-glide-right {
  0% { opacity: 0; transform: translate3d(44px, 0, 0) scale(0.96); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}

@keyframes uda-drop-bounce {
  0% { opacity: 0; transform: translate3d(0, -36px, 0) scale(0.94); }
  60% { opacity: 1; transform: translate3d(0, 6px, 0) scale(1.015); }
  82% { transform: translate3d(0, -3px, 0) scale(0.995); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}

@keyframes uda-unfold-y {
  0% { opacity: 0; transform: perspective(800px) rotateX(-65deg) scaleY(0.7); transform-origin: top center; }
  100% { opacity: 1; transform: perspective(800px) rotateX(0deg) scaleY(1); transform-origin: top center; }
}

@keyframes uda-unfold-x {
  0% { opacity: 0; transform: perspective(850px) rotateY(60deg) scaleX(0.72); transform-origin: left center; }
  100% { opacity: 1; transform: perspective(850px) rotateY(0deg) scaleX(1); transform-origin: left center; }
}

@keyframes uda-orbit-in {
  0% { opacity: 0; transform: translate3d(28px, -24px, 0) rotate(-14deg) scale(0.88); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) rotate(0deg) scale(1); }
}

@keyframes uda-elastic-pop {
  0% { opacity: 0; transform: scale(0.65); }
  55% { opacity: 1; transform: scale(1.08); }
  78% { transform: scale(0.96); }
  100% { opacity: 1; transform: scale(1); }
}

@keyframes uda-slide-skew {
  0% { opacity: 0; transform: translate3d(0, 26px, 0) skewX(-12deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) skewX(0deg); }
}

@keyframes uda-float-settle {
  0% { opacity: 0; transform: translate3d(0, 18px, 0) scale(0.97); }
  50% { opacity: 0.85; transform: translate3d(0, -6px, 0) scale(1.01); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}

@keyframes uda-pivot-corner {
  0% { opacity: 0; transform: rotate(-18deg) scale(0.85); transform-origin: bottom left; }
  100% { opacity: 1; transform: rotate(0deg) scale(1); transform-origin: bottom left; }
}

@keyframes uda-stretch-snap {
  0% { opacity: 0; transform: scaleX(1.22) scaleY(0.78) translate3d(0, 12px, 0); }
  65% { opacity: 1; transform: scaleX(0.95) scaleY(1.04) translate3d(0, -2px, 0); }
  100% { opacity: 1; transform: scaleX(1) scaleY(1) translate3d(0, 0, 0); }
}

@keyframes uda-cascade-up {
  0% { opacity: 0; transform: translate3d(var(--uda-x, -24px), 30px, 0) scale(0.92); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}

@keyframes uda-twirl-settle {
  0% { opacity: 0; transform: rotate(22deg) scale(0.82); }
  70% { opacity: 1; transform: rotate(-4deg) scale(1.02); }
  100% { opacity: 1; transform: rotate(0deg) scale(1); }
}

@keyframes uda-expand-band {
  0% { opacity: 0; transform: scaleX(0.55) translate3d(0, 10px, 0); }
  100% { opacity: 1; transform: scaleX(1) translate3d(0, 0, 0); }
}

@keyframes uda-drift-focus {
  0% { opacity: 0; transform: translate3d(-20px, -16px, 0) scale(1.06); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}






@keyframes uda-zip-diagonal {
  0% { opacity: 0; transform: translate3d(-34px, 28px, 0) scale(0.92); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}

@keyframes uda-squeeze-height {
  0% { opacity: 0; transform: scaleY(0.35) translate3d(0, -14px, 0); transform-origin: top center; }
  70% { opacity: 1; transform: scaleY(1.04) translate3d(0, 2px, 0); transform-origin: top center; }
  100% { opacity: 1; transform: scaleY(1) translate3d(0, 0, 0); transform-origin: top center; }
}

@keyframes uda-hinge-drop {
  0% { opacity: 0; transform: rotate(28deg) translate3d(16px, -20px, 0); transform-origin: top right; }
  75% { opacity: 1; transform: rotate(-3deg) translate3d(0, 0, 0); transform-origin: top right; }
  100% { opacity: 1; transform: rotate(0deg) translate3d(0, 0, 0); transform-origin: top right; }
}

@keyframes uda-zoom-out-settle {
  0% { opacity: 0; transform: scale(1.18) translate3d(0, -10px, 0); }
  100% { opacity: 1; transform: scale(1) translate3d(0, 0, 0); }
}

@keyframes uda-roll-horizontal {
  0% { opacity: 0; transform: translate3d(-48px, 0, 0) rotate(-18deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) rotate(0deg); }
}

@keyframes uda-step-up {
  0% { opacity: 0; transform: translate3d(0, 20px, 0); }
  45% { opacity: 0.7; transform: translate3d(0, 8px, 0); }
  100% { opacity: 1; transform: translate3d(0, 0, 0); }
}

@keyframes uda-tilt-slide {
  0% { opacity: 0; transform: translate3d(38px, 0, 0) skewY(-6deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) skewY(0deg); }
}

@keyframes uda-spring-width {
  0% { opacity: 0; transform: scaleX(0.45); transform-origin: left center; }
  65% { opacity: 1; transform: scaleX(1.05); transform-origin: left center; }
  100% { opacity: 1; transform: scaleX(1); transform-origin: left center; }
}

@keyframes uda-arc-sweep {
  0% { opacity: 0; transform: translate3d(var(--uda-x, 36px), -26px, 0) rotate(12deg) scale(0.93); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) rotate(0deg) scale(1); }
}

@keyframes uda-plunge-settle {
  0% { opacity: 0; transform: perspective(650px) translate3d(0, -32px, 40px) rotateX(-14deg); }
  100% { opacity: 1; transform: perspective(650px) translate3d(0, 0, 0) rotateX(0deg); }
}

      [data-uda] {opacity:0;}
      [data-uda].uda-go {
        animation: var(--uda-anim) var(--uda-dur, 300ms) cubic-bezier(0.16, 1, 0.3, 1) var(--uda-delay, 0ms) var(--uda-iter, 1) backwards;
        /*animation: var(--uda-anim) var(--uda-dur, 300ms) cubic-bezier(0.16, 1, 0.3, 1) var(--uda-delay, 0ms) var(--uda-iter, 1) both;*/
      }

      /*button[data-uda], a[data-uda], [data-uda-card] {
        opacity: 1;
        transition: transform 130ms cubic-bezier(0.16, 1, 0.3, 1), filter 130ms ease;
      }
      button[data-uda]:hover, a[data-uda]:hover, [data-uda-card]:hover {
        transform: translate3d(0, -3px, 0) scale(1.025);
        filter: brightness(1.05);
      }
      button[data-uda]:active, a[data-uda]:active, [data-uda-card]:active {
        transform: translate3d(0, 1px, 0) scale(0.97);
      }*/
    `;
    host.appendChild(style);
  }

  let seed = 1;

  function resolveAnim(forcedType) {
    if (!forcedType) return ANIMATIONS[(seed++) % ANIMATIONS.length];
    const kf = forcedType.startsWith("uda-") ? forcedType : `uda-${forcedType}`;
    return ANIM_SET.has(kf) ? kf : ANIMATIONS[(seed++) % ANIMATIONS.length];
  }

  function isSkipped(el) {
    if (SKIP.has(el.tagName)) return true;
    if (el.hasAttribute("data-no-animate")) return true;
    let p = el.parentElement;
    while (p) {
      if (p.hasAttribute("data-no-animate")) return true;
      p = p.parentElement;
    }
    return false;
  }

  function isMeaningful(el) {
    if (!(el instanceof HTMLElement) || isSkipped(el)) return false;
    if (TARGETS.has(el.tagName)) return true;
    const cls = el.className;
    if (typeof cls === "string" && CARD_RE.test(cls)) return true;
    return el.children.length <= 2 && (el.textContent || "").trim().length > 0;
  }

  function prepNode(el, opts, stepIdx, anim, durBase, staggerStep, baseDelay, iterVal) {
    el.dataset.uda = "1";
    el.classList.remove("uda-go");

    const isInteractive = el.tagName === "BUTTON" || el.tagName === "A";
    const dir = (seed++) & 1 ? 1 : -1;
    const delay = baseDelay + Math.min(stepIdx, 5) * staggerStep;
    const dur = opts.duration ?? (isInteractive ? 210 : durBase);

    el.style.setProperty("--uda-anim", anim);
    el.style.setProperty("--uda-dur", `${dur}ms`);
    el.style.setProperty("--uda-delay", `${delay}ms`);
    el.style.setProperty("--uda-iter", iterVal);
    el.style.setProperty("--uda-x", `${36 * dir}px`);
    el.style.setProperty("--uda-y", `${-10 * dir}deg`);

    const cls = el.className;
    if (typeof cls === "string" && CARD_RE.test(cls)) {
      el.setAttribute("data-uda-card", "1");
    }
  }

  function runBatch(els, opts = {}) {
    if (!els.length) return;
    ensureStyle();

    const fixedAnim = opts.type ? resolveAnim(opts.type) : null;
    const durBase = opts.duration ?? 300;
    const staggerStep = opts.stagger ?? 25;
    const baseDelay = opts.delay ?? 0;
    const iterVal = opts.repeat ? "infinite" : "1";
    const active = [];

    for (let i = 0; i < els.length; i++) {
      const el = els[i];
      if (!(el instanceof HTMLElement) || isSkipped(el)) continue;
      prepNode(el, opts, i, fixedAnim || resolveAnim(null), durBase, staggerStep, baseDelay, iterVal);
      active.push(el);
    }

    if (!active.length) return;

    requestAnimationFrame(() => {
      /*for (let i = 0; i < active.length; i++) {
        if (active[i].isConnected) active[i].classList.add("uda-go");
      }*/
      for (let i = 0; i < active.length; i++) {
        const el = active[i];
        if (!el.isConnected) continue;
        el.classList.add("uda-go");
        el.addEventListener("animationend", () => {
          el.classList.remove("uda-go");
          delete el.dataset.uda;
        }, { once: true });
      }
    });
  }

  function collectTargets(target, root = document) {
    if (!target) return [];
    const list = Array.isArray(target) || target instanceof NodeList || target instanceof HTMLCollection
      ? Array.from(target)
      : [target];

    const out = [];
    const seen = new Set();
    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      if (typeof item === "string") {
        const matches = root.querySelectorAll(item);
        for (let j = 0; j < matches.length; j++) {
          const el = matches[j];
          if (!seen.has(el)) { seen.add(el); out.push(el); }
        }
      } else if (item instanceof Element && !seen.has(item)) {
        seen.add(item);
        out.push(item);
      }
    }
    return out;
  }

  function createScopedWatcher(roots, opts, meaningfulOnly) {
    const validRoots = roots.filter((el) => el instanceof HTMLElement);
    if (!validRoots.length) return () => {};

    const queue = [];
    let rafId = null;

    const flush = () => {
      rafId = null;
      const batch = [];
      for (let i = 0; i < queue.length; i++) {
        const node = queue[i];
        if (!meaningfulOnly || isMeaningful(node)) batch.push(node);
        if (node.querySelectorAll) {
          const kids = node.querySelectorAll("*");
          for (let j = 0; j < kids.length; j++) {
            if (!meaningfulOnly || isMeaningful(kids[j])) batch.push(kids[j]);
          }
        }
      }
      queue.length = 0;
      runBatch(batch, opts);
    };

    const obs = new MutationObserver((mutations) => {
      for (let i = 0; i < mutations.length; i++) {
        const added = mutations[i].addedNodes;
        for (let j = 0; j < added.length; j++) {
          const n = added[j];
          if (n instanceof HTMLElement) queue.push(n);
        }
      }
      if (queue.length && !rafId) {
        rafId = requestAnimationFrame(flush);
      }
    });

    for (let i = 0; i < validRoots.length; i++) {
      obs.observe(validRoots[i], { childList: true, subtree: true });
    }

    return () => {
      obs.disconnect();
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      queue.length = 0;
    };
  }

  function resetEls(els) {
    for (let i = 0; i < els.length; i++) {
      const el = els[i];
      if (!(el instanceof HTMLElement)) continue;
      el.classList.remove("uda-go");
      delete el.dataset.uda;
      el.removeAttribute("data-uda-card");
    }
  }

  function parseAllArgs(a, b) {
    if (typeof a === "string" || a instanceof Element || Array.isArray(a) || a instanceof NodeList || a instanceof HTMLCollection) {
      return { selector: a, opts: b && typeof b === "object" ? b : {} };
    }
    const opts = a && typeof a === "object" ? a : {};
    return { selector: opts.selector ?? null, opts };
  }

  window.UDA = {
    types: ANIMATIONS.map((t) => t.replace(/^uda-/, "")),

    animate(target, opts = {}) {
      const root = opts.root instanceof Element ? opts.root : document;
      const els = collectTargets(target, root).filter((el) => el instanceof HTMLElement);
      runBatch(els, opts);
      const stopWatch = opts.watch ? createScopedWatcher(els, opts, false) : () => {};
      return {
        stopWatch,
        reset: () => { stopWatch(); resetEls(els); }
      };
    },

    animateAll(selectorOrOpts, maybeOpts) {
      const { selector, opts } = parseAllArgs(selectorOrOpts, maybeOpts);
      const roots = selector
        ? collectTargets(selector, document).filter((el) => el instanceof HTMLElement)
        : [document.body || document.documentElement].filter((el) => el instanceof HTMLElement);

      const matched = [];
      const seen = new Set();
      for (let i = 0; i < roots.length; i++) {
        const r = roots[i];
        if (isMeaningful(r) && !seen.has(r)) {
          seen.add(r);
          matched.push(r);
        }
        const kids = r.querySelectorAll("*");
        for (let j = 0; j < kids.length; j++) {
          const el = kids[j];
          if (!seen.has(el) && isMeaningful(el)) {
            seen.add(el);
            matched.push(el);
          }
        }
      }

      runBatch(matched, opts);

      const stopWatch = opts.watch ? createScopedWatcher(roots, opts, true) : () => {};
      return {
        stopWatch,
        reset: () => { stopWatch(); resetEls(matched); }
      };
    },

    reset(target) {
      const els = target ? collectTargets(target) : Array.from(document.querySelectorAll("[data-uda]"));
      resetEls(els);
    }
  };
})();

