"use client";
import { useEffect, useRef, useState } from "react";
import { GROUPS, ALL } from "@/lib/modules";

// Íconos simples para la barra inferior del teléfono.
const ICONS = {
  home: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  ship: "M3 17l2 4h14l2-4M5 17V9h14v8M9 9V5h6v4",
  plan: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7",
  cal: "M4 6h16v15H4zM4 10h16M9 3v5M15 3v5",
};
const Icon = ({ n }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[n] || ICONS.plan} /></svg>
);

// Ajustes para teléfono dentro de cada módulo. Viven en el portal porque el sync diario
// reemplaza los HTML de public/modulos/.
const MOBILE_CSS = `@media screen and (max-width:860px){
  .brandbar .brand,.brandbar+.rule,#cbusca{display:none!important}
  .brandbar{padding-top:0!important;padding-bottom:0!important;min-height:0!important;border:0!important}
  .brandbar:not(:has(.ver)){display:none!important}
  .brandbar .ver{max-width:100%;white-space:normal!important;overflow-wrap:anywhere}
  html,body{-webkit-text-size-adjust:100%}
  .cz-ctrl,.cz-cardhead,.cz-head{flex-wrap:wrap!important;max-width:100%}
  .cz-ctrl{width:100%}
  .tw,.cz-tw{-webkit-overflow-scrolling:touch}
  body{padding-bottom:16px}
  .kpis:not(.panel){grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:1px!important;background:var(--line);border:1px solid var(--line);border-radius:14px;overflow:hidden}
  #kpis.kpis{grid-template-columns:repeat(3,minmax(0,1fr))!important}
  #kpis.kpis .kpi:last-child:nth-child(3n+1){grid-column:span 3}
  #kpis.kpis .kpi:last-child:nth-child(3n+2){grid-column:span 2}
  .kpis:not(.panel) .kpi{padding:12px 12px!important;border:0!important;border-radius:0!important;box-shadow:none!important;background:var(--surface)!important}
  .kpis:not(.panel) .kpi .l{font-size:11px!important;letter-spacing:0!important;text-transform:none!important}
  .kpis:not(.panel) .kpi .v{font-size:20px!important;white-space:nowrap}
  .kpis:not(.panel) .kpi .s{font-size:11.5px!important}
  .panel:not(.kpis){padding-left:10px!important;padding-right:10px!important}
  .tw table{font-size:12px}
  .tw td:first-child,.tw th:first-child{white-space:normal!important}
  .tw th,.tw td{padding:7px 5px!important}
  .tw th{font-size:9.5px!important;letter-spacing:.03em!important}
}
/* PDF: siempre horizontal, así el módulo se imprime con su vista de escritorio */
@page{size:A4 landscape;margin:10mm}
@media print{
  html{-webkit-print-color-adjust:exact;print-color-adjust:exact;zoom:.78}
  .tw,.cz-tw{overflow:visible!important}
  .kpi,.panel,.cz-card,tr{break-inside:avoid}
  h2,h3{break-after:avoid}
}`;

