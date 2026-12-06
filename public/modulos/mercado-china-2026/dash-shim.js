// Reemplazo mínimo del runtime "dash" de los artifacts de Claude, para servir el
// dashboard Mercado China 2026 como HTML estático dentro del portal.
// Datasets: CSV en ./data/<id>.csv. Calcs: funciones sobre los datasets.
(function () {
  const DATASETS = ['lotes_h', 'lotes_n', 'mercado_h', 'mercado_n', 'precios_h', 'precios_n', 'semanal_ref', 'semanal_resumen', 'semanal_volumen'];
  const store = new Map(); // id -> {status, data}
  const calcs = new Map(); // id -> {inputs, fn}
  const draws = new Map(); // name -> fn
  DATASETS.forEach((id) => store.set(id, {status: 'loading', data: []}));

  const run = (name) => {
    const fn = draws.get(name); if (!fn) return;
    document.querySelectorAll(`[data-draw="${name}"]`).forEach((el) => {
      try { fn(el); } catch (e) { console.error('draw', name, e); }
    });
  };

  window.dash = {
    colors: ['#A61C34', '#5B6B73', '#EF7B52', '#7E1238', '#C7862B', '#2F7A4B', '#D8363F', '#9A8F92'],
    data: (id) => store.get(id) || {status: 'loading', data: []},
    calc: (id, def) => { calcs.set(id, def); if (!store.has(id)) store.set(id, {status: 'loading', data: []}); },
    draw: (name, fn) => { if (fn) draws.set(name, fn); run(name); },
  };

  const computeCalcs = () => {
    let pending = [...calcs.keys()];
    for (let pass = 0; pass < 10 && pending.length; pass++) {
      pending = pending.filter((id) => {
        const def = calcs.get(id);
        const ins = def.inputs.map((i) => store.get(i));
        if (ins.some((s) => !s || s.status === 'error')) { store.set(id, {status: 'error', data: []}); return false; }
        if (ins.some((s) => s.status !== 'ok')) return true;
        try { store.set(id, {status: 'ok', data: def.fn(...ins.map((s) => s.data))}); }
        catch (e) { console.error('calc', id, e); store.set(id, {status: 'error', data: []}); }
        return false;
      });
    }
  };
  const redrawAll = () => [...draws.keys()].forEach(run);

  const load = () => Promise.all(DATASETS.map((id) =>
    fetch(`data/${id}.csv`, {cache: 'no-cache', credentials: 'same-origin'})
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then((t) => store.set(id, {status: 'ok', data: d3.csvParse(t.replace(/^﻿/, ''))}))
      .catch((e) => { console.error('dataset', id, e); store.set(id, {status: 'error', data: []}); })
  )).then(() => { computeCalcs(); redrawAll(); });

  document.addEventListener('DOMContentLoaded', () => { redrawAll(); load(); });
  let t; window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(redrawAll, 200); });
  window.addEventListener('beforeprint', redrawAll);
})();
