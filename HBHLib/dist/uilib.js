(function (g) {
  if (g.UILib) return;
  const NAMED_COLORS = [
    { label: 'AliceBlue', value: '#F0F8FF' }, { label: 'AntiqueWhite', value: '#FAEBD7' }, { label: 'Aqua', value: '#00FFFF' },
    { label: 'Aquamarine', value: '#7FFFD4' }, { label: 'Azure', value: '#F0FFFF' }, { label: 'Beige', value: '#F5F5DC' },
    { label: 'Bisque', value: '#FFE4C4' }, { label: 'Black', value: '#000000' }, { label: 'BlanchedAlmond', value: '#FFEBCD' },
    { label: 'Blue', value: '#0000FF' }, { label: 'BlueViolet', value: '#8A2BE2' }, { label: 'Brown', value: '#A52A2A' },
    { label: 'BurlyWood', value: '#DEB887' }, { label: 'CadetBlue', value: '#5F9EA0' }, { label: 'Chartreuse', value: '#7FFF00' },
    { label: 'Chocolate', value: '#D2691E' }, { label: 'Coral', value: '#FF7F50' }, { label: 'CornflowerBlue', value: '#6495ED' },
    { label: 'Cornsilk', value: '#FFF8DC' }, { label: 'Crimson', value: '#DC143C' }, { label: 'Cyan', value: '#00FFFF' },
    { label: 'DarkBlue', value: '#00008B' }, { label: 'DarkCyan', value: '#008B8B' }, { label: 'DarkGoldenRod', value: '#B8860B' },
    { label: 'DarkGray', value: '#A9A9A9' }, { label: 'DarkGreen', value: '#006400' }, { label: 'DarkKhaki', value: '#BDB76B' },
    { label: 'DarkMagenta', value: '#8B008B' }, { label: 'DarkOliveGreen', value: '#556B2F' }, { label: 'DarkOrange', value: '#FF8C00' },
    { label: 'DarkOrchid', value: '#9932CC' }, { label: 'DarkRed', value: '#8B0000' }, { label: 'DarkSalmon', value: '#E9967A' },
    { label: 'DarkSeaGreen', value: '#8FBC8F' }, { label: 'DarkSlateBlue', value: '#483D8B' }, { label: 'DarkSlateGray', value: '#2F4F4F' },
    { label: 'DarkTurquoise', value: '#00CED1' }, { label: 'DarkViolet', value: '#9400D3' }, { label: 'DeepPink', value: '#FF1493' },
    { label: 'DeepSkyBlue', value: '#00BFFF' }, { label: 'DimGray', value: '#696969' }, { label: 'DodgerBlue', value: '#1E90FF' },
    { label: 'FireBrick', value: '#B22222' }, { label: 'FloralWhite', value: '#FFFAF0' }, { label: 'ForestGreen', value: '#228B22' },
    { label: 'Fuchsia', value: '#FF00FF' }, { label: 'Gainsboro', value: '#DCDCDC' }, { label: 'GhostWhite', value: '#F8F8FF' },
    { label: 'Gold', value: '#FFD700' }, { label: 'GoldenRod', value: '#DAA520' }, { label: 'Gray', value: '#808080' },
    { label: 'Green', value: '#008000' }, { label: 'GreenYellow', value: '#ADFF2F' }, { label: 'HoneyDew', value: '#F0FFF0' },
    { label: 'HotPink', value: '#FF69B4' }, { label: 'IndianRed', value: '#CD5C5C' }, { label: 'Indigo', value: '#4B0082' },
    { label: 'Ivory', value: '#FFFFF0' }, { label: 'Khaki', value: '#F0E68C' }, { label: 'Lavender', value: '#E6E6FA' },
    { label: 'LavenderBlush', value: '#FFF0F5' }, { label: 'LawnGreen', value: '#7CFC00' }, { label: 'LemonChiffon', value: '#FFFACD' },
    { label: 'LightBlue', value: '#ADD8E6' }, { label: 'LightCoral', value: '#F08080' }, { label: 'LightCyan', value: '#E0FFFF' },
    { label: 'LightGoldenRodYellow', value: '#FAFAD2' }, { label: 'LightGray', value: '#D3D3D3' }, { label: 'LightGreen', value: '#90EE90' },
    { label: 'LightPink', value: '#FFB6C1' }, { label: 'LightSalmon', value: '#FFA07A' }, { label: 'LightSeaGreen', value: '#20B2AA' },
    { label: 'LightSkyBlue', value: '#87CEFA' }, { label: 'LightSlateGray', value: '#778899' }, { label: 'LightSteelBlue', value: '#B0C4DE' },
    { label: 'LightYellow', value: '#FFFFE0' }, { label: 'Lime', value: '#00FF00' }, { label: 'LimeGreen', value: '#32CD32' },
    { label: 'Linen', value: '#FAF0E6' }, { label: 'Magenta', value: '#FF00FF' }, { label: 'Maroon', value: '#800000' },
    { label: 'MediumAquaMarine', value: '#66CDAA' }, { label: 'MediumBlue', value: '#0000CD' }, { label: 'MediumOrchid', value: '#BA55D3' },
    { label: 'MediumPurple', value: '#9370DB' }, { label: 'MediumSeaGreen', value: '#3CB371' }, { label: 'MediumSlateBlue', value: '#7B68EE' },
    { label: 'MediumSpringGreen', value: '#00FA9A' }, { label: 'MediumTurquoise', value: '#48D1CC' }, { label: 'MediumVioletRed', value: '#C71585' },
    { label: 'MidnightBlue', value: '#191970' }, { label: 'MintCream', value: '#F5FFFA' }, { label: 'MistyRose', value: '#FFE4E1' },
    { label: 'Moccasin', value: '#FFE4B5' }, { label: 'NavajoWhite', value: '#FFDEAD' }, { label: 'Navy', value: '#000080' },
    { label: 'OldLace', value: '#FDF5E6' }, { label: 'Olive', value: '#808000' }, { label: 'OliveDrab', value: '#6B8E23' },
    { label: 'Orange', value: '#FFA500' }, { label: 'OrangeRed', value: '#FF4500' }, { label: 'Orchid', value: '#DA70D6' },
    { label: 'PaleGoldenRod', value: '#EEE8AA' }, { label: 'PaleGreen', value: '#98FB98' }, { label: 'PaleTurquoise', value: '#AFEEEE' },
    { label: 'PaleVioletRed', value: '#DB7093' }, { label: 'PapayaWhip', value: '#FFEFD5' }, { label: 'PeachPuff', value: '#FFDAB9' },
    { label: 'Peru', value: '#CD853F' }, { label: 'Pink', value: '#FFC0CB' }, { label: 'Plum', value: '#DDA0DD' },
    { label: 'PowderBlue', value: '#B0E0E6' }, { label: 'Purple', value: '#800080' }, { label: 'Red', value: '#FF0000' },
    { label: 'RosyBrown', value: '#BC8F8F' }, { label: 'RoyalBlue', value: '#4169E1' }, { label: 'SaddleBrown', value: '#8B4513' },
    { label: 'Salmon', value: '#FA8072' }, { label: 'SandyBrown', value: '#F4A460' }, { label: 'SeaGreen', value: '#2E8B57' },
    { label: 'SeaShell', value: '#FFF5EE' }, { label: 'Sienna', value: '#A0522D' }, { label: 'Silver', value: '#C0C0C0' },
    { label: 'SkyBlue', value: '#87CEEB' }, { label: 'SlateBlue', value: '#6A5ACD' }, { label: 'SlateGray', value: '#708090' },
    { label: 'Snow', value: '#FFFAFA' }, { label: 'SpringGreen', value: '#00FF7F' }, { label: 'SteelBlue', value: '#4682B4' },
    { label: 'Tan', value: '#D2B48C' }, { label: 'Teal', value: '#008080' }, { label: 'Thistle', value: '#D8BFD8' },
    { label: 'Tomato', value: '#FF6347' }, { label: 'Turquoise', value: '#40E0D0' }, { label: 'Violet', value: '#EE82EE' },
    { label: 'Wheat', value: '#F5DEB3' }, { label: 'White', value: '#FFFFFF' }, { label: 'WhiteSmoke', value: '#F5F5F5' },
    { label: 'Yellow', value: '#FFFF00' }, { label: 'YellowGreen', value: '#9ACD32' }
  ], CSS = `
.ui-w { box-sizing: border-box; font-family: inherit; color: hsl(var(--foreground)); max-width: 100%; min-width: 0; }
.ui-w *, .ui-w *::before, .ui-w *::after { box-sizing: border-box; min-width: 0; }
.ui-col { display: flex; flex-direction: column; gap: .35rem; width: 100%; }
.ui-row { display: flex; align-items: center; gap: .45rem; flex-wrap: wrap; max-width: 100%; }
.ui-lbl { font-size: .82rem; font-weight: 500; color: hsl(var(--foreground)); word-break: break-word; }
.ui-box { display: flex; align-items: center; gap: .35rem; width: 100%; min-height: 2.3rem; padding: .35rem .55rem; background: hsl(var(--background)); border: 1px solid hsl(var(--input)); border-radius: var(--radius); color: hsl(var(--foreground)); font-size: .85rem; transition: border-color .15s, box-shadow .15s; }
.ui-box:focus-within { outline: none; border-color: hsl(var(--ring)); box-shadow: 0 0 0 2px hsl(var(--ring)/.2); }
.ui-box[data-err="1"] { border-color: hsl(var(--destructive, 0 84% 60%)); }
.ui-ed { flex: 1; min-width: 0; border: none; background: transparent; outline: none; color: hsl(var(--foreground)); font-size: .85rem; font-family: inherit; padding: 0; line-height: 1.4; width: 100%; }
.ui-err { font-size: .72rem; color: hsl(var(--destructive, 0 84% 60%)); min-height: .9rem; word-break: break-word; }
.ui-btn { display: inline-flex; align-items: center; justify-content: center; gap: .35rem; padding: .42rem .75rem; min-height: 2.2rem; border-radius: var(--radius); font-size: .82rem; font-weight: 500; cursor: pointer; border: 1px solid transparent; transition: opacity .15s, background .15s; user-select: none; max-width: 100%; word-break: break-word; text-align: center; flex-shrink: 0; }
.ui-btn:active { transform: scale(.98); }
.ui-pri { background: hsl(var(--primary)); color: hsl(var(--primary-foreground)); }
.ui-sec { background: hsl(var(--secondary)); color: hsl(var(--secondary-foreground)); }
.ui-out { background: transparent; border-color: hsl(var(--border)); color: hsl(var(--foreground)); }
.ui-out:hover { background: hsl(var(--muted)); }
.ui-ico { padding: .22rem; min-height: 1.65rem; min-width: 1.65rem; background: transparent; color: hsl(var(--muted-foreground)); border-radius: var(--radius); cursor: pointer; border: none; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
.ui-ico:hover { background: hsl(var(--muted)); color: hsl(var(--foreground)); }
.ui-chk { display: inline-flex; align-items: center; gap: .5rem; cursor: pointer; user-select: none; font-size: .84rem; max-width: 100%; vertical-align: middle; line-height: 1.2; }
.ui-chk-b { width: 1.1rem; height: 1.1rem; border-radius: calc(var(--radius)*.5); border: 1.5px solid hsl(var(--primary)); display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: .75rem; background: hsl(var(--background)); transition: background .15s, border-color .15s; }
.ui-chk-b[data-on="1"] { background: hsl(var(--primary)); color: hsl(var(--primary-foreground)); }
.ui-rad { display: inline-flex; align-items: center; gap: .45rem; cursor: pointer; user-select: none; font-size: .84rem; max-width: 100%; }
.ui-rad-d { width: 1.05rem; height: 1.05rem; border-radius: 9999px; border: 1.5px solid hsl(var(--primary)); display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
.ui-rad-d::after { content: ""; width: .5rem; height: .5rem; border-radius: 9999px; background: hsl(var(--primary)); transform: scale(0); transition: transform .15s; }
.ui-rad-d[data-on="1"]::after { transform: scale(1); }
.ui-sw { width: 2.3rem; height: 1.25rem; border-radius: 9999px; background: hsl(var(--muted)); border: 1px solid hsl(var(--border)); padding: 2px; cursor: pointer; display: inline-flex; align-items: center; flex-shrink: 0; }
.ui-sw[data-on="1"] { background: hsl(var(--primary)); border-color: hsl(var(--primary)); }
.ui-sw-t { width: .9rem; height: .9rem; border-radius: 9999px; background: hsl(var(--background)); transition: transform .18s; }
.ui-sw[data-on="1"] .ui-sw-t { transform: translateX(1rem); background: hsl(var(--primary-foreground)); }
.ui-sl-tr { position: relative; width: 100%; min-width: 0; height: .45rem; background: hsl(var(--secondary)); border-radius: 9999px; cursor: pointer; touch-action: none; user-select: none; margin: .45rem 0; }
.ui-sl-fl { position: absolute; left: 0; top: 0; bottom: 0; background: hsl(var(--primary)); border-radius: 9999px; pointer-events: none; }
.ui-sl-th { position: absolute; top: 50%; width: 1rem; height: 1rem; background: hsl(var(--background)); border: 2px solid hsl(var(--primary)); border-radius: 9999px; transform: translate(-50%, -50%); cursor: grab; touch-action: none; user-select: none; z-index: 2; }
.ui-sl-th:active { cursor: grabbing; }
.ui-pop-w { position: relative; width: 100%; }
.ui-opt { padding: .38rem .5rem; border-radius: calc(var(--radius)*.7); font-size: .82rem; cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: .35rem; }
.ui-opt:hover, .ui-opt[data-on="1"] { background: hsl(var(--primary)/.12); color: hsl(var(--primary)); font-weight: 500; }
.ui-num { display: inline-flex; align-items: stretch; border: 1px solid hsl(var(--input)); border-radius: var(--radius); background: hsl(var(--background)); overflow: hidden; max-width: 100%; height: 1.95rem; }
.ui-num-b { width: 1.65rem; min-width: 1.65rem; flex: 0 0 1.65rem; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; user-select: none; touch-action: none; background: hsl(var(--muted)/.6); color: hsl(var(--foreground)); font-weight: 700; font-size: .88rem; line-height: 1; transition: background .12s, color .12s; }
.ui-num-b:hover { background: hsl(var(--primary)/.14); color: hsl(var(--primary)); }
.ui-num-b:active { background: hsl(var(--primary)); color: hsl(var(--primary-foreground)); }
.ui-num-v { flex: 1 1 auto; min-width: 1.55rem; display: inline-flex; align-items: center; justify-content: center; text-align: center; font-size: .8rem; font-weight: 600; padding: 0 .2rem; font-variant-numeric: tabular-nums; }
.ui-tm-row { display: grid; grid-template-columns: repeat(var(--cols, 3), minmax(0, 1fr)); gap: .25rem; width: 100%; background: hsl(var(--muted)/.32); padding: .22rem; border-radius: var(--radius); border: 1px solid hsl(var(--border)); }
.ui-tm-unit { display: flex; flex-direction: column; align-items: center; gap: .15rem; width: 100%; min-width: 0; }
.ui-tm-unit .ui-num { width: 100%; display: flex; }
.ui-tm-tag { font-size: .64rem; font-weight: 700; text-transform: uppercase; letter-spacing: .02em; color: hsl(var(--muted-foreground)); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
.ui-tabs { display: flex; flex-wrap: wrap; gap: .2rem; padding: .2rem; background: hsl(var(--muted)); border-radius: var(--radius); width: 100%; }
.ui-tab { padding: .35rem .6rem; border-radius: calc(var(--radius)*.7); font-size: .8rem; font-weight: 500; cursor: pointer; color: hsl(var(--muted-foreground)); flex: 1 1 auto; text-align: center; }
.ui-tab[data-on="1"] { background: hsl(var(--background)); color: hsl(var(--foreground)); box-shadow: 0 1px 2px hsl(var(--foreground)/.1); }
.ui-acc { border: 1px solid hsl(var(--border)); border-radius: var(--radius); overflow: hidden; background: hsl(var(--card)); }
.ui-acc-h { padding: .55rem .7rem; font-weight: 500; font-size: .84rem; cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: .4rem; }
.ui-acc-b { padding: .55rem .7rem; font-size: .8rem; color: hsl(var(--muted-foreground)); display: none; border-top: 1px solid hsl(var(--border)); }
.ui-acc[data-on="1"] .ui-acc-b { display: block; }
.ui-cp-sv { position: relative; width: 100%; height: 7rem; border-radius: calc(var(--radius)*.7); cursor: crosshair; touch-action: none; overflow: hidden; margin-bottom: .45rem; }
.ui-cp-sv::before { content: ""; position: absolute; inset: 0; background: linear-gradient(to right, #fff, transparent); }
.ui-cp-sv::after { content: ""; position: absolute; inset: 0; background: linear-gradient(to top, #000, transparent); }
.ui-cp-cur { position: absolute; width: .75rem; height: .75rem; border: 2px solid #fff; border-radius: 9999px; box-shadow: 0 0 2px #000; transform: translate(-50%,-50%); z-index: 2; pointer-events: none; }
.ui-cp-bar { position: relative; width: 100%; height: .65rem; border-radius: 9999px; cursor: pointer; touch-action: none; margin-bottom: .45rem; border: 1px solid hsl(var(--border)); }
.ui-cp-hue { background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00); }
.ui-cp-out-row { display: flex; align-items: center; gap: .35rem; width: 100%; flex-wrap: nowrap; }
.ui-cp-out-inp { flex: 1 1 auto; min-width: 0; height: 2.2rem; padding: 0 .5rem; border: 1px solid hsl(var(--input)); border-radius: var(--radius); background: hsl(var(--background)); color: hsl(var(--foreground)); font-family: monospace; font-size: .78rem; outline: none; }
.ui-cp-out-inp:focus { border-color: hsl(var(--ring)); }
.ui-cp-copy { height: 2.2rem; padding: 0 .75rem; border-radius: var(--radius); border: 1px solid hsl(var(--border)); background: hsl(var(--secondary)); color: hsl(var(--secondary-foreground)); font-size: .78rem; font-weight: 600; cursor: pointer; white-space: nowrap; flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center; }
.ui-cp-copy:hover { background: hsl(var(--primary)); color: hsl(var(--primary-foreground)); border-color: hsl(var(--primary)); }
.ui-cal-g { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 2px; text-align: center; font-size: .75rem; }
.ui-yr-g { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; text-align: center; font-size: .78rem; max-height: 11rem; overflow-y: auto; padding: 2px; }
.ui-cal-d { padding: .28rem 0; border-radius: calc(var(--radius)*.6); cursor: pointer; }
.ui-cal-d:hover { background: hsl(var(--muted)); }
.ui-cal-d[data-on="1"] { background: hsl(var(--primary)); color: hsl(var(--primary-foreground)); font-weight: 600; }
.ui-pill { padding: .22rem .48rem; border-radius: calc(var(--radius)*.6); font-size: .74rem; font-weight: 600; cursor: pointer; background: hsl(var(--muted)); color: hsl(var(--foreground)); border: none; display: inline-flex; align-items: center; gap: .25rem; }
.ui-pill:hover { background: hsl(var(--primary)/.15); color: hsl(var(--primary)); }
.ui-tst { pointer-events: auto; background: hsl(var(--card)); color: hsl(var(--card-foreground)); border: 1px solid hsl(var(--border)); border-left: 3px solid hsl(var(--primary)); border-radius: var(--radius); padding: .55rem .7rem; box-shadow: 0 8px 20px hsl(var(--foreground)/.15); display: flex; justify-content: space-between; gap: .4rem; font-size: .8rem; }
.ui-tst[data-t="success"] { border-left-color: hsl(var(--success, 142 71% 45%)); }
.ui-tst[data-t="error"] { border-left-color: hsl(var(--destructive, 0 84% 60%)); }
.ui-tst[data-t="warning"] { border-left-color: hsl(var(--warning, 38 92% 50%)); }
.ui-bdg { display: inline-flex; align-items: center; gap: .25rem; padding: .15rem .5rem; border-radius: 9999px; font-size: .72rem; font-weight: 600; background: hsl(var(--secondary)); color: hsl(var(--secondary-foreground)); border: 1px solid hsl(var(--border)); }
.ui-bdg[data-v="primary"] { background: hsl(var(--primary)/.14); color: hsl(var(--primary)); border-color: hsl(var(--primary)/.3); }
.ui-bdg[data-v="success"] { background: hsl(var(--success, 142 71% 45%)/.14); color: hsl(var(--success, 142 71% 45%)); border-color: hsl(var(--success, 142 71% 45%)/.3); }
.ui-bdg[data-v="danger"] { background: hsl(var(--destructive, 0 84% 60%)/.14); color: hsl(var(--destructive, 0 84% 60%)); border-color: hsl(var(--destructive, 0 84% 60%)/.3); }
.ui-prg-tr { width: 100%; height: .55rem; background: hsl(var(--secondary)); border-radius: 9999px; overflow: hidden; border: 1px solid hsl(var(--border)); }
.ui-prg-fl { height: 100%; background: hsl(var(--primary)); transition: width .25s ease; border-radius: 9999px; }
.ui-avt { display: inline-flex; align-items: center; justify-content: center; border-radius: 9999px; background: hsl(var(--primary)/.15); color: hsl(var(--primary)); font-weight: 700; overflow: hidden; border: 1px solid hsl(var(--border)); flex-shrink: 0; }
.ui-alrt { padding: .65rem .8rem; border-radius: var(--radius); border: 1px solid hsl(var(--border)); background: hsl(var(--muted)/.45); display: flex; align-items: flex-start; gap: .55rem; font-size: .82rem; }
.ui-alrt[data-t="warning"] { border-left: 3px solid hsl(38 92% 50%); }
.ui-alrt[data-t="danger"] { border-left: 3px solid hsl(var(--destructive, 0 84% 60%)); }
.ui-alrt[data-t="success"] { border-left: 3px solid hsl(var(--success, 142 71% 45%)); }
.ui-tags-box { display: flex; flex-wrap: wrap; align-items: center; gap: .3rem; padding: .3rem .45rem; border: 1px solid hsl(var(--input)); border-radius: var(--radius); background: hsl(var(--background)); min-height: 2.3rem; cursor: text; }
.ui-tag-chip { overflow-wrap: break-word; display: inline-flex; align-items: center; gap: .25rem; padding: .12rem .45rem; border-radius: calc(var(--radius)*.6); background: hsl(var(--primary)/.12); color: hsl(var(--primary)); font-size: .75rem; font-weight: 500; }
.ui-tag-x { cursor: pointer; font-weight: 700; opacity: .75; }
.ui-tag-x:hover { opacity: 1; }
.ui-pop { position: absolute; top: 0; left: 0; z-index: 99995; background: hsl(var(--card)); color: hsl(var(--card-foreground)); border: 1px solid hsl(var(--border)); border-radius: var(--radius); box-shadow: 0 8px 24px hsl(var(--foreground)/.14); padding: .65rem; display: none; width: max-content; min-width: min(14.5rem, calc(100vw - 1rem)); max-width: min(21rem, calc(100vw - 1rem)); }
.ui-pop[data-open="1"] { display: block; }
.ui-tst-s { position: fixed; bottom: .75rem; right: .75rem; z-index: 99999; display: flex; flex-direction: column-reverse; gap: .4rem; width: min(20rem, calc(100vw - 1.5rem)); pointer-events: none; }
.ui-tst-s[data-remote="1"] { position: absolute; top: auto; }
.ui-mdl-b { position: fixed; inset: 0; z-index: 99990; background: hsl(var(--foreground)/.45); display: flex; align-items: center; justify-content: center; padding: .75rem; overflow-y: auto; }
.ui-mdl-b[data-remote="1"] { position: absolute; inset: auto 0 auto 0; }
.ui-mdl { background: hsl(var(--card)); color: hsl(var(--card-foreground)); border: 1px solid hsl(var(--border)); border-radius: var(--radius); width: 100%; max-width: min(27rem, calc(100vw - 1.5rem)); max-height: calc(100% - 1rem); overflow-y: auto; padding: .95rem; box-shadow: 0 12px 32px hsl(var(--foreground)/.2); }
.ui-draggable-handle { cursor: grab; touch-action: none; user-select: none; } .ui-draggable-handle:active { cursor: grabbing; } .ui-draggable-disabled { cursor: default; touch-action: auto; }
@media (max-width: 340px) {
  .ui-tm-row { gap: .2rem; padding: .3rem; }
  .ui-tm-unit .ui-num { height: 1.75rem; }
  .ui-tm-unit .ui-num-b { width: 1.25rem; min-width: 1.25rem; flex: 0 0 1.25rem; font-size: .78rem; }
  .ui-tm-unit .ui-num-v { min-width: 1.15rem; font-size: .74rem; padding: 0 .1rem; }
}
@media (max-width: 210px) { .ui-tm-row { grid-template-columns: 1fr; } }
/** MVP=MiniVideoPlayer **/
.ui-mvp { display: flex; flex-direction: column; gap: .45rem; width: 100%; height: 100%; }
.ui-mvp-top { display: flex; justify-content: flex-end; align-items: center; width: 100%; }
.ui-mvp-time { font-family: ui-monospace, monospace; font-size: .74rem; color: hsl(var(--muted-foreground)); white-space: nowrap; }
.ui-mvp-stage { position: relative; width: 100%; flex: 1 1 auto; overflow: hidden; border-radius: calc(var(--radius) * .75); background: hsl(var(--background)); display: flex; align-items: center; justify-content: center; }
.ui-mvp-vid { width: 100%; height: 100%; object-fit: contain; display: block; }
.ui-mvp-bar { display: flex; align-items: center; gap: .5rem; width: 100%; }
.ui-mvp-btn { flex: 0 0 auto; }
.ui-mvp-sl { flex: 1 1 auto; width: 100%; }
`, init = () => { if (!document.getElementById('uilib-css')) { const s = document.createElement('style'); s.id = 'uilib-css'; s.textContent = CSS; document.head.appendChild(s); } },
    h = (t, a, c) => { const n = document.createElement(t); if (a) Object.entries(a).forEach(([k, v]) => { if (k === 'c') n.className = v; else if (k === 's') n.style.cssText = v; else if (k === 'html') n.innerHTML = v; else if (k.startsWith('on') && v) n.addEventListener(k.slice(2).toLowerCase(), v); else if (v != null) n.setAttribute(k, v); }); (Array.isArray(c) ? c : [c]).forEach(x => { if (x != null) n.appendChild(typeof x === 'object' ? x : document.createTextNode(String(x))); }); return n; },
    mount = (t, el) => { init(); if (t) t.appendChild(el); return el; },
    clamp = (n, min, max) => Math.min(max, Math.max(min, n)),
    bindDrag = (el, fn) => { let d = 0; const mv = e => { if (d) fn(e); }; el.addEventListener('pointerdown', e => { d = 1; el.setPointerCapture(e.pointerId); fn(e); }); el.addEventListener('pointermove', mv); el.addEventListener('pointerup', () => d = 0); el.addEventListener('pointercancel', () => d = 0); },
    getRandomHex = () => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0').toUpperCase(),
    popovers = [], accSavedState = new WeakMap(), accParentState = new WeakMap();
  const fmtTime = sec => {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const total = Math.floor(sec),
      m = Math.floor(total / 60),
      s = total % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };
  // const stateApi = (get, set, extra = {}) => ({ get, set, getValue: get, setValue: set, ...extra });
  const stateApi = (get, set, extra = {}) => {
    const host = extra.el || null, api = { get, set, getValue: get, setValue: set, ...extra };
    if (!host) return api;
    return new Proxy(api, {
      get(t, p, r) {
        if (p in t) return Reflect.get(t, p, r);
        const v = Reflect.get(host, p, host);
        return typeof v === 'function' ? v.bind(host) : v;
      },
      set(t, p, v, r) {
        if (p in t) return Reflect.set(t, p, v, r);
        return Reflect.set(host, p, v, host);
      }
    });
  };
  let remoteViewport = null;
  const requestRemoteViewport = () => { if (window.parent && window.parent !== window) window.parent.postMessage({ type: 'remote-request-viewport' }, '*'); }, syncOverlayPositions = () => {
    if (!remoteViewport) return;
    const tst = document.getElementById('ui-tst-s');
    if (tst) {
      tst.setAttribute('data-remote', '1'); tst.style.top = 'auto';
      const visibleBottom = remoteViewport.top + remoteViewport.height;
      const tstH = tst.offsetHeight || 64;
      tst.style.bottom = 'auto';
      tst.style.top = Math.max(remoteViewport.top + 12, Math.round(visibleBottom - tstH - 12)) + 'px';
    }
    document.querySelectorAll('.ui-mdl-b').forEach(bd => {
      bd.setAttribute('data-remote', '1'); bd.style.top = '0px'; bd.style.bottom = 'auto';
      bd.style.minHeight = Math.max(document.documentElement.scrollHeight, remoteViewport.top + remoteViewport.height) + 'px';
      bd.style.alignItems = 'flex-start';
      const card = bd.querySelector('.ui-mdl');
      if (card) {
        const cardH = card.offsetHeight || 220;
        const desiredTop = remoteViewport.centerY ? remoteViewport.centerY - cardH / 2 : remoteViewport.top + Math.max(16, (remoteViewport.height - cardH) / 2);
        card.style.marginTop = Math.round(Math.max(remoteViewport.top + 12, desiredTop)) + 'px';
      }
    });
  };
  window.addEventListener('message', (e) => { if (e.data?.type === 'remote-viewport') { remoteViewport = { top: Math.max(0, Number(e.data.top) || 0), height: Math.max(200, Number(e.data.height) || window.innerHeight) }; syncOverlayPositions(); } });
  document.addEventListener('nested-click', () => { });
  document.addEventListener('click', (e) => {
    if (e.__uiPopHandled) return;
    popovers.forEach(p => {
      if (p.el.getAttribute('data-open') === '1') {
        if (!document.contains(p.trg)) {
          p.el.setAttribute('data-open', '0');
          p.trg.setAttribute('data-open', '0');
          p.onClose && p.onClose();
          return;
        }
        const isInside = p.trg.contains(e.target) || p.el.contains(e.target) || !!e.target.closest('.ui-pop');
        if (!isInside) {
          p.el.setAttribute('data-open', '0');
          p.trg.setAttribute('data-open', '0');
          p.onClose && p.onClose();
        }
      }
    });
  });
  const positionPop = (p, trg, clickClientX = null) => {
    init();
    if (p.parentNode !== document.body) document.body.appendChild(p);
    p.style.maxWidth = `calc(100vw - 16px)`;

    const pad = 8;
    const rect = trg.getBoundingClientRect();
    const docLeft = window.scrollX || document.documentElement.scrollLeft || 0;
    const docTop = window.scrollY || document.documentElement.scrollTop || 0;
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const bodyW = Math.max(vw, document.documentElement.scrollWidth || 0);
    const bodyH = Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0, window.innerHeight);

    const popW = Math.min(p.offsetWidth || 240, vw - pad * 2);
    const popH = p.offsetHeight || 220;

    const anchorX = typeof clickClientX === 'number' && !Number.isNaN(clickClientX)
      ? clickClientX + docLeft
      : rect.left + docLeft;

    const minLeft = docLeft + pad;
    const maxLeft = Math.max(minLeft, docLeft + Math.min(vw, bodyW) - popW - pad);
    let left = clamp(anchorX, minLeft, maxLeft);

    const viewTop = docTop + (remoteViewport ? remoteViewport.top : 0) + pad;
    const viewBottom = docTop + (remoteViewport ? (remoteViewport.top + remoteViewport.height) : window.innerHeight) - pad;

    let top = rect.bottom + docTop + 4;
    if (top + popH > viewBottom) {
      const aboveTop = rect.top + docTop - popH - 4;
      top = aboveTop >= viewTop ? aboveTop : Math.max(viewTop, viewBottom - popH);
    }
    top = clamp(top, pad, Math.max(pad, bodyH - popH - pad));

    p.style.left = Math.round(left) + 'px';
    p.style.top = Math.round(top) + 'px';
    p.style.right = 'auto';
  }, closeChildPops = (parentEl) => {
    popovers.forEach(x => {
      const trgInsideParent = parentEl.contains(x.trg) || x.trg.closest('.ui-pop') === parentEl;
      if (x.el !== parentEl && trgInsideParent && x.el.getAttribute('data-open') === '1') {
        x.el.setAttribute('data-open', '0');
        x.trg.setAttribute('data-open', '0');
        x.onClose && x.onClose();
      }
    });
  }, makePop = (trg, body, onOpen, onClose) => {
    const p = h('div', { c: 'ui-pop', onClick: e => e.stopPropagation() }, body);
    init();
    document.body.appendChild(p);
    popovers.push({ el: p, trg, onClose });

    trg.addEventListener('click', e => {
      e.__uiPopHandled = true;
      const isOpen = p.getAttribute('data-open') === '1';
      const parentPop = trg.closest('.ui-pop');

      popovers.forEach(x => {
        const isAncestorPop = parentPop && x.el === parentPop;
        const isDescendantPop = p.contains(x.trg) || (x.trg.closest('.ui-pop') === p);
        if (x.el !== p && !isAncestorPop && !isDescendantPop && x.el.getAttribute('data-open') === '1') {
          x.el.setAttribute('data-open', '0');
          x.trg.setAttribute('data-open', '0');
          x.onClose && x.onClose();
        }
      });

      if (!isOpen) {
        const clickX = e.clientX;
        p.setAttribute('data-open', '1');
        trg.setAttribute('data-open', '1');
        positionPop(p, trg, clickX);
        requestAnimationFrame(() => {
          if (p.getAttribute('data-open') === '1') {
            positionPop(p, trg, clickX);
          }
        });
        onOpen && onOpen();
      } else {
        closeChildPops(p);
        p.setAttribute('data-open', '0');
        trg.setAttribute('data-open', '0');
        onClose && onClose();
      }
    });
    return p;
  }, EYE_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    EYE_OFF_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>',
    CHEV_DOWN = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
    CHEV_UP = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>';
  const UILib = {
    version: '0.0.1', init, getRandomHex, NAMED_COLORS, makePop, h, mount, bindDrag, CSS,
    SVGS: { EYE: EYE_SVG, EYE_OFF: EYE_OFF_SVG, CHEV_DOWN, CHEV_UP },

    createInput(t, o = {}) {
      let val = String(o.value ?? ''), mask = o.type === 'password';
      const inputEl = h('input', { type: o.type === 'password' ? (mask ? 'password' : 'text') : (o.type || 'text'), c: 'ui-ed', value: val, placeholder: o.placeholder || '', 'aria-label': o.label || 'Input' }),
        clrBtn = o.showClear ? h('button', { type: 'button', c: 'ui-ico', title: 'Clear', 'aria-label': 'Clear', s: 'display:none;font-size:.9rem', onClick: e => { e.preventDefault(); e.stopPropagation(); set('', false); inputEl.focus(); } }, '×') : null,
        syncClr = () => { if (clrBtn) clrBtn.style.display = val ? 'inline-flex' : 'none'; },
        box = h('div', { c: 'ui-box' }, [inputEl, clrBtn]), err = o.validate ? h('div', { c: 'ui-err' }) : null,
        check = () => { if (!o.validate) return true; const m = o.validate(val); err.textContent = m || ''; box.setAttribute('data-err', m ? '1' : '0'); return !m; },
        set = (v, silent = false) => {
          val = String(v ?? '');
          if (inputEl.value !== val) inputEl.value = val;
          syncClr(); check();
          if (!silent) o.onChange && o.onChange(val);
        };
      inputEl.addEventListener('input', () => { val = inputEl.value; syncClr(); check(); o.onChange && o.onChange(val); });
      inputEl.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); o.onSubmit && o.onSubmit(val); } });
      if (o.type === 'password') {
        const btn = h('button', { type: 'button', c: 'ui-ico', 'aria-label': 'Toggle visibility', html: EYE_SVG, onClick: e => { e.preventDefault(); e.stopPropagation(); mask = !mask; inputEl.type = mask ? 'password' : 'text'; btn.innerHTML = mask ? EYE_SVG : EYE_OFF_SVG; inputEl.focus(); } });
        box.appendChild(btn);
      }
      const w = h('div', { c: 'ui-w ui-col' }, [o.label ? h('div', { c: 'ui-lbl' }, o.label) : null, box, err]);
      syncClr(); if (val) check(); mount(t, w);
      return stateApi(() => val, set, { el: w, validate: check });
    }, createCheckbox(t, o = {}) {
      let on = !!o.checked;
      const b = h('span', { c: 'ui-chk-b', 'data-on': on ? '1' : '0' }, on ? '✓' : ''),
        set = (v, silent = false) => { on = !!v; b.setAttribute('data-on', on ? '1' : '0'); b.textContent = on ? '✓' : ''; r.setAttribute('aria-checked', String(on)); if (!silent) o.onChange && o.onChange(on); },
        tog = () => set(!on, false),
        r = h('div', { c: 'ui-w ui-chk', role: 'checkbox', tabindex: '0', 'aria-checked': String(on), onClick: tog, onKeydown: e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); tog(); } } }, [b, h('span', null, o.label || '')]);
      mount(t, r);
      return stateApi(() => on, set, { el: r });
    }, createRadioGroup(t, o = {}) {
      let sel = o.value ?? o.options?.[0]?.value ?? null;
      const w = h('div', { c: 'ui-w ui-col', role: 'radiogroup' }), list = (o.options || []).map(opt => {
        const d = h('span', { c: 'ui-rad-d', 'data-on': opt.value === sel ? '1' : '0' }),
          r = h('div', { c: 'ui-rad', role: 'radio', tabindex: '0', 'aria-checked': String(opt.value === sel), onClick: () => pick(opt.value, false), onKeydown: e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); pick(opt.value, false); } } }, [d, h('span', null, opt.label)]);
        w.appendChild(r); return { v: opt.value, d, r };
      }), pick = (v, silent = false) => { sel = v; list.forEach(x => { const a = x.v === sel; x.d.setAttribute('data-on', a ? '1' : '0'); x.r.setAttribute('aria-checked', String(a)); }); if (!silent) o.onChange && o.onChange(sel); };
      mount(t, w);
      return stateApi(() => sel, pick, { el: w });
    }, createSwitch(t, o = {}) {
      let on = !!o.checked;
      const set = (v, silent = false) => { on = !!v; sw.setAttribute('data-on', on ? '1' : '0'); sw.setAttribute('aria-checked', String(on)); if (!silent) o.onChange && o.onChange(on); },
        sw = h('div', { c: 'ui-sw', role: 'switch', tabindex: '0', 'aria-checked': String(on), 'data-on': on ? '1' : '0', onClick: () => set(!on, false), onKeydown: e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); set(!on, false); } } }, h('span', { c: 'ui-sw-t' })),
        w = h('div', { c: 'ui-w ui-row' }, [sw, o.label ? h('span', { c: 'ui-lbl' }, o.label) : null]);
      mount(t, w);
      return stateApi(() => on, set, { el: w });
    }, createSlider(t, o = {}) {
      const min = o.min ?? 0, max = o.max ?? 100, step = o.step ?? 1, showVal = o.showValue ?? !!o.label,
        norm = v => clamp(Number((Math.round((clamp(Number(v), min, max) - min) / step) * step + min).toFixed(4)), min, max);
      let val = norm(o.value ?? min), down = false;
      const vl = h('span', { s: 'font-size:.8rem;flex-shrink:0' }), fl = h('div', { c: 'ui-sl-fl' }),
        th = h('div', { c: 'ui-sl-th', tabindex: '0', role: 'slider', 'aria-valuemin': min, 'aria-valuemax': max }),
        tr = h('div', { c: 'ui-sl-tr' }, [fl, th]),
        upd = () => { const p = max === min ? 0 : clamp(((val - min) / (max - min)) * 100, 0, 100); fl.style.width = p + '%'; th.style.left = p + '%'; th.setAttribute('aria-valuenow', val); vl.textContent = `${val}${o.suffix || ''}`; },
        set = (v, silent = false) => { val = norm(v); upd(); if (!silent) o.onChange && o.onChange(val); },
        syncPos = cx => { const r = tr.getBoundingClientRect(); if (!r.width || typeof cx !== 'number') return; set(min + clamp((cx - r.left) / r.width, 0, 1) * (max - min), false); },
        onWinMove = e => { if (!down) return; const cx = e.touches ? e.touches[0]?.clientX : e.clientX; if (typeof cx === 'number' && e.cancelable) e.preventDefault(); syncPos(cx); },
        onWinUp = () => { if (!down) return; down = false; window.removeEventListener('pointermove', onWinMove); window.removeEventListener('pointerup', onWinUp); window.removeEventListener('pointercancel', onWinUp); window.removeEventListener('mousemove', onWinMove); window.removeEventListener('mouseup', onWinUp); window.removeEventListener('touchmove', onWinMove); window.removeEventListener('touchend', onWinUp); },
        onStart = e => { if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return; e.stopPropagation(); if (e.cancelable) e.preventDefault(); onWinUp(); down = true; syncPos(e.touches ? e.touches[0]?.clientX : e.clientX); window.addEventListener('pointermove', onWinMove, { passive: false }); window.addEventListener('pointerup', onWinUp); window.addEventListener('pointercancel', onWinUp); window.addEventListener('mousemove', onWinMove); window.addEventListener('mouseup', onWinUp); window.addEventListener('touchmove', onWinMove, { passive: false }); window.addEventListener('touchend', onWinUp); };
      tr.addEventListener('pointerdown', onStart); tr.addEventListener('mousedown', onStart); tr.addEventListener('touchstart', onStart, { passive: false });
      th.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); set(val + step, false); } if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); set(val - step, false); } });
      upd();
      const hdr = (o.label || showVal) ? h('div', { c: 'ui-row', s: 'justify-content:space-between;width:100%;min-width:0' }, [o.label ? h('span', { c: 'ui-lbl' }, o.label) : null, showVal ? vl : null]) : null,
        w = h('div', { c: 'ui-w ui-col', s: 'min-width:0' }, [hdr, tr]);
      mount(t, w);
      return stateApi(() => val, set, { el: w });
    }, createSelect(t, o = {}) {
      let options = o.options || [], searchable = !!o.searchable, multi = !!o.multi, query = '',
        sel = multi ? (Array.isArray(o.value) ? [...o.value] : []) : (options.find(x => x.value === o.value)?.value ?? options[0]?.value ?? '');
      const lbl = h('span', { s: 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;display:inline-flex;align-items:center;gap:.45rem' }),
        arrow = h('span', { s: 'display:inline-flex;align-items:center', html: CHEV_DOWN }),
        set = (v, silent = false) => { sel = multi ? (Array.isArray(v) ? [...v] : []) : v; updateLabel(); draw(); if (!silent) o.onChange && o.onChange(sel); },
        clearBtn = h('button', { type: 'button', c: 'ui-ico', s: 'padding:0 .2rem;font-size:.9rem;display:none', title: 'Clear', onClick: e => { e.stopPropagation(); set(multi ? [] : '', false); } }, '×'),
        trg = h('div', { c: 'ui-box', s: 'cursor:pointer;justify-content:space-between', tabindex: '0' }, [h('div', { s: 'display:flex;align-items:center;gap:.3rem;min-width:0;flex:1' }, [lbl, o.showClear ? clearBtn : null]), arrow]),
        searchWrap = h('div', { s: 'margin-bottom:.4rem' }), list = h('div', { s: 'max-height:11rem;overflow-y:auto' });
      let searchCtrl = null;
      const updateLabel = () => {
        if (multi) {
          if (!sel.length) { lbl.textContent = o.placeholder || 'Select...'; clearBtn.style.display = 'none'; }
          else { lbl.textContent = options.filter(x => sel.includes(x.value)).map(x => x.plainLabel || x.label).join(', '); clearBtn.style.display = 'inline-flex'; }
        } else {
          const found = options.find(x => x.value === sel);
          if (found) { if (found.html) lbl.innerHTML = found.label; else lbl.textContent = found.label; clearBtn.style.display = 'inline-flex'; }
          else { lbl.textContent = o.placeholder || 'Select...'; clearBtn.style.display = 'none'; }
        }
      }, buildSearch = () => {
        searchWrap.innerHTML = '';
        if (!searchable) { searchWrap.style.display = 'none'; query = ''; return; }
        searchWrap.style.display = 'block';
        searchCtrl = UILib.createInput(searchWrap, { placeholder: o.searchPlaceholder || 'Search...', showClear: true, onChange: v => { query = v.toLowerCase(); draw(); } });
      }, draw = () => {
        list.innerHTML = '';
        const filtered = searchable && query ? options.filter(x => (x.plainLabel || x.label).toLowerCase().includes(query)) : options;
        if (!filtered.length) { list.appendChild(h('div', { s: 'padding:.4rem;font-size:.78rem;color:hsl(var(--muted-foreground));text-align:center' }, 'No matches')); return; }
        filtered.forEach(opt => {
          const act = multi ? sel.includes(opt.value) : opt.value === sel;
          const optText = h('span', { s: 'display:inline-flex;align-items:center;gap:.45rem;min-width:0' });
          if (opt.html) optText.innerHTML = opt.label; else optText.textContent = opt.label;
          list.appendChild(h('div', {
            c: 'ui-opt', 'data-on': act ? '1' : '0',
            onClick: e => {
              e.stopPropagation();
              if (multi) set(act ? sel.filter(v => v !== opt.value) : [...sel, opt.value], false);
              else {
                set(opt.value, false);
                pop.setAttribute('data-open', '0'); trg.setAttribute('data-open', '0'); arrow.innerHTML = CHEV_DOWN;
                if (searchCtrl) { searchCtrl.setValue('', true); query = ''; draw(); }
              }
            }
          }, [optText, act ? h('span', null, '✓') : null]));
        });
      };
      buildSearch(); updateLabel(); draw();
      const pop = makePop(trg, [searchWrap, list], () => arrow.innerHTML = CHEV_UP, () => arrow.innerHTML = CHEV_DOWN),
        w = h('div', { c: 'ui-w ui-col ui-pop-w', onClick: e => e.stopPropagation(), onPointerDown: e => e.stopPropagation() }, [o.label ? h('div', { c: 'ui-lbl' }, o.label) : null, trg, pop]);
      mount(t, w);
      return stateApi(() => (multi ? [...sel] : sel), set, { el: w, setSearchable: flag => { searchable = !!flag; buildSearch(); draw(); } });
    }, createNumberStepper(t, o = {}) {
      const min = o.min ?? 0, max = o.max ?? 999, step = o.step ?? 1;
      let val = clamp(o.value ?? min, min, max), timer = null, delayTimer = null, holding = false;
      const vb = h('input', {
        type: 'text', inputmode: 'numeric', size: '1', c: 'ui-num-v', 'aria-label': o.label || 'Number', value: String(val),
        s: 'border:none;background:transparent;outline:none;width:2.6rem;min-width:0;max-width:100%;flex:0 0 auto;height:100%;color:inherit;font-family:inherit',
        onFocus: e => e.target.select(),
        onChange: e => upd(Number(e.target.value)),
        onKeydown: e => { if (e.key === 'Enter') { e.preventDefault(); upd(Number(vb.value)); vb.blur(); } }
      }), upd = (n, silent = false) => {
        const num = Number(n);
        val = clamp(Number.isNaN(num) ? val : num, min, max);
        vb.value = String(val);
        if (!silent) o.onChange && o.onChange(val);
      }, stopHold = () => {
        holding = false;
        if (delayTimer) { clearTimeout(delayTimer); delayTimer = null; }
        if (timer) { clearInterval(timer); timer = null; }
        window.removeEventListener('pointerup', stopHold); window.removeEventListener('pointercancel', stopHold);
        window.removeEventListener('blur', stopHold); document.removeEventListener('visibilitychange', stopHold);
      }, startHold = (dir, e) => {
        if (e && e.button !== 0 && e.pointerType === 'mouse') return;
        e?.preventDefault(); e?.stopPropagation(); stopHold(); holding = true; upd(val + dir * step);
        window.addEventListener('pointerup', stopHold); window.addEventListener('pointercancel', stopHold);
        window.addEventListener('blur', stopHold); document.addEventListener('visibilitychange', stopHold);
        delayTimer = setTimeout(() => {
          if (!holding) return stopHold();
          timer = setInterval(() => { if (!holding || !document.body.contains(vb)) return stopHold(); upd(val + dir * step); }, 80);
        }, 300);
      }, mkBtn = (dir, txt, aria) => h('div', { c: 'ui-num-b', role: 'button', tabindex: '0', 'aria-label': aria, onPointerDown: e => startHold(dir, e) }, txt),
        numBox = h('div', { c: 'ui-num' }, [mkBtn(-1, '−', 'Decrease'), vb, mkBtn(1, '+', 'Increase')]),
        lblEl = o.label ? h('span', { c: 'ui-lbl', s: o.stacked ? '' : 'flex:1;min-width:0;cursor:pointer', onClick: () => upd(val + step) }, o.label) : null,
        w = h('div', { c: o.stacked ? 'ui-w ui-col' : 'ui-w ui-row' }, [lblEl, numBox]);
      mount(t, w);
      return stateApi(() => val, (v, silent = false) => upd(v, silent), { el: w, input: vb });
    }, createColorPickerUI(t, o = {}) {
      const clampNum = (n, min, max) => Math.min(max, Math.max(min, n)), parseHexToRgb = (raw) => {
        if (typeof raw !== 'string') return null;
        let s = raw.trim().replace(/^#/, '');
        if (/^[0-9a-fA-F]{3}$/.test(s)) { s = s.split('').map(ch => ch + ch).join(''); }
        if (!/^[0-9a-fA-F]{6}$/.test(s)) return null;
        return [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16)];
      }, startRgb = parseHexToRgb(o.value) || [17, 17, 17];
      let r = startRgb[0] / 255, g_v = startRgb[1] / 255, b = startRgb[2] / 255,
        max = Math.max(r, g_v, b), min = Math.min(r, g_v, b), d = max - min,
        hue = 0, sat = max === 0 ? 0 : d / max, val = max, alpha = 1,
        explicitFormat = o.outputFormat || o.format || null,
        fmt = explicitFormat || 'HEX',
        syncingSelect = false;
      if (d !== 0) {
        if (max === r) hue = ((g_v - b) / d) % 6;
        else if (max === g_v) hue = (b - r) / d + 2;
        else hue = (r - g_v) / d + 4;
        hue = Math.round(hue * 60);
        if (hue < 0) hue += 360;
      }
      sat = Math.round(sat * 100);
      val = Math.round(val * 100);
      const formats = ['HEX', 'HEXA', 'RGB', 'RGBA', 'HSL', 'HSLA', 'CMYK'], hsvToRgb = (H, S, V) => {
        S /= 100; V /= 100;
        const f = (n, k = (n + H / 60) % 6) => V - V * S * Math.max(Math.min(k, 4 - k, 1), 0);
        return [Math.round(f(5) * 255), Math.round(f(3) * 255), Math.round(f(1) * 255)];
      }, rgbToHsl = (r, g, b) => {
        r /= 255; g /= 255; b /= 255;
        const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, l = (max + min) / 2;
        let h = 0, s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
        if (d !== 0) {
          if (max === r) h = ((g - b) / d) % 6;
          else if (max === g) h = (b - r) / d + 2;
          else h = (r - g) / d + 4;
          h = Math.round(h * 60);
          if (h < 0) h += 360;
        }
        return [h, Math.round(s * 100), Math.round(l * 100)];
      }, rgbToCmyk = (r, g, b) => {
        if (!r && !g && !b) return [0, 0, 0, 100];
        const c = 1 - r / 255, m = 1 - g / 255, y = 1 - b / 255, k = Math.min(c, m, y);
        return [Math.round((c - k) / (1 - k) * 100), Math.round((m - k) / (1 - k) * 100), Math.round((y - k) / (1 - k) * 100), Math.round(k * 100)];
      }, formatToUse = (targetF) => {
        const [r, g, b] = hsvToRgb(hue, sat, val),
          hex2 = n => clampNum(n, 0, 255).toString(16).padStart(2, '0').toUpperCase(),
          aHex = hex2(Math.round(alpha * 255)),
          aDec = Number(alpha.toFixed(2));
        if (targetF === 'HEX') return `#${hex2(r)}${hex2(g)}${hex2(b)}`;
        if (targetF === 'HEXA') return `#${hex2(r)}${hex2(g)}${hex2(b)}${aHex}`;
        if (targetF === 'RGB') return `rgb(${r}, ${g}, ${b})`;
        if (targetF === 'RGBA') return `rgba(${r}, ${g}, ${b}, ${aDec})`;
        if (targetF === 'HSL') { const [lh, ls, ll] = rgbToHsl(r, g, b); return `hsl(${lh}, ${ls}%, ${ll}%)`; }
        if (targetF === 'HSLA') { const [lh, ls, ll] = rgbToHsl(r, g, b); return `hsla(${lh}, ${ls}%, ${ll}%, ${aDec})`; }
        if (targetF === 'CMYK') { const [c, m, y, k] = rgbToCmyk(r, g, b); return `cmyk(${c}%, ${m}%, ${y}%, ${k}%)`; }
        return `#${hex2(r)}${hex2(g)}${hex2(b)}`;
      }, matchNamedValue = (hexUpper) => {
        const found = NAMED_COLORS.find(c => c.value.toUpperCase() === hexUpper);
        return found ? found.value : '';
      }, setColorFromHex = (hex, silent = false, fromSelect = false) => {
        const parsed = parseHexToRgb(hex);
        if (!parsed) return;
        const nr = parsed[0] / 255, ng = parsed[1] / 255, nb = parsed[2] / 255,
          m = Math.max(nr, ng, nb), mn = Math.min(nr, ng, nb), diff = m - mn;
        hue = 0; sat = m === 0 ? 0 : diff / m; val = m; alpha = 1;
        if (diff !== 0) {
          if (m === nr) hue = ((ng - nb) / diff) % 6;
          else if (m === ng) hue = (nb - nr) / diff + 2;
          else hue = (nr - ng) / diff + 4;
          hue = Math.round(hue * 60);
          if (hue < 0) hue += 360;
        }
        sat = Math.round(sat * 100); val = Math.round(val * 100);
        sync(silent, fromSelect);
      }, sv = h('div', { c: 'ui-cp-sv' }), svCur = h('div', { c: 'ui-cp-cur' }),
        hueBar = h('div', { c: 'ui-cp-bar ui-cp-hue' }), hueCur = h('div', { c: 'ui-cp-cur', s: 'top:50%' }),
        alphaBar = h('div', { c: 'ui-cp-bar' }), alphaCur = h('div', { c: 'ui-cp-cur', s: 'top:50%' }),
        fmtRow = h('div', { c: 'ui-row', s: 'gap:3px;margin-bottom:.45rem' }),
        fmtBtns = formats.map(f => h('button', { type: 'button', c: 'ui-pill', onClick: () => { fmt = f; sync(false, false); } }, f)),
        colorSelectHolder = h('div', { s: 'margin-bottom:.45rem', onClick: e => e.stopPropagation(), onPointerDown: e => e.stopPropagation() }),
        namedColorOptions = NAMED_COLORS.map(c => ({
          ...c, plainLabel: c.label, html: true,
          label: `<span style="display:inline-block;width:.85rem;height:.85rem;border-radius:calc(var(--radius)*.45);background:${c.value};border:1px solid hsl(var(--border));flex-shrink:0"></span>${c.label}`
        })), nameDropdown = UILib.createSelect(colorSelectHolder, {
          label: null, options: namedColorOptions, searchable: true, searchPlaceholder: 'Search colors...', placeholder: 'Named color...', value: matchNamedValue(formatToUse('HEX')),
          onChange: selectedHex => {
            if (syncingSelect) return;
            if (selectedHex) setColorFromHex(selectedHex, false, true);
          }
        }), outInp = h('input', { type: 'text', c: 'ui-cp-out-inp', readonly: 'readonly', 'aria-label': 'Color value' }),
        randomBtn = h('button', { type: 'button', c: 'ui-cp-copy', onClick: () => setColorFromHex(getRandomHex(), false, false) }, '🎲 Random'),
        copyBtn = h('button', {
          type: 'button', c: 'ui-cp-copy', onClick: () => {
            const viewVal = formatToUse(fmt);
            navigator.clipboard?.writeText(viewVal);
            UILib.toast({ title: 'Copied', message: viewVal, type: 'success', duration: 1800 });
          }
        }, 'Copy'), sync = (silent = false, fromSelect = false) => {
          const [r, g, b] = hsvToRgb(hue, sat, val);
          const hexStr = formatToUse('HEX');
          const viewStr = formatToUse(fmt);
          const outputStr = explicitFormat ? formatToUse(explicitFormat) : viewStr;
          sv.style.background = `hsl(${hue},100%,50%)`;
          svCur.style.left = sat + '%';
          svCur.style.top = (100 - val) + '%';
          hueCur.style.left = (hue / 360 * 100) + '%';
          alphaBar.style.background = `linear-gradient(to right, rgba(${r},${g},${b},0), rgb(${r},${g},${b}))`;
          alphaCur.style.left = (alpha * 100) + '%';
          outInp.value = viewStr;
          fmtBtns.forEach(btn => {
            const act = btn.textContent === fmt;
            btn.style.background = act ? 'hsl(var(--primary))' : 'hsl(var(--muted))';
            btn.style.color = act ? 'hsl(var(--primary-foreground))' : 'hsl(var(--foreground))';
          });
          if (!fromSelect && nameDropdown && typeof nameDropdown.setValue === 'function') {
            syncingSelect = true; nameDropdown.setValue(matchNamedValue(hexStr), true); syncingSelect = false;
          }
          if (!silent) { o.onChange && o.onChange(outputStr, { format: fmt, viewValue: viewStr, outputFormat: explicitFormat || fmt, rgba: [r, g, b, Number(alpha.toFixed(2))] }); }
        };
      sv.appendChild(svCur); hueBar.appendChild(hueCur); alphaBar.appendChild(alphaCur);
      fmtBtns.forEach(b => fmtRow.appendChild(b));
      bindDrag(sv, e => {
        const r = sv.getBoundingClientRect();
        if (!r.width || !r.height) return;
        sat = Math.round(clampNum((e.clientX - r.left) / r.width, 0, 1) * 100);
        val = Math.round((1 - clampNum((e.clientY - r.top) / r.height, 0, 1)) * 100);
        sync(false, false);
      }); bindDrag(hueBar, e => {
        const r = hueBar.getBoundingClientRect();
        if (!r.width) return;
        hue = Math.round(clampNum((e.clientX - r.left) / r.width, 0, 1) * 360);
        sync(false, false);
      }); bindDrag(alphaBar, e => {
        const r = alphaBar.getBoundingClientRect();
        if (!r.width) return;
        alpha = clampNum((e.clientX - r.left) / r.width, 0, 1);
        sync(false, false);
      });
      sync(true, false);
      const containerEl = h('div', { c: 'ui-w ui-col' }, [
        o.label ? h('div', { c: 'ui-lbl' }, o.label) : null,
        sv, hueBar, alphaBar, fmtRow, colorSelectHolder,
        h('div', { c: 'ui-cp-out-row' }, [outInp, randomBtn, copyBtn])
      ]);
      mount(t, containerEl);
      const getVal = () => (explicitFormat ? formatToUse(explicitFormat) : formatToUse(fmt)),
        setVal = (v, silent = false) => { if (typeof v === 'string') setColorFromHex(v, silent, false); },
        setFmt = (f, silent = false) => { if (formats.includes(f)) { fmt = f; sync(silent, false); } };
      return stateApi(getVal, setVal, { el: containerEl, getValue: getVal, setValue: setVal, setFormat: setFmt });
    }, createColorPicker(t, o = {}) {
      const initHex = o.value || '#111111', explicitFormat = o.outputFormat || o.format || null, swatch = h('span', {
        s: 'width:1.1rem;height:1.1rem;border-radius:calc(var(--radius)*.5);border:1px solid hsl(var(--border));flex-shrink:0;background:' + initHex
      }), codeTxt = h('span', {
        s: 'font-family:monospace;font-size:.78rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'
      }, explicitFormat ? initHex : initHex), arrow = h('span', { s: 'display:inline-flex;align-items:center', html: CHEV_DOWN }), trg = h('div', { c: 'ui-box', s: 'cursor:pointer;justify-content:space-between', tabindex: '0' }, [
        h('div', { s: 'display:flex;align-items:center;gap:.4rem;min-width:0;flex:1' }, [swatch, codeTxt]),
        arrow
      ]), popContentHolder = h('div'), pop = makePop(trg, [popContentHolder], () => arrow.innerHTML = CHEV_UP, () => arrow.innerHTML = CHEV_DOWN), innerPicker = UILib.createColorPickerUI(popContentHolder, {
        value: initHex, outputFormat: explicitFormat,
        onChange: (val, meta) => {
          swatch.style.background = `rgba(${meta.rgba[0]},${meta.rgba[1]},${meta.rgba[2]},${meta.rgba[3]})`;
          codeTxt.textContent = meta.viewValue;
          o.onChange && o.onChange(val, meta);
        }
      }), w = h('div', { c: 'ui-w ui-col ui-pop-w', onClick: e => e.stopPropagation(), onPointerDown: e => e.stopPropagation() }, [o.label ? h('div', { c: 'ui-lbl' }, o.label) : null, trg, pop]);
      mount(t, w);
      const getVal = () => innerPicker.getValue(), setVal = (v, silent = false) => {
        if (typeof innerPicker.set === 'function') innerPicker.set(v, silent);
        else innerPicker.setValue(v);
        if (silent && typeof v === 'string') { codeTxt.textContent = v; swatch.style.background = v; }
      }, setFmt = (f, silent = false) => innerPicker.setFormat(f, silent);
      return stateApi(getVal, setVal, { el: w, getValue: getVal, setValue: setVal, setFormat: setFmt });
    }, createDateTimePicker(t, o = {}) {
      const rawType = o.type || (o.mode === 'date' ? 'date' : o.mode === 'datetime-sec' ? 'datetime' : 'datetime'),
        pickerType = ['date', 'datetime', 'datetime-local', 'month', 'week', 'time'].includes(rawType) ? rawType : 'datetime',
        hasSec = !!(o.seconds || o.withSec || o.mode === 'datetime-sec'),
        now = new Date();
      let isCleared = !!o.empty, isLive = false, liveTimer = null, isSyncingLive = false,
        yr = now.getFullYear(), mo = now.getMonth(), dy = now.getDate(),
        hr = now.getHours() === 0 ? 24 : now.getHours(),
        mn = now.getMinutes() === 0 ? 60 : now.getMinutes(),
        sc = now.getSeconds() === 0 ? 60 : now.getSeconds();
      const minYear = o.minYear ?? 1950, maxYear = o.maxYear ?? 2060,
        pad = n => String(n).padStart(2, '0'),
        months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        getISOWeek = (y, m, d) => {
          const dt = new Date(Date.UTC(y, m, d)), dayNum = dt.getUTCDay() || 7;
          dt.setUTCDate(dt.getUTCDate() + 4 - dayNum);
          const yearStart = new Date(Date.UTC(dt.getUTCFullYear(), 0, 1));
          return { weekYear: dt.getUTCFullYear(), week: Math.ceil((((dt - yearStart) / 86400000) + 1) / 7) };
        }, getWeekRange = (y, m, d) => ({ start: new Date(y, m, d - new Date(y, m, d).getDay()), end: new Date(y, m, d + (6 - new Date(y, m, d).getDay())) }), fmt = () => {
          if (isCleared) return '';
          const timeCore = hasSec ? `${pad(hr === 24 ? 0 : hr)}:${pad(mn === 60 ? 0 : mn)}:${pad(sc === 60 ? 0 : sc)}` : `${pad(hr === 24 ? 0 : hr)}:${pad(mn === 60 ? 0 : mn)}`;
          if (pickerType === 'time') return timeCore;
          if (pickerType === 'month') return `${yr}-${pad(mo + 1)}`;
          if (pickerType === 'week') { const wInfo = getISOWeek(yr, mo, dy); return `${wInfo.weekYear}-W${pad(wInfo.week)}`; }
          if (pickerType === 'date') return `${yr}-${pad(mo + 1)}-${pad(dy)}`;
          if (pickerType === 'datetime-local') return `${yr}-${pad(mo + 1)}-${pad(dy)}T${timeCore}`;
          return `${yr}-${pad(mo + 1)}-${pad(dy)} ${timeCore}`;
        }, defaultPlaceholder = pickerType === 'time' ? 'Select time...' : pickerType === 'month' ? 'Select month...' : pickerType === 'week' ? 'Select week...' : pickerType === 'date' ? 'Select date...' : 'Select date & time...';
      let view = pickerType === 'month' ? 'months' : 'days';
      const lbl = h('span', { s: 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:.82rem' }),
        arrow = h('span', { s: 'display:inline-flex;align-items:center', html: CHEV_DOWN }),
        trg = h('div', { c: 'ui-box', s: 'cursor:pointer;justify-content:space-between', tabindex: '0' }, [lbl, arrow]),
        moTxt = h('span', null, months[mo]), moChev = h('span', { s: 'display:inline-flex;align-items:center', html: CHEV_DOWN }),
        moBtn = h('button', { type: 'button', c: 'ui-pill', onClick: () => { stopLive(); view = view === 'months' ? (pickerType === 'month' ? 'months' : 'days') : 'months'; renderCalendar(); } }, [moTxt, moChev]),
        yrTxt = h('span', null, String(yr)), yrChev = h('span', { s: 'display:inline-flex;align-items:center', html: CHEV_DOWN }),
        yrBtn = h('button', { type: 'button', c: 'ui-pill', onClick: () => { stopLive(); view = view === 'years' ? (pickerType === 'month' ? 'months' : 'days') : 'years'; renderCalendar(); } }, [yrTxt, yrChev]),
        calBody = h('div');
      let hrStepEl = null, mnStepEl = null, scStepEl = null;
      const syncSteps = () => {
        if (hrStepEl) hrStepEl.setValue(hr, true);
        if (mnStepEl) mnStepEl.setValue(mn, true);
        if (scStepEl) scStepEl.setValue(sc, true);
      }, updateVal = (silent = false) => {
        lbl.textContent = isCleared ? (o.placeholder || defaultPlaceholder) : fmt();
        if (!silent) o.onChange && o.onChange(fmt());
      }, syncFromDate = (dNow) => {
        isCleared = false; yr = dNow.getFullYear(); mo = dNow.getMonth(); dy = dNow.getDate();
        hr = dNow.getHours() === 0 ? 24 : dNow.getHours();
        mn = dNow.getMinutes() === 0 ? 60 : dNow.getMinutes();
        sc = dNow.getSeconds() === 0 ? 60 : dNow.getSeconds();
      }, applyValue = (raw, silent = false) => {
        if (!raw) { isCleared = true; updateVal(silent); renderCalendar(); return; }
        const s = String(raw).trim();
        if (pickerType === 'time') {
          const [hP = 0, mP = 0, sP = 0] = s.split(':').map(Number);
          isCleared = false; hr = hP === 0 ? 24 : clamp(hP, 1, 24); mn = mP === 0 ? 60 : clamp(mP, 1, 60); sc = sP === 0 ? 60 : clamp(sP, 1, 60);
        } else if (pickerType === 'month') {
          const [yP, mP] = s.split('-').map(Number);
          if (yP && mP) { isCleared = false; yr = clamp(yP, minYear, maxYear); mo = clamp(mP - 1, 0, 11); }
        } else {
          const dt = raw instanceof Date ? raw : new Date(s.replace(' ', 'T'));
          if (dt && !isNaN(dt.getTime())) syncFromDate(dt);
        }
        syncSteps(); updateVal(silent); renderCalendar();
      }, stopLive = () => {
        if (liveTimer) { clearInterval(liveTimer); liveTimer = null; }
        isLive = false;
        if (liveBtn) { liveBtn.textContent = 'Live 🔴'; liveBtn.style.background = ''; liveBtn.style.color = ''; }
      }, liveBtn = h('button', {
        type: 'button', c: 'ui-pill',
        onClick: e => {
          e.stopPropagation();
          if (isLive) return stopLive();
          isLive = true; liveBtn.textContent = 'Live 🟢'; liveBtn.style.background = 'hsl(var(--primary))'; liveBtn.style.color = 'hsl(var(--primary-foreground))';
          const tick = () => {
            if (!isLive) return;
            syncFromDate(new Date()); isSyncingLive = true;
            lbl.textContent = fmt(); o.onChange && o.onChange(fmt());
            syncSteps(); isSyncingLive = false;
          };
          tick(); if (liveTimer) clearInterval(liveTimer); liveTimer = setInterval(tick, 1000);
        }
      }, 'Live 🔴'), renderCalendar = () => {
        if (pickerType === 'time') return;
        moTxt.textContent = months[mo]; moChev.innerHTML = view === 'months' ? CHEV_UP : CHEV_DOWN;
        yrTxt.textContent = String(yr); yrChev.innerHTML = view === 'years' ? CHEV_UP : CHEV_DOWN;
        calBody.innerHTML = '';
        if (view === 'years') {
          const yg = h('div', { c: 'ui-yr-g' });
          for (let y = minYear; y <= maxYear; y++) {
            const item = h('div', { c: 'ui-cal-d', 'data-on': !isCleared && y === yr ? '1' : '0', onClick: () => { stopLive(); isCleared = false; yr = y; view = pickerType === 'month' ? 'months' : 'days'; updateVal(); renderCalendar(); } }, String(y));
            yg.appendChild(item); if (y === yr) setTimeout(() => item.scrollIntoView({ block: 'center' }), 0);
          }
          calBody.appendChild(yg); return;
        }
        if (view === 'months' || pickerType === 'month') {
          const mg = h('div', { c: 'ui-yr-g' });
          months.forEach((mName, idx) => mg.appendChild(h('div', { c: 'ui-cal-d', 'data-on': !isCleared && idx === mo ? '1' : '0', onClick: () => { stopLive(); isCleared = false; mo = idx; view = pickerType === 'month' ? 'months' : 'days'; updateVal(); renderCalendar(); } }, mName)));
          calBody.appendChild(mg); return;
        }
        const grid = h('div', { c: 'ui-cal-g' });
        ['S', 'M', 'T', 'W', 'T', 'F', 'S'].forEach(d => grid.appendChild(h('div', { s: 'color:hsl(var(--muted-foreground));font-weight:600' }, d)));
        const first = new Date(yr, mo, 1).getDay(), days = new Date(yr, mo + 1, 0).getDate();
        if (dy > days) dy = days;
        for (let i = 0; i < first; i++) grid.appendChild(h('div'));
        const activeWeek = pickerType === 'week' && !isCleared ? getISOWeek(yr, mo, dy) : null;
        for (let d = 1; d <= days; d++) {
          const cellWeek = getISOWeek(yr, mo, d);
          const isSelected = pickerType === 'week' ? !!(activeWeek && cellWeek.weekYear === activeWeek.weekYear && cellWeek.week === activeWeek.week) : (!isCleared && d === dy);
          grid.appendChild(h('div', { c: 'ui-cal-d', 'data-on': isSelected ? '1' : '0', onClick: () => { stopLive(); isCleared = false; dy = d; updateVal(); renderCalendar(); } }, String(d)));
        }
        calBody.appendChild(grid);
        if (pickerType === 'week' && !isCleared) {
          const { start, end } = getWeekRange(yr, mo, dy);
          calBody.appendChild(h('div', { s: 'margin-top:.35rem;font-size:.7rem;color:hsl(var(--muted-foreground));text-align:center' }, `${months[start.getMonth()]} ${start.getDate()} – ${months[end.getMonth()]} ${end.getDate()}`));
        }
      }, stepMoYr = (dir) => {
        stopLive();
        if (pickerType === 'month' || view === 'months') yr = clamp(yr + dir, minYear, maxYear);
        else { mo += dir; if (mo < 0) { mo = 11; yr--; } else if (mo > 11) { mo = 0; yr++; } }
        isCleared = false; updateVal(); renderCalendar();
      }, popItems = [];
      if (pickerType !== 'time') {
        popItems.push(h('div', { c: 'ui-row', s: 'justify-content:space-between;margin-bottom:.45rem' }, [
          h('button', { type: 'button', c: 'ui-ico', onClick: () => stepMoYr(-1) }, '‹'),
          h('div', { c: 'ui-row', s: 'gap:.25rem' }, pickerType === 'month' ? [yrBtn] : [moBtn, yrBtn]),
          h('button', { type: 'button', c: 'ui-ico', onClick: () => stepMoYr(1) }, '›')
        ]), calBody);
      }
      const showTime = pickerType === 'time' || pickerType === 'datetime' || pickerType === 'datetime-local';
      if (showTime) {
        hrStepEl = UILib.createNumberStepper(null, { min: 1, max: 24, step: 1, value: hr, onChange: v => { if (isSyncingLive) return; stopLive(); isCleared = false; hr = v; updateVal(); } });
        mnStepEl = UILib.createNumberStepper(null, { min: 1, max: 60, step: 1, value: mn, onChange: v => { if (isSyncingLive) return; stopLive(); isCleared = false; mn = v; updateVal(); } });
        const units = [h('div', { c: 'ui-tm-unit' }, [h('span', { c: 'ui-tm-tag' }, 'Hr (1-24)'), hrStepEl.el]), h('div', { c: 'ui-tm-unit' }, [h('span', { c: 'ui-tm-tag' }, 'Min (1-60)'), mnStepEl.el])];
        if (hasSec) {
          scStepEl = UILib.createNumberStepper(null, { min: 1, max: 60, step: 1, value: sc, onChange: v => { if (isSyncingLive) return; stopLive(); isCleared = false; sc = v; updateVal(); } });
          units.push(h('div', { c: 'ui-tm-unit' }, [h('span', { c: 'ui-tm-tag' }, 'Sec (1-60)'), scStepEl.el]));
        }
        popItems.push(h('div', { c: 'ui-col', s: pickerType === 'time' ? '' : 'margin-top:.5rem;padding-top:.45rem;border-top:1px solid hsl(var(--border))' }, [h('div', { c: 'ui-tm-row', s: `--cols:${units.length}` }, units)]));
      }
      const footerBtns = [h('button', { type: 'button', c: 'ui-pill', onClick: e => { e.stopPropagation(); stopLive(); syncFromDate(new Date()); view = pickerType === 'month' ? 'months' : 'days'; syncSteps(); updateVal(); renderCalendar(); } }, 'Now')];
      if (showTime && hasSec) footerBtns.push(liveBtn);
      footerBtns.push(h('button', { type: 'button', c: 'ui-pill', onClick: e => { e.stopPropagation(); stopLive(); isCleared = true; view = pickerType === 'month' ? 'months' : 'days'; updateVal(); renderCalendar(); } }, 'Clear'));
      popItems.push(h('div', { c: 'ui-row', s: 'justify-content:center;gap:.5rem;margin-top:.5rem;padding-top:.45rem;border-top:1px solid hsl(var(--border))' }, footerBtns));
      if (o.value !== undefined) applyValue(o.value, true); else updateVal(true);
      renderCalendar();
      const pop = makePop(trg, popItems, () => arrow.innerHTML = CHEV_UP, () => { arrow.innerHTML = CHEV_DOWN; view = pickerType === 'month' ? 'months' : 'days'; renderCalendar(); }),
        w = h('div', { c: 'ui-w ui-col ui-pop-w', onClick: e => e.stopPropagation(), onPointerDown: e => e.stopPropagation() }, [o.label ? h('div', { c: 'ui-lbl' }, o.label) : null, trg, pop]);
      mount(t, w);
      return stateApi(fmt, (v, silent = false) => applyValue(v, silent), { el: w, clear: () => { stopLive(); isCleared = true; updateVal(); renderCalendar(); } });
    }, createTabs(t, o = {}) {
      let idx = o.index ?? 0; const list = h('div', { c: 'ui-tabs', role: 'tablist' }), pan = h('div', { s: 'margin-top:.65rem;font-size:.85rem' });
      const set = (i, silent = false) => {
        idx = clamp(i, 0, Math.max(0, (o.tabs?.length || 1) - 1));
        list.innerHTML = ''; (o.tabs || []).forEach((x, i2) => list.appendChild(h('div', { c: 'ui-tab', 'data-on': i2 === idx ? '1' : '0', onClick: () => set(i2, false) }, x.title)));
        pan.innerHTML = ''; const c = o.tabs?.[idx]?.content; if (typeof c === 'string') pan.innerHTML = c; else if (c) pan.appendChild(c);
        if (!silent) o.onChange && o.onChange(idx);
      };
      set(idx, true);
      const w = h('div', { c: 'ui-w' }, [list, pan]); mount(t, w);
      return stateApi(() => idx, set, { el: w, setTab: i => set(i, false) });
    }, createAccordion(t, items = [], o = {}) {
      const showRemove = !!(o.showRemove ?? o.removable), allowMultiple = !!o.multiple, w = h('div', { c: 'ui-w ui-col' });
      const itemKey = (it, idx) => (it && it.id != null ? String(it.id) : `${idx}::${it?.title ?? ''}`);
      let saved = t ? accSavedState.get(t) : null;
      if (!saved && t && t.parentElement) {
        const parentList = accParentState.get(t.parentElement);
        if (parentList && parentList.length) {
          const matched = parentList.find(entry => entry.el !== t && !entry.el.isConnected);
          if (matched) { saved = matched.state; matched.el = t; accSavedState.set(t, saved); };
        };
      };
      let list = Array.isArray(items) ? items.map(it => ({ ...it })) : [], openSet = new Set();
      if (saved) {
        list.forEach((it, i) => {
          const k = itemKey(it, i);
          if (saved.keys.has(k) || saved.indices.includes(i)) { if (!saved.closedKeys.has(k)) openSet.add(i); }
        });
      } else { openSet = new Set(o.openIndices ?? (typeof o.openIndex === 'number' ? [o.openIndex] : [])); }
      const persistState = () => {
        if (!t) return;
        const keys = new Set(), closedKeys = new Set();
        list.forEach((it, i) => {
          const k = itemKey(it, i);
          if (openSet.has(i)) keys.add(k);
          else closedKeys.add(k);
        });
        const stateObj = { keys, closedKeys, indices: [...openSet] };
        accSavedState.set(t, stateObj);
        if (t.parentElement) {
          let arr = accParentState.get(t.parentElement);
          if (!arr) { arr = []; accParentState.set(t.parentElement, arr); }
          const existing = arr.find(entry => entry.el === t);
          if (existing) existing.state = stateObj;
          else arr.push({ el: t, state: stateObj });
        }
      }, syncOpenUI = () => {
        [...w.children].forEach((box, idx) => {
          const isOpen = openSet.has(idx);
          box.setAttribute('data-on', isOpen ? '1' : '0');
          const ic = box.querySelector('[data-acc-ic]');
          if (ic) ic.textContent = isOpen ? '−' : '+';
        });
      }, renderItems = () => {
        w.innerHTML = '';
        list.forEach((it, i) => {
          const isOpen = openSet.has(i), canRemove = it.showRemove ?? it.removable ?? showRemove,
            ic = h('span', { 'data-acc-ic': '1' }, isOpen ? '−' : '+'),
            lblEl = h('span', { 'data-acc-lbl': '1', s: 'flex:1;min-width:0' }, it.title),
            box = h('div', { c: 'ui-acc', 'data-on': isOpen ? '1' : '0' }),
            rightGroup = [ic];
          if (canRemove) {
            rightGroup.push(h('button', {
              type: 'button', c: 'ui-ico', title: it.removeTitle || o.removeTitle || 'Remove', 'aria-label': it.removeTitle || o.removeTitle || 'Remove',
              onClick: (e) => {
                e.stopPropagation();
                const removed = list.splice(i, 1)[0], nextOpen = new Set();
                openSet.forEach(idx => { if (idx < i) nextOpen.add(idx); else if (idx > i) nextOpen.add(idx - 1); });
                openSet = nextOpen;
                (it.onRemove || o.onRemove)?.(removed, i, list.map(x => ({ ...x })));
                renderItems(); o.onChange?.(api.get());
              }
            }, '×'));
          }
          box.appendChild(h('div', {
            c: 'ui-acc-h', onClick: () => {
              const currentlyOpen = openSet.has(i);
              if (!allowMultiple) openSet.clear();
              if (!currentlyOpen) openSet.add(i); else openSet.delete(i);
              syncOpenUI(); persistState(); o.onChange?.(api.get());
            }
          }, [lblEl, h('div', { c: 'ui-row', s: 'gap:.25rem;flex-wrap:nowrap' }, rightGroup)]));
          box.appendChild(h('div', { c: 'ui-acc-b' }, it.content));
          w.appendChild(box);
        });
        persistState();
      }, setLabel = (index, label, { silent = false } = {}) => {
        if (index < 0 || index >= list.length) return;
        list[index].title = label;
        const lblEl = w.children[index]?.querySelector('[data-acc-lbl]');
        if (lblEl) lblEl.textContent = label;
        if (!silent) o.onChange?.(api.get());
      }, get = () => ({ items: list.map(x => ({ ...x })), openIndex: openSet.size ? [...openSet][0] : -1, openIndices: [...openSet] }), set = (val, opts = {}) => {
        const silent = typeof opts === 'boolean' ? opts : !!opts?.silent;
        let needsRender = false;
        if (Array.isArray(val)) { list = val.map(it => ({ ...it })); openSet = new Set([...openSet].filter(idx => idx < list.length)); needsRender = true; }
        else if (typeof val === 'number') { openSet = val >= 0 && val < list.length ? new Set([val]) : new Set(); }
        else if (val && typeof val === 'object') {
          if (Array.isArray(val.items)) { list = val.items.map(it => ({ ...it })); needsRender = true; }
          if (Array.isArray(val.openIndices)) openSet = new Set(val.openIndices.filter(idx => idx >= 0 && idx < list.length));
          else if (typeof val.openIndex === 'number') openSet = val.openIndex >= 0 && val.openIndex < list.length ? new Set([val.openIndex]) : new Set();
        }
        if (needsRender) renderItems(); else syncOpenUI();
        persistState();
        if (!silent) o.onChange?.(get());
      }, api = stateApi(get, set, { el: w, refresh: renderItems, setLabel, setTitle: setLabel });
      renderItems(); mount(t, w);
      return api;
    }, toast(o = {}) {
      init();
      let s = document.getElementById('ui-tst-s') || mount(document.body, h('div', { id: 'ui-tst-s', c: 'ui-w ui-tst-s' }));
      const fnc = () => { requestRemoteViewport(); syncOverlayPositions(); requestAnimationFrame(syncOverlayPositions); },
        rm = it => { if (!it.isConnected) return; it.remove(); fnc(); },
        it = h('div', { c: 'ui-tst', 'data-t': o.type || 'info' }, [
          h('div', null, [o.title ? h('div', { s: 'font-weight:600' }, o.title) : null, h('div', { s: 'color:hsl(var(--muted-foreground))' }, o.message || '')]),
          h('button', { type: 'button', c: 'ui-ico', onClick: () => rm(it) }, '✕')
        ]);
      s.appendChild(it); setTimeout(() => rm(it), o.duration || 3500); fnc();
    }, modal(o = {}) {
      init();
      const close = () => bd.remove(), bd = h('div', { c: 'ui-w ui-mdl-b', onClick: e => { if (e.target === bd) close(); } }, h('div', { c: 'ui-mdl' }, [
        h('div', { s: 'font-weight:600;font-size:.95rem;margin-bottom:.4rem' }, o.title || 'Confirm'),
        h('div', { s: 'font-size:.82rem;color:hsl(var(--muted-foreground));margin-bottom:.9rem' }, o.message || ''),
        h('div', { c: 'ui-row', s: 'justify-content:flex-end' }, [
          h('button', { type: 'button', c: 'ui-btn ui-out', onClick: close }, o.cancelText || 'Cancel'),
          h('button', { type: 'button', c: 'ui-btn ui-pri', onClick: () => { o.onConfirm && o.onConfirm(); close(); } }, o.confirmText || 'Confirm')
        ])
      ]));
      mount(document.body, bd);
      requestRemoteViewport(); syncOverlayPositions(); requestAnimationFrame(syncOverlayPositions);
      return { el: bd, close };
    }, createBadge(t, o = {}) {
      let txt = o.text || 'Badge', v = o.variant || 'default';
      const b = h('span', { c: 'ui-w ui-bdg', 'data-v': v }, txt), set = (next, variant) => {
        if (next && typeof next === 'object') { if (next.text !== undefined) txt = next.text; if (next.variant !== undefined) v = next.variant; }
        else { if (next !== undefined) txt = next; if (variant !== undefined) v = variant; }
        b.textContent = txt; b.setAttribute('data-v', v);
      };
      mount(t, b);
      return stateApi(() => txt, set, { el: b, setText: x => set(x, v), setVariant: x => set(txt, x) });
    }, createProgress(t, o = {}) {
      let val = clamp(o.value ?? 45, 0, 100);
      const lbl = h('span', null, val + '%'), fl = h('div', { c: 'ui-prg-fl', s: `width:${val}%` }), tr = h('div', { c: 'ui-prg-tr' }, fl),
        set = (v, silent = false) => { val = clamp(v, 0, 100); fl.style.width = val + '%'; lbl.textContent = val + '%'; if (!silent) o.onChange && o.onChange(val); },
        w = h('div', { c: 'ui-w ui-col' }, [o.label ? h('div', { c: 'ui-row', s: 'justify-content:space-between;font-size:.8rem' }, [h('span', { c: 'ui-lbl' }, o.label), lbl]) : null, tr]);
      mount(t, w);
      return stateApi(() => val, set, { el: w });
    }, createAvatar(t, o = {}) {
      let cur = { name: o.name || 'UI', src: o.src || '' };
      const sz = o.size || '2.4rem',
        w = h('div', { c: 'ui-w ui-avt', s: `width:${sz};height:${sz};font-size:calc(${sz} * 0.38)` }),
        draw = () => {
          const initials = (cur.name || 'UI').split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase();
          w.innerHTML = ''; w.textContent = initials;
          if (cur.src) {
            const img = h('img', { src: cur.src, alt: cur.name || 'Avatar', s: 'width:100%;height:100%;object-fit:cover' });
            img.onerror = () => { w.innerHTML = ''; w.textContent = initials; };
            w.innerHTML = ''; w.appendChild(img);
          }
        };
      draw(); mount(t, w);
      return stateApi(() => ({ ...cur }), v => { cur = { ...cur, ...(typeof v === 'string' ? { src: v } : v) }; draw(); }, { el: w });
    }, createAlert(t, o = {}) {
      let cur = { title: o.title || '', message: o.message || '', type: o.type || 'info' };
      const titleEl = o.title ? h('div', { s: 'font-weight:600' }, cur.title) : null,
        msgEl = h('div', { s: 'color:hsl(var(--muted-foreground));font-size:.8rem' }, cur.message),
        w = h('div', { c: 'ui-w ui-alrt', 'data-t': cur.type }, [h('div', { c: 'ui-col', s: 'gap:.15rem;flex:1' }, [titleEl, msgEl])]),
        set = v => {
          cur = { ...cur, ...(typeof v === 'string' ? { message: v } : v) };
          if (titleEl) titleEl.textContent = cur.title;
          msgEl.textContent = cur.message;
          w.setAttribute('data-t', cur.type);
        };
      mount(t, w);
      return stateApi(() => ({ ...cur }), set, { el: w });
    }, createTagInput(t, o = {}) {
      const normalizeList = arr => Array.isArray(arr) ? [...new Set(arr.map(x => String(x ?? '').trim()).filter(Boolean))] : [];
      let tags = normalizeList(o.tags ?? o.value);
      const inp = h('input', {
        type: 'text', c: 'ui-ed', s: 'min-width:4.5rem;width:auto;flex:1',
        placeholder: o.placeholder || 'Add tag & Enter...',
        enterkeyhint: 'done', 'aria-label': o.label || 'Tags'
      }), box = h('div', { c: 'ui-tags-box', onClick: () => inp.focus() }, inp), syncChips = () => {
        if (inp.parentNode !== box) box.appendChild(inp);
        const existing = [...box.querySelectorAll('.ui-tag-chip')];
        existing.forEach((el, i) => { if (i >= tags.length) el.remove(); });
        tags.forEach((tg, idx) => {
          let chip = existing[idx];
          if (!chip) {
            const txt = h('span', null, tg), rm = h('span', {
              c: 'ui-tag-x', onMouseDown: e => e.preventDefault(),
              onClick: e => { e.preventDefault(); e.stopPropagation(); set(tags.filter((_, i) => i !== idx), false); inp.focus(); }
            }, '×');
            chip = h('span', { c: 'ui-tag-chip' }, [txt, rm]);
            box.insertBefore(chip, inp);
          } else {
            if (chip.firstChild) chip.firstChild.textContent = tg;
            if (chip.nextSibling !== inp) box.insertBefore(chip, inp);
          }
        });
      }, set = (arr, silent = false) => {
        tags = normalizeList(arr); syncChips();
        if (!silent) o.onChange && o.onChange([...tags]);
      }, commitRaw = (raw, clearRemainderOnComma = false) => {
        const str = String(raw ?? ''), hasComma = str.indexOf(',') !== -1;
        const parts = hasComma ? str.split(',') : [str];
        let next = [...tags], added = false;
        parts.forEach(part => {
          const clean = part.trim();
          if (clean && !next.includes(clean)) { next.push(clean); added = true; }
        });
        if (added) { inp.value = ''; set(next, false); }
        else if (hasComma || clearRemainderOnComma) { inp.value = ''; }
      };
      inp.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.keyCode === 13 || e.key === ',') { e.preventDefault(); e.stopPropagation(); commitRaw(inp.value, e.key === ','); }
        else if (e.key === 'Backspace' && !inp.value && tags.length) { e.preventDefault(); e.stopPropagation(); set(tags.slice(0, -1), false); }
      });
      inp.addEventListener('input', () => { if (inp.value.indexOf(',') !== -1) commitRaw(inp.value, true); });
      syncChips();
      const w = h('div', { c: 'ui-w ui-col' }, [o.label ? h('div', { c: 'ui-lbl' }, o.label) : null, box]);
      mount(t, w);
      return stateApi(() => [...tags], (v, silent = false) => set(v, silent), { el: w, input: inp, clear: (silent = false) => set([], silent) });
    }, createButton(t, o = {}) {
      let lbl = o.label || 'Button';
      const btn = h('button', { type: 'button', c: `ui-btn ${o.variant === 'primary' ? 'ui-pri' : (o.variant === 'outline' ? 'ui-out' : 'ui-sec')}`, onClick: o.onClick }, lbl),
        set = v => { lbl = String(v ?? ''); btn.textContent = lbl; };
      mount(t, btn);
      return stateApi(() => lbl, set, { el: btn });
    }, promptDownload(o = {}) {
      init();
      const close = () => bd.remove(),
        inp = h('input', { type: 'text', c: 'ui-ed', value: o.defaultName || 'download', s: 'border:1px solid hsl(var(--input));padding:.4rem .6rem;border-radius:var(--radius);width:100%;margin:.6rem 0 .9rem;background:hsl(var(--background));color:hsl(var(--foreground))' }),
        bd = h('div', { c: 'ui-w ui-mdl-b', onClick: e => { if (e.target === bd) close(); } }, h('div', { c: 'ui-mdl' }, [
          h('div', { s: 'font-weight:600;font-size:.95rem;margin-bottom:.2rem' }, o.title || 'Download File'),
          h('div', { s: 'font-size:.82rem;color:hsl(var(--muted-foreground))' }, o.message || 'Enter file name below:'),
          inp,
          h('div', { c: 'ui-row', s: 'justify-content:flex-end;gap:6px' }, [
            h('button', { type: 'button', c: 'ui-btn ui-out', onClick: close }, o.cancelText || 'Cancel'),
            h('button', { type: 'button', c: 'ui-btn ui-pri', onClick: () => { const val = inp.value.trim(); if (val) { o.onConfirm && o.onConfirm(val); close(); } else inp.style.borderColor = 'hsl(var(--destructive, 0 84% 60%))'; } }, o.confirmText || 'Download')
          ])
        ]));
      mount(document.body, bd);
      requestRemoteViewport(); syncOverlayPositions(); requestAnimationFrame(syncOverlayPositions);
      setTimeout(() => inp.focus(), 50);
      return { el: bd, close };
    }, createFileDropzone(t, o = {}) {
      const isMulti = !!o.multiple;
      let selectedVal = isMulti ? [] : null;
      const ph = o.placeholder || (isMulti ? 'Drag & drop files here or click to browse' : 'Drag & drop file here or click to browse'),
        normalizeFiles = fileList => {
          const arr = Array.from(fileList || []).filter(Boolean);
          if (!arr.length) return isMulti ? [] : null;
          return isMulti ? arr : arr[0];
        },
        formatText = val => {
          if (Array.isArray(val)) {
            if (!val.length) return ph;
            return val.length === 1 ? `Selected: ${val[0].name}` : `Selected ${val.length} files: ${val.map(f => f.name).join(', ')}`;
          }
          return val ? `Selected: ${val.name}` : ph;
        },
        input = h('input', {
          type: 'file', accept: o.accept || '*/*', s: 'display:none',
          ...(isMulti ? { multiple: 'multiple' } : {}),
          onChange: e => { set(normalizeFiles(e.target.files), false); e.target.value = ''; }
        }),
        preview = h('div', { c: 'ui-drop-prev', s: 'font-size:.8rem;color:hsl(var(--muted-foreground));margin-top:.3rem' }, ph),
        box = h('div', {
          c: 'ui-box ui-dropzone', s: 'border:2px dashed hsl(var(--border));padding:1rem;text-align:center;cursor:pointer;border-radius:var(--radius);transition:border-color .2s',
          onDragOver: e => { e.preventDefault(); box.style.borderColor = 'hsl(var(--primary))'; },
          onDragLeave: () => { box.style.borderColor = 'hsl(var(--border))'; },
          onClick: () => input.click(), onDrop: e => {
            e.preventDefault();
            box.style.borderColor = 'hsl(var(--border))';
            const next = normalizeFiles(e.dataTransfer?.files);
            if (Array.isArray(next) ? next.length : next) set(next, false);
          }
        }, [input, preview]),
        set = (val, silent = false) => {
          if (isMulti) { selectedVal = Array.isArray(val) ? [...val] : (val ? [val] : []); }
          else { selectedVal = Array.isArray(val) ? (val[0] || null) : (val || null); }
          preview.textContent = formatText(selectedVal);
          if (!silent) o.onChange && o.onChange(isMulti ? [...selectedVal] : selectedVal);
        },
        w = h('div', { c: 'ui-w ui-col' }, [o.label ? h('div', { c: 'ui-lbl' }, o.label) : null, box]);
      if (t) mount(t, w);
      return stateApi(
        () => (isMulti ? [...selectedVal] : selectedVal),
        (v, silent = false) => set(v, silent),
        { el: w, clear: (silent = false) => set(isMulti ? [] : null, silent) }
      );
    }, createRating(t, o = {}) {
      const max = o.max ?? 5;
      let val = clamp(o.value ?? 0, 0, max), hoverVal = 0;
      const container = h('div', { c: 'ui-row', s: 'gap:.2rem;cursor:pointer' }), stars = [], updateStars = () => {
        const activeLimit = hoverVal || val;
        stars.forEach((star, idx) => { const active = idx < activeLimit; star.textContent = active ? '★' : '☆'; star.style.color = active ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))'; });
      }, set = (v, silent = false) => { val = clamp(v, 0, max); hoverVal = 0; updateStars(); if (!silent) o.onChange && o.onChange(val); };
      for (let i = 1; i <= max; i++) {
        const star = h('span', { s: 'font-size:1.2rem;transition:color .1s', onMouseEnter: () => { hoverVal = i; updateStars(); }, onClick: e => { e.stopPropagation(); set(i, false); } }, '☆');
        stars.push(star); container.appendChild(star);
      }
      container.addEventListener('mouseleave', () => { hoverVal = 0; updateStars(); });
      updateStars();
      const w = h('div', { c: 'ui-w ui-col' }, [o.label ? h('div', { c: 'ui-lbl' }, o.label) : null, container]);
      if (t) mount(t, w);
      return stateApi(() => val, set, { el: w });
    }, addTooltip(el, text) {
      const node = el?.el || el;
      if (!node) return;
      let tip = null;
      if (getComputedStyle(node).position === 'static') node.style.position = 'relative';
      node.addEventListener('mouseenter', () => {
        if (tip) tip.remove();
        tip = h('div', { s: 'position:absolute;bottom:100%;left:50%;transform:translateX(-50%);margin-bottom:6px;padding:.25rem .5rem;background:hsl(var(--popover));color:hsl(var(--popover-foreground));border:1px solid hsl(var(--border));border-radius:var(--radius);font-size:.75rem;white-space:nowrap;z-index:99999;box-shadow:0 2px 8px rgba(0,0,0,.15);pointer-events:none' }, text);
        node.appendChild(tip);
      });
      node.addEventListener('mouseleave', () => { if (tip) { tip.remove(); tip = null; } });
    }, createDraggable(target, options = {}) {
      const el = typeof target === 'string' ? document.querySelector(target) : target;
      if (!(el instanceof Element)) return null;
      const opts = { handle: null, axis: 'both', bounds: 'viewport', disabled: false, onDragStart: null, onDrag: null, onDragEnd: null, ...options },
        handleEl = opts.handle ? (typeof opts.handle === 'string' ? el.querySelector(opts.handle) : opts.handle) : el;
      if (!(handleEl instanceof Element)) return null;
      init();
      handleEl.classList.add('ui-draggable-handle');
      if (opts.disabled) handleEl.classList.add('ui-draggable-disabled');
      let dragging = false, moved = false, startX = 0, startY = 0, baseX = 0, baseY = 0, curX = 0, curY = 0;
      function getBoundsRect() {
        if (!opts.bounds || opts.bounds === 'none') return null;
        if (opts.bounds === 'viewport') { return { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight }; }
        if (opts.bounds === 'parent') {
          const parent = el.parentElement;
          if (!parent) return null;
          const pr = parent.getBoundingClientRect();
          return { left: pr.left, top: pr.top, right: pr.right, bottom: pr.bottom };
        }
        if (opts.bounds instanceof Element) {
          const br = opts.bounds.getBoundingClientRect();
          return { left: br.left, top: br.top, right: br.right, bottom: br.bottom };
        }
        if (typeof opts.bounds === 'object') { return opts.bounds; }
        return null;
      }; function applyTranslate(dx, dy) {
        const allowX = opts.axis === 'both' || opts.axis === 'x';
        const allowY = opts.axis === 'both' || opts.axis === 'y';
        let nextX = allowX ? baseX + dx : baseX;
        let nextY = allowY ? baseY + dy : baseY;
        const b = getBoundsRect();
        if (b) {
          const rect = el.getBoundingClientRect(),
            origLeft = rect.left - (curX - baseX), origTop = rect.top - (curY - baseY),
            width = rect.width, height = rect.height,
            minDx = b.left - origLeft, maxDx = b.right - width - origLeft,
            minDy = b.top - origTop, maxDy = b.bottom - height - origTop,
            targetDx = nextX - baseX, targetDy = nextY - baseY,
            clampedDx = minDx <= maxDx ? Math.min(Math.max(targetDx, minDx), maxDx) : targetDx,
            clampedDy = minDy <= maxDy ? Math.min(Math.max(targetDy, minDy), maxDy) : targetDy;
          nextX = allowX ? baseX + clampedDx : baseX; nextY = allowY ? baseY + clampedDy : baseY;
        }
        curX = nextX; curY = nextY;
        el.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
        return { x: curX, y: curY };
      }; function onPointerDown(e) {
        if (opts.disabled) return;
        if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
        dragging = true; moved = false;
        startX = e.clientX; startY = e.clientY;
        if (handleEl.setPointerCapture && e.pointerId !== undefined) { try { handleEl.setPointerCapture(e.pointerId); } catch (_) { } }
        if (typeof opts.onDragStart === 'function') { opts.onDragStart({ x: curX, y: curY, el, event: e }); }
      }; function onPointerMove(e) {
        if (!dragging || opts.disabled) return;
        const dx = e.clientX - startX, dy = e.clientY - startY;
        if (!moved && Math.hypot(dx, dy) < 2) return;
        moved = true;
        const pos = applyTranslate(dx, dy);
        if (typeof opts.onDrag === 'function') { opts.onDrag({ x: pos.x, y: pos.y, dx, dy, el, event: e }); }
      }; function onPointerUp(e) {
        if (!dragging) return;
        dragging = false; baseX = curX; baseY = curY;
        if (handleEl.releasePointerCapture && e.pointerId !== undefined) { try { handleEl.releasePointerCapture(e.pointerId); } catch (_) { } }
        if (typeof opts.onDragEnd === 'function') { opts.onDragEnd({ x: curX, y: curY, moved, el, event: e }); }
      };
      handleEl.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('pointercancel', onPointerUp);
      return {
        el, setPosition(x, y) {
          baseX = 0; baseY = 0;
          const pos = applyTranslate(x, y);
          baseX = pos.x; baseY = pos.y;
        }, setDisabled(flag) {
          opts.disabled = Boolean(flag);
          handleEl.classList.toggle('ui-draggable-disabled', opts.disabled);
        }, destroy() {
          dragging = false;
          handleEl.removeEventListener('pointerdown', onPointerDown);
          window.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('pointerup', onPointerUp);
          window.removeEventListener('pointercancel', onPointerUp);
          handleEl.classList.remove('ui-draggable-handle', 'ui-draggable-disabled');
        }, reset() { baseX = 0; baseY = 0; curX = 0; curY = 0; el.style.transform = ''; },
      };
    }, createMVP(t, o = {}) {
      let src = o.src || '', duration = 0, currentTime = 0, isPlaying = false, isSeeking = false, rafId = null;
      const vid = h('video', { c: 'ui-mvp-vid', playsinline: '', preload: 'metadata', muted: o.muted !== undefined ? !!o.muted : true, loop: !!o.loop }),
        timeLbl = h('span', { c: 'ui-mvp-time' }, '0:00 / 0:00'),
        topRow = h('div', { c: 'ui-mvp-top' }, timeLbl),
        mediaBox = h('div', { c: 'ui-mvp-stage' }, vid),
        btnHost = h('div', { c: 'ui-mvp-btn' }),
        sliderHost = h('div', { c: 'ui-mvp-sl' }),
        playBtn = UILib.createButton(btnHost, { label: '▶', variant: 'outline', onClick: () => togglePlay() }),
        mountTimeline = maxVal => {
          sliderHost.innerHTML = '';
          const safeMax = Number.isFinite(maxVal) && maxVal > 0 ? Number(maxVal.toFixed(2)) : 100,
            stepVal = safeMax <= 10 ? 0.05 : 0.1,
            initVal = clamp(currentTime, 0, safeMax);
          UILib.createSlider(sliderHost, {
            label: '', min: 0, max: safeMax, step: stepVal, value: initVal, suffix: 's',
            onChange: val => {
              isSeeking = true;
              const tSec = clamp(Number(val) || 0, 0, safeMax);
              currentTime = tSec;
              timeLbl.textContent = `${fmtTime(currentTime)} / ${fmtTime(duration)}`;
              if (Number.isFinite(vid.duration) && vid.duration > 0) { vid.currentTime = clamp(tSec, 0, vid.duration); }
              o.onSeek && o.onSeek(currentTime, duration);
              setTimeout(() => { isSeeking = false; }, 60);
            }
          });
        };
      vid.controls = false;
      mountTimeline(100);
      const syncPlayIcon = () => { playBtn.setValue(isPlaying ? '❚❚' : '▶'); };
      const stopLoop = () => { if (rafId) { cancelAnimationFrame(rafId); rafId = null; } };
      const tickFrame = () => {
        if (!isPlaying || isSeeking) return;
        currentTime = vid.currentTime || 0;
        timeLbl.textContent = `${fmtTime(currentTime)} / ${fmtTime(duration)}`;
        const slEl = sliderHost.querySelector('.ui-sl-fl'),
          thEl = sliderHost.querySelector('.ui-sl-th'),
          maxVal = duration > 0 ? duration : 100,
          pct = clamp((currentTime / maxVal) * 100, 0, 100);
        if (slEl) slEl.style.width = pct + '%';
        if (thEl) thEl.style.left = pct + '%';
        rafId = requestAnimationFrame(tickFrame);
      }, play = async () => {
        if (!vid.src) return;
        try { await vid.play(); isPlaying = true; syncPlayIcon(); stopLoop(); rafId = requestAnimationFrame(tickFrame); }
        catch (_) { isPlaying = false; syncPlayIcon(); }
      };
      const pause = () => { vid.pause(); isPlaying = false; stopLoop(); syncPlayIcon(); };
      const togglePlay = () => { if (isPlaying) pause(); else play(); };
      const resolveWebmDuration = () => new Promise(resolve => {
        if (Number.isFinite(vid.duration) && vid.duration > 0) { resolve(vid.duration); return; }
        const onDurChange = () => {
          if (Number.isFinite(vid.duration) && vid.duration > 0) {
            cleanup(); const realDur = vid.duration; vid.currentTime = 0; resolve(realDur);
          }
        }, onSeeked = () => {
          cleanup();
          const realDur = Number.isFinite(vid.duration) && vid.duration > 0 ? vid.duration : 0;
          vid.currentTime = 0; resolve(realDur);
        }, cleanup = () => {
          vid.removeEventListener('durationchange', onDurChange);
          vid.removeEventListener('seeked', onSeeked);
        };
        vid.addEventListener('durationchange', onDurChange);
        vid.addEventListener('seeked', onSeeked);
        try { vid.currentTime = 1e7; } catch (_) { cleanup(); resolve(0); }
        setTimeout(() => { cleanup(); resolve(Number.isFinite(vid.duration) && vid.duration > 0 ? vid.duration : 0); }, 900);
      });
      vid.addEventListener('loadedmetadata', async () => {
        let dur = Number.isFinite(vid.duration) && vid.duration > 0 ? vid.duration : 0;
        if (!dur) { dur = await resolveWebmDuration(); }
        duration = Number(dur.toFixed(2)); currentTime = 0;
        timeLbl.textContent = `${fmtTime(currentTime)} / ${fmtTime(duration)}`;
        mountTimeline(duration);
        o.onLoadedMetadata && o.onLoadedMetadata({ duration, width: vid.videoWidth || 0, height: vid.videoHeight || 0, videoEl: vid });
      });
      vid.addEventListener('ended', () => {
        if (!vid.loop) {
          isPlaying = false; stopLoop(); syncPlayIcon(); currentTime = duration;
          timeLbl.textContent = `${fmtTime(currentTime)} / ${fmtTime(duration)}`;
        }
      });
      const setSrc = nextSrc => {
        pause(); src = nextSrc || ''; duration = 0; currentTime = 0;
        timeLbl.textContent = '0:00 / 0:00'; vid.removeAttribute('src');
        if (src) { vid.src = src; vid.load(); }
      };
      if (src) setSrc(src);
      const bottomBar = h('div', { c: 'ui-mvp-bar' }, [btnHost, sliderHost]),
        w = h('div', { c: 'ui-w ui-mvp' }, [topRow, mediaBox, bottomBar]);
      mount(t, w);
      const api = {
        el: w, videoEl: vid, setSrc, play, pause, togglePlay,
        getDuration: () => duration, getCurrentTime: () => currentTime, seekTo: sec => {
          const target = clamp(Number(sec) || 0, 0, duration || 0);
          currentTime = target; vid.currentTime = target;
          timeLbl.textContent = `${fmtTime(currentTime)} / ${fmtTime(duration)}`;
          mountTimeline(duration);
        }
      };
      return stateApi(() => currentTime, sec => api.seekTo(sec), api);
    },
  };
  g.UILib = UILib;
})(window);