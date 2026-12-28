/**
 * LilGUI - lil-gui compatible controller & folder panel built strictly on UILib + theme.css
 */
(function (global) {
  'use strict';

  const STYLE_ID = 'lil-gui-uilib-styles';

  const DEFAULT_CSS = `
    .lg-root, .lg-root *, .lg-root *::before, .lg-root *::after {
      box-sizing: border-box;
    }

    .lg-root {
      display: flex;
      flex-direction: column;
      width: 18rem;
      max-width: 100%;
      background: hsl(var(--card));
      color: hsl(var(--card-foreground));
      border: 1px solid hsl(var(--border));
      border-radius: var(--radius);
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 0.8rem;
      line-height: 1.35;
      overflow: hidden;
    }

    .lg-inline {
      width: 100%;
    }

    .lg-floating {
      position: fixed;
      z-index: 900;
      max-width: calc(100vw - 1.5rem);
      max-height: calc(100vh - 1.5rem);
      box-shadow: 0 10px 28px hsl(var(--foreground) / 0.14);
    }

    .lg-pos-top-right {
      top: 0.75rem;
      right: 0.75rem;
      bottom: auto;
      left: auto;
    }
    .lg-pos-top-left {
      top: 0.75rem;
      left: 0.75rem;
      bottom: auto;
      right: auto;
    }
    .lg-pos-bottom-right {
      bottom: 0.75rem;
      right: 0.75rem;
      top: auto;
      left: auto;
    }
    .lg-pos-bottom-left {
      bottom: 0.75rem;
      left: 0.75rem;
      top: auto;
      right: auto;
    }

    .lg-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.4rem;
      padding: 0.45rem 0.65rem;
      background: hsl(var(--muted) / 0.55);
      border-bottom: 1px solid hsl(var(--border));
      cursor: pointer;
      user-select: none;
    }

    .lg-floating > .lg-header {
      cursor: grab;
      touch-action: none;
    }
    .lg-floating > .lg-header:active {
      cursor: grabbing;
    }

    .lg-title-wrap {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      flex: 1 1 auto;
      min-width: 0;
    }

    .lg-caret {
      font-size: 0.7rem;
      font-weight: 700;
      color: hsl(var(--muted-foreground));
      flex-shrink: 0;
    }

    .lg-title {
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.02em;
      text-transform: uppercase;
      color: hsl(var(--foreground));
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .lg-body {
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      overflow-x: hidden;
      width: 100%;
    }

    .lg-closed > .lg-body {
      display: none;
    }

    .lg-controllers {
      display: flex;
      flex-direction: column;
      width: 100%;
    }

    .lg-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 0.35rem;
      padding: 0.42rem 0.6rem;
      border-bottom: 1px solid hsl(var(--border) / 0.65);
      background: hsl(var(--background));
      width: 100%;
    }

    .lg-row:last-child {
      border-bottom: none;
    }

    .lg-row-hidden {
      display: none;
    }

    .lg-row-disabled {
      opacity: 0.55;
      pointer-events: none;
    }

    .lg-widget {
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      align-items: center;
      width: 100%;
    }

    .lg-widget > * {
      width: 100%;
      min-width: 0;
    }

    .lg-btn-row {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 0.4rem;
      width: 100%;
    }

    .lg-folders {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      padding: 0.45rem;
      width: 100%;
    }

    .lg-folder {
      width: 100%;
      border: 1px solid hsl(var(--border));
      border-radius: var(--radius);
      background: hsl(var(--card));
      overflow: hidden;
    }

    .lg-folder > .lg-header {
      background: hsl(var(--muted) / 0.35);
      padding: 0.38rem 0.55rem;
    }

    .lg-folder > .lg-header .lg-title {
      text-transform: none;
      font-size: 0.76rem;
    }
  `;

  function ensureStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = DEFAULT_CSS;
    document.head.appendChild(style);
  }

  function resolveContainer(container) {
    if (!container) return null;
    if (typeof container === 'string') {
      return document.querySelector(container);
    }
    if (container instanceof Element) {
      return container;
    }
    return null;
  }

  function normalizeOptions(options) {
    if (!options) return null;
    if (Array.isArray(options)) {
      return options.map((opt) => {
        if (opt && typeof opt === 'object' && 'label' in opt && 'value' in opt) {
          return { label: String(opt.label), value: opt.value };
        }
        return { label: String(opt), value: opt };
      });
    }
    if (typeof options === 'object') {
      return Object.keys(options).map((key) => ({
        label: key,
        value: options[key]
      }));
    }
    return null;
  }

  function structuredCloneSafe(v) {
    try {
      return structuredClone(v);
    } catch (_) {
      return v;
    }
  }

  class LilController {
    constructor(parent, object, property, opts = {}) {
      this.parent = parent;
      this.root = parent && parent.root ? parent.root : null;
      this.gui = this.root;
      this.object = object;
      this.property = property;
      this._name = opts.name || property;
      this._min = typeof opts.min === 'number' ? opts.min : 0;
      this._max = typeof opts.max === 'number' ? opts.max : 100;
      this._step = typeof opts.step === 'number' ? opts.step : 1;
      this._options = normalizeOptions(opts.options);
      this._isColor = Boolean(opts.isColor);
      this._onChangeCallbacks = [];
      this._onFinishCallbacks = [];
      this._listening = false;
      this._disabled = false;
      this._hidden = false;
      this._syncing = false;
      this._interacting = false;
      this._lastObserved = this.getValue();
      this._lastRenderedSig = '';

      const initialVal = this._lastObserved;
      if (typeof initialVal === 'number' && !this._options && !this._isColor) {
        if (typeof opts.min !== 'number') {
          this._min = initialVal < 0 ? Math.floor(initialVal * 2) : 0;
        }
        if (typeof opts.max !== 'number') {
          const baseMax = Math.max(100, Math.abs(initialVal) * 2);
          this._max = initialVal > baseMax ? Math.ceil(initialVal * 1.5) : baseMax;
        }
        if (typeof opts.step !== 'number') {
          this._step = Number.isInteger(initialVal) ? 1 : 0.01;
        }
      }

      this._buildDOM();
    }

    getPath() {
      const parts = [];
      let cur = this.parent;
      while (cur && cur.parent) {
        parts.unshift(cur._title);
        cur = cur.parent;
      }
      parts.push(this.property);
      return parts.join(' > ');
    }

    getValue() {
      return this.object[this.property];
    }

    setValue(value) {
      this.object[this.property] = value;
      this._lastObserved = value;
      this.updateDisplay(true);
      this._emitChange(value);
      this._emitFinish(value);
      return this;
    }

    name(label) {
      this._name = String(label);
      this.updateDisplay(true);
      return this;
    }

    min(v) {
      this._min = Number(v);
      this.updateDisplay(true);
      return this;
    }

    max(v) {
      this._max = Number(v);
      this.updateDisplay(true);
      return this;
    }

    step(v) {
      this._step = Number(v);
      this.updateDisplay(true);
      return this;
    }

    options(opts) {
      this._options = normalizeOptions(opts);
      this.updateDisplay(true);
      return this;
    }

    onChange(cb) {
      if (typeof cb === 'function') this._onChangeCallbacks.push(cb);
      return this;
    }

    onFinishChange(cb) {
      if (typeof cb === 'function') this._onFinishCallbacks.push(cb);
      return this;
    }

    listen(flag = true) {
      this._listening = Boolean(flag);
      this._lastObserved = this.getValue();
      if (this._listening && this.root) {
        this.root._registerListener(this);
      } else if (!this._listening && this.root) {
        this.root._unregisterListener(this);
      }
      return this;
    }

    disable(flag = true) {
      this._disabled = Boolean(flag);
      if (this._rowEl) {
        this._rowEl.classList.toggle('lg-row-disabled', this._disabled);
      }
      this.updateDisplay(true);
      return this;
    }

    enable() {
      return this.disable(false);
    }

    hide() {
      this._hidden = true;
      if (this._rowEl) this._rowEl.classList.add('lg-row-hidden');
      this._notifyLayoutChange();
      return this;
    }

    show() {
      this._hidden = false;
      if (this._rowEl) this._rowEl.classList.remove('lg-row-hidden');
      this._notifyLayoutChange();
      return this;
    }

    reset() {
      if (this._initialValue !== undefined) {
        return this.setValue(this._initialValue);
      }
      return this;
    }

    destroy() {
      if (this.parent && Array.isArray(this.parent.controllers)) {
        const idx = this.parent.controllers.indexOf(this);
        if (idx !== -1) this.parent.controllers.splice(idx, 1);
      }
      if (this.root) {
        this.root._unregisterListener(this);
      }
      if (this._rowEl && this._rowEl.parentNode) {
        this._rowEl.parentNode.removeChild(this._rowEl);
      }
      this._notifyLayoutChange();
    }

    _notifyLayoutChange() {
      if (this.root && typeof this.root._syncBottomAnchor === 'function') {
        this.root._syncBottomAnchor();
      }
    }

    _hasFocusInside() {
      return Boolean(this._widgetEl && document.activeElement && this._widgetEl.contains(document.activeElement));
    }

    updateDisplay(force = false) {
      if (!force && (this._interacting || this._hasFocusInside())) return;
      this._renderWidget();
    }

    _emitChange(val) {
      for (const cb of this._onChangeCallbacks) {
        cb.call(this, val);
      }
    }

    _emitFinish(val) {
      for (const cb of this._onFinishCallbacks) {
        cb.call(this, val);
      }
    }

    _handleWidgetUpdate(val) {
      if (this._syncing) return;
      this.object[this.property] = val;
      this._lastObserved = val;
      this._emitChange(val);
      this._emitFinish(val);
    }

    _bindInteractionGuards() {
      if (!this._widgetEl) return;
      const start = () => { this._interacting = true; };
      const end = () => {
        if (!this._interacting) return;
        this._interacting = false;
        const cur = this.getValue();
        this._lastObserved = cur;
        this._emitFinish(cur);
      };
      this._widgetEl.addEventListener('pointerdown', start, true);
      this._widgetEl.addEventListener('mousedown', start, true);
      this._widgetEl.addEventListener('touchstart', start, { passive: true, capture: true });
      global.addEventListener('pointerup', end, true);
      global.addEventListener('mouseup', end, true);
      global.addEventListener('touchend', end, { passive: true, capture: true });
    }

    _buildDOM() {
      const val = this.getValue();
      this._initialValue = typeof val === 'function' ? val : structuredCloneSafe(val);

      this._rowEl = document.createElement('div');
      this._rowEl.className = 'lg-row';

      this._widgetEl = document.createElement('div');
      this._widgetEl.className = typeof val === 'function' ? 'lg-btn-row' : 'lg-widget';
      this._rowEl.appendChild(this._widgetEl);

      this._bindInteractionGuards();
      this.parent._controllersEl.appendChild(this._rowEl);
      this._renderWidget();
    }

    _renderWidget() {
      if (!this._widgetEl || !global.UILib) return;
      const UILib = global.UILib;
      const val = this.getValue();

      this._syncing = true;
      this._widgetEl.innerHTML = '';

      const common = {
        label: this._name,
        disabled: this._disabled
      };

      if (typeof val === 'function') {
        const slot = document.createElement('div');
        this._widgetEl.appendChild(slot);
        UILib.createButton(slot, {
          ...common,
          variant: 'outline',
          onClick: () => {
            if (this._disabled) return;
            const res = val.call(this.object);
            this._emitChange(res);
            this._emitFinish(res);
          }
        });
        this._syncing = false;
        return;
      }

      if (this._isColor) {
        const slot = document.createElement('div');
        this._widgetEl.appendChild(slot);
        UILib.createColorPicker(slot, {
          ...common,
          value: String(val || '#ffffff'),
          format: 'HEX',
          onChange: (nextVal) => this._handleWidgetUpdate(nextVal)
        });
        this._syncing = false;
        return;
      }

      if (this._options && this._options.length > 0 && typeof UILib.createSelect === 'function') {
        const slot = document.createElement('div');
        this._widgetEl.appendChild(slot);
        UILib.createSelect(slot, {
          ...common,
          options: this._options,
          value: val,
          onChange: (nextVal) => this._handleWidgetUpdate(nextVal)
        });
        this._syncing = false;
        return;
      }

      if (typeof val === 'boolean') {
        const slot = document.createElement('div');
        this._widgetEl.appendChild(slot);
        UILib.createSwitch(slot, {
          ...common,
          checked: Boolean(val),
          onChange: (nextVal) => this._handleWidgetUpdate(Boolean(nextVal))
        });
        this._syncing = false;
        return;
      }

      if (typeof val === 'number') {
        const slot = document.createElement('div');
        this._widgetEl.appendChild(slot);
        const min = Math.min(this._min, Number(val));
        const max = Math.max(this._max, Number(val));
        UILib.createSlider(slot, {
          ...common,
          min,
          max,
          step: this._step > 0 ? this._step : 1,
          value: Number(val),
          onChange: (nextVal) => this._handleWidgetUpdate(Number(nextVal))
        });
        this._syncing = false;
        return;
      }

      const slot = document.createElement('div');
      this._widgetEl.appendChild(slot);
      UILib.createInput(slot, {
        ...common,
        value: val === undefined || val === null ? '' : String(val),
        onChange: (nextVal) => this._handleWidgetUpdate(nextVal)
      });
      this._syncing = false;
    }
  }

  class LilFolder {
    constructor(title, parent, root, opts = {}) {
      this._title = String(title || 'Folder');
      this.parent = parent;
      this.root = root || (parent ? parent.root : null);
      this.gui = this.root;
      this.controllers = [];
      this.folders = [];
      this.children = [];
      this._closed = Boolean(opts.closed);
      this._buildDOM();
    }

    _buildDOM() {
      this.domElement = document.createElement('div');
      this.domElement.className = this._closed ? 'lg-folder lg-closed' : 'lg-folder';

      this._headerEl = document.createElement('div');
      this._headerEl.className = 'lg-header';

      const left = document.createElement('div');
      left.className = 'lg-title-wrap';

      this._caretEl = document.createElement('span');
      this._caretEl.className = 'lg-caret';
      this._caretEl.textContent = this._closed ? '▸' : '▾';

      this._titleEl = document.createElement('span');
      this._titleEl.className = 'lg-title';
      this._titleEl.textContent = this._title;

      left.append(this._caretEl, this._titleEl);
      this._headerEl.appendChild(left);

      this._headerEl.addEventListener('click', () => {
        if (this._closed) this.open();
        else this.close();
      });

      this._bodyEl = document.createElement('div');
      this._bodyEl.className = 'lg-body';

      this._controllersEl = document.createElement('div');
      this._controllersEl.className = 'lg-controllers';

      this._foldersEl = document.createElement('div');
      this._foldersEl.className = 'lg-folders';

      this._bodyEl.append(this._controllersEl, this._foldersEl);
      this.domElement.append(this._headerEl, this._bodyEl);

      if (this.parent && this.parent._foldersEl) {
        this.parent._foldersEl.appendChild(this.domElement);
      }
    }

    title(text) {
      this._title = String(text);
      if (this._titleEl) this._titleEl.textContent = this._title;
      return this;
    }

    open() {
      this._closed = false;
      this.domElement.classList.remove('lg-closed');
      if (this._caretEl) this._caretEl.textContent = '▾';
      if (this.root && typeof this.root._syncBottomAnchor === 'function') {
        this.root._syncBottomAnchor();
      }
      return this;
    }

    close() {
      this._closed = true;
      this.domElement.classList.add('lg-closed');
      if (this._caretEl) this._caretEl.textContent = '▸';
      if (this.root && typeof this.root._syncBottomAnchor === 'function') {
        this.root._syncBottomAnchor();
      }
      return this;
    }

    openClose(flag) {
      return flag ? this.open() : this.close();
    }

    add(object, property, minOrOpts, max, step) {
      const opts = {};
      if (Array.isArray(minOrOpts) || (minOrOpts && typeof minOrOpts === 'object')) {
        opts.options = minOrOpts;
      } else {
        if (typeof minOrOpts === 'number') opts.min = minOrOpts;
        if (typeof max === 'number') opts.max = max;
        if (typeof step === 'number') opts.step = step;
      }
      const ctrl = new LilController(this, object, property, opts);
      this.controllers.push(ctrl);
      this.children.push(ctrl);
      return ctrl;
    }

    addColor(object, property) {
      const ctrl = new LilController(this, object, property, { isColor: true });
      this.controllers.push(ctrl);
      this.children.push(ctrl);
      return ctrl;
    }

    addFolder(title, opts = {}) {
      const folder = new LilFolder(title, this, this.root, opts);
      this.folders.push(folder);
      this.children.push(folder);
      return folder;
    }

    controllersRecursive() {
      let list = [...this.controllers];
      for (const f of this.folders) {
        list = list.concat(f.controllersRecursive());
      }
      return list;
    }

    foldersRecursive() {
      let list = [...this.folders];
      for (const f of this.folders) {
        list = list.concat(f.foldersRecursive());
      }
      return list;
    }

    reset() {
      for (const c of this.controllersRecursive()) {
        c.reset();
      }
      return this;
    }

    save(recurse = true) {
      const data = {};
      const list = recurse ? this.controllersRecursive() : this.controllers;
      for (const ctrl of list) {
        if (typeof ctrl.getValue() === 'function') continue;
        data[ctrl.getPath()] = ctrl.getValue();
      }
      return data;
    }

    load(data = {}, recurse = true) {
      if (!data || typeof data !== 'object') return this;
      const list = recurse ? this.controllersRecursive() : this.controllers;
      for (const ctrl of list) {
        const pathKey = ctrl.getPath();
        if (Object.prototype.hasOwnProperty.call(data, pathKey)) {
          ctrl.setValue(data[pathKey]);
        } else if (Object.prototype.hasOwnProperty.call(data, ctrl.property)) {
          ctrl.setValue(data[ctrl.property]);
        }
      }
      return this;
    }

    destroy() {
      for (const c of [...this.controllers]) c.destroy();
      for (const f of [...this.folders]) f.destroy();
      this.children = [];
      if (this.parent && Array.isArray(this.parent.folders)) {
        const idx = this.parent.folders.indexOf(this);
        if (idx !== -1) this.parent.folders.splice(idx, 1);
      }
      if (this.domElement && this.domElement.parentNode) {
        this.domElement.parentNode.removeChild(this.domElement);
      }
    }
  }

  class LilGUI extends LilFolder {
    constructor(options = {}) {
      ensureStyles();
      const opts = {
        title: 'Controls',
        container: null,
        position: 'top-right',
        autoPlace: true,
        closeFolders: false,
        width: null,
        ...options
      };
      super(opts.title, null, null, { closed: Boolean(opts.closed) });
      this.root = this;
      this.gui = this;
      this._opts = opts;
      this._listeners = new Set();
      this._rafId = null;
      this._manuallyDragged = false;

      this._applyPlacement();
      if (opts.width) {
        this.domElement.style.width = typeof opts.width === 'number' ? `${opts.width}px` : String(opts.width);
      }
      this._enableDragIfFloating();
      this._startListenLoop();
    }

    _isBottomPosition() {
      const pos = this._opts.position || 'top-right';
      return pos === 'bottom-right' || pos === 'bottom-left';
    }

    _syncBottomAnchor() {
      if (!this._isFloating || this._manuallyDragged) return;
      if (this._isBottomPosition()) {
        this.domElement.style.top = 'auto';
        this.domElement.style.bottom = '0.75rem';
      }
    }

    _applyPlacement() {
      const target = resolveContainer(this._opts.container);
      this.domElement.className = 'lg-root';
      if (this._closed) this.domElement.classList.add('lg-closed');

      if (target) {
        this._isFloating = false;
        this._manuallyDragged = false;
        this.domElement.classList.add('lg-inline');
        this.domElement.style.left = '';
        this.domElement.style.top = '';
        this.domElement.style.right = '';
        this.domElement.style.bottom = '';
        target.appendChild(this.domElement);
      } else if (this._opts.autoPlace !== false) {
        this._isFloating = true;
        this._manuallyDragged = false;
        const pos = this._opts.position || 'top-right';
        this.domElement.style.left = '';
        this.domElement.style.top = '';
        this.domElement.style.right = '';
        this.domElement.style.bottom = '';
        this.domElement.classList.add('lg-floating', `lg-pos-${pos}`);
        document.body.appendChild(this.domElement);
        this._syncBottomAnchor();
      }
    }

    setPlacement(options = {}) {
      if ('container' in options) this._opts.container = options.container;
      if ('position' in options) this._opts.position = options.position;
      if ('autoPlace' in options) this._opts.autoPlace = options.autoPlace;
      if (this.domElement.parentNode) {
        this.domElement.parentNode.removeChild(this.domElement);
      }
      this._applyPlacement();
      return this;
    }

    _enableDragIfFloating() {
      let dragging = false;
      let moved = false;
      let startX = 0;
      let startY = 0;
      let origLeft = 0;
      let origTop = 0;

      const onDown = (clientX, clientY) => {
        if (!this._isFloating) return;
        const rect = this.domElement.getBoundingClientRect();
        dragging = true;
        moved = false;
        startX = clientX;
        startY = clientY;
        origLeft = rect.left;
        origTop = rect.top;
      };

      const onMove = (clientX, clientY) => {
        if (!dragging) return;
        const dx = clientX - startX;
        const dy = clientY - startY;
        if (!moved && Math.abs(dx) < 3 && Math.abs(dy) < 3) return;
        moved = true;
        this._manuallyDragged = true;
        this.domElement.classList.remove('lg-pos-top-right', 'lg-pos-top-left', 'lg-pos-bottom-right', 'lg-pos-bottom-left');
        this.domElement.style.right = 'auto';
        this.domElement.style.bottom = 'auto';
        const nextLeft = Math.max(8, origLeft + dx);
        const nextTop = Math.max(8, origTop + dy);
        this.domElement.style.left = `${nextLeft}px`;
        this.domElement.style.top = `${nextTop}px`;
      };

      const onUp = () => {
        dragging = false;
      };

      this._headerEl.addEventListener('mousedown', (e) => onDown(e.clientX, e.clientY));
      this._headerEl.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches[0]) {
          onDown(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: true });

      global.addEventListener('mousemove', (e) => onMove(e.clientX, e.clientY));
      global.addEventListener('touchmove', (e) => {
        if (!dragging || !e.touches || !e.touches[0]) return;
        onMove(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });

      global.addEventListener('mouseup', onUp);
      global.addEventListener('touchend', onUp, { passive: true });
      global.addEventListener('touchcancel', onUp, { passive: true });
    }

    _registerListener(ctrl) {
      this._listeners.add(ctrl);
    }

    _unregisterListener(ctrl) {
      this._listeners.delete(ctrl);
    }

    _startListenLoop() {
      const tick = () => {
        for (const ctrl of this._listeners) {
          if (ctrl._interacting || ctrl._hasFocusInside()) continue;
          const current = ctrl.getValue();
          if (current !== ctrl._lastObserved) {
            ctrl._lastObserved = current;
            ctrl.updateDisplay();
          }
        }
        this._rafId = global.requestAnimationFrame(tick);
      };
      this._rafId = global.requestAnimationFrame(tick);
    }

    addFolder(title, opts = {}) {
      return super.addFolder(title, {
        closed: this._opts.closeFolders,
        ...opts
      });
    }

    destroy() {
      if (this._rafId) {
        global.cancelAnimationFrame(this._rafId);
      }
      this._listeners.clear();
      super.destroy();
    }
  }

  global.LilGUI = LilGUI;
})(window);

