(() => {
  const STYLE_ID = 'iconlib-anim-style';
  const ANIMATION_MODES = ["Auto", "Spin",
    "Pulse", "Float", "Bounce", "Draw", "Wave",
    "Sweep", "Ripple", "Pop", "Flash", "Trace",
    "Swing", "Blink", "Thump", "Float", "Skew",
  ].map(n => ({ label: n, value: n.toLowerCase() }));
  function ensureAnimStyle() {
    if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      @keyframes ilSpin { to { transform: rotate(360deg); } }
      @keyframes ilPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.16); } }
      @keyframes ilFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
      @keyframes ilBounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(3px); } }
      @keyframes ilDraw { 0% { stroke-dashoffset: var(--dash-len, 64); opacity: 0.35; } 65% { stroke-dashoffset: 0; opacity: 1; } 100% { stroke-dashoffset: 0; opacity: 1; } }
      @keyframes ilWave { 0%, 100% { opacity: 0.32; transform: scale(0.95); } 50% { opacity: 1; transform: scale(1.04); } }
      @keyframes ilSweep { 0% { stroke-dashoffset: var(--dash-len, 64); opacity: 0.4; } 50% { stroke-dashoffset: 0; opacity: 1; } 100% { stroke-dashoffset: calc(var(--dash-len, 64) * -1); opacity: 0.4; } }
      @keyframes ilRipple { 0% { transform: scale(0.9); opacity: 0.25; } 60% { transform: scale(1.08); opacity: 1; } 100% { transform: scale(1); opacity: 0.85; } }
      @keyframes ilPop { 0% { transform: scale(0.75); opacity: 0.3; } 65% { transform: scale(1.12); opacity: 1; } 100% { transform: scale(1); opacity: 1; } }
      @keyframes ilFlash { 0%, 100% { opacity: 1; } 45% { opacity: 0.2; } }
      @keyframes ilTrace { 0% { stroke-dashoffset: var(--dash-len, 64); } 100% { stroke-dashoffset: calc(var(--dash-len, 64) * -1); } }
      @keyframes ilSwing { 0%, 100% { transform: rotate(0deg); } 25% { transform: rotate(14deg); } 75% { transform: rotate(-14deg); } }
      @keyframes ilBlink { 0%, 42%, 100% { opacity: 1; } 21%, 63% { opacity: 0.12; } }
      @keyframes ilThump { 0%, 100% { transform: scale(1); } 15% { transform: scale(1.2); } 30% { transform: scale(0.96); } 45% { transform: scale(1.12); } }
      @keyframes ilFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
      @keyframes ilSkew { 0%, 100% { transform: skewX(0deg); } 50% { transform: skewX(-16deg); } }

      .il-anim-trace { stroke-dasharray: calc(var(--dash-len, 64) * 0.35) calc(var(--dash-len, 64) * 0.65); stroke-dashoffset: var(--dash-len, 64); transform-box: fill-box; transform-origin: center; animation: ilTrace var(--il-dur, 1.4s) linear var(--il-iter, infinite); animation-delay: var(--il-delay, 0s); }
      .il-anim-swing { transform-box: fill-box; transform-origin: top center; animation: ilSwing var(--il-dur, 1.2s) ease-in-out var(--il-iter, infinite); animation-delay: var(--il-delay, 0s); }
      .il-anim-blink { transform-box: fill-box; transform-origin: center; animation: ilBlink var(--il-dur, 1.1s) steps(1, end) var(--il-iter, infinite); animation-delay: var(--il-delay, 0s); }
      .il-anim-thump { transform-box: fill-box; transform-origin: center; animation: ilThump var(--il-dur, 1.1s) ease-in-out var(--il-iter, infinite); animation-delay: var(--il-delay, 0s); }
      .il-anim-float { transform-box: fill-box; transform-origin: center; animation: ilFloat var(--il-dur, 1.5s) ease-in-out var(--il-iter, infinite); animation-delay: var(--il-delay, 0s); }
      .il-anim-skew { transform-box: fill-box; transform-origin: center; animation: ilSkew var(--il-dur, 1.3s) ease-in-out var(--il-iter, infinite); animation-delay: var(--il-delay, 0s); }      
      .il-anim-sweep { stroke-dasharray: var(--dash-len, 64); stroke-dashoffset: var(--dash-len, 64); transform-box: fill-box; transform-origin: center; animation: ilSweep var(--il-dur, 1.6s) ease-in-out var(--il-iter, infinite); animation-delay: var(--il-delay, 0s); }
      .il-anim-ripple { transform-box: fill-box; transform-origin: center; animation: ilRipple var(--il-dur, 1.4s) ease-out var(--il-iter, infinite); animation-delay: var(--il-delay, 0s); }
      .il-anim-pop { transform-box: fill-box; transform-origin: center; animation: ilPop var(--il-dur, 1s) ease-out var(--il-iter, infinite); animation-delay: var(--il-delay, 0s); }
      .il-anim-flash { transform-box: fill-box; transform-origin: center; animation: ilFlash var(--il-dur, 1.1s) ease-in-out var(--il-iter, infinite); animation-delay: var(--il-delay, 0s); }
      .il-anim-spin { transform-box: fill-box; transform-origin: center; animation: ilSpin var(--il-dur, 1.2s) linear var(--il-iter, infinite); }
      .il-anim-pulse { transform-box: fill-box; transform-origin: center; animation: ilPulse var(--il-dur, 0.9s) ease-in-out var(--il-iter, infinite); }
      .il-anim-float { transform-box: fill-box; transform-origin: center; animation: ilFloat var(--il-dur, 1.4s) ease-in-out var(--il-iter, infinite); }
      .il-anim-bounce { transform-box: fill-box; transform-origin: center; animation: ilBounce var(--il-dur, 0.8s) ease-in-out var(--il-iter, infinite); }
      .il-anim-draw { stroke-dasharray: var(--dash-len, 64); stroke-dashoffset: var(--dash-len, 64); transform-box: fill-box; transform-origin: center; animation: ilDraw var(--il-dur, 1.6s) ease-in-out var(--il-iter, infinite); animation-delay: var(--il-delay, 0s); }
      .il-anim-wave { transform-box: fill-box; transform-origin: center; animation: ilWave var(--il-dur, 1.4s) ease-in-out var(--il-iter, infinite); animation-delay: var(--il-delay, 0s); }
      .il-hover-wrap { display: inline-flex; align-items: center; justify-content: center; }
      .il-hover-wrap:not(:hover) [class*="il-anim-"] { animation-play-state: paused; }
    `;
    document.head.appendChild(style);
  }
  function getShapeLen(el) {
    if (typeof el.getTotalLength === 'function') {
      try {
        const n = el.getTotalLength();
        if (Number.isFinite(n) && n > 0) return Math.ceil(n);
      } catch (_) { }
    }
    const tag = el.tagName.toLowerCase();
    if (tag === 'circle') return Math.ceil(2 * Math.PI * (parseFloat(el.getAttribute('r')) || 6));
    if (tag === 'rect') return Math.ceil(2 * ((parseFloat(el.getAttribute('width')) || 10) + (parseFloat(el.getAttribute('height')) || 10)));
    if (tag === 'line') {
      return Math.ceil(Math.hypot(
        (parseFloat(el.getAttribute('x2')) || 0) - (parseFloat(el.getAttribute('x1')) || 0),
        (parseFloat(el.getAttribute('y2')) || 0) - (parseFloat(el.getAttribute('y1')) || 0)
      )) || 24;
    }
    return 64;
  }
  function animateIcon(svgInput, opts = {}) {
    if (typeof document === 'undefined') return String(svgInput || '');
    ensureAnimStyle();

    const {
      mode = 'auto',
      duration = 1.4,
      stagger = 0.14,
      iterations = 'infinite',
      hoverOnly = false,
      size = null,
      strokeWidth = null,
      color = '',
    } = opts;

    const host = document.createElement('div');
    if (typeof svgInput === 'string') host.innerHTML = svgInput.trim();
    else if (svgInput instanceof Element) host.appendChild(svgInput.cloneNode(true));

    const svg = host.querySelector('svg');
    if (!svg) return typeof svgInput === 'string' ? svgInput : '';

    if (size) { svg.setAttribute('width', String(size)); svg.setAttribute('height', String(size)); }
    if (strokeWidth) svg.setAttribute('stroke-width', String(strokeWidth));
    if (color) svg.style.color = color;

    svg.style.setProperty('--il-dur', typeof duration === 'number' ? `${duration}s` : String(duration || '1.4s'));
    svg.style.setProperty('--il-iter', String(iterations));

    const shapes = Array.from(svg.querySelectorAll('path, circle, ellipse, rect, polygon, polyline, line'));
    shapes.forEach((el, i) => {
      const m = mode === 'auto' ? (shapes.length >= 3 && i > 0 ? 'wave' : 'draw') : mode;
      el.classList.add(`il-anim-${m}`);
      el.style.setProperty('--il-delay', `${(i * Number(stagger || 0)).toFixed(2)}s`);
      if (m === 'draw' || m === 'sweep') el.style.setProperty('--dash-len', String(getShapeLen(el)));
    });

    if (hoverOnly) {
      const wrap = document.createElement('span');
      wrap.className = 'il-hover-wrap';
      wrap.appendChild(svg);
      return wrap.outerHTML;
    }
    return host.innerHTML;
  }
  if (typeof window !== 'undefined') {
    window.animateIcon = animateIcon;
    window.ANIMATION_MODES = ANIMATION_MODES;
    if (window.IconLib && typeof window.IconLib === 'object') {
      window.IconLib.animateIcon = animateIcon;
      window.IconLib.modes = ANIMATION_MODES;
    }
  }
})();