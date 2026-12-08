# Il Veneciano — Osteria & Cocina Italiana

Aplicación web responsive para **Il Veneciano**, osteria y cocina italiana artesanal, desarrollada con **Tailwind CSS** (Play CDN), **JavaScript** vanilla y librerías ligeras para iconos y animaciones.

## Stack y tecnologías utilizadas

* **HTML5 semántico:** estructura de cabecera fija, hero, pilares de la osteria, carta interactiva, información práctica, footer compacto y modal de reservas.
* **Tailwind CSS (Play CDN):** diseño utility-first sin hojas de estilo externas (`normalize.css`, `variables.css` y `styles.css` reemplazadas por configuración de marca en `index.html`).
* **Tipografías (Google Fonts):** `Cormorant Garamond` para títulos y `Plus Jakarta Sans` para textos de lectura.
* **JavaScript (`script.js`):** renderizado dinámico de las categorías de la carta (`Antipasti`, `Pastas & Risotti`, `Dolci & Vini`), menú móvil y lógica del modal de reservas con confirmación instantánea.
* **Lucide Icons:** iconografía vectorial para navegación, información práctica y modal.
* **AOS (Animate On Scroll):** animaciones suaves de aparición al desplazarse por la página.

## Identidad visual y diseño

* **Fondos:** crema cálido (`#f4ede2`), superficie clara (`#fbf7f0`) y tonos oscuros de osteria (`#18110f` y `#241916`).
* **Acentos:** rojo Barolo (`#8b261d` / hover `#6c1b14`), oro/bronce (`#c9974c`) y verde oliva (`#38523e` / tint `#e5ece6`).
* **Favicon:** configurado con `./assets/icono.png` en la pestaña del navegador.
* **Carta interactiva:** 12 platos y bebidas divididos en 3 pestañas con miniaturas y efecto zoom en `hover`.

## Estructura del proyecto

```text
Il Veneciano/
├── assets/
│   ├── burrata.jpg
│   ├── caponata.jpg
│   ├── carpachio.jpg
│   ├── cheese_footer.png
│   ├── coppio.jpg
│   ├── footer-removebg-preview.png
│   ├── gnpchi.jpg
│   ├── hero_left.png
│   ├── hero_right.png
│   ├── icono.png
│   ├── il_veneciano-logo-.png
│   ├── image1.jpg
│   ├── image3.jpg
│   ├── imagenresto.jpg
│   ├── lasagna.jpg
│   ├── pannot.jpg
│   ├── pnacotta.jpg
│   ├── polpete.jpg
│   ├── risoto.jpg
│   ├── tagliatele.jpg
│   └── tiramisu.jpg
├── index.html
├── script.js
└── README.md



Ejecución local
Cloná o descargá el repositorio en tu equipo.

Abrí la carpeta del proyecto en VS Code.

Ejecutá index.html con Live Server (o abrilo directamente en tu navegador).

Derechos y autoría
Todos los derechos reservados · Solange Blanc

Copyright 2023–2026 || Il Veneciano
