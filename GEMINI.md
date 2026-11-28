# Directrices de Desarrollo y Despliegue

## Regla de Despliegue Obligatoria por Defecto
Cada vez que se realice cualquier modificación, corrección o mejora en este repositorio:
1. **Comprometer y subir los cambios a `ars2.0` (despliegue 100% automático a producción):**
   - Si se modifican textos/HTML base o `translations` en `app.js`, regenerar o mantener sincronizados `es/index.html` y `en/index.html` (`node scripts/build-i18n.mjs`) y actualizar los parámetros `?v=` de *cache-busting* cuando cambien `app.js`, `styles.css`, `chatbot.js` o `chatbot.css`.
   - Hacer `git add`, `git commit` y `git push origin main` y `git push origin main:gh-pages`.
   - **Despliegues automáticos al hacer `push` a `ars2.0`:**
     - **Producción IONOS (`https://www.arsadvocats.com`):** `.github/workflows/deploy-ionos.yml` sincroniza automáticamente por SFTP a `/ars2` en cada `push` a `main`, excluyendo `api/`, `vercel.json`, `stats-data/`, `GEMINI.md`, `.git` y `.github` (preservando intacto `stats-data/metrics.json`). **No pedir nunca al usuario subidas manuales por FTP.**
     - **Proxy IA en Vercel (`https://ars20.vercel.app/api/chat`):** conectado directamente al repositorio `dga80/ars2.0`, se redespliega automáticamente con los cambios en `api/chat.js`.
     - **GitHub Pages (`ars2.0`):** disponible en https://dga80.github.io/ars2.0/.
2. **Sincronizar y desplegar automáticamente en `instaleads`:**
   - Sincronizar siempre los archivos web modificados con `/Users/danidev/Proyectos/instaleads` en la rama `gh-pages` dentro de la carpeta `ars-preview/`.
   - Hacer `git add`, `git commit` y `git push origin gh-pages`.
   - Esperar/verificar que GitHub Pages termine de publicar la web en https://dga80.github.io/instaleads/ars-preview/ (y verificar también `arsadvocats.com` cuando aplique).
   - Nunca dar una tarea por finalizada sin haber realizado este proceso completo de subida y verificación por defecto.

## Arquitectura en Producción (`arsadvocats.com`), Chatbot IA y Estadísticas
- **Hosting de producción (`arsadvocats.com`):** IONOS (Apache + PHP-FPM), desplegado automáticamente por GitHub Actions SFTP (`deploy-ionos.yml`). Ejecuta `contact.php` (envío de formulario + conteo *server-side*) y `estadistiques.php` / `/panell-ars` (panel privado de analítica anónima en `stats-data/metrics.json`, zona horaria `Europe/Madrid`).
- **Backend del chatbot IA:** Vercel Edge Function en `https://ars20.vercel.app/api/chat` (`api/chat.js` + `vercel.json` en `dga80/ars2.0`), con `GEMINI_API_KEY` configurada exclusivamente en *Vercel Environment Variables* (nunca en el repositorio ni en IONOS). Evitar Cloudflare Workers (`*.workers.dev`) por bloqueos de IPs compartidas en operadoras españolas.
- **Analítica del chatbot (*server-side*):** `api/chat.js` registra de forma anónima `chat_message`, `chat_session`, idioma (`lang_*`) y especialidad (`area_*`) contra `https://www.arsadvocats.com/estadistiques.php` (inmune a bloqueadores de anuncios).
- **Privacidad y RGPD:** usar `sessionStorage` para el estado efímero de la conversación (nunca `localStorage` persistente ni cookies de rastreo) y mantener las métricas 100% anónimas (sin IPs, sin cookies y sin textos de mensajes).
