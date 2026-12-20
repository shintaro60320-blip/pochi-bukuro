(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var NS = 'http://www.w3.org/2000/svg';
  var COLORS = { beni: ['紅', '#a52a2f'], ai: ['藍', '#26466c'], wakakusa: ['若草', '#5f7f32'], kincha: ['金茶', '#9c6a25'] };
  var PATS = { seigaiha: '青海波', ume: '梅', ichimatsu: '市松', shippo: '七宝' };
  var SUFS = { 'へ': 'へ', 'くんへ': 'くんへ', 'ちゃんへ': 'ちゃんへ', 'さんへ': 'さんへ', '': 'なし' };
  var LABS = { 'お年玉': 'お年玉', 'おとしだま': 'おとしだま', 'お祝い': 'お祝い', '': 'なし' };
  var st = { suf: 'へ', lab: 'お年玉', pat: 'seigaiha', col: 'beni' };

  function seg(id, map, key, swatch) {
    var box = $(id);
    Object.keys(map).forEach(function (k) {
      var b = document.createElement('button'); b.type = 'button';
      if (swatch) { b.className = 'sw'; b.style.background = map[k][1]; b.title = map[k][0]; b.setAttribute('aria-label', map[k][0]); }
      else b.textContent = map[k];
      b.setAttribute('aria-pressed', st[key] === k);
      b.onclick = function () { st[key] = k; [].forEach.call(box.children, function (c) { c.setAttribute('aria-pressed', c === b); }); render(); };
      box.appendChild(b);
    });
  }
  function el(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }

  function pattern(defs, id, kind, c) {
    var p;
    if (kind === 'seigaiha') {
      p = el('pattern', { id: id, width: 12, height: 6, patternUnits: 'userSpaceOnUse' }, defs);
      [[0, 6], [12, 6], [6, 3], [0, 0], [12, 0]].forEach(function (o) {
        [6, 4.4, 2.8, 1.2].forEach(function (r) { el('circle', { cx: o[0], cy: o[1], r: r, fill: r === 6 ? '#fff' : 'none', stroke: c, 'stroke-width': .45 }, p); });
      });
    } else if (kind === 'ichimatsu') {
      p = el('pattern', { id: id, width: 8, height: 8, patternUnits: 'userSpaceOnUse' }, defs);
      el('rect', { width: 8, height: 8, fill: '#fff' }, p);
      el('rect', { width: 4, height: 4, fill: c, opacity: .85 }, p); el('rect', { x: 4, y: 4, width: 4, height: 4, fill: c, opacity: .85 }, p);
    } else if (kind === 'shippo') {
      p = el('pattern', { id: id, width: 8, height: 8, patternUnits: 'userSpaceOnUse' }, defs);
      el('rect', { width: 8, height: 8, fill: '#fff' }, p);
      [[0, 0], [8, 0], [0, 8], [8, 8], [4, 4]].forEach(function (o) { el('circle', { cx: o[0], cy: o[1], r: 4, fill: 'none', stroke: c, 'stroke-width': .5 }, p); });
    } else {
      p = el('pattern', { id: id, width: 11, height: 11, patternUnits: 'userSpaceOnUse' }, defs);
      el('rect', { width: 11, height: 11, fill: '#fff' }, p);
      [[2.75, 2.75, 1.05], [8.25, 8.25, .8]].forEach(function (o) {
        var g = el('g', { transform: 'translate(' + o[0] + ' ' + o[1] + ') scale(' + o[2] + ')' }, p);
        for (var i = 0; i < 5; i++) { var a = i * 72 * Math.PI / 180; el('circle', { cx: Math.sin(a) * 1.15, cy: -Math.cos(a) * 1.15, r: .95, fill: c, opacity: .85 }, g); }
        el('circle', { r: .45, fill: '#fff' }, g);
      });
    }
  }

  // 1枚分の展開図（単位 mm）。前 64×96・後ろ 64×96・のりしろ 10・上ふた 25・下ふた 14
  var W = 64, H = 96, TF = 25, BF = 14, GL = 10;
  function bag(svg, ox, oy, name, idx) {
    var c = COLORS[st.col][1], g = el('g', { transform: 'translate(' + ox + ' ' + oy + ')' }, svg);
    var pid = 'p' + idx;
    pattern(el('defs', {}, g), pid, st.pat, c);
    var y0 = TF, cut = { fill: 'none', stroke: '#9a948c', 'stroke-width': .25 }, fold = { fill: 'none', stroke: '#b9b2a8', 'stroke-width': .25, 'stroke-dasharray': '1.6 1.2' };
    // 上ふた（柄）
    el('path', { d: 'M5 0 H' + (W - 5) + ' L' + W + ' ' + y0 + ' H0 Z', fill: 'url(#' + pid + ')' }, g);
    // 前
    el('rect', { x: 0, y: y0, width: W, height: H, fill: '#fffdf8' }, g);
    el('rect', { x: 0, y: y0 + H - 20, width: W, height: 20, fill: 'url(#' + pid + ')' }, g);
    el('rect', { x: 0, y: y0 + H - 21.2, width: W, height: 1.2, fill: c }, g);
    // 後ろ
    el('rect', { x: W, y: y0, width: W, height: H, fill: '#fffdf8' }, g);
    el('rect', { x: W, y: y0 + H - 11, width: W, height: 11, fill: 'url(#' + pid + ')' }, g);
    // のりしろ・下ふた
    el('path', { d: 'M' + 2 * W + ' ' + y0 + ' L' + (2 * W + GL) + ' ' + (y0 + 6) + ' V' + (y0 + H - 6) + ' L' + 2 * W + ' ' + (y0 + H) + ' Z', fill: '#f1ece2' }, g);
    el('path', { d: 'M0 ' + (y0 + H) + ' H' + W + ' L' + (W - 6) + ' ' + (y0 + H + BF) + ' H6 Z', fill: '#f1ece2' }, g);
    var t = el('text', { x: 2 * W + GL / 2, y: y0 + H / 2, 'font-size': 2.6, fill: '#9a948c', 'text-anchor': 'middle', 'writing-mode': 'vertical-rl', 'font-family': 'Shippori Mincho' }, g); t.textContent = 'のりしろ';
    t = el('text', { x: W / 2, y: y0 + H + 8.5, 'font-size': 2.6, fill: '#9a948c', 'text-anchor': 'middle', 'font-family': 'Shippori Mincho' }, g); t.textContent = 'のりしろ（先に内側へ折る）';
    // 切り線・折り線
    el('path', Object.assign({ d: 'M5 0 H' + (W - 5) + ' L' + W + ' ' + y0 + ' H' + 2 * W + ' L' + (2 * W + GL) + ' ' + (y0 + 6) + ' V' + (y0 + H - 6) + ' L' + 2 * W + ' ' + (y0 + H) + ' H' + W + ' L' + (W - 6) + ' ' + (y0 + H + BF) + ' H6 L0 ' + (y0 + H) + ' V' + y0 + ' Z' }, cut), g);
    el('path', Object.assign({ d: 'M0 ' + y0 + ' H' + W + ' M' + W + ' ' + y0 + ' V' + (y0 + H) + ' M' + 2 * W + ' ' + y0 + ' V' + (y0 + H) + ' M0 ' + (y0 + H) + ' H' + W }, fold), g);
    // 上の言葉
    var top = y0 + 9;
    if (st.lab) {
      var lb = el('text', { x: W / 2, y: top, 'font-size': 4.4, fill: c, 'text-anchor': 'start', 'writing-mode': 'vertical-rl', 'font-family': 'Yuji Syuku', 'letter-spacing': 1 }, g); lb.textContent = st.lab;
      top += st.lab.length * 5.2 + 7;
    }
    // 名前（縦書き・入る大きさに）
    var full = name + st.suf, room = y0 + H - 26 - top, fs = Math.min(14, room / Math.max(name.length + (st.suf ? st.suf.length * .62 : 0), 1) / 1.04);
    var nm = el('text', { x: W / 2, y: top, 'font-size': fs.toFixed(2), fill: '#2b2622', 'writing-mode': 'vertical-rl', 'font-family': 'Shippori Mincho', 'font-weight': 700, 'letter-spacing': (fs * .04).toFixed(2) }, g);
    var t1 = el('tspan', {}, nm); t1.textContent = name;
    if (st.suf) { var t2 = el('tspan', { 'font-size': (fs * .62).toFixed(2) }, nm); t2.textContent = st.suf; }
    // 差出人
    var fr = $('from').value.trim();
    if (fr) { var ft = el('text', { x: 11.5, y: y0 + H - 25, 'font-size': 3, fill: '#5c544b', 'writing-mode': 'vertical-rl', 'text-anchor': 'end', 'font-family': 'Shippori Mincho' }, g); ft.textContent = fr; }
  }

  function render() {
    var names = $('names').value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 40);
    if (!names.length) names = [''];
    var pv = $('pv'); pv.innerHTML = '';
    for (var i = 0; i < names.length; i += 2) {
      var svg = el('svg', { viewBox: '0 0 210 297', width: '210mm', height: '297mm' });
      el('rect', { width: 210, height: 297, fill: '#fff' }, svg);
      var ox = (210 - (2 * W + GL)) / 2;
      bag(svg, ox, 6, names[i], i);
      if (names[i + 1] !== undefined) bag(svg, ox, 6 + TF + H + BF + 6, names[i + 1], i + 1);
      var ins = el('text', { x: 105, y: 291, 'font-size': 3.1, fill: '#7a7268', 'text-anchor': 'middle', 'font-family': 'Shippori Mincho' }, svg);
      ins.textContent = '実線＝切る　点線＝谷に折る（印刷面が外）　① 下のふたを内側へ折る　② のりしろ2か所にのり　③ 後ろの面を重ねて貼る';
      pv.appendChild(svg);
    }
  }
  seg('suf', SUFS, 'suf'); seg('lab', LABS, 'lab');
  seg('pat', PATS, 'pat'); seg('col', COLORS, 'col', true);
  ['names', 'from'].forEach(function (id) { $(id).addEventListener('input', render); });
  $('go').onclick = function () { window.print(); };
  render();
  if (document.fonts) document.fonts.ready.then(render);
})();
