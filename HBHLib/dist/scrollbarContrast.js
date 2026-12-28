(function (selector = '.IWScrollbar, .IWScrollbarAll, .IWScrollbarAll *') {
  function isTransparent(color) {
    if (!color || color === 'transparent') return true;
    const match = color.match(/rgba?\(([^)]+)\)/);
    if (!match) return false;
    const values = match[1].replace(/\//g, ' ').split(/[\s,]+/).filter(Boolean);
    return values.length >= 4 && Number(values[3]) === 0;
  }; function getBackground(element) {
    let current = element;
    while (current && current !== document.documentElement) {
      const bg = getComputedStyle(current).backgroundColor;
      if (!isTransparent(bg)) { return bg; }
      current = current.parentElement;
    }
    return getComputedStyle(document.documentElement).backgroundColor;
  }; function getContrast_grayscale(background) {
    const match = background.match(/[\d.]+/g);
    if (!match || match.length < 3) { return 'rgb(128, 128, 128)'; }
    const [r, g, b] = match.slice(0, 3).map(Number).map(value => {
      value /= 255;
      return value <= 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
    });
    const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const value = Math.round(255 * (1 - luminance));
    return `rgb(${value}, ${value}, ${value})`;
  }; function getContrast(background) {
    const match = background.match(/[\d.]+/g);
    if (!match || match.length < 3) return 'hsl(220 80% 60%)';
    const [r, g, b] = match.slice(0, 3).map(Number);
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const delta = max - min;
    let h = 0;
    let s = 0;
    let l = (max + min) / 510;
    if (delta !== 0) {
      s = delta / (255 - Math.abs(max + min - 255));
      switch (max) {
        case r: h = ((g - b) / delta + (g < b ? 6 : 0)) * 60; break;
        case g: h = ((b - r) / delta + 2) * 60; break;
        case b: h = ((r - g) / delta + 4) * 60; break;
      }
    }
    h = (h + 180) % 360;
    s = Math.max(65, s * 100);
    l = l > 0.5 ? 32 : 72;
    return `hsl(${h} ${s}% ${l}%)`;
  }; function initScrollbarContrast() {
    let frame = null;
    let destroyed = false;
    const processed = new WeakMap();
    function update() {
      if (destroyed) return;
      document.querySelectorAll(selector).forEach(element => {
        const bg = getBackground(element);
        if (processed.get(element) === bg) return;
        processed.set(element, bg);
        element.style.setProperty('--scrollbar-contrast', getContrast(bg));
      });
    }
    function scheduleUpdate() {
      if (frame !== null) return;
      frame = requestAnimationFrame(() => { frame = null; update(); });
    }
    update();
    const observer = new MutationObserver(scheduleUpdate);
    observer.observe(document.documentElement, {
      subtree: true, childList: true, attributes: true,
      attributeFilter: ['class', 'style']
    });
    return function cleanup() {
      destroyed = true;
      observer.disconnect();
      if (frame !== null) { cancelAnimationFrame(frame); frame = null; }
    };
  };
  if (typeof window !== 'undefined') { window.initScrollbarContrast = initScrollbarContrast; }
})();