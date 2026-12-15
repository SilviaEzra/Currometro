# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Trabajadores por cuenta ajena de cualquier sector que quieren llevar su propio registro de horas, independiente del de la empresa. La herramienta es para trabajadores, nunca para empresas.

Primera usuaria: una trabajadora del sector veterinario (convenio estatal de centros y servicios veterinarios).

Situación de uso típica: al entrar, al salir o al hacer una pausa, con prisas, de pie y con una sola mano (por ejemplo, en la consulta). Las tareas largas (corregir tramos, revisar el mes, exportar) se hacen con más calma.

## Product Purpose

Currómetro permite que cada trabajador sepa exactamente cuánto ha trabajado y cuánto le deben, con datos que son suyos. Sirve para:

- Controlar el día a día: cuánto falta para salir y el saldo de horas.
- Comprobar la nómina: si las horas extra se pagan o se compensan y si cuadran con lo trabajado.
- Reclamar a la empresa: tener un registro propio que presentar si hay un conflicto (RRHH, sindicato, abogado).
- Llevar las dietas y los kilómetros para cobrarlos.

Éxito: que el usuario apunte sin esfuerzo cada día y que, cuando necesite los números, estén completos, claros y se puedan exportar.

## Positioning

Es del trabajador, no de la empresa: sin cuentas ni servidor, y los datos se quedan en su móvil. Distingue el exceso de jornada de las horas extra (solo es hora extra lo que el usuario marca) y vigila el límite legal de 80 h extra al año. Lema: «Que no te cuelen ni una».

## Operating Context

- PWA instalada en la pantalla de inicio del móvil (iPhone con Safari, Android con Chrome); funciona sin conexión.
- Se publica en GitHub Pages.
- Exporta a CSV (`;` y coma decimal, para Excel en español) y hace copias de seguridad en JSON; se comparte por WhatsApp o correo.
- Referencias legales: Estatuto de los Trabajadores (art. 35) y el convenio de cada sector.

## Capabilities and Constraints

- Fichar entrada, pausa y salida en tramos; corregir los tramos de cualquier día.
- Jornada prevista por día de la semana; días festivos, de vacaciones, de baja o libres.
- Saldo = trabajado − previsto, solo hasta ayer (el día en curso no penaliza). Los días laborables pasados sin apuntar se señalan.
- Horas extra marcadas por el usuario, con estado pendiente, pagada o compensada.
- Módulo opcional de dietas y kilómetros.
- Vistas: Hoy, Calendario, Resumen (semana y mes) y Ajustes.
- Datos de ejemplo hasta que el usuario pulsa «Empezar de cero».
- Técnica: un único `index.html` sin frameworks ni build; datos en `localStorage` (`currometro.v1`). Ningún cambio puede perder datos ya guardados.
- Futuro (no ahora): asistente con el Estatuto y los convenios, y revisión de nóminas. Necesitará servidor, pero los datos de horas deben seguir en el móvil.
- Pendiente: horario habitual (entrada y salida previstas) y gráfico de evolución semanal.

## Brand Commitments

- Nombre: Currómetro. Lema: «Que no te cuelen ni una».
- Tono cercano y un poco gamberro en los textos («Currando», «Ni uno se escapa»); los números, siempre serios y claros.
- El logo lo diseña Silvia (diseñadora del proyecto): no se cambia sin que ella lo pida.
- Las decisiones visuales ya tomadas con Silvia están en CLAUDE.md y son vinculantes.

## Evidence on Hand

- Datos de ejemplo dentro de la app (modo demo).
- Iconos: `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`.
- No hay testimonios, cifras de uso ni prensa: no inventarlos.

## Product Principles

1. Los datos son del trabajador y se quedan en su móvil.
2. Apuntar tiene que costar un toque; corregir, poco más.
3. Los números son serios, exactos y defendibles ante la empresa.
4. Nada se pierde: ningún cambio puede borrar datos guardados.
5. Ante la duda, simplificar.

## Accessibility & Inclusion

- Uso con una sola mano y con prisas: acciones principales grandes y al alcance del pulgar, sin pasos de más.
- Textos en español de España.
