# Valditerra · Negocios Inmobiliarios

Primera maqueta del sitio web. HTML, CSS y JS estáticos, sin dependencias ni paso de build.

## Ver en local

```bash
python3 -m http.server 8000
```

Abrir http://localhost:8000. Las fuentes necesitan un servidor: abriendo el archivo directo no cargan.

## Estructura

- `index.html`: página única (hero con buscador, propiedades destacadas, servicios, nosotros, tasación, contacto)
- `css/styles.css`: estilos y paleta (variables en `:root`)
- `js/main.js`: menú móvil, filtro de propiedades, validación del formulario
- `assets/`: logo en versión crema y verde con fondo transparente, isotipo, favicon. `assets/src/` guarda el original.
- `fonts/`: tipografías

## Pendientes

- **Nexa**: es una fuente con licencia. Copiar `Nexa-Light.woff2`, `Nexa-Regular.woff2` y `Nexa-Bold.woff2` en `fonts/` y se usan solas. Hasta entonces se ve Montserrat.
- **Logo en vector** (SVG o AI): los PNG actuales salen de la imagen y pierden nitidez en tamaños grandes.
- Fotos reales y listado de propiedades (las actuales son de ejemplo).
- Datos de contacto, horarios y texto de "Nosotros" y "El grupo" (marcados con `[completar]`).
- Conectar el formulario de tasación a un envío real (email, CRM o WhatsApp).

## Marca del grupo

Valditerra es una marca del grupo Ingeniería Administrativa. Su logo está en `assets/ia/`, sacado del PDF original (`Isologotipo.pdf`) sin modificar la forma, solo el color: versión verde institucional `#525e4f` y versión crema para fondos verdes.
