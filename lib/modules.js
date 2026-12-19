// Módulos del portal. Cada uno es una página HTML en public/modulos/
// (se ve dentro del portal, con botón PDF).
// short/icon: etiqueta e ícono de la barra inferior en el teléfono.
// artifact: link al artifact en Claude donde se edita (botón "Editar en Claude"). Solo marítimos.
export const GROUPS = [
  {
    name: "Mercado China",
    items: [
      { id: "mercado-china-2026", short: "Mercado", icon: "chart", title: "Mercado China 2026", desc: "Reportes diarios Riverking (WeChat): precios por calibre, lotes, GLOBAL AG vs mercado e informe semanal.", file: "mercado-china-2026/index.html" },
      { id: "ventas-maritimas-china", short: "Marítimas", icon: "ship", title: "Ventas marítimas China", desc: "Naves, contenedores y estado de venta por pallet.", file: "ventas-maritimas-china.html", artifact: "https://claude.ai/artifact/21kRMJGSNZE8Yv5fLH2R4e" },
    ],
  },
  {
    name: "Planes comerciales",
    items: [
      { id: "plan-cherry-plum", short: "Plan CP", icon: "plan", title: "Plan comercial Cherry Plum", desc: "Plan comercial de la temporada.", file: "plan-cherry-plum.html" },
      { id: "cherry-plum-semanas", short: "Semanas", icon: "cal", title: "Cherry Plum: necesidades por semana", desc: "Pallets por semana (S51 a S3) por formato, brix, cuenta comercial y despacho.", file: "cherry-plum-semanas.html" },
    ],
  },
];

export const ALL = GROUPS.flatMap((g) => g.items.map((i) => ({ ...i, group: g.name })));
