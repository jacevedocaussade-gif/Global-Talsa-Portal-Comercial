// Módulos del portal. Cada uno es una página HTML en public/modulos/
// (se ve dentro del portal, con botón PDF).
// artifact: link al artifact en Claude, donde se edita (botón "Editar en Claude").
export const GROUPS = [
  {
    name: "Mercado China",
    items: [
      { id: "mercado-china-2026", title: "Mercado China 2026", desc: "Reportes diarios Riverking (WeChat): precios por calibre, lotes, GLOBAL AG vs mercado e informe semanal.", file: "mercado-china-2026/index.html", artifact: "https://claude.ai/artifact/7HV2KdxQNvKD3z4WX1Pwci" },
      { id: "ventas-maritimas-china", title: "Ventas marítimas China", desc: "Naves, contenedores y estado de venta por pallet.", file: "ventas-maritimas-china.html", artifact: "https://claude.ai/artifact/21kRMJGSNZE8Yv5fLH2R4e" },
    ],
  },
  {
    name: "Planes comerciales",
    items: [
      { id: "plan-cherry-plum", title: "Plan comercial Cherry Plum", desc: "Plan comercial de la temporada.", file: "plan-cherry-plum.html", artifact: "https://claude.ai/artifact/Xf6fuZrsGneqJbnPvy7gGv" },
    ],
  },
];

export const ALL = GROUPS.flatMap((g) => g.items.map((i) => ({ ...i, group: g.name })));
