# Tierra y Brasas

Sitio web de parrilla y comida típica en Manizales, Caldas.

- Sitio en vivo: https://tierra-y-brasas.vercel.app
- Repositorio: https://github.com/slml007/tierra-y-brasas

## Estructura

- `index.html` — página completa (menú, carrito y pedido por WhatsApp).
- `styles.css` — Tailwind CSS compilado y minificado (sin CDN).
- `tailwind.config.js` + `input.css` — fuente para regenerar `styles.css`.
- `robots.txt` y `sitemap.xml` — archivos para buscadores (SEO).

## Regenerar los estilos

```bash
npm install -D tailwindcss@3.4.17
npx tailwindcss -i input.css -o styles.css --minify
```

## SEO

- Título (55 caracteres) y meta description (146 caracteres).
- Open Graph y Twitter Card para la vista previa en WhatsApp.
- Datos estructurados JSON-LD de tipo `Restaurant`.
- Un solo `<h1>`, jerarquía de encabezados y `alt` en todas las imágenes.
