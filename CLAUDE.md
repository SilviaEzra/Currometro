# Currómetro

App móvil (PWA) para que los trabajadores lleven su propio registro de horas. Es independiente de la empresa: los datos son del usuario y se quedan en su móvil.
Lema: «Que no te cuelen ni una». Primera usuaria: una trabajadora del sector veterinario (convenio estatal de centros y servicios veterinarios).

## Cómo está hecha
- `index.html`: toda la app en un único archivo (HTML + CSS + JS, sin frameworks ni build).
- `manifest.webmanifest` + iconos PNG: instalación en el móvil.
- `sw.js`: funciona sin conexión. **Cada vez que cambies archivos, sube la versión de `CACHE`** (p. ej. `currometro-v5` → `currometro-v6`) o los móviles no recogerán los cambios.
- Se publica con GitHub Pages (rama `main`, carpeta raíz).
- Los datos viven en `localStorage`, clave `currometro.v1`. Si no existe, se migran desde `mis-horas.v1` (el nombre antiguo). Ningún cambio puede perder datos ya guardados: añade campos con valores por defecto en `defaults()` y `normalize()`.

## Modelo de datos (`S`)
- `sessions`: tramos `{id, start, end}` en ms; `end: null` = tramo en curso. Un día se asigna por la fecha de entrada.
  - `manual: true` si el tramo se apuntó o corrigió a mano (editor o salida olvidada); en el PDF lleva «*» y en el CSV la columna «Apuntado a mano».
  - `longOk: true` si el usuario dijo «Sigo currando» al aviso de salida olvidada (tramo abierto más de 14 h).
  - `j: true` si el tramo empezó con «Entrar» (abre una jornada); `j: false` si fue «Volver» tras una pausa. «Salir» cierra la jornada; «Pausa» no. Los tramos sin `j` (antiguos o hechos a mano) se agrupan por día (`startsJ`, `lastJornada`).
  - `rest`: minutos de descanso antes de un «Entrar» si fueron menos de 12 h (art. 34.3 ET); sale en el PDF y en su resumen.
- Hoy muestra la **jornada** en curso o la terminada hoy, no el día de calendario: un turno de noche sigue contando pasada la medianoche, y al volver a entrar tras «Salir» empieza otra jornada en 0:00 («Hoy en total X» arriba si ya hubo otra ese día; su jornada prevista es lo que quede del día).
- `paused`: si la última salida fue una pausa.
- `targets[0..6]`: minutos de jornada actual por día de la semana (0 = domingo).
- `targetHist = [{until:"YYYY-MM-DD", t:[7]}]`: jornadas anteriores, de la más antigua a la más reciente; cada una vale para los días anteriores a `until`. Usa siempre `targetsFor(fecha)`, nunca `S.targets` directamente para días pasados. Al cambiar la jornada se pregunta «¿Desde cuándo?».
- `lastBackup`: fecha (ms) de la última copia de seguridad; si pasan 7 días (o no hay ninguna tras 2 días de uso), Hoy avisa. Ajustes avisa de que borrar la app o los datos del navegador borra las horas (en iPhone, quitar la app de la pantalla de inicio borra sus datos: nunca aconsejes reinstalarla).
- `days[YYYY-MM-DD] = {type}`: festivo, vacaciones, baja o libre (su jornada prevista pasa a 0).
- `extras[YYYY-MM-DD] = {min, status}`: horas extra marcadas por el usuario; estados pendiente, pagada o compensada.
- `notExtra[YYYY-MM-DD] = true`: días por encima de la jornada que el usuario descartó («No es»); ya no salen en la lista «sin clasificar».
- `trips[YYYY-MM-DD] = {km, dieta}`: `dieta` null = automática según `dieta.kmMin`; true/false = forzada.
- `dieta = {on, importe, kmMin, eurKm}`: módulo opcional de dietas y kilómetros (12 € por dieta por defecto).
- `profile = {name}`: nombre opcional del trabajador; sale en el PDF.
- `notes`, `demo` (datos de ejemplo hasta que se pulsa «Empezar de cero» o el primer Entrar/Pausa/Salir, que los quita conservando jornada, nombre y dietas; ambos con «Deshacer»).
- La jornada se escribe en Ajustes como h:mm (o 7,5) con `parseDur`; la respuesta a «¿Desde cuándo?» se recuerda hasta cerrar la app (`tgFrom`).

