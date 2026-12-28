(() => {
  const UI = window.UILib = window.UILib || {};
  const TYPES = [
    { label: 'Text', value: 'string' },
    { label: 'Number', value: 'number' },
    { label: 'Boolean', value: 'boolean' },
    { label: 'Array', value: 'array' },
    { label: 'Object', value: 'object' }
  ];

  const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
  const inferType = v => Array.isArray(v) ? 'array' : isObj(v) ? 'object' : typeof v === 'boolean' ? 'boolean' : typeof v === 'number' && !Number.isNaN(v) ? 'number' : 'string';
  const defVal = t => t === 'number' ? 0 : t === 'boolean' ? false : t === 'array' ? [] : t === 'object' ? {} : '';
  const coerce = (v, t) => t === 'number' ? (Number.isFinite(Number(v)) ? Number(v) : 0) : t === 'boolean' ? Boolean(v) : t === 'array' ? (Array.isArray(v) ? v.map(String) : v != null && v !== '' ? [String(v)] : []) : t === 'object' ? (isObj(v) ? v : {}) : (v == null ? '' : String(v));
  const clone = v => { try { return structuredClone(v); } catch { return JSON.parse(JSON.stringify(v ?? {})); } };

  let cssReady = false;
  function injectStyle() {
    if (cssReady) return;
    cssReady = true;
    const s = document.createElement('style');
    s.textContent = `
      .uij-root,.uij-node,.uij-head,.uij-val,.uij-nested,.uij-btn-row{display:flex;flex-wrap:wrap;gap:.5rem;min-width:0}
      .uij-root,.uij-node,.uij-val,.uij-nested{flex-direction:column;width:100%}
      .uij-head,.uij-btn-row{flex-direction:row;align-items:flex-end;width:100%}
      .uij-head>*{flex:1 1 8rem;min-width:0}
      .uij-btn-row>*{flex:0 0 auto}
      .uij-nested{padding-left:.75rem;border-left:.125rem solid hsl(var(--border))}
      .uij-empty{font-size:.8125rem;color:hsl(var(--muted-foreground));padding:.25rem 0}
      .uij-root .ui-acc:not([data-on="1"])>.ui-acc-b{display:none!important}
      .uij-root .ui-acc[data-on="1"]>.ui-acc-b{display:block!important}
    `;
    document.head.appendChild(s);
  }

  UI.createJSON = function createJSON(container, opts = {}) {
    injectStyle();
    const host = typeof container === 'string' ? document.querySelector(container) : container;
    if (!host) return null;

    const initialRaw = opts.value !== undefined ? opts.value : opts.data;
    const cfg = {
      label: opts.label || 'JSON',
      editable: opts.editable !== false && opts.readOnly !== true,
      crud: opts.crud !== false,
      defaultOpen: Boolean(opts.defaultOpen),
      rootAccordion: Boolean(opts.rootAccordion),
      onChange: typeof opts.onChange === 'function' ? opts.onChange : null
    };

    let state = isObj(initialRaw) ? clone(initialRaw) : {};
    let uid = 0, keySeq = 0;

    const emit = () => cfg.onChange && cfg.onChange(clone(state));

    function renderEditor(slot, getVal, setVal, type, depth, onNestedChange) {
      slot.innerHTML = '';
      const cur = coerce(getVal(), type);

      if (type === 'object') {
        const sub = document.createElement('div');
        sub.className = 'uij-nested';
        slot.appendChild(sub);
        buildLevel(sub, () => cur, next => {
          setVal(next);
          onNestedChange?.();
        }, depth + 1, onNestedChange);
        return;
      }

      if (type === 'number' && UI.createNumberStepper) {
        UI.createNumberStepper(slot, {
          label: 'Value',
          value: cur,
          step: 1,
          onChange: v => { if (cfg.editable) setVal(Number(v) || 0); }
        });
      } else if (type === 'boolean' && UI.createSwitch) {
        UI.createSwitch(slot, {
          label: cur ? 'True' : 'False',
          checked: cur,
          onChange: v => { if (cfg.editable) setVal(Boolean(v)); }
        });
      } else if (type === 'array' && UI.createTagInput) {
        UI.createTagInput(slot, {
          label: 'Items',
          tags: cur,
          value: cur,
          placeholder: 'Add item...',
          onChange: tags => { if (cfg.editable) setVal(Array.isArray(tags) ? tags : []); }
        });
      } else if (UI.createInput) {
        UI.createInput(slot, {
          label: 'Value',
          value: cur,
          placeholder: 'Enter text...',
          onChange: v => { if (cfg.editable) setVal(String(v ?? '')); }
        });
      }
    }

    function buildLevel(target, getObj, setObj, depth = 0, onBubble) {
      target.innerHTML = '';
      const openIds = new Set();
      let entries = Object.entries(getObj()).map(([k, v]) => ({ id: ++uid, key: k, type: inferType(v), value: v }));
      if (cfg.defaultOpen) entries.forEach(e => openIds.add(e.id));

      const accHost = document.createElement('div');
      const addWrap = document.createElement('div');
      target.append(accHost);
      if (cfg.editable && cfg.crud) target.append(addWrap);

      let accApi = null;

      const syncObj = () => {
        const next = {};
        entries.forEach(e => { if (e.key) next[e.key] = e.value; });
        setObj(next);
        emit();
        onBubble?.();
      };

      const itemTitle = e => `${e.key || '(untitled)'} · ${e.type}`;

      function makeItemBody(e, idx) {
        const box = document.createElement('div');
        box.className = 'uij-node';

        const head = document.createElement('div');
        head.className = 'uij-head';
        const keySlot = document.createElement('div');
        const typeSlot = document.createElement('div');
        head.append(keySlot, typeSlot);
        box.append(head);

        const valSlot = document.createElement('div');
        valSlot.className = 'uij-val';
        box.append(valSlot);

        if (UI.createInput) {
          UI.createInput(keySlot, {
            label: 'Key',
            value: e.key,
            placeholder: 'field_key',
            onChange: nk => {
              if (!cfg.editable || !cfg.crud) return;
              const clean = String(nk || '').trim();
              if (!clean || clean === e.key) return;
              if (entries.some((x, i) => i !== idx && x.key === clean)) {
                UI.toast?.({ title: 'Duplicate Key', message: `"${clean}" already exists`, type: 'error' });
                return;
              }
              e.key = clean;
              if (typeof accApi?.setLabel === 'function') accApi.setLabel(idx, itemTitle(e), { silent: true });
              else if (typeof accApi?.setTitle === 'function') accApi.setTitle(idx, itemTitle(e), { silent: true });
              syncObj();
            }
          });
        }

        if (UI.createSelect) {
          UI.createSelect(typeSlot, {
            label: 'Type',
            options: TYPES,
            value: e.type,
            onChange: nt => {
              if (!cfg.editable || !cfg.crud || !nt || nt === e.type) return;
              e.type = nt;
              e.value = nt === 'object' ? {} : nt === 'array' ? coerce(e.value, 'array') : defVal(nt);
              if (typeof accApi?.setLabel === 'function') accApi.setLabel(idx, itemTitle(e), { silent: true });
              else if (typeof accApi?.setTitle === 'function') accApi.setTitle(idx, itemTitle(e), { silent: true });
              renderEditor(valSlot, () => e.value, nv => { e.value = nv; syncObj(); }, e.type, depth, onBubble);
              syncObj();
            }
          });
        }

        renderEditor(valSlot, () => e.value, nv => { e.value = nv; syncObj(); }, e.type, depth, onBubble);
        return box;
      }

      function renderAcc() {
        accHost.innerHTML = '';
        if (!entries.length) {
          const empty = document.createElement('div');
          empty.className = 'uij-empty';
          empty.textContent = 'No fields yet.';
          accHost.appendChild(empty);
          accApi = null;
          return;
        }
        const items = entries.map((e, i) => ({
          id: e.id,
          title: itemTitle(e),
          content: makeItemBody(e, i)
        }));
        const openIndices = entries.map((e, i) => (openIds.has(e.id) ? i : -1)).filter(i => i >= 0);

        if (UI.createAccordion) {
          accApi = UI.createAccordion(accHost, items, {
            openIndices,
            showRemove: cfg.editable && cfg.crud,
            onToggle: (idx, isOpen) => {
              const item = entries[idx];
              if (!item) return;
              isOpen ? openIds.add(item.id) : openIds.delete(item.id);
            },
            onRemove: (_removed, idx) => {
              const rem = entries[idx];
              if (!rem) return;
              openIds.delete(rem.id);
              entries.splice(idx, 1);
              const next = {};
              entries.forEach(e => { if (e.key) next[e.key] = e.value; });
              setObj(next);
              emit();
              onBubble?.();
            }
          });
        }
      }

      if (cfg.editable && cfg.crud) {
        addWrap.className = 'uij-btn-row';
        const bBox = document.createElement('div');
        addWrap.append(bBox);
        UI.createButton?.(bBox, {
          label: '+ Add',
          variant: 'secondary',
          onClick: () => {
            let k = `field_${++keySeq}`;
            while (entries.some(x => x.key === k)) k = `field_${++keySeq}`;
            const entry = { id: ++uid, key: k, type: 'string', value: '' };
            entries.push(entry);
            openIds.add(entry.id);
            syncObj();
            renderAcc();
          }
        });
      }

      renderAcc();
    }

    function mountRoot() {
      const inner = document.createElement('div');
      inner.className = 'uij-root';
      buildLevel(inner, () => state, next => { state = next; }, 0, emit);

      host.innerHTML = '';
      if (cfg.rootAccordion && UI.createAccordion) {
        const wrap = document.createElement('div');
        host.appendChild(wrap);
        UI.createAccordion(wrap, [{ title: cfg.label, content: inner }], {
          openIndices: cfg.defaultOpen ? [0] : []
        });
        return wrap;
      }
      host.appendChild(inner);
      return inner;
    }

    let rootEl = mountRoot();

    const api = {
      get el() { return rootEl; },
      get: () => clone(state),
      getValue: () => clone(state),
      set: next => {
        state = isObj(next) ? clone(next) : {};
        rootEl = mountRoot();
      },
      setValue: next => api.set(next),
      reset: () => api.set(initialRaw || {}),
      refresh: () => { rootEl = mountRoot(); },
      destroy: () => { host.innerHTML = ''; }
    };
    return api;
  };
})();

