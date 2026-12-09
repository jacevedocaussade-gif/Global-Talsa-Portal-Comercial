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

## App Android
Dos formas, ambas abren el portal en pantalla completa y se actualizan solas (el contenido viene siempre de Vercel):

1. **Instalar desde Chrome (recomendado, sin APK):** abrir el link del portal en Chrome Android → menú ⋮ → *Instalar app* / *Agregar a pantalla principal*. Usa `public/manifest.webmanifest`, `public/icons/` y `public/sw.js`.
2. **APK descargable:** proyecto en `android/` (Trusted Web Activity, paquete `com.globaltalsa.portal`). El workflow `.github/workflows/android-apk.yml` (se ejecuta a mano desde Actions) lo compila y lo publica en el Release `android-latest`:
   `https://github.com/jacevedocaussade-gif/global-talsa-portal-comercial/releases/latest/download/talsa-comercial.apk`
   - Necesita los secrets de Actions `ANDROID_KEYSTORE_B64` y `ANDROID_KEYSTORE_PASSWORD` (clave de firma; no subirla al repo).
   - `public/.well-known/assetlinks.json` tiene la huella SHA-256 de esa clave: si se cambia la clave, hay que actualizarla o la app mostrará la barra de URL.