## Reglas de cálculo
- Saldo = trabajado − previsto, solo **hasta ayer** (el día en curso no penaliza).
- Un día laborable pasado sin tramos y sin tipo especial cuenta como «sin apuntar», pero solo desde el día del primer tramo (`firstDay()`); lo anterior no cuenta en el saldo.
- Un tramo abierto más de 14 h («sin cerrar») cuenta solo la jornada de ese día hasta que se cierra (`sessEnd`).
- Superar la jornada es **exceso**, no hora extra. Solo es hora extra lo que el usuario marca como tal.
- Límite legal de 80 h extra al año (art. 35 del Estatuto de los Trabajadores), sin contar las compensadas con descanso.
- Exportación principal: **PDF de un mes** (por defecto el mes anterior, el de la nómina), generado en la propia app sin librerías (`monthPdf`): tabla día a día, totales, resumen, explicación exceso/hora extra y zona de firmas. Se comparte con el menú del móvil o se descarga.
- Exportación CSV con `;` y coma decimal (para Excel en español), con resumen al final.

## Diseño (decidido con Silvia, diseñadora)
- Tipografía única: **Urbanist**. Números grandes en peso fino (200–300), texto 400–500, como máximo 600. Nada de etiquetas en MAYÚSCULAS espaciadas: usa mayúscula solo al principio.
- Colores: negro `#0D0D0D` y amarillo intenso `#FFD200` sobre grises cálidos (`#ECEAE4`). El amarillo solo para lo importante: anillo, botón principal, lo que te deben y el día de hoy.
- Al abrir la app: el logo aparece en el centro desenfocado → nítido, y se desplaza a su sitio en la cabecera mientras aparece la app (`#splash`; un toque lo salta; no sale con «reducir movimiento»). Copyright «© 2026 Currómetro» en la animación y al pie de Ajustes.
- Cabecera de Hoy: logo grande en el centro (protagonista), fecha pequeña a la izquierda y estado a la derecha.
- Pantalla Hoy: tarjeta negra con **anillo** de progreso de la jornada (horas en el centro, «faltan X» debajo, entrada y salida aproximada). Botones en píldora. Al tocar el anillo se abren los tramos para corregirlos.
- Estilo sencillo y elegante: tarjetas blancas lisas, sin brillos ni efecto cristal, sin información repetida. Ante la duda, simplificar.
- Modo claro y oscuro con las mismas variables CSS (`:root`, `prefers-color-scheme`, `[data-theme]`). En Ajustes, «Aspecto: Automático / Claro / Oscuro» se guarda aparte, en `localStorage` clave `currometro.theme`, y se aplica en el `<head>` con `applyTheme()` antes de pintar.
- Tono: cercano y un poco gamberro en los textos («Currando», «Ni uno se escapa»). Los números, siempre serios y claros.
- Logo de Silvia en `logo/` (versión final de dic 2026: letras recortadas + cronómetro amarillo dibujado a mano; el pulsador de arriba a la derecha es la tilde de la Ó). SVG en color, fondo oscuro, negro, blanco e icono (el icono de la app es el cronómetro con su tilde en negro sobre fondo amarillo, sin la muesca que tiene en el logo junto a la R; `currometro-icono-negro.svg` es la versión amarillo y blanco sobre negro). En la app: cabecera de Hoy, pie de Ajustes y animación de entrada (SVG en línea: `lg-l` letras y tilde con el color de texto, así salen negras en claro y blancas en oscuro; `lg-y` el cronómetro amarillo; la esfera es hueca y toma el color del fondo), en `favicon.svg`, en los iconos PNG y en la cabecera del PDF (`LOGO_PDF`, `LOGO_VB`). No lo cambies sin que lo pida.

## Pendiente / ideas
- Horario habitual (hora prevista de entrada y salida) para avisos y para rellenar más rápido.
- Gráfico de evolución semanal.
- Futuro (no ahora): asistente con el Estatuto y los convenios, revisión de nóminas. Necesitará servidor; los datos de horas deben seguir en el móvil.

## Para probar
Abre `index.html` con un servidor local (p. ej. la extensión Live Server de VS Code) y usa las herramientas de desarrollo en vista de móvil (390 × 844). El service worker solo se activa con https o localhost.
