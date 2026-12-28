(function (g) {
  if (!g.UILib) return;
  const UI = g.UILib;
  const { h, mount } = UI;

  const CSS = `
.ui-htmle {
  display: flex;
  flex-direction: column;
  gap: .65rem;
  width: 100%;
  min-width: 0;
  color: hsl(var(--foreground));
  font-family: inherit;
}
.ui-htmle-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: .5rem;
  padding: .55rem .7rem;
  border: 1px solid hsl(var(--border));
  border-radius: calc(var(--radius) * 1.15);
  background: linear-gradient(135deg, hsl(var(--card)), hsl(var(--muted)/.45));
  box-shadow: 0 2px 10px hsl(var(--foreground)/.04);
}
.ui-htmle-grp {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .35rem;
}
.ui-htmle-stats {
  display: inline-flex;
  align-items: center;
  gap: .35rem;
  font-size: .72rem;
  font-weight: 600;
  color: hsl(var(--muted-foreground));
  padding: .2rem .5rem;
  border-radius: 9999px;
  background: hsl(var(--background));
  border: 1px solid hsl(var(--border));
}
.ui-htmle-panel {
  border: 1px solid hsl(var(--border));
  border-radius: var(--radius);
  background: linear-gradient(180deg, hsl(var(--card)), hsl(var(--muted)/.16));
  padding: .65rem;
  display: flex;
  flex-direction: column;
  gap: .55rem;
}
.ui-htmle-node-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: .4rem;
  padding-bottom: .45rem;
  border-bottom: 1px dashed hsl(var(--border));
}
.ui-htmle-live-chip {
  display: inline-flex;
  align-items: center;
  gap: .35rem;
  padding: .22rem .55rem;
  border-radius: 9999px;
  font-size: .72rem;
  font-weight: 600;
  background: hsl(var(--primary)/.1);
  color: hsl(var(--primary));
  border: 1px solid hsl(var(--primary)/.25);
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ui-htmle-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(10.5rem, 1fr));
  gap: .5rem;
  align-items: end;
}
.ui-htmle-sec {
  border: 1px solid hsl(var(--border));
  border-radius: calc(var(--radius) * .9);
  background: hsl(var(--background)/.65);
  padding: .55rem;
  display: flex;
  flex-direction: column;
  gap: .45rem;
}
.ui-htmle-sec-h {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: .35rem;
}
.ui-htmle-cnt {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.35rem;
  height: 1.35rem;
  padding: 0 .35rem;
  border-radius: 9999px;
  font-size: .7rem;
  font-weight: 700;
  background: hsl(var(--muted));
  color: hsl(var(--foreground));
  margin-left: .25rem;
}
.ui-htmle-attr-body {
  display: flex;
  flex-direction: column;
  gap: .45rem;
}
.ui-htmle-kids {
  padding-left: .65rem;
  border-left: 2px solid hsl(var(--primary)/.55);
  display: flex;
  flex-direction: column;
  gap: .45rem;
}
.ui-htmle-src-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: .4rem;
  padding: .45rem .55rem;
  border: 1px solid hsl(var(--border));
  border-radius: var(--radius);
  background: hsl(var(--muted)/.28);
}
.ui-htmle-src-ta {
  width: 100%;
  height: 17rem;
  padding: .7rem;
  border: 1px solid hsl(var(--input));
  border-radius: var(--radius);
  background: hsl(var(--background));
  color: hsl(var(--foreground));
  font: .8rem/1.5 ui-monospace, SFMono-Regular, Consolas, monospace;
  resize: vertical;
  outline: none;
}
.ui-htmle-src-ta:focus {
  border-color: hsl(var(--ring));
  box-shadow: 0 0 0 2px hsl(var(--ring)/.2);
}
.ui-htmle-pv-wrap {
  border: 1px solid hsl(var(--border));
  border-radius: var(--radius);
  overflow: hidden;
  background: hsl(var(--card));
}
.ui-htmle-pv-hdr {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: .4rem .65rem;
  font-size: .74rem;
  font-weight: 600;
  color: hsl(var(--muted-foreground));
  background: hsl(var(--muted)/.35);
  border-bottom: 1px solid hsl(var(--border));
}
.ui-htmle-pv {
  width: 100%;
  height: 17.5rem;
  border: none;
  display: block;
  background: #fff;
}
.ui-htmle-empty {
  font-size: .8rem;
  color: hsl(var(--muted-foreground));
  padding: .45rem .3rem;
  text-align: center;
  border: 1px dashed hsl(var(--border));
  border-radius: calc(var(--radius) * .8);
}
.ui-htmle .ui-acc {
  border-radius: calc(var(--radius) * .9);
  transition: border-color .15s, box-shadow .15s;
}
.ui-htmle .ui-acc:not([data-on="1"]) > .ui-acc-b {
  display: none !important;
}
.ui-htmle .ui-acc[data-on="1"] > .ui-acc-b {
  display: block !important;
}
.ui-htmle .ui-acc[data-on="1"] {
  border-color: hsl(var(--primary)/.45);
  box-shadow: 0 3px 12px hsl(var(--foreground)/.05);
}
.ui-htmle .ui-acc-h {
  background: hsl(var(--muted)/.24);
  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-size: .79rem;
}
.ui-htmle .ui-acc[data-on="1"] > .ui-acc-h {
  background: hsl(var(--primary)/.08);
  color: hsl(var(--foreground));
}
`;

  const VOID_TAGS = new Set([
    'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
    'link', 'meta', 'param', 'source', 'track', 'wbr'
  ]);

  const DEFAULT_TAGS = [
    'div', 'section', 'article', 'header', 'footer', 'main', 'nav', 'aside',
    'h1', 'h2', 'h3', 'h4', 'p', 'span', 'a', 'button', 'img', 'ul', 'ol', 'li',
    'form', 'label', 'input', 'textarea', 'select', 'option',
    'table', 'thead', 'tbody', 'tr', 'th', 'td',
    'code', 'pre', 'blockquote', 'hr', 'br', 'figure', 'figcaption'
  ];

  const COMMON_ATTRS = [
    'id', 'class', 'style', 'href', 'src', 'alt', 'title', 'type',
    'name', 'value', 'placeholder', 'target', 'rel', 'role', 'aria-label',
    'data-id', 'data-role', 'data-state', 'disabled', 'readonly', 'checked', 'required'
  ];

  let cssInjected = false;
  const ensureCSS = () => {
    if (cssInjected || document.getElementById('uilib-html-css')) return;
    cssInjected = true;
    const s = document.createElement('style');
    s.id = 'uilib-html-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  };

  let uid = 1;
  const nextId = () => `hn_${uid++}`;

  const makeNode = (tag = 'div', attrs = {}, children = [], text = '') => ({
    _id: nextId(),
    tag: String(tag || 'div').toLowerCase(),
    attrs: { ...(attrs || {}) },
    text: typeof text === 'string' ? text : '',
    children: Array.isArray(children) ? children : []
  });

  const cloneNode = node => ({
    _id: nextId(),
    tag: node.tag,
    attrs: { ...(node.attrs || {}) },
    text: node.text || '',
    children: (node.children || []).map(cloneNode)
  });

  const cloneTree = arr => (arr || []).map(cloneNode);

  const escAttr = v => String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const escText = v => String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const serializeNode = (node, indent = 0, pretty = true) => {
    const pad = pretty ? '  '.repeat(indent) : '';
    const nl = pretty ? '\n' : '';
    const tag = String(node.tag || 'div').toLowerCase();
    const attrsStr = Object.entries(node.attrs || {})
      .filter(([k]) => k && String(k).trim())
      .map(([k, v]) => {
        const key = String(k).trim();
        if (v === true || v === '') return ` ${key}`;
        if (v === false || v === null || v === undefined) return '';
        return ` ${key}="${escAttr(v)}"`;
      })
      .join('');

    if (VOID_TAGS.has(tag)) return `${pad}<${tag}${attrsStr}>${nl}`;

    const txt = node.text ? escText(node.text) : '';
    const kids = Array.isArray(node.children) ? node.children : [];

    if (!kids.length) return `${pad}<${tag}${attrsStr}>${txt}</${tag}>${nl}`;

    if (!pretty) {
      const inner = txt + kids.map(c => serializeNode(c, 0, false)).join('');
      return `<${tag}${attrsStr}>${inner}</${tag}>`;
    }

    const childLines = kids.map(c => serializeNode(c, indent + 1, true).replace(/\n$/, '')).join('\n');
    const textPart = txt ? `\n${'  '.repeat(indent + 1)}${txt}` : '';
    return `${pad}<${tag}${attrsStr}>${textPart}${textPart || childLines ? '\n' + childLines : ''}\n${pad}</${tag}>\n`;
  };

  const serializeDoc = (roots, pretty = true, wrapDoc = false) => {
    const body = (roots || []).map(r => serializeNode(r, wrapDoc ? 2 : 0, pretty)).join('').trim();
    if (!wrapDoc) return body;
    if (!pretty) return `<!doctype html><html><head><meta charset="utf-8"><title>Document</title></head><body>${body}</body></html>`;
    return `<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width,initial-scale=1">\n  <title>Document</title>\n</head>\n<body>\n${body ? body.split('\n').map(l => '  ' + l).join('\n') : ''}\n</body>\n</html>`;
  };

  const parseHtmlToNodes = htmlString => {
    const raw = String(htmlString || '').trim();
    if (!raw) return [];
    const doc = new DOMParser().parseFromString(raw, 'text/html');

    const convertEl = el => {
      const tag = el.tagName.toLowerCase();
      const attrs = {};
      Array.from(el.attributes || []).forEach(a => { attrs[a.name] = a.value; });
      const directTexts = [];
      const childEls = [];
      Array.from(el.childNodes || []).forEach(ch => {
        if (ch.nodeType === 3) {
          const t = ch.textContent.replace(/\s+/g, ' ').trim();
          if (t) directTexts.push(t);
        } else if (ch.nodeType === 1) {
          childEls.push(convertEl(ch));
        }
      });
      return {
        _id: nextId(),
        tag,
        attrs,
        text: directTexts.join(' '),
        children: childEls
      };
    };

    const hasShell = /<body[\s>]/i.test(raw) || /<html[\s>]/i.test(raw);
    const sourceNodes = hasShell
      ? [
          ...Array.from(doc.head?.children || []).filter(el => !['meta', 'title'].includes(el.tagName.toLowerCase())),
          ...Array.from(doc.body?.children || [])
        ]
      : Array.from(doc.body?.children || []);

    const out = sourceNodes.map(convertEl);
    if (!out.length && raw) return [makeNode('p', {}, [], raw)];
    return out;
  };

  const countNodes = nodes => {
    let total = 0;
    (nodes || []).forEach(nd => { total += 1 + countNodes(nd.children || []); });
    return total;
  };

  const findNodeById = (nodes, id, parentList = null) => {
    for (let i = 0; i < (nodes || []).length; i++) {
      const nd = nodes[i];
      if (nd._id === id) return { node: nd, index: i, list: nodes, parentList };
      const hit = findNodeById(nd.children || [], id, nodes);
      if (hit) return hit;
    }
    return null;
  };

  const nodeSummaryTitle = nd => {
    const bits = [`<${nd.tag}>`];
    if (nd.attrs?.id) bits.push(`#${nd.attrs.id}`);
    if (nd.attrs?.class) bits.push(`.${String(nd.attrs.class).trim().split(/\s+/).filter(Boolean).join('.')}`);
    const extraCount = Object.keys(nd.attrs || {}).filter(k => k && !['id', 'class'].includes(k)).length;
    if (extraCount) bits.push(`[+${extraCount} attr]`);
    if (VOID_TAGS.has(nd.tag)) bits.push('· void');
    else if ((nd.children || []).length) bits.push(`· ${nd.children.length} child`);
    else if (nd.text) bits.push(`· "${nd.text.slice(0, 24)}${nd.text.length > 24 ? '…' : ''}"`);
    return bits.join(' ');
  };

  const attrSummaryTitle = (k, v) => {
    const valStr = String(v ?? '');
    const shortVal = valStr.length > 26 ? `${valStr.slice(0, 26)}…` : valStr;
    return `${k || '(attr)'} = "${shortVal}"`;
  };

  UI.createHTML = function createHTML(target, o = {}) {
    ensureCSS();
    const elTarget = typeof target === 'string' ? document.querySelector(target) : target;
    if (!elTarget) return null;

    let roots = Array.isArray(o.value)
      ? o.value.map(cloneNode)
      : (typeof o.value === 'string' ? parseHtmlToNodes(o.value) : parseHtmlToNodes(o.html || ''));

    const editable = o.editable !== false;
    const crud = o.crud !== false;
    let pretty = o.pretty !== false;
    let wrapDocument = !!o.wrapDocument;
    let viewMode = o.view || 'tree';

    const openKeys = new Set(Array.isArray(o.openKeys) ? o.openKeys : []);
    const nodeKey = nd => `node:${nd._id}`;
    const attrKey = (nd, k) => `attr:${nd._id}:${k}`;

    const tagOptions = [...new Set([...DEFAULT_TAGS, ...(o.tags || [])])].map(t => ({ label: `<${t}>`, value: t }));
    const attrOptions = [...new Set([...COMMON_ATTRS, ...(o.attrs || [])])].map(a => ({ label: a, value: a }));

    const rootWrap = h('div', { c: 'ui-htmle' });
    const toolbar = h('div', { c: 'ui-htmle-bar' });
    const leftGrp = h('div', { c: 'ui-htmle-grp' });
    const rightGrp = h('div', { c: 'ui-htmle-grp' });
    toolbar.append(leftGrp, rightGrp);

    const bodyHost = h('div');
    rootWrap.append(toolbar, bodyHost);
    elTarget.innerHTML = '';
    mount(elTarget, rootWrap);

    const emit = () => {
      o.onChange && o.onChange(cloneTree(roots), serializeDoc(roots, pretty, wrapDocument));
    };

    const moveItem = (list, fromIdx, toIdx) => {
      if (!Array.isArray(list) || toIdx < 0 || toIdx >= list.length || fromIdx === toIdx) return;
      const [moved] = list.splice(fromIdx, 1);
      list.splice(toIdx, 0, moved);
      render();
      emit();
    };

    const addNodeToList = (list, tag = 'div') => {
      if (!crud) return null;
      const cleanTag = String(tag || 'div').toLowerCase();
      const attrs = cleanTag === 'a'
        ? { href: '#' }
        : (cleanTag === 'img' ? { src: '', alt: '' } : {});
      const nd = makeNode(cleanTag, attrs, [], VOID_TAGS.has(cleanTag) ? '' : 'Text');
      list.push(nd);
      render();
      emit();
      return nd;
    };

    const buildToolbar = () => {
      leftGrp.innerHTML = '';
      rightGrp.innerHTML = '';

      if (crud) {
        [
          ['+ Element', 'primary', 'div'],
          ['+ Section', 'outline', 'section'],
          ['+ Heading', 'outline', 'h2'],
          ['+ Paragraph', 'outline', 'p'],
          ['+ Link', 'outline', 'a']
        ].forEach(([label, variant, tag]) => {
          const slot = h('div');
          leftGrp.appendChild(slot);
          UI.createButton(slot, { label, variant, onClick: () => addNodeToList(roots, tag) });
        });
      }

      const statChip = h('span', { c: 'ui-htmle-stats' }, `${countNodes(roots)} nodes`);
      rightGrp.appendChild(statChip);

      [
        ['Tree', 'tree'],
        ['HTML', 'source'],
        ['Preview', 'preview']
      ].forEach(([label, mode]) => {
        const slot = h('div');
        rightGrp.appendChild(slot);
        UI.createButton(slot, {
          label,
          variant: viewMode === mode ? 'primary' : 'outline',
          onClick: () => {
            viewMode = mode;
            renderBody();
          }
        });
      });
    };

    const buildAttributeAccordion = (attrSec, node) => {
      const entries = Object.entries(node.attrs || {});
      if (!entries.length) {
        attrSec.appendChild(h('div', { c: 'ui-htmle-empty' }, 'No attributes on this element'));
        return;
      }

      const keysByIndex = entries.map(([k]) => attrKey(node, k));
      const openIndices = keysByIndex
        .map((ak, idx) => (openKeys.has(ak) ? idx : -1))
        .filter(idx => idx >= 0);

      const accHost = h('div');
      attrSec.appendChild(accHost);

      let accApi = null;
      accApi = UI.createAccordion(accHost, entries.map(([k, v], idx) => {
        const body = h('div', { c: 'ui-htmle-attr-body' });
        const grid = h('div', { c: 'ui-htmle-grid' });
        const kSlot = h('div');
        const pSlot = h('div');
        const vSlot = h('div');
        grid.append(kSlot, pSlot, vSlot);

        const renameAttr = nextKey => {
          const cleanKey = String(nextKey || '').trim();
          if (!cleanKey || cleanKey === k) return;
          const nextObj = {};
          Object.entries(node.attrs).forEach(([ek, ev]) => {
            nextObj[ek === k ? cleanKey : ek] = ev;
          });
          const wasOpen = openKeys.has(attrKey(node, k));
          openKeys.delete(attrKey(node, k));
          if (wasOpen) openKeys.add(attrKey(node, cleanKey));
          node.attrs = nextObj;
          k = cleanKey;
          keysByIndex[idx] = attrKey(node, k);
          accApi?.setLabel?.(idx, attrSummaryTitle(k, node.attrs[k]), { silent: true });
          emit();
        };

        UI.createInput(kSlot, {
          label: 'Attribute',
          value: k,
          disabled: !editable,
          onChange: renameAttr
        });

        UI.createSelect(pSlot, {
          label: 'Common Attr',
          placeholder: 'Pick...',
          options: attrOptions,
          searchable: true,
          value: attrOptions.some(x => x.value === k) ? k : '',
          onChange: picked => {
            if (picked) {
              renameAttr(picked);
              render();
            }
          }
        });

        UI.createInput(vSlot, {
          label: 'Value',
          value: String(v ?? ''),
          placeholder: 'Value',
          showClear: true,
          disabled: !editable,
          onChange: vVal => {
            node.attrs[k] = vVal;
            accApi?.setLabel?.(idx, attrSummaryTitle(k, vVal), { silent: true });
            emit();
          }
        });

        body.appendChild(grid);

        return {
          id: `attr_${node._id}_${k}`,
          title: attrSummaryTitle(k, v),
          content: body
        };
      }), {
        multiple: true,
        openIndices,
        showRemove: !!(editable && crud),
        onToggle: (tIdx, isOpen) => {
          const ak = keysByIndex[tIdx];
          if (!ak) return;
          if (isOpen) openKeys.add(ak);
          else openKeys.delete(ak);
        },
        onRemove: (_item, rIdx) => {
          const [remKey] = entries[rIdx] || [];
          if (remKey !== undefined) {
            openKeys.delete(attrKey(node, remKey));
            delete node.attrs[remKey];
            render();
            emit();
          }
        }
      });
    };

    const renderNodeAccordion = (host, itemsList) => {
      const keysByIndex = itemsList.map(nd => nodeKey(nd));
      const openIndices = keysByIndex
        .map((nk, idx) => (openKeys.has(nk) ? idx : -1))
        .filter(idx => idx >= 0);

      let accApi = null;
      accApi = UI.createAccordion(host, itemsList.map((nd, idx) => ({
        id: nd._id,
        title: nodeSummaryTitle(nd),
        content: buildNodePanel(nd, itemsList, idx, () => {
          accApi?.setLabel?.(idx, nodeSummaryTitle(nd), { silent: true });
        })
      })), {
        multiple: true,
        openIndices,
        showRemove: !!(editable && crud),
        onToggle: (tIdx, isOpen) => {
          const nk = keysByIndex[tIdx];
          if (!nk) return;
          if (isOpen) openKeys.add(nk);
          else openKeys.delete(nk);
        },
        onRemove: (_item, rIdx) => {
          const removed = itemsList[rIdx];
          if (removed) openKeys.delete(nodeKey(removed));
          itemsList.splice(rIdx, 1);
          render();
          emit();
        }
      });

      return accApi;
    };

    const buildNodePanel = (node, listRef, idx, onMetaUpdate) => {
      const isVoid = VOID_TAGS.has(node.tag);
      const panel = h('div', { c: 'ui-htmle-panel' });

      const topBar = h('div', { c: 'ui-htmle-node-top' });
      const liveChip = h('span', { c: 'ui-htmle-live-chip' }, serializeNode(node, 0, false));
      topBar.appendChild(liveChip);

      if (crud) {
        const moveGrp = h('div', { c: 'ui-htmle-grp' });
        [
          ['↑', 'Move Up', () => moveItem(listRef, idx, idx - 1)],
          ['↓', 'Move Down', () => moveItem(listRef, idx, idx + 1)],
          ['⧉ Clone', 'Duplicate', () => {
            const copy = cloneNode(node);
            if (openKeys.has(nodeKey(node))) openKeys.add(nodeKey(copy));
            listRef.splice(idx + 1, 0, copy);
            render();
            emit();
          }]
        ].forEach(([label, title, fn]) => {
          const s = h('div');
          moveGrp.appendChild(s);
          UI.createButton(s, { label, title, variant: 'outline', onClick: fn });
        });
        topBar.appendChild(moveGrp);
      }
      panel.appendChild(topBar);

      if (editable) {
        const tagGrid = h('div', { c: 'ui-htmle-grid' });
        const selSlot = h('div');
        const inpSlot = h('div');
        tagGrid.append(selSlot, inpSlot);

        const optsWithCurrent = tagOptions.some(x => x.value === node.tag)
          ? tagOptions
          : [{ label: `<${node.tag}>`, value: node.tag }, ...tagOptions];

        UI.createSelect(selSlot, {
          label: 'Tag Preset',
          options: optsWithCurrent,
          searchable: true,
          value: node.tag,
          onChange: v => {
            if (!v || v === node.tag) return;
            node.tag = String(v).toLowerCase();
            if (VOID_TAGS.has(node.tag)) {
              node.text = '';
              node.children = [];
            }
            render();
            emit();
          }
        });

        UI.createInput(inpSlot, {
          label: 'Tag Name',
          value: node.tag,
          placeholder: 'div, section, card...',
          onChange: v => {
            const clean = String(v || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
            if (!clean) return;
            node.tag = clean;
            if (VOID_TAGS.has(node.tag)) {
              node.text = '';
              node.children = [];
            }
            liveChip.textContent = serializeNode(node, 0, false);
            onMetaUpdate?.();
            emit();
          }
        });

        panel.appendChild(tagGrid);

        if (!isVoid) {
          const txtSlot = h('div');
          panel.appendChild(txtSlot);
          UI.createInput(txtSlot, {
            label: 'Inner Text',
            value: node.text || '',
            placeholder: 'Element text content...',
            showClear: true,
            onChange: v => {
              node.text = v;
              liveChip.textContent = serializeNode(node, 0, false);
              onMetaUpdate?.();
              emit();
            }
          });
        }
      }

      const attrSec = h('div', { c: 'ui-htmle-sec' });
      const attrHead = h('div', { c: 'ui-htmle-sec-h' });
      const attrLbl = h('span', { c: 'ui-lbl' }, 'Attributes');
      attrLbl.appendChild(h('span', { c: 'ui-htmle-cnt' }, String(Object.keys(node.attrs || {}).length)));
      attrHead.appendChild(attrLbl);

      if (editable && crud) {
        const addAttrSlot = h('div');
        attrHead.appendChild(addAttrSlot);
        UI.createButton(addAttrSlot, {
          label: '+ Attribute',
          variant: 'outline',
          onClick: () => {
            let k = 'data-attr';
            let n = 1;
            while (k in node.attrs) k = `data-attr-${n++}`;
            node.attrs[k] = '';
            openKeys.add(nodeKey(node));
            openKeys.add(attrKey(node, k));
            render();
            emit();
          }
        });
      }
      attrSec.appendChild(attrHead);
      buildAttributeAccordion(attrSec, node);
      panel.appendChild(attrSec);

      if (!isVoid) {
        const kidsSec = h('div', { c: 'ui-htmle-sec' });
        const kidsHead = h('div', { c: 'ui-htmle-sec-h' });
        const kidsLbl = h('span', { c: 'ui-lbl' }, 'Children');
        kidsLbl.appendChild(h('span', { c: 'ui-htmle-cnt' }, String((node.children || []).length)));
        kidsHead.appendChild(kidsLbl);

        if (editable && crud) {
          const addBar = h('div', { c: 'ui-htmle-grp' });
          const kidSelSlot = h('div');
          const kidBtnSlot = h('div');
          addBar.append(kidSelSlot, kidBtnSlot);
          let chosenChildTag = 'div';

          UI.createSelect(kidSelSlot, {
            label: /*'Child Tag'*/'',
            options: tagOptions,
            searchable: true,
            value: chosenChildTag,
            onChange: tv => { if (tv) chosenChildTag = tv; }
          });

          UI.createButton(kidBtnSlot, {
            label: '+ Child',
            variant: 'outline',
            onClick: () => {
              node.children = node.children || [];
              openKeys.add(nodeKey(node));
              const created = addNodeToList(node.children, chosenChildTag);
              if (created) openKeys.add(nodeKey(created));
            }
          });
          kidsHead.appendChild(addBar);
        }
        kidsSec.appendChild(kidsHead);

        const kidsList = h('div', { c: 'ui-htmle-kids' });
        if (!(node.children || []).length) {
          kidsList.appendChild(h('div', { c: 'ui-htmle-empty' }, 'No child elements'));
        } else {
          const accHost = h('div');
          kidsList.appendChild(accHost);
          renderNodeAccordion(accHost, node.children);
        }
        kidsSec.appendChild(kidsList);
        panel.appendChild(kidsSec);
      }

      return panel;
    };

    const renderBody = () => {
      bodyHost.innerHTML = '';

      if (viewMode === 'source') {
        const bar = h('div', { c: 'ui-htmle-src-bar', s: 'margin-bottom:.45rem' });
        const grp = h('div', { c: 'ui-htmle-grp' });
        const b1 = h('div');
        const b2 = h('div');
        const b3 = h('div');
        grp.append(b1, b2, b3);
        bar.appendChild(grp);

        const ta = h('textarea', { c: 'ui-htmle-src-ta' });
        ta.value = serializeDoc(roots, pretty, wrapDocument);

        UI.createButton(b1, {
          label: 'Apply HTML',
          variant: 'primary',
          onClick: () => {
            roots = parseHtmlToNodes(ta.value);
            openKeys.clear();
            render();
            emit();
            UI.toast({ title: 'HTML Applied', message: `${countNodes(roots)} elements`, type: 'success' });
          }
        });

        UI.createButton(b2, {
          label: 'Format',
          variant: 'outline',
          onClick: () => {
            ta.value = serializeDoc(parseHtmlToNodes(ta.value), true, wrapDocument);
          }
        });

        UI.createButton(b3, {
          label: wrapDocument ? 'Fragment Mode' : 'Full Doc Mode',
          variant: 'outline',
          onClick: () => {
            wrapDocument = !wrapDocument;
            ta.value = serializeDoc(roots, pretty, wrapDocument);
            renderBody();
          }
        });

        bodyHost.append(bar, ta);
        return;
      }

      if (viewMode === 'preview') {
        const pvWrap = h('div', { c: 'ui-htmle-pv-wrap' });
        const pvHdr = h('div', { c: 'ui-htmle-pv-hdr' }, [
          h('span', null, 'Live Sandboxed Output'),
          h('span', null, `${countNodes(roots)} elements`)
        ]);
        const iframe = h('iframe', {
          c: 'ui-htmle-pv',
          sandbox: 'allow-same-origin'
        });
        iframe.srcdoc = serializeDoc(roots, true, true);
        pvWrap.append(pvHdr, iframe);
        bodyHost.appendChild(pvWrap);
        return;
      }

      if (!roots.length) {
        bodyHost.appendChild(h('div', { c: 'ui-htmle-empty' }, 'No HTML elements yet. Use the toolbar above to add one.'));
        return;
      }

      const accHost = h('div');
      bodyHost.appendChild(accHost);
      renderNodeAccordion(accHost, roots);
    };

    const render = () => {
      buildToolbar();
      renderBody();
    };

    render();

    const api = {
      el: rootWrap,
      get: () => cloneTree(roots),
      getValue: () => cloneTree(roots),
      getHTML: (opts = {}) => serializeDoc(
        roots,
        opts.pretty !== undefined ? !!opts.pretty : pretty,
        opts.wrapDocument !== undefined ? !!opts.wrapDocument : wrapDocument
      ),
      set: (val, silent = false) => {
        roots = Array.isArray(val)
          ? val.map(cloneNode)
          : (typeof val === 'string' ? parseHtmlToNodes(val) : []);
        openKeys.clear();
        render();
        if (!silent) emit();
      },
      setValue(val, silent = false) { api.set(val, silent); },
      setHTML(htmlStr, silent = false) { api.set(parseHtmlToNodes(htmlStr), silent); },
      setView(mode) {
        if (['tree', 'source', 'preview'].includes(mode)) {
          viewMode = mode;
          render();
        }
      },
      setPretty(flag) {
        pretty = !!flag;
        if (viewMode === 'source') renderBody();
      },
      setWrapDocument(flag) {
        wrapDocument = !!flag;
        if (viewMode === 'source' || viewMode === 'preview') renderBody();
      },
      count: () => countNodes(roots),
      findById: id => {
        const hit = findNodeById(roots, id);
        return hit ? cloneNode(hit.node) : null;
      },
      destroy() {
        elTarget.innerHTML = '';
      }
    };

    return api;
  };
})(window);
