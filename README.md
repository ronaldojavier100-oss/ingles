# 🦉 Fluentia — Aprende inglés paso a paso (A1 → C2)

Aplicación web para **aprender inglés por tu cuenta**, organizada por niveles, meses, semanas y clases diarias. Funciona en el navegador, sin instalar nada y sin conexión (tu progreso se guarda en el propio dispositivo).

> Tu ruta al inglés, paso a paso.

---

## ✨ Qué incluye

- **6 niveles**: A1, A2, B1, B2, C1 y C2.
- **12 meses · 48 semanas · 240 clases diarias** con progresión lógica de principiante a avanzado.
- **Cada clase**: 🎯 meta → teoría → vocabulario (con pronunciación 🔊) → diálogo real → práctica → repaso.
- **Contenido de estudio**: gramática, vocabulario, verbos comunes, frasales e irregulares, expresiones útiles, pronunciación, listening, reading, writing, speaking y repaso espaciado.
- **Ejercicios interactivos**: opción múltiple, completar huecos, traducción, emparejar y ordenar frases.
- **Exámenes**: prueba de diagnóstico (te ubica en tu nivel), exámenes semanales y mensuales, con puntuación y recomendaciones automáticas.
- **Motivación**: seguimiento de progreso (diario/semanal/mensual), rachas 🔥, puntos XP ⭐, 12 medallas 🏅, resumen de errores frecuentes y repaso de temas difíciles.
- **Enfoque conversacional**: diálogos y situaciones reales (presentarte, familia, trabajo, viajes, compras, rutinas).
- **Extras**: recordatorio diario y audio de pronunciación (síntesis de voz del navegador).

El **Mes 1 (A1)** viene con contenido completamente desarrollado; los meses siguientes generan sus clases y exámenes a partir del banco de vocabulario y gramática de cada mes.

---

## 🚀 Cómo usarla

### Opción A — En línea (GitHub Pages)
Una vez activado GitHub Pages (ver más abajo), la app estará disponible en:

```
https://ronaldojavier100-oss.github.io/ingles/
```

Ábrela en el móvil o el ordenador. En el móvil puedes usar "Añadir a pantalla de inicio" para tenerla como una app.

### Opción B — En tu ordenador
Descarga el repositorio y abre el archivo `index.html` con un doble clic. No necesita servidor ni instalación.

---

## 📲 Instalar como app (PWA)

Fluentia es una **PWA**: se puede instalar en el móvil o el PC y funciona **sin conexión**.

- **Android (Chrome):** menú ⋮ → «Instalar aplicación».
- **iPhone (Safari):** botón Compartir → «Añadir a pantalla de inicio».
- **PC (Chrome/Edge):** icono de instalar ⊕ en la barra de direcciones.

También tienes un botón **«Instalar Fluentia»** dentro de la app, en la sección **Perfil**. Una vez instalada, se abre con su propio icono y guarda tu progreso aunque no tengas internet.

---

## 🌐 Activar GitHub Pages (una sola vez)

Este repositorio incluye un flujo de trabajo automático (`.github/workflows/pages.yml`). Para publicar la web:

1. Entra en el repositorio en GitHub → pestaña **Settings** (Configuración).
2. En el menú lateral, abre **Pages**.
3. En **Build and deployment → Source**, elige **GitHub Actions**.
4. Listo. Cada vez que subas cambios a `main`, la web se publicará sola.

En un par de minutos tu app estará en el enlace de arriba.

---

## 📁 Estructura del proyecto

```
ingles/
├── index.html              # Estructura y arranque de la app
├── manifest.webmanifest    # Configuración de la PWA (nombre, iconos, colores)
├── sw.js                   # Service worker (funcionamiento sin conexión)
├── icons/                  # Iconos de la app (SVG + PNG)
├── css/
│   └── styles.css          # Diseño visual (responsive, mobile-first)
└── js/
    ├── curriculum.js       # Contenido: niveles, meses, semanas, clases y ejercicios
    └── app.js              # Lógica: navegación, ejercicios, exámenes y progreso
```

---

## 🛠️ Tecnología
HTML, CSS y JavaScript puro (sin dependencias ni build). El progreso se guarda con `localStorage` en tu navegador.
