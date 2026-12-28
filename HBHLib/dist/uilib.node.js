(function (g) {
  if (!g.UILib) return;
  const UI = g.UILib;
  const { h, mount } = UI;

  const CSS = `
.uin-root,.uin-root *,.uin-root *::before,.uin-root *::after{box-sizing:border-box}
.uin-root{display:flex;flex-direction:column;gap:.65rem;width:100%;max-width:100%;min-width:0;color:hsl(var(--foreground));font-family:inherit}
.uin-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.5rem;padding:.55rem .7rem;border:1px solid hsl(var(--border));border-radius:calc(var(--radius)*1.15);background:linear-gradient(135deg,hsl(var(--card)),hsl(var(--muted)/.45));box-shadow:0 2px 10px hsl(var(--foreground)/.04);max-width:100%;min-width:0}
.uin-grp{display:flex;flex-wrap:wrap;align-items:center;gap:.35rem;max-width:100%;min-width:0}
.uin-stats{display:inline-flex;align-items:center;gap:.35rem;font-size:.72rem;font-weight:600;color:hsl(var(--muted-foreground));padding:.2rem .55rem;border-radius:9999px;background:hsl(var(--background));border:1px solid hsl(var(--border))}
.uin-stage{position:relative;width:100%;max-width:100%;min-width:0;height:24rem;overflow:hidden;border:1px solid hsl(var(--border));border-radius:var(--radius);background-color:hsl(var(--background));background-image:radial-gradient(hsl(var(--border)) 1px,transparent 1px);background-size:18px 18px;touch-action:none;user-select:none}
.uin-world{position:absolute;left:0;top:0;width:2400px;height:1600px;transform-origin:0 0;will-change:transform}
.uin-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.uin-edge{fill:none;stroke:hsl(var(--primary)/.7);stroke-width:2.5;stroke-linecap:round;pointer-events:stroke;cursor:pointer}
.uin-edge-hit{fill:none;stroke:transparent;stroke-width:14;pointer-events:stroke;cursor:pointer}
.uin-edge[data-sel="1"]{stroke:hsl(var(--destructive));stroke-width:3.5}
.uin-edge-draft{fill:none;stroke:hsl(var(--primary));stroke-width:2.2;stroke-dasharray:5 5;pointer-events:none}
.uin-node{position:absolute;left:0;top:0;width:13.25rem;border:1px solid hsl(var(--border));border-radius:calc(var(--radius)*1.05);background:hsl(var(--card));box-shadow:0 6px 18px hsl(var(--foreground)/.08);display:flex;flex-direction:column;will-change:transform}
.uin-node[data-sel="1"]{border-color:hsl(var(--primary));box-shadow:0 0 0 2px hsl(var(--primary)/.25),0 8px 22px hsl(var(--foreground)/.12)}
.uin-node-hdr{display:flex;align-items:center;justify-content:space-between;gap:.35rem;padding:.42rem .55rem;border-bottom:1px solid hsl(var(--border));border-radius:calc(var(--radius)*1.05) calc(var(--radius)*1.05) 0 0;background:linear-gradient(135deg,hsl(var(--primary)/.12),hsl(var(--muted)/.35));cursor:grab;touch-action:none}
.uin-node-hdr:active{cursor:grabbing}
.uin-node-title{font-size:.78rem;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.uin-node-badge{font-size:.64rem;font-weight:700;text-transform:uppercase;padding:.1rem .38rem;border-radius:9999px;background:hsl(var(--background));color:hsl(var(--primary));border:1px solid hsl(var(--primary)/.3);flex-shrink:0}
.uin-node-body{display:flex;justify-content:space-between;gap:.4rem;padding:.5rem .45rem;font-size:.74rem}
.uin-ports-col{display:flex;flex-direction:column;gap:.38rem;min-width:0}
.uin-ports-col.out{align-items:flex-end;text-align:right}
.uin-port-row{display:inline-flex;align-items:center;gap:.32rem;max-width:100%}
.uin-port-lbl{font-size:.72rem;color:hsl(var(--muted-foreground));overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.uin-port-dot{width:.82rem;height:.82rem;border-radius:9999px;border:2px solid hsl(var(--primary));background:hsl(var(--background));cursor:pointer;flex-shrink:0;touch-action:none}
.uin-port-dot[data-connected="1"]{background:hsl(var(--primary))}
.uin-port-dot[data-active="1"]{box-shadow:0 0 0 3px hsl(var(--primary)/.3);transform:scale(1.2)}
.uin-hud{position:absolute;left:.55rem;right:.55rem;bottom:.55rem;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.4rem;pointer-events:none}
.uin-hud>*{pointer-events:auto}
.uin-hint{font-size:.7rem;color:hsl(var(--muted-foreground));background:hsl(var(--card)/.92);border:1px solid hsl(var(--border));border-radius:9999px;padding:.2rem .55rem;backdrop-filter:blur(4px);max-width:100%}
.uin-panel{border:1px solid hsl(var(--border));border-radius:var(--radius);background:linear-gradient(180deg,hsl(var(--card)),hsl(var(--muted)/.16));padding:.65rem;display:flex;flex-direction:column;gap:.55rem;max-width:100%;min-width:0}
.uin-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,10rem),1fr));gap:.5rem;align-items:end;min-width:0}
.uin-sec{border:1px solid hsl(var(--border));border-radius:calc(var(--radius)*.9);background:hsl(var(--background)/.65);padding:.55rem;display:flex;flex-direction:column;gap:.45rem;min-width:0}
.uin-empty{font-size:.8rem;color:hsl(var(--muted-foreground));padding:.55rem .35rem;text-align:center;border:1px dashed hsl(var(--border));border-radius:calc(var(--radius)*.8)}
.uin-src-wrap{display:flex;flex-direction:column;gap:.45rem;width:100%;max-width:100%;min-width:0}
.uin-src-ta{display:block;width:100%;max-width:100%;min-width:0;height:14rem;max-height:55vh;padding:.65rem;border:1px solid hsl(var(--input));border-radius:var(--radius);background:hsl(var(--background));color:hsl(var(--foreground));font:.78rem/1.45 ui-monospace,SFMono-Regular,Consolas,monospace;resize:none;overflow:auto;outline:none}
.uin-src-ta:focus{border-color:hsl(var(--ring));box-shadow:0 0 0 2px hsl(var(--ring)/.2)}
.uin-root .ui-acc{border-radius:calc(var(--radius)*.9)}
.uin-root .ui-acc:not([data-on="1"])>.ui-acc-b{display:none!important}
.uin-root .ui-acc[data-on="1"]>.ui-acc-b{display:block!important}
.uin-root .ui-acc[data-on="1"]{border-color:hsl(var(--primary)/.45)}
.uin-root .ui-acc-h{background:hsl(var(--muted)/.24);font-size:.8rem}
.uin-root .ui-acc[data-on="1"]>.ui-acc-h{background:hsl(var(--primary)/.08)}
`;

  const PRESETS = {
    trigger: { label: 'Trigger', inputs: [], outputs: ['out'], data: { event: 'onStart' } },
    transform: { label: 'Transform', inputs: ['in'], outputs: ['out'], data: { expression: 'data' } },
    condition: { label: 'Condition', inputs: ['in'], outputs: ['true', 'false'], data: { rule: 'value > 0' } },
    action: { label: 'Action', inputs: ['in'], outputs: ['done', 'error'], data: { action: 'run' } },
    output: { label: 'Output', inputs: ['in'], outputs: [], data: { target: 'result' } }
  };

  let cssReady = false;
  const injectStyle = () => {
    if (cssReady || document.getElementById('uilib-node-css')) return;
    cssReady = true;
    const s = document.createElement('style');
    s.id = 'uilib-node-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  };

  let seq = 1;
  const nextNodeId = () => `node_${seq++}`;
  const nextEdgeId = () => `edge_${seq++}`;
  const clone = v => { try { return structuredClone(v); } catch { return JSON.parse(JSON.stringify(v ?? {})); } };

  const normalizeGraph = raw => {
    const src = raw && typeof raw === 'object' ? raw : {};
    const nodes = Array.isArray(src.nodes) ? src.nodes.map((n, i) => ({
      id: String(n.id || nextNodeId()),
      title: String(n.title || `Node ${i + 1}`),
      type: String(n.type || 'transform'),
      x: Number.isFinite(Number(n.x)) ? Number(n.x) : 40 + (i % 3) * 250,
      y: Number.isFinite(Number(n.y)) ? Number(n.y) : 40 + Math.floor(i / 3) * 165,
      inputs: Array.isArray(n.inputs) ? n.inputs.map(String) : ['in'],
      outputs: Array.isArray(n.outputs) ? n.outputs.map(String) : ['out'],
      data: n.data && typeof n.data === 'object' && !Array.isArray(n.data) ? clone(n.data) : {}
    })) : [];

    const validIds = new Set(nodes.map(n => n.id));
    const edges = Array.isArray(src.edges) ? src.edges
      .filter(e => e && validIds.has(String(e.from)) && validIds.has(String(e.to)))
      .map(e => ({
        id: String(e.id || nextEdgeId()),
        from: String(e.from),
        fromPort: String(e.fromPort || 'out'),
        to: String(e.to),
        toPort: String(e.toPort || 'in')
      })) : [];

    return { nodes, edges };
  };

  UI.createNodeEditor = function createNodeEditor(container, opts = {}) {
    injectStyle();
    const host = typeof container === 'string' ? document.querySelector(container) : container;
    if (!host) return null;

    const cfg = {
      editable: opts.editable !== false && opts.readOnly !== true,
      crud: opts.crud !== false,
      view: opts.view || 'canvas',
      onChange: typeof opts.onChange === 'function' ? opts.onChange : null,
      onSelect: typeof opts.onSelect === 'function' ? opts.onSelect : null
    };

    const allTypes = { ...PRESETS, ...(opts.nodeTypes && typeof opts.nodeTypes === 'object' ? opts.nodeTypes : {}) };
    const typeOptions = Object.entries(allTypes).map(([val, meta]) => ({ label: meta.label || val, value: val }));

    let graph = normalizeGraph(opts.value !== undefined ? opts.value : opts.data);
    let viewMode = cfg.view;
    let selectedNodeId = graph.nodes[0]?.id || null;
    let selectedEdgeId = null;
    let pendingOut = null;
    let pan = { x: 0, y: 0, scale: 1 };
    const openNodeIds = new Set(selectedNodeId ? [selectedNodeId] : []);

    const root = h('div', { c: 'uin-root' });
    const toolbar = h('div', { c: 'uin-bar' });
    const leftGrp = h('div', { c: 'uin-grp' });
    const rightGrp = h('div', { c: 'uin-grp' });
    toolbar.append(leftGrp, rightGrp);
    const bodyHost = h('div', { s: 'width:100%;max-width:100%;min-width:0' });
    root.append(toolbar, bodyHost);
    host.innerHTML = '';
    mount(host, root);

    const portOffsets = new Map();
    const edgePaths = new Map();
    let svgEl = null;
    let draftPathEl = null;
    let rafId = 0;

    const emit = () => cfg.onChange && cfg.onChange(clone(graph));

    const selectNode = id => {
      selectedNodeId = id;
      selectedEdgeId = null;
      if (id) openNodeIds.add(id);
      cfg.onSelect && cfg.onSelect(id ? clone(graph.nodes.find(n => n.id === id) || null) : null);
    };

    const addNode = (typeKey = 'transform', pos = null) => {
      if (!cfg.editable || !cfg.crud) return null;
      const spec = allTypes[typeKey] || PRESETS.transform;
      const idx = graph.nodes.length;
      const nd = {
        id: nextNodeId(),
        title: `${spec.label || typeKey} ${idx + 1}`,
        type: typeKey,
        x: pos?.x ?? Math.round((40 - pan.x + (idx % 3) * 235) / pan.scale),
        y: pos?.y ?? Math.round((40 - pan.y + Math.floor(idx / 3) * 155) / pan.scale),
        inputs: [...(spec.inputs || [])],
        outputs: [...(spec.outputs || [])],
        data: clone(spec.data || {})
      };
      graph.nodes.push(nd);
      selectNode(nd.id);
      render();
      emit();
      return nd;
    };

    const removeNode = id => {
      if (!cfg.editable || !cfg.crud) return;
      graph.nodes = graph.nodes.filter(n => n.id !== id);
      graph.edges = graph.edges.filter(e => e.from !== id && e.to !== id);
      openNodeIds.delete(id);
      if (selectedNodeId === id) selectedNodeId = graph.nodes[0]?.id || null;
      render();
      emit();
    };

    const connectPorts = (from, fromPort, to, toPort) => {
      if (!cfg.editable || !cfg.crud || !from || !to || from === to) return false;
      if (graph.edges.some(e => e.from === from && e.fromPort === fromPort && e.to === to && e.toPort === toPort)) return false;
      graph.edges.push({ id: nextEdgeId(), from, fromPort, to, toPort });
      emit();
      return true;
    };

    const disconnectEdge = edgeId => {
      if (!cfg.editable || !cfg.crud) return;
      graph.edges = graph.edges.filter(e => e.id !== edgeId);
      if (selectedEdgeId === edgeId) selectedEdgeId = null;
      render();
      emit();
    };

    const autoLayout = () => {
      const cols = new Map();
      const inDeg = new Map(graph.nodes.map(n => [n.id, 0]));
      graph.edges.forEach(e => inDeg.set(e.to, (inDeg.get(e.to) || 0) + 1));
      const queue = graph.nodes.filter(n => (inDeg.get(n.id) || 0) === 0).map(n => n.id);
      const visited = new Set();
      queue.forEach(id => cols.set(id, 0));
      while (queue.length) {
        const cur = queue.shift();
        visited.add(cur);
        const c = cols.get(cur) || 0;
        graph.edges.filter(e => e.from === cur).forEach(e => {
          cols.set(e.to, Math.max(cols.get(e.to) || 0, c + 1));
          if (!visited.has(e.to)) queue.push(e.to);
        });
      }
      const buckets = new Map();
      graph.nodes.forEach((n, idx) => {
        const col = cols.has(n.id) ? cols.get(n.id) : Math.floor(idx / 3);
        if (!buckets.has(col)) buckets.set(col, []);
        buckets.get(col).push(n);
      });
      [...buckets.keys()].sort((a, b) => a - b).forEach(col => {
        buckets.get(col).forEach((n, row) => { n.x = 40 + col * 255; n.y = 40 + row * 165; });
      });
      pan = { x: 0, y: 0, scale: 1 };
      render();
      emit();
    };

    const buildToolbar = () => {
      leftGrp.innerHTML = '';
      rightGrp.innerHTML = '';
      if (cfg.editable && cfg.crud) {
        [
          ['+ Trigger', 'outline', 'trigger'],
          ['+ Node', 'primary', 'transform'],
          ['+ Condition', 'outline', 'condition'],
          ['+ Action', 'outline', 'action'],
          ['+ Output', 'outline', 'output']
        ].forEach(([label, variant, tKey]) => {
          const s = h('div');
          leftGrp.appendChild(s);
          UI.createButton(s, { label, variant, onClick: () => addNode(tKey) });
        });
      }
      rightGrp.appendChild(h('span', { c: 'uin-stats' }, `${graph.nodes.length} nodes · ${graph.edges.length} links`));
      [['Canvas', 'canvas'], ['Inspector', 'inspector'], ['JSON', 'json']].forEach(([label, mode]) => {
        const s = h('div');
        rightGrp.appendChild(s);
        UI.createButton(s, { label, variant: viewMode === mode ? 'primary' : 'outline', onClick: () => { viewMode = mode; renderBody(); } });
      });
    };

    const getPortPos = (nodeId, dir, portName) => {
      const nd = graph.nodes.find(n => n.id === nodeId);
      if (!nd) return { x: 0, y: 0 };
      const off = portOffsets.get(`${nodeId}:${dir}:${portName}`);
      if (off) return { x: nd.x + off.x, y: nd.y + off.y };
      return { x: nd.x + (dir === 'out' ? 212 : 0), y: nd.y + 46 };
    };

    const bezier = (x1, y1, x2, y2) => {
      const dx = Math.max(48, Math.abs(x2 - x1) * 0.5);
      return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
    };

    const syncEdges = (draftEnd = null) => {
      graph.edges.forEach(edge => {
        const pair = edgePaths.get(edge.id);
        if (!pair) return;
        const p1 = getPortPos(edge.from, 'out', edge.fromPort);
        const p2 = getPortPos(edge.to, 'in', edge.toPort);
        const d = bezier(p1.x, p1.y, p2.x, p2.y);
        pair.vis.setAttribute('d', d);
        pair.hit.setAttribute('d', d);
      });
      if (draftPathEl) {
        if (pendingOut && draftEnd) {
          const p1 = getPortPos(pendingOut.nodeId, 'out', pendingOut.port);
          draftPathEl.setAttribute('d', bezier(p1.x, p1.y, draftEnd.x, draftEnd.y));
          draftPathEl.style.display = '';
        } else {
          draftPathEl.style.display = 'none';
        }
      }
    };

    const renderCanvas = () => {
      portOffsets.clear();
      edgePaths.clear();
      const stage = h('div', { c: 'uin-stage' });
      const world = h('div', { c: 'uin-world' });

      let zoomTextEl = null;
      const applyTransform = () => {
        world.style.transform = `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${pan.scale})`;
        if (zoomTextEl) zoomTextEl.textContent = `${Math.round(pan.scale * 100)}%`;
      };

      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'uin-svg');
      svgEl = svg;

      graph.edges.forEach(edge => {
        const hit = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        hit.setAttribute('class', 'uin-edge-hit');
        const vis = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        vis.setAttribute('class', 'uin-edge');
        if (selectedEdgeId === edge.id) vis.setAttribute('data-sel', '1');
        const onPick = ev => {
          ev.stopPropagation();
          selectedEdgeId = selectedEdgeId === edge.id ? null : edge.id;
          selectedNodeId = null;
          renderBody();
        };
        hit.addEventListener('pointerdown', onPick);
        vis.addEventListener('pointerdown', onPick);
        svg.append(vis, hit);
        edgePaths.set(edge.id, { vis, hit });
      });

      draftPathEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      draftPathEl.setAttribute('class', 'uin-edge-draft');
      draftPathEl.style.display = 'none';
      svg.appendChild(draftPathEl);
      world.appendChild(svg);

      const connectedOuts = new Set(graph.edges.map(e => `${e.from}:${e.fromPort}`));
      const connectedIns = new Set(graph.edges.map(e => `${e.to}:${e.toPort}`));
      const cardEls = new Map();

      graph.nodes.forEach(nd => {
        const card = h('div', { c: 'uin-node' });
        card.style.transform = `translate3d(${nd.x}px, ${nd.y}px, 0)`;
        if (selectedNodeId === nd.id) card.setAttribute('data-sel', '1');
        cardEls.set(nd.id, card);

        const hdr = h('div', { c: 'uin-node-hdr' }, [
          h('span', { c: 'uin-node-title' }, nd.title),
          h('span', { c: 'uin-node-badge' }, nd.type)
        ]);

        hdr.addEventListener('pointerdown', ev => {
          ev.stopPropagation();
          if (selectedNodeId !== nd.id || selectedEdgeId) {
            selectNode(nd.id);
            cardEls.forEach((el, id) => id === nd.id ? el.setAttribute('data-sel', '1') : el.removeAttribute('data-sel'));
          }
          if (!cfg.editable) return;
          const startX = ev.clientX, startY = ev.clientY, origX = nd.x, origY = nd.y;
          let moved = false;

          const onMove = mv => {
            moved = true;
            nd.x = Math.round(origX + (mv.clientX - startX) / pan.scale);
            nd.y = Math.round(origY + (mv.clientY - startY) / pan.scale);
            card.style.transform = `translate3d(${nd.x}px, ${nd.y}px, 0)`;
            if (!rafId) {
              rafId = requestAnimationFrame(() => { rafId = 0; syncEdges(); });
            }
          };
          const onUp = () => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            if (rafId) { cancelAnimationFrame(rafId); rafId = 0; syncEdges(); }
            if (moved) emit();
          };
          window.addEventListener('pointermove', onMove);
          window.addEventListener('pointerup', onUp);
        });

        const body = h('div', { c: 'uin-node-body' });
        const inCol = h('div', { c: 'uin-ports-col in' });
        const outCol = h('div', { c: 'uin-ports-col out' });

        (nd.inputs || []).forEach(pName => {
          const dot = h('span', { c: 'uin-port-dot' });
          const isConn = connectedIns.has(`${nd.id}:${pName}`);
          if (isConn) dot.setAttribute('data-connected', '1');
          dot.addEventListener('pointerdown', ev => {
            ev.stopPropagation();
            if (pendingOut && pendingOut.nodeId !== nd.id) {
              const ok = connectPorts(pendingOut.nodeId, pendingOut.port, nd.id, pName);
              pendingOut = null;
              render();
              if (ok) UI.toast?.({ title: 'Connected', message: `${pName} linked`, type: 'success' });
            } else if (!pendingOut && isConn && cfg.editable && cfg.crud) {
              const hitEdge = graph.edges.find(e => e.to === nd.id && e.toPort === pName);
              if (hitEdge) {
                selectedEdgeId = hitEdge.id;
                selectedNodeId = null;
                renderBody();
              }
            }
          });
          inCol.appendChild(h('div', { c: 'uin-port-row' }, [dot, h('span', { c: 'uin-port-lbl' }, pName)]));
        });

        (nd.outputs || []).forEach(pName => {
          const dot = h('span', { c: 'uin-port-dot' });
          if (connectedOuts.has(`${nd.id}:${pName}`)) dot.setAttribute('data-connected', '1');
          if (pendingOut && pendingOut.nodeId === nd.id && pendingOut.port === pName) dot.setAttribute('data-active', '1');
          dot.addEventListener('pointerdown', ev => {
            ev.stopPropagation();
            if (!cfg.editable || !cfg.crud) return;
            pendingOut = (pendingOut && pendingOut.nodeId === nd.id && pendingOut.port === pName)
              ? null
              : { nodeId: nd.id, port: pName };
            renderBody();
          });
          outCol.appendChild(h('div', { c: 'uin-port-row' }, [h('span', { c: 'uin-port-lbl' }, pName), dot]));
        });

        body.append(inCol, outCol);
        card.append(hdr, body);
        world.appendChild(card);
      });

      stage.addEventListener('pointermove', ev => {
        if (!pendingOut) return;
        const r = world.getBoundingClientRect();
        const pt = { x: (ev.clientX - r.left) / pan.scale, y: (ev.clientY - r.top) / pan.scale };
        if (!rafId) {
          rafId = requestAnimationFrame(() => { rafId = 0; syncEdges(pt); });
        }
      });

      stage.addEventListener('pointerdown', ev => {
        if (ev.target !== stage && ev.target !== world) return;
        if (pendingOut || selectedEdgeId) {
          pendingOut = null;
          selectedEdgeId = null;
          renderBody();
          return;
        }
        const startX = ev.clientX, startY = ev.clientY, origPan = { ...pan };
        const onMove = mv => {
          pan.x = origPan.x + (mv.clientX - startX);
          pan.y = origPan.y + (mv.clientY - startY);
          applyTransform();
        };
        const onUp = () => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      });

      const hud = h('div', { c: 'uin-hud' });
      const hintText = pendingOut
        ? `Tap an input port to link "${pendingOut.port}" (tap empty space to cancel)`
        : (selectedEdgeId ? 'Link selected — tap Delete Link to disconnect' : 'Drag header to move · Tap output → input dot to link · Tap link/dot to disconnect');
      hud.appendChild(h('span', { c: 'uin-hint' }, hintText));

      const hudBtns = h('div', { c: 'uin-grp' });
      if (selectedEdgeId && cfg.editable && cfg.crud) {
        const s = h('div');
        hudBtns.appendChild(s);
        UI.createButton(s, { label: 'Delete Link', variant: 'destructive', onClick: () => disconnectEdge(selectedEdgeId) });
      }
      [
        ['−', () => { pan.scale = Math.max(0.55, +(pan.scale - 0.15).toFixed(2)); applyTransform(); }, false],
        [`${Math.round(pan.scale * 100)}%`, () => { pan = { x: 0, y: 0, scale: 1 }; applyTransform(); }, true],
        ['+', () => { pan.scale = Math.min(1.6, +(pan.scale + 0.15).toFixed(2)); applyTransform(); }, false],
        ['Auto Layout', autoLayout, false]
      ].forEach(([label, fn, isZoomLabel]) => {
        const s = h('div');
        hudBtns.appendChild(s);
        UI.createButton(s, { label, variant: 'outline', onClick: fn });
        if (isZoomLabel) {
          const btn = s.querySelector('button');
          if (btn) zoomTextEl = btn.querySelector('span') || btn;
        }
      });

      applyTransform();
      hud.appendChild(hudBtns);
      stage.append(world, hud);
      bodyHost.appendChild(stage);

      requestAnimationFrame(() => {
        graph.nodes.forEach(nd => {
          const card = cardEls.get(nd.id);
          if (!card) return;
          const cRect = card.getBoundingClientRect();
          card.querySelectorAll('.uin-port-dot').forEach(dot => {
            const dRect = dot.getBoundingClientRect();
            const row = dot.closest('.uin-port-row');
            const lbl = row?.querySelector('.uin-port-lbl')?.textContent;
            const dir = dot.closest('.uin-ports-col')?.classList.contains('out') ? 'out' : 'in';
            if (lbl) {
              portOffsets.set(`${nd.id}:${dir}:${lbl}`, {
                x: (dRect.left + dRect.width / 2 - cRect.left) / pan.scale,
                y: (dRect.top + dRect.height / 2 - cRect.top) / pan.scale
              });
            }
          });
        });
        syncEdges();
      });
    };

    const buildNodeInspectorPanel = (nd, idx, accApi) => {
      const panel = h('div', { c: 'uin-panel' });
      const nodeTitle = n => `${n.title} · [${n.type}] (${(n.inputs || []).length} in / ${(n.outputs || []).length} out)`;

      const row1 = h('div', { c: 'uin-grid' });
      const titleSlot = h('div'), typeSlot = h('div');
      row1.append(titleSlot, typeSlot);
      UI.createInput(titleSlot, {
        label: 'Node Title', value: nd.title, disabled: !cfg.editable,
        onChange: v => { nd.title = String(v || '').trim() || nd.id; accApi?.setLabel?.(idx, nodeTitle(nd), { silent: true }); emit(); }
      });
      UI.createSelect(typeSlot, {
        label: 'Node Type', options: typeOptions, value: nd.type,
        onChange: v => {
          if (!cfg.editable || !v || v === nd.type) return;
          nd.type = v;
          const spec = allTypes[v];
          if (spec) { nd.inputs = [...(spec.inputs || [])]; nd.outputs = [...(spec.outputs || [])]; }
          render(); emit();
        }
      });
      panel.appendChild(row1);

      if (UI.createNumberStepper) {
        const rowPos = h('div', { c: 'uin-grid' });
        const xSlot = h('div'), ySlot = h('div');
        rowPos.append(xSlot, ySlot);
        UI.createNumberStepper(xSlot, { label: 'X Position', value: nd.x, step: 20, onChange: v => { if (cfg.editable) { nd.x = Number(v) || 0; emit(); } } });
        UI.createNumberStepper(ySlot, { label: 'Y Position', value: nd.y, step: 20, onChange: v => { if (cfg.editable) { nd.y = Number(v) || 0; emit(); } } });
        panel.appendChild(rowPos);
      }

      if (UI.createTagInput) {
        const portsGrid = h('div', { c: 'uin-grid' });
        const inSlot = h('div'), outSlot = h('div');
        portsGrid.append(inSlot, outSlot);
        UI.createTagInput(inSlot, {
          label: 'Input Ports', tags: nd.inputs, value: nd.inputs, placeholder: 'Add input port...',
          onChange: tags => {
            if (!cfg.editable) return;
            nd.inputs = Array.isArray(tags) ? tags : [];
            graph.edges = graph.edges.filter(e => e.to !== nd.id || nd.inputs.includes(e.toPort));
            accApi?.setLabel?.(idx, nodeTitle(nd), { silent: true }); emit();
          }
        });
        UI.createTagInput(outSlot, {
          label: 'Output Ports', tags: nd.outputs, value: nd.outputs, placeholder: 'Add output port...',
          onChange: tags => {
            if (!cfg.editable) return;
            nd.outputs = Array.isArray(tags) ? tags : [];
            graph.edges = graph.edges.filter(e => e.from !== nd.id || nd.outputs.includes(e.fromPort));
            accApi?.setLabel?.(idx, nodeTitle(nd), { silent: true }); emit();
          }
        });
        panel.appendChild(portsGrid);
      }

      const dataSec = h('div', { c: 'uin-sec' });
      dataSec.appendChild(h('span', { c: 'ui-lbl' }, 'Node Data / Config'));
      const dataHost = h('div');
      dataSec.appendChild(dataHost);
      if (typeof UI.createJSON === 'function') {
        UI.createJSON(dataHost, { value: nd.data || {}, editable: cfg.editable, crud: cfg.crud, onChange: nextData => { nd.data = nextData; emit(); } });
      } else {
        Object.entries(nd.data || {}).forEach(([k, v]) => {
          const r = h('div', { s: 'margin-bottom:.35rem' });
          dataHost.appendChild(r);
          UI.createInput(r, { label: k, value: String(v ?? ''), disabled: !cfg.editable, onChange: nv => { nd.data[k] = nv; emit(); } });
        });
      }
      panel.appendChild(dataSec);

      if (cfg.editable && cfg.crud) {
        const actRow = h('div', { c: 'uin-grp' });
        const dupSlot = h('div'), focusSlot = h('div');
        actRow.append(dupSlot, focusSlot);
        UI.createButton(dupSlot, {
          label: '⧉ Duplicate Node', variant: 'outline',
          onClick: () => {
            const copy = { ...clone(nd), id: nextNodeId(), title: `${nd.title} Copy`, x: nd.x + 35, y: nd.y + 35 };
            graph.nodes.splice(idx + 1, 0, copy);
            selectNode(copy.id); render(); emit();
          }
        });
        UI.createButton(focusSlot, {
          label: 'Show on Canvas', variant: 'outline',
          onClick: () => { selectNode(nd.id); viewMode = 'canvas'; render(); }
        });
        panel.appendChild(actRow);
      }
      return panel;
    };

    const renderInspector = () => {
      if (!graph.nodes.length) {
        bodyHost.appendChild(h('div', { c: 'uin-empty' }, 'No nodes yet. Use the toolbar above to add a node.'));
        return;
      }
      const accHost = h('div');
      bodyHost.appendChild(accHost);
      const openIndices = graph.nodes.map((n, i) => (openNodeIds.has(n.id) ? i : -1)).filter(i => i >= 0);
      let accApi = null;
      accApi = UI.createAccordion(accHost, graph.nodes.map((nd, idx) => ({
        id: nd.id,
        title: `${nd.title} · [${nd.type}] (${(nd.inputs || []).length} in / ${(nd.outputs || []).length} out)`,
        content: buildNodeInspectorPanel(nd, idx, accApi)
      })), {
        multiple: true, openIndices, showRemove: cfg.editable && cfg.crud,
        onToggle: (tIdx, isOpen) => {
          const item = graph.nodes[tIdx];
          if (item) isOpen ? openNodeIds.add(item.id) : openNodeIds.delete(item.id);
        },
        onRemove: (_item, rIdx) => { const rem = graph.nodes[rIdx]; if (rem) removeNode(rem.id); }
      });
    };

    const renderJsonView = () => {
      const wrap = h('div', { c: 'uin-src-wrap' });
      const bar = h('div', { c: 'uin-grp' });
      const b1 = h('div'), b2 = h('div');
      bar.append(b1, b2);
      const ta = h('textarea', { c: 'uin-src-ta' });
      ta.value = JSON.stringify(graph, null, 2);
      UI.createButton(b1, {
        label: 'Apply Graph JSON', variant: 'primary',
        onClick: () => {
          try {
            graph = normalizeGraph(JSON.parse(ta.value));
            openNodeIds.clear();
            if (graph.nodes[0]) openNodeIds.add(graph.nodes[0].id);
            render(); emit();
            UI.toast?.({ title: 'Graph Updated', message: `${graph.nodes.length} nodes`, type: 'success' });
          } catch (err) {
            UI.toast?.({ title: 'Invalid JSON', message: err.message, type: 'error' });
          }
        }
      });
      UI.createButton(b2, { label: 'Format', variant: 'outline', onClick: () => { try { ta.value = JSON.stringify(JSON.parse(ta.value), null, 2); } catch {} } });
      wrap.append(bar, ta);
      bodyHost.appendChild(wrap);
    };

    const renderBody = () => {
      bodyHost.innerHTML = '';
      if (viewMode === 'inspector') return renderInspector();
      if (viewMode === 'json') return renderJsonView();
      return renderCanvas();
    };

    const render = () => { buildToolbar(); renderBody(); };
    render();

    const api = {
      el: root,
      get: () => clone(graph),
      getValue: () => clone(graph),
      set: (nextGraph, silent = false) => {
        graph = normalizeGraph(nextGraph);
        openNodeIds.clear();
        selectedEdgeId = null;
        pendingOut = null;
        selectedNodeId = graph.nodes[0]?.id || null;
        if (selectedNodeId) openNodeIds.add(selectedNodeId);
        render();
        if (!silent) emit();
      },
      setValue(nextGraph, silent = false) { api.set(nextGraph, silent); },
      addNode, removeNode,
      connect: (from, fromPort, to, toPort) => { const ok = connectPorts(from, fromPort, to, toPort); if (ok) render(); return ok; },
      disconnect: disconnectEdge,
      autoLayout,
      resetView: () => { pan = { x: 0, y: 0, scale: 1 }; if (viewMode === 'canvas') renderBody(); },
      setView: mode => { if (['canvas', 'inspector', 'json'].includes(mode)) { viewMode = mode; render(); } },
      destroy: () => { host.innerHTML = ''; }
    };
    return api;
  };
})(window);

