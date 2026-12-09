"use client";
import { useEffect, useRef, useState } from "react";
import { GROUPS, ALL } from "@/lib/modules";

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

  const pdf = () => {
    const w = frame.current?.contentWindow;
    if (!w) return;
    const prev = w.document.title;
    w.document.title = `${cur.title} - ${new Date().toISOString().slice(0, 10)}`;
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
          <div className="crumb">
            <small>{cur ? cur.group.toUpperCase() : "PORTAL COMERCIAL"}</small>
            <h1>{cur ? cur.title : "Inicio"}</h1>
          </div>
          <div className="search">
            <input type="search" value={q} onChange={(e) => onSearch(e.target.value)} onKeyDown={(e) => e.key === "Enter" && applySearch(true)} placeholder="Buscar contenedor (ej. OTPU666422)" aria-label="Buscar contenedor por número" />
            {q && <span className="hits">{hits == null ? "…" : hits === 0 ? "Sin resultados" : `${hits} contenedor${hits > 1 ? "es" : ""}`}</span>}
          </div>
          {cur && (
            <div className="actions">
              <button onClick={pdf}>Descargar PDF</button>
              <a href={`/modulos/${cur.file}`} target="_blank" rel="noopener">Abrir en pestaña</a>
              {cur.artifact && <a className="edit" href={cur.artifact} target="_blank" rel="noopener">Editar en Claude ↗</a>}
            </div>
          )}
        </header>

        {cur ? (
          <iframe key={cur.id} ref={frame} className="frame" src={`/modulos/${cur.file}`} title={cur.title} onLoad={() => applySearch(true)} />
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
    </div>
  );
}
