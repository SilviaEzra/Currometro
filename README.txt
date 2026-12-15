CURRÓMETRO — Que no te cuelen ni una
================================================

Qué es: una web app (PWA) que se instala en el móvil como una app normal.
Funciona sin conexión y guarda los datos SOLO en el teléfono.

Archivos:
  index.html              la app entera (HTML + CSS + JS)
  manifest.webmanifest    nombre, colores e iconos para instalarla
  sw.js                   permite usarla sin conexión
  icon-*.png / apple-touch-icon.png   iconos

Cómo publicarla gratis con GitHub Pages:
  1. Crea un repositorio nuevo (por ejemplo "currometro") y sube estos archivos a la raíz.
  2. En el repo: Settings > Pages > Source: "Deploy from a branch", rama main, carpeta / (root).
  3. En un minuto tendrás la dirección: https://TU-USUARIO.github.io/currometro/
  4. En el móvil, abre esa dirección:
       iPhone: Safari > Compartir > "Añadir a pantalla de inicio"
       Android: Chrome > menú ⋮ > "Instalar aplicación"

Si cambias algo: sube la versión en sw.js (currometro-v1 -> currometro-v2) para que el móvil coja los cambios.

Importante: los datos viven en el navegador del móvil. Si se borra la app o los datos de Safari/Chrome,
se pierden. Ajustes > "Hacer copia de seguridad" de vez en cuando.

Si tu pareja ya usaba "Mis horas" en el mismo dominio, Currómetro recupera sus datos solo.
