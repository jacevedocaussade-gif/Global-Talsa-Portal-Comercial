# Portal Comercial · Global Talsa

Portal de acceso libre (sin login) que reúne los módulos comerciales (precios de mercado, marítimo, estadísticas, planes). Cada módulo tiene botón **Descargar PDF**.

## Publicar en Vercel
1. Sube esta carpeta a un repositorio privado de GitHub.
2. En vercel.com → Add New → Project → importa el repositorio (Vercel detecta Next.js solo).
3. Deploy. No necesita variables de entorno (el login se quitó el 2026-12-06; cualquiera con el link entra).

## Agregar o actualizar un módulo
1. Copia el HTML del artifact a `public/modulos/<nombre>.html`.
2. Agrega una línea en `lib/modules.js` (grupo, título, descripción, archivo).
3. Haz commit; Vercel publica solo.

## Probar local
`npm install`, luego `npm run dev`.
