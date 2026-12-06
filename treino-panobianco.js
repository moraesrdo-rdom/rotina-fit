/* Rotina Fit · módulo Musculação Panobianco (v1)
   Uso: no index.html, antes de </body>, adicionar:
   <script src="treino-panobianco.js"></script>
   Guarda os dados em appState.gymLog (mesmo localStorage do app). */
(function () {
  'use strict';
  var T = {
    'Peito': [['Supino reto com halteres', 4], ['Supino máquina - fast fit', 4], ['Supino reto articulado', 4], ['Crucifixo c/ halteres', 4], ['Desenvolvimento arnold', 5], ['Remada alta na polia', 4]],
    'Costas': [['Remada baixa articulada fechada', 4], ['Remada cavalinho articulada pegada fechada', 4], ['Puxada alta com triângulo', 4], ['Remada uni. c/ halteres (serrote)', 4], ['Pulldown com barra reta', 4], ['Crucifixo inverso no banco inclinado', 4]],
    'Braço': [['Rosca scott articulada', 4], ['Tríceps press', 4], ['Rosca inclinada c/ rotação', 4], ['Tríceps coice na polia', 4], ['Rosca 21 c/ halteres', 3], ['Tríceps corda', 3]]
  };
  var ORDER = ['Peito', 'Costas', 'Braço'];
  var SEED = [
    ['2026-11-10', 'Peito', [10, 62, 20, 8, 8, 66]], ['2026-11-11', 'Costas', [35, 25, 55, 16, 45, 7]],
    ['2026-11-12', 'Braço', [15, 73, 8, 25, 8, 39]], ['2026-11-13', 'Peito', [10, 66, 20, 8, 8, 66]],
    ['2026-11-14', 'Costas', [35, 25, 55, 16, 45, 7]], ['2026-11-16', 'Braço', [15, 79, 8, 25, 8, 39]],
    ['2026-11-17', 'Peito', [10, 66, 25, 8, 8, 66]], ['2026-11-18', 'Costas', [35, 30, 55, 16, 59, 7]],
    ['2026-11-19', 'Braço', [15, 86, 8, 25, 8, 39]], ['2026-11-22', 'Costas', [35, 30, 55, 18, 59, 7]],
    ['2026-11-22', 'Peito', [10, 66, 25, 8, 8, 66]], ['2026-11-23', 'Braço', [15, 86, 8, 25, 8, 39]],
    ['2026-11-24', 'Peito', [12, 66, 25, 8, 10, 66]], ['2026-11-25', 'Costas', [35, 30, 55, 18, 59, 7]],
    ['2026-11-26', 'Braço', [20, 86, 8, 25, 8, 39]], ['2026-11-29', 'Peito', [12, 66, 25, 8, 10, 73]],
    ['2026-11-30', 'Costas', [35, 30, 55, 18, 59, 7]], ['2026-12-01', 'Braço', [20, 86, 9, 25, 8, 39]],
    ['2026-12-02', 'Peito', [12, 66, 25, 8, 10, 73]], ['2026-12-05', 'Costas', [35, 30, 55, 18, 59, 7]]
  ];

  function mk(s) { return { date: s[0], tipo: s[1], ex: T[s[1]].map(function (e, i) { return { n: e[0], s: e[1], kg: s[2][i] }; }) }; }
  function save() { try { saveAppState(); } catch (e) {} }
  function toast(m) { try { showToast(m); } catch (e) {} }
  function today() { try { return getLocalIsoDate(); } catch (e) { return new Date().toISOString().slice(0, 10); } }
  function br(d) { var p = d.split('-'); return p[2] + '/' + p[1]; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function log() {
    if (!appState.gymLog || !Array.isArray(appState.gymLog.sessions)) {
      appState.gymLog = { sessions: SEED.map(mk) };
      save();
    }
    return appState.gymLog;
  }
  function sorted() {
    return log().sessions.slice().sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
  }
  function lastKg(name) {
    var s = sorted();
    for (var i = s.length - 1; i >= 0; i--) {
      for (var j = 0; j < s[i].ex.length; j++) if (s[i].ex[j].n === name) return s[i].ex[j].kg;
    }
    return 0;
  }
  function nextTipo() {
    var s = sorted();
    if (!s.length) return ORDER[0];
    return ORDER[(ORDER.indexOf(s[s.length - 1].tipo) + 1) % ORDER.length];
  }

  var root, sel;

  function formHtml() {
    var chips = ORDER.map(function (t) {
      var on = t === sel;
      return '<button type="button" data-act="tipo" data-v="' + t + '" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition ' +
        (on ? 'bg-emerald-500 text-slate-950' : 'text-slate-400') + '">' + t + '</button>';
    }).join('');
    var rows = T[sel].map(function (e, i) {
      var kg = lastKg(e[0]);
      return '<div class="flex items-center gap-2 py-2 border-b border-white/[0.05]">' +
        '<input type="checkbox" data-i="' + i + '" checked class="gy-on w-5 h-5 accent-emerald-500">' +
        '<div class="flex-1 min-w-0"><p class="text-[12px] text-white leading-tight">' + esc(e[0]) + '</p>' +
        '<span class="text-[10px] text-slate-400">' + e[1] + ' séries · última: ' + kg + ' kg</span></div>' +
        '<div class="flex items-center bg-[#0C121E] border border-white/10 rounded-xl p-0.5">' +
        '<button type="button" data-act="dec" data-i="' + i + '" class="w-8 h-8 rounded-lg bg-white/5 text-slate-200 font-bold text-sm active:scale-90">−</button>' +
        '<input type="number" inputmode="decimal" step="1" id="gy-kg-' + i + '" value="' + kg + '" class="w-12 bg-transparent text-center font-mono font-bold text-xs text-white focus:outline-none">' +
        '<button type="button" data-act="inc" data-i="' + i + '" class="w-8 h-8 rounded-lg bg-white/5 text-emerald-400 font-bold text-sm active:scale-90">+</button>' +
        '</div></div>';
    }).join('');
    return '<div class="flex items-center justify-between gap-2">' +
      '<div class="flex bg-[#0C121E] p-1 rounded-xl border border-white/[0.06]">' + chips + '</div>' +
      '<input type="date" id="gy-date" value="' + today() + '" class="rounded-xl bg-[#0C121E] border border-white/10 px-2 py-1.5 text-xs text-white"></div>' +
      '<div>' + rows + '</div>' +
      '<button type="button" data-act="save" class="w-full touch-target rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition active:scale-95">Salvar treino de ' + sel + '</button>';
  }

  function evolution() {
    var s = sorted(), first = {}, last = {}, cnt = {};
    s.forEach(function (ses) {
      ses.ex.forEach(function (e) {
        if (!(e.n in first)) first[e.n] = e.kg;
        last[e.n] = e.kg;
        cnt[e.n] = (cnt[e.n] || 0) + 1;
      });
    });
    return Object.keys(first).map(function (n) {
      return { n: n, a: first[n], b: last[n], pct: first[n] ? (last[n] / first[n] - 1) * 100 : 0, c: cnt[n] };
    }).sort(function (x, y) { return y.pct - x.pct; });
  }

  function chartHtml() {
    var s = sorted();
    if (s.length < 2) return '';
    var v = s.map(function (x) { return x.ex.reduce(function (a, e) { return a + e.kg; }, 0) / (x.ex.length || 1); });
    var mn = Math.min.apply(null, v), mx = Math.max.apply(null, v), rg = (mx - mn) || 1;
    var pts = v.map(function (y, i) {
      return (i / (v.length - 1) * 290 + 5).toFixed(1) + ',' + (70 - (y - mn) / rg * 55).toFixed(1);
    }).join(' ');
    return '<div class="bg-[#0C121E] rounded-xl p-3 border border-white/[0.05]">' +
      '<div class="flex justify-between text-[11px] text-slate-400 mb-1"><span>Carga média por sessão (kg)</span><span class="text-emerald-400">' + v[v.length - 1].toFixed(1) + ' kg</span></div>' +
      '<svg viewBox="0 0 300 80" class="w-full h-24 overflow-visible"><polyline fill="none" stroke="#34d399" stroke-width="2" stroke-linejoin="round" points="' + pts + '"/></svg></div>';
  }

  function render() {
    var ev = evolution().map(function (e) {
      var col = e.pct > 0 ? 'text-emerald-400' : 'text-slate-400';
      return '<div class="flex items-center justify-between py-1.5 border-b border-white/[0.05] text-[11px]">' +
        '<span class="text-slate-200 pr-2">' + esc(e.n) + '</span>' +
        '<span class="whitespace-nowrap text-slate-400">' + e.a + ' → <b class="text-white">' + e.b + '</b> kg <b class="' + col + ' ml-1">' + (e.pct > 0 ? '+' : '') + e.pct.toFixed(1) + '%</b></span></div>';
    }).join('');
    var hist = sorted().slice(-6).reverse().map(function (x) {
      return '<span class="px-2 py-1 rounded-lg bg-white/5 text-[10px] text-slate-300">' + br(x.date) + ' · ' + x.tipo + '</span>';
    }).join(' ');
    root.innerHTML =
      '<div class="flex items-center justify-between">' +
      '<div><span class="text-[10px] font-bold uppercase tracking-wider text-emerald-400">Panobianco · Ficha Fast fit</span>' +
      '<h2 class="font-display font-bold text-base text-white mt-0.5">Musculação por exercício</h2></div>' +
      '<span class="text-[11px] text-slate-400">' + log().sessions.length + ' sessões</span></div>' +
      '<div id="gy-form" class="space-y-3">' + formHtml() + '</div>' +
      chartHtml() +
      '<div class="bg-[#0C121E] rounded-xl p-3 border border-white/[0.05]"><p class="text-[11px] font-semibold text-slate-300 mb-1">Evolução de carga (primeira → atual)</p>' + ev + '</div>' +
      '<div class="space-y-2"><p class="text-[11px] font-semibold text-slate-300">Últimas sessões</p><div class="flex flex-wrap gap-1.5">' + hist + '</div>' +
      '<div class="grid grid-cols-2 gap-2 pt-1">' +
      '<button type="button" data-act="csv" class="py-2 rounded-xl bg-sky-500/20 border border-sky-500/30 text-sky-300 font-semibold text-xs">📥 Exportar CSV</button>' +
      '<button type="button" data-act="undo" class="py-2 rounded-xl bg-rose-500/15 border border-rose-500/25 text-rose-300 font-semibold text-xs">Desfazer última</button></div></div>';
  }

  function step(i, d) {
    var el = document.getElementById('gy-kg-' + i);
    if (!el) return;
    var v = parseFloat(el.value);
    el.value = Math.max(0, (isNaN(v) ? 0 : v) + d);
  }

  function saveSession() {
    var date = document.getElementById('gy-date').value || today();
    var ex = [];
    T[sel].forEach(function (e, i) {
      var on = root.querySelector('.gy-on[data-i="' + i + '"]');
      var kg = parseFloat(document.getElementById('gy-kg-' + i).value);
      if (on && on.checked && !isNaN(kg)) ex.push({ n: e[0], s: e[1], kg: kg });
    });
    if (!ex.length) { toast('Marque pelo menos um exercício com carga'); return; }
    log().sessions.push({ date: date, tipo: sel, ex: ex });
    save();
    sel = nextTipo();
    render();
    toast('Treino de ' + ex.length + ' exercícios salvo!');
  }

  function exportCsv() {
    var rows = ['data,sessao,exercicio,series,carga_kg'];
    sorted().forEach(function (x) {
      x.ex.forEach(function (e) { rows.push([x.date, x.tipo, '"' + e.n.replace(/"/g, '""') + '"', e.s, e.kg].join(',')); });
    });
    var blob = new Blob(['\ufeff' + rows.join('\n')], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'historico_treino_' + today() + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
  }

  function onClick(ev) {
    var b = ev.target.closest('[data-act]');
    if (!b || !root.contains(b)) return;
    var act = b.getAttribute('data-act'), i = b.getAttribute('data-i');
    if (act === 'tipo') { sel = b.getAttribute('data-v'); render(); }
    else if (act === 'dec') step(i, -1);
    else if (act === 'inc') step(i, 1);
    else if (act === 'save') saveSession();
    else if (act === 'csv') exportCsv();
    else if (act === 'undo') {
      var s = log().sessions;
      if (s.length && window.confirm('Remover a última sessão salva?')) { s.pop(); save(); sel = nextTipo(); render(); }
    }
  }

  function init() {
    var tab = document.getElementById('tab-corpo');
    if (!tab || typeof appState === 'undefined' || document.getElementById('gymCard')) return;
    root = document.createElement('div');
    root.id = 'gymCard';
    root.className = 'card-surface rounded-2xl p-4 space-y-3';
    var first = tab.firstElementChild;
    if (first) first.insertAdjacentElement('afterend', root); else tab.appendChild(root);
    root.addEventListener('click', onClick);
    sel = nextTipo();
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();