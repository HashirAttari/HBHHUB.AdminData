/**
 * Store — Universal Reactive localStorage System (Vanilla JS)
 * Syncs: Store API, Proxy state, raw localStorage calls, other tabs, & DevTools edits.
 */
const Store = (() => {
  const listeners = new Map();     // key | '*' -> Set<fn>
  const cache = new Map();         // key -> last raw string | null
  const proxyCache = new WeakMap();// object -> Proxy
  let timer = null;
  let internalWrite = false;
  let batchDepth = 0;
  const queuedKeys = new Set();

  // --- Helpers ---
  const parse = (raw) => {
    if (raw === null || raw === undefined) return null;
    try { return JSON.parse(raw); } catch { return raw; }
  };

  const serialize = (val) => {
    if (val === undefined || val === null) return null;
    return typeof val === 'string' ? val : JSON.stringify(val);
  };

  const isObj = (v) => v !== null && typeof v === 'object';

  // --- Notification Engine ---
  const flush = (key, raw) => {
    const prevRaw = cache.get(key);
    if (prevRaw === raw && cache.has(key)) return;
    cache.set(key, raw);

    const val = parse(raw);
    const oldVal = parse(prevRaw);

    listeners.get(key)?.forEach((fn) => fn(val, oldVal, key));
    listeners.get('*')?.forEach((fn) => fn(val, oldVal, key));
  };

  const notify = (key, raw) => {
    if (!listeners.has(key) && !listeners.has('*')) {
      cache.set(key, raw);
      return;
    }
    if (batchDepth > 0) {
      queuedKeys.add(key);
      return;
    }
    flush(key, raw);
  };

  // --- Deep Reactive Proxy ---
  const createDeepProxy = (rootKey, target) => {
    if (!isObj(target)) return target;
    if (proxyCache.has(target)) return proxyCache.get(target);

    const persist = () => {
      const raw = serialize(rootObjectRef);
      writeRaw(rootKey, raw);
    };

    const rootObjectRef = target;

    const wrap = (obj) => {
      if (!isObj(obj)) return obj;
      if (proxyCache.has(obj)) return proxyCache.get(obj);

      const proxy = new Proxy(obj, {
        get(t, prop, receiver) {
          const val = Reflect.get(t, prop, receiver);
          return isObj(val) ? wrap(val) : val;
        },
        set(t, prop, val, receiver) {
          const ok = Reflect.set(t, prop, val, receiver);
          if (ok) persist();
          return ok;
        },
        deleteProperty(t, prop) {
          const ok = Reflect.deleteProperty(t, prop);
          if (ok) persist();
          return ok;
        }
      });

      proxyCache.set(obj, proxy);
      return proxy;
    };

    return wrap(target);
  };

  // --- Layer 1: Intercept Same-Tab Native Calls ---
  const nativeSet = Storage.prototype.setItem;
  const nativeRemove = Storage.prototype.removeItem;
  const nativeClear = Storage.prototype.clear;

  const writeRaw = (key, raw) => {
    internalWrite = true;
    try {
      if (raw === null) nativeRemove.call(localStorage, key);
      else nativeSet.call(localStorage, key, raw);
    } finally {
      internalWrite = false;
    }
    notify(key, raw);
  };

  Storage.prototype.setItem = function (k, v) {
    nativeSet.call(this, k, v);
    if (this === localStorage && !internalWrite) notify(String(k), String(v));
  };

  Storage.prototype.removeItem = function (k) {
    nativeRemove.call(this, k);
    if (this === localStorage && !internalWrite) notify(String(k), null);
  };

  Storage.prototype.clear = function () {
    const keys = new Set([...cache.keys(), ...listeners.keys()]);
    keys.delete('*');
    nativeClear.call(this);
    if (this === localStorage && !internalWrite) {
      keys.forEach((k) => notify(k, null));
    }
  };

  // --- Layer 2: Cross-Tab Instant Sync ---
  window.addEventListener('storage', (e) => {
    if (e.storageArea !== localStorage) return;
    if (e.key === null) {
      const keys = new Set([...cache.keys(), ...listeners.keys()]);
      keys.delete('*');
      keys.forEach((k) => notify(k, null));
    } else {
      notify(e.key, e.newValue);
    }
  });

  // --- Layer 3: DevTools Manual Edits & Direct Property Writes ---
  const syncManual = () => {
    const keysToCheck = new Set(listeners.keys());
    keysToCheck.delete('*');

    // If wildcard listener exists, scan all localStorage keys
    if (listeners.has('*')) {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k !== null) keysToCheck.add(k);
      }
      for (const k of cache.keys()) keysToCheck.add(k);
    }

    keysToCheck.forEach((k) => {
      const curr = localStorage.getItem(k);
      if (cache.get(k) !== curr) notify(k, curr);
    });
  };

  const manageTimer = () => {
    const hasActive = listeners.size > 0;
    if (hasActive && !timer) {
      timer = setInterval(() => {
        if (!document.hidden) syncManual();
      }, 300);
    } else if (!hasActive && timer) {
      clearInterval(timer);
      timer = null;
    }
  };

  window.addEventListener('focus', syncManual);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) syncManual();
  });

  // --- Dot-Path Helpers (e.g. "settings.theme") ---
  const splitPath = (path) => {
    const parts = path.split('.');
    return { root: parts[0], rest: parts.slice(1) };
  };

  const getByPath = (obj, parts) => {
    let cur = obj;
    for (const p of parts) {
      if (cur == null || typeof cur !== 'object') return undefined;
      cur = cur[p];
    }
    return cur;
  };

  const setByPath = (obj, parts, val) => {
    const base = isObj(obj) ? structuredClone(obj) : {};
    let cur = base;
    for (let i = 0; i < parts.length - 1; i++) {
      const p = parts[i];
      if (!isObj(cur[p])) cur[p] = {};
      cur = cur[p];
    }
    cur[parts[parts.length - 1]] = val;
    return base;
  };

  // --- Reactive Root Proxy: Store.state.<key> ---
  const state = new Proxy({}, {
    get(_, key) {
      if (typeof key !== 'string') return undefined;
      const val = api.get(key);
      return isObj(val) ? createDeepProxy(key, val) : val;
    },
    set(_, key, val) {
      api.set(String(key), val);
      return true;
    },
    deleteProperty(_, key) {
      api.remove(String(key));
      return true;
    }
  });

  // --- Public API ---
  const api = {
    state,

    get(path, fallback = null) {
      const { root, rest } = splitPath(path);
      const raw = localStorage.getItem(root);
      if (raw === null) return fallback;
      const parsed = parse(raw);
      if (rest.length === 0) return parsed;
      const nested = getByPath(parsed, rest);
      return nested === undefined ? fallback : nested;
    },

    set(path, val) {
      const { root, rest } = splitPath(path);
      if (rest.length === 0) {
        writeRaw(root, serialize(val));
      } else {
        const updated = setByPath(api.get(root, {}), rest, val);
        writeRaw(root, serialize(updated));
      }
    },

    update(key, updaterFn, fallback = {}) {
      const current = api.get(key, fallback);
      const next = updaterFn(isObj(current) ? structuredClone(current) : current);
      api.set(key, next);
      return next;
    },

    remove(key) {
      writeRaw(key, null);
    },

    clear() {
      localStorage.clear();
    },

    /** Batch multiple writes so listeners fire once per key */
    batch(fn) {
      batchDepth++;
      try {
        fn();
      } finally {
        batchDepth--;
        if (batchDepth === 0) {
          const keys = [...queuedKeys];
          queuedKeys.clear();
          keys.forEach((k) => flush(k, localStorage.getItem(k)));
        }
      }
    },

    /** Subscribe to a key, dot-path ("settings.theme"), or "*" for all keys */
    on(path, fn, { immediate = true } = {}) {
      const { root, rest } = splitPath(path);
      const hasSubPath = rest.length > 0 && path !== '*';

      let lastSubVal = hasSubPath ? JSON.stringify(api.get(path)) : null;

      const wrapped = hasSubPath
        ? (val, oldVal, key) => {
            const nextSub = getByPath(val, rest);
            const prevSub = getByPath(oldVal, rest);
            const nextStr = JSON.stringify(nextSub);
            if (nextStr === lastSubVal) return;
            lastSubVal = nextStr;
            fn(nextSub ?? null, prevSub ?? null, path);
          }
        : fn;

      const listenKey = path === '*' ? '*' : root;
      if (!listeners.has(listenKey)) {
        listeners.set(listenKey, new Set());
        if (listenKey !== '*') cache.set(listenKey, localStorage.getItem(listenKey));
      }
      listeners.get(listenKey).add(wrapped);
      manageTimer();

      if (immediate) {
        fn(path === '*' ? null : api.get(path), null, path);
      }

      return () => {
        const set = listeners.get(listenKey);
        set?.delete(wrapped);
        if (set?.size === 0) {
          listeners.delete(listenKey);
          if (listenKey !== '*') cache.delete(listenKey);
          manageTimer();
        }
      };
    },

    /**
     * Two-way bind ANY custom control or component
     * Returns an unsubscribe function.
     */
    bindControl(path, { get, set, subscribe }) {
      let syncing = false;

      const stopStore = api.on(path, (val) => {
        if (syncing) return;
        syncing = true;
        try { set(val); } finally { syncing = false; }
      });

      const stopControl = subscribe?.(() => {
        if (syncing) return;
        syncing = true;
        try { api.set(path, get()); } finally { syncing = false; }
      });

      return () => {
        stopStore();
        stopControl?.();
      };
    },

    /**
     * Two-way bind standard DOM elements with [data-ls="key"] or [data-ls="settings.theme"]
     */
    bindDOM(root = document) {
      const cleanups = [];

      root.querySelectorAll('[data-ls]').forEach((el) => {
        const path = el.dataset.ls;
        const isCheckbox = el.type === 'checkbox';
        const isRadio = el.type === 'radio';
        const isInput = el.matches('input, textarea, select');

        if (isInput) {
          const stop = api.bindControl(path, {
            get: () => {
              if (isCheckbox) return el.checked;
              if (isRadio) return el.value;
              return el.value;
            },
            set: (val) => {
              if (isCheckbox) el.checked = Boolean(val);
              else if (isRadio) el.checked = el.value === String(val ?? '');
              else {
                const str = val ?? '';
                if (el.value !== String(str)) el.value = str;
              }
            },
            subscribe: (onChange) => {
              const evt = isCheckbox || isRadio || el.tagName === 'SELECT' ? 'change' : 'input';
              const handler = () => {
                if (isRadio && !el.checked) return;
                onChange();
              };
              el.addEventListener(evt, handler);
              return () => el.removeEventListener(evt, handler);
            }
          });
          cleanups.push(stop);
        } else {
          const stop = api.on(path, (val) => {
            el.textContent = val == null ? '' : (isObj(val) ? JSON.stringify(val) : String(val));
          });
          cleanups.push(stop);
        }
      });

      return () => cleanups.forEach((fn) => fn());
    },

    /** Force manual sync right now */
    sync: syncManual
  };

  return api;
})();
function createStorage(key, initialValue, onChange) {
  const read = () => {
    const raw = Store.get(key, undefined);
    return raw === undefined || raw === null ? initialValue : raw;
  };

  let value = read();
  let isLoaded = true;

  const setValue = (next) => {
    const prev = read();
    const resolved = typeof next === 'function' ? next(prev) : next;
    value = resolved;
    Store.set(key, resolved);
    onChange?.(value, isLoaded);
  };

  const removeStorage = () => {
    value = initialValue;
    Store.remove(key);
    onChange?.(value, isLoaded);
  };

  const stop = Store.on(key, (val) => {
    value = val === undefined || val === null ? initialValue : val;
    onChange?.(value, isLoaded);
  }, { immediate: false });

  return {
    get value() { return value; },
    get isLoaded() { return isLoaded; },
    set: setValue,
    remove: removeStorage,
    destroy: stop
  };
};