export default function Portal() {
  const [cur, setCur] = useState(null);
  const [menu, setMenu] = useState(false);
  const frame = useRef(null);
  const [q, setQ] = useState("");
  const [hits, setHits] = useState(null);

  useEffect(() => {
    const sync = () => setCur(ALL.find((m) => m.id === location.hash.slice(1) && m.file) || null);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const go = (id) => {
    const m = ALL.find((x) => x.id === id);
    if (m?.url) { window.open(m.url, "_blank", "noopener"); setMenu(false); return; }
    location.hash = id || ""; setMenu(false);
  };

  // Buscador de contenedores: filtra el módulo Ventas marítimas China desde fuera de su HTML
  // (el sync diario reemplaza ese archivo, así que la lógica vive aquí).
  const BUSCA = "ventas-maritimas-china";
  const norm = (s) => String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  const applySearch = (scroll) => {
    const doc = cur?.id === BUSCA ? frame.current?.contentDocument : null;
    if (!doc || !doc.getElementById("ships")) { setHits(null); return; }
    if (!doc.getElementById("gt-busca")) {
      const st = doc.createElement("style");
      st.id = "gt-busca";
      st.textContent = "#cbusca{display:none!important}[data-gt-miss]{display:none!important}details[data-gt-hit]>summary{outline:2px solid var(--crimson);outline-offset:-2px}";
      doc.head.appendChild(st);
    }
    const n = norm(q);
    const ds = [...doc.querySelectorAll("details.panel")];
    let found = [];
    ds.forEach((d) => {
      const id = norm(d.querySelector(".cid")?.firstChild?.textContent);
      const ok = !n || id.includes(n);
      d.toggleAttribute("data-gt-miss", !ok);
      d.toggleAttribute("data-gt-hit", !!n && ok);
      if (n && ok) found.push(d);
    });
    doc.querySelectorAll("[data-ship]").forEach((s) => s.toggleAttribute("data-gt-miss", !!n && !s.querySelector("details:not([data-gt-miss])")));
    setHits(n ? found.length : null);
    if (n && found.length === 1) { found[0].open = true; }
    if (n && found.length && scroll) (found[0].closest("[data-ship]") || found[0]).scrollIntoView({ block: "start", behavior: "smooth" });
  };
  useEffect(() => { const t = setTimeout(() => applySearch(true), 150); return () => clearTimeout(t); }, [q, cur]);
  const onSearch = (v) => { setQ(v); if (v && cur?.id !== BUSCA) location.hash = BUSCA; };

  const onFrameLoad = () => {
    const doc = frame.current?.contentDocument;
    if (doc && !doc.getElementById("gt-movil")) {
      const st = doc.createElement("style");
      st.id = "gt-movil";
      st.textContent = MOBILE_CSS;
      doc.head.appendChild(st);
    }
    applySearch(true);
  };
  const [buscar, setBuscar] = useState(false);
  const showSearch = !cur || cur.id === BUSCA;

  const pdf = () => {
    const w = frame.current?.contentWindow;
    if (!w) return;
    const prev = w.document.title;
    let name = `${cur.title} - ${new Date().toISOString().slice(0, 10)}`;
    // Cherry Plum por semana: el archivo se llama según la semana elegida (pedido de Joaquin).
    if (cur.id === "cherry-plum-semanas") {
      const wk = w.document.querySelector('#chips button[aria-pressed="true"]')?.dataset.w;
      name = wk ? `Necesidad Comercial Semana ${wk}` : "Necesidad Comercial";
    }
    w.document.title = name;
    w.focus();
    w.print();
    w.document.title = prev;
  };

  return (
    <div className={`shell ${menu ? "open" : ""}`}>
      <aside className="side">
        <button className="brand" onClick={() => go("")}>
          <img src="/brand-mark.png" alt="" width="36" height="36" />
          <span><img src="/brand-word-dark.png" alt="global·talsa" height="18" /><small>PORTAL COMERCIAL</small></span>
        </button>
        <nav>
          <button className={`nav ${!cur ? "on" : ""}`} onClick={() => go("")}>Inicio</button>
          {GROUPS.map((g) => (
            <div key={g.name}>
              <div className="grp">{g.name}</div>
              {g.items.map((m) => (
                <button key={m.id} className={`nav ${cur?.id === m.id ? "on" : ""}`} onClick={() => go(m.id)}>{m.title}{m.url ? " ↗" : ""}</button>
              ))}
            </div>
          ))}
        </nav>
      </aside>
      <div className="scrim" onClick={() => setMenu(false)} />

      <main className="main">
        <header className="top">
          <button className="burger" onClick={() => setMenu(true)} aria-label="Menú">☰</button>
          <button className="mini" onClick={() => go("")} aria-label="Inicio"><img src="/brand-mark.png" alt="" width="28" height="28" /></button>
          <div className="crumb">
            <small>{cur ? cur.group.toUpperCase() : "PORTAL COMERCIAL"}</small>
            <h1>{cur ? cur.title : "Inicio"}</h1>
          </div>
          {showSearch && (
            <button className={`lupa ${buscar || q ? "on" : ""}`} onClick={() => setBuscar(!buscar)} aria-label="Buscar contenedor">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
            </button>
          )}
          <div className={`search ${showSearch ? "" : "solo-pc"} ${buscar || q ? "abierta" : ""}`}>
            <input type="search" value={q} onChange={(e) => onSearch(e.target.value)} onKeyDown={(e) => e.key === "Enter" && applySearch(true)} placeholder="Buscar contenedor (ej. OTPU666422)" aria-label="Buscar contenedor por número" />
            {q && <span className="hits">{hits == null ? "…" : hits === 0 ? "Sin resultados" : `${hits} contenedor${hits > 1 ? "es" : ""}`}</span>}
          </div>
          {cur && (
            <div className="actions">
              <button onClick={pdf}><span className="largo">Descargar </span>PDF</button>
              <a href={`/modulos/${cur.file}`} target="_blank" rel="noopener">Abrir en pestaña</a>
              {cur.artifact && <a className="edit" href={cur.artifact} target="_blank" rel="noopener">Editar<span className="largo"> en Claude</span> ↗</a>}
            </div>
          )}
        </header>

        {cur ? (
          <iframe key={cur.id} ref={frame} className="frame" src={`/modulos/${cur.file}`} title={cur.title} onLoad={onFrameLoad} />
        ) : (
          <section className="home">
            <p className="lead">Todas las herramientas comerciales en un solo lugar. Elige un módulo.</p>
            {GROUPS.map((g) => (
              <div key={g.name}>
                <h2>{g.name}</h2>
                <div className="cards">
                  {g.items.map((m) => (
                    <button key={m.id} className="card" onClick={() => go(m.id)}>
                      <b>{m.title}{m.url ? " ↗" : ""}</b>
                      <span>{m.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}
      </main>

      <nav className="tabs" aria-label="Módulos">
        <button className={!cur ? "on" : ""} onClick={() => go("")}><Icon n="home" /><span>Inicio</span></button>
        {ALL.map((m) => (
          <button key={m.id} className={cur?.id === m.id ? "on" : ""} onClick={() => go(m.id)}><Icon n={m.icon} /><span>{m.short || m.title}</span></button>
        ))}
      </nav>
    </div>
  );
}
