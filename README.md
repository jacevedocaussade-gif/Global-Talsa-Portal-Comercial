# Portal Comercial · Global Talsa

Portal con usuario y contraseña que reúne los módulos comerciales (precios de mercado, marítimo, estadísticas, planes). Cada módulo tiene botón **Descargar PDF**.

## Publicar en Vercel
1. Sube esta carpeta a un repositorio privado de GitHub.
2. En vercel.com → Add New → Project → importa el repositorio (Vercel detecta Next.js solo).
3. En *Environment Variables* agrega:
   - `PORTAL_USERS` = `joaquin:clave1;ana:clave2;pedro:clave3`
   - `AUTH_SECRET` = un texto aleatorio de 32+ caracteres
4. Deploy. Para cambiar usuarios: edita `PORTAL_USERS` y haz Redeploy.

## Agregar o actualizar un módulo
1. Copia el HTML del artifact a `public/modulos/<nombre>.html`.
2. Agrega una línea en `lib/modules.js` (grupo, título, descripción, archivo).
3. Haz commit; Vercel publica solo.

## Probar local
`npm install`, crea `.env.local` desde `.env.example`, luego `npm run dev`.
