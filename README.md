# Test Licencia de Armas D y E

App para preparar el examen teórico de la licencia de armas D y E, con el estilo de las apps del carné de conducir.

- **50 exámenes** como el real: 20 preguntas de los 7 temas, 20 minutos, apruebas con 16 aciertos. Cada pregunta sale en 2 o 3 exámenes.
- **Examen inteligente**: 20 preguntas repartidas por tema como el real, con más probabilidad de las que fallas, las que no has visto y las marcadas.
- **Tests por tema** con todas las preguntas de cada tema.
- **Fallos**, **preguntas marcadas**, **Estudiar** con buscador y **Progreso**.
- **Plan hasta el examen** (22 de diciembre): cuenta atrás, objetivo del día y recordatorios en el calendario (`plan.ics`).
- Funciona **sin internet** y se instala en el móvil como una app.

## Instalar en el móvil

- **Android (Chrome):** abre la web, toca ⋮ y elige **"Instalar aplicación"** o **"Añadir a pantalla de inicio"**.
- **iPhone (Safari):** abre la web, toca **Compartir** ⬆️ y elige **"Añadir a pantalla de inicio"**.

El progreso se guarda en el propio móvil.

## Archivos

- `index.html`: la app completa, con las preguntas dentro.
- `manifest.webmanifest` e `icons/`: nombre e icono de la app al instalarla.
- `sw.js`: guarda la app para usarla sin internet. Si cambias `index.html`, sube la versión de `CACHE` en este archivo.
