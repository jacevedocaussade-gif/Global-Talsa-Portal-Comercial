"use client";
import { useEffect, useRef, useState } from "react";
import { GROUPS, ALL } from "@/lib/modules";

export default function Portal() {
  const [cur, setCur] = useState(null);
  const [menu, setMenu] = useState(false);
  const frame = useRef(null);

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
            <h1>{cur?.artifact ? <a href={cur.artifact} target="_blank" rel="noopener" title="Abrir el artifact en Claude para editarlo">{cur.title}</a> : cur ? cur.title : "Inicio"}</h1>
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
          <iframe key={cur.id} ref={frame} className="frame" src={`/modulos/${cur.file}`} title={cur.title} />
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
