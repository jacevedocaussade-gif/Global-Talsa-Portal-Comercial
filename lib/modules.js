// Dos tipos de módulo:
//  - file: copia del HTML en public/modulos/ (se ve dentro del portal, con login y PDF)
//  - url:  link al artifact vivo en Claude (siempre actualizado; se abre en otra pestaña)
export const GROUPS = [
  {
    name: "Precios de mercado",
    items: [
      { id: "monitor-precios-china", title: "Monitor precios cereza China", desc: "Precio semanal por caja Talsa vs mercado y top 5 marcas, por variedad, calibre y transporte.", file: "monitor-precios-china.html" },
      { id: "distribucion-precios-china", title: "Distribución de precios China", desc: "Distribución de precios de cereza en mercado chino.", file: "distribucion-precios-china.html" },
      { id: "precios-cereza-china", title: "Precios cereza China", desc: "Dashboard en Claude (siempre actualizado).", url: "https://claude.ai/artifact/2K3xB9hgLufVq7KvSyoTzM" },
      { id: "mercado-china-2026", title: "Mercado China 2026", desc: "Dashboard en Claude (siempre actualizado).", url: "https://claude.ai/artifact/7HV2KdxQNvKD3z4WX1Pwci" },
      { id: "mercado-fob-cerezas", title: "Mercado a FOB cerezas", desc: "Del precio de mercado a FOB y NGR, línea a línea.", file: "mercado-fob-cerezas.html" },
    ],
  },
  {
    name: "Marítimo y ventas",
    items: [
      { id: "ventas-maritimas-china", title: "Ventas marítimas China", desc: "Naves, contenedores y estado de venta por pallet.", file: "ventas-maritimas-china.html" },
      { id: "ventas-maritimas-26-27", title: "Ventas marítimas China 26-27", desc: "Dashboard en Claude (siempre actualizado).", url: "https://claude.ai/artifact/VvNRvNwsqw2ZpXYHRKhz5Z" },
    ],
  },
  {
    name: "Estadísticas",
    items: [
      { id: "embarques-fruta-chile", title: "Embarques fruta Chile", desc: "Embarques de cereza de Chile por país, variedad, exportador, puerto y nave.", file: "embarques-fruta-chile.html" },
      { id: "ventas-china-cliente", title: "Ventas China por cliente 2026", desc: "Dashboard en Claude (siempre actualizado).", url: "https://claude.ai/artifact/BagmnmEna5qQDpbPKwy4TK" },
    ],
  },
  {
    name: "Planes comerciales",
    items: [
      { id: "plan-cherry-plum", title: "Plan comercial Cherry Plum", desc: "Plan comercial de la temporada.", file: "plan-cherry-plum.html" },
    ],
  },
];

export const ALL = GROUPS.flatMap((g) => g.items.map((i) => ({ ...i, group: g.name })));
