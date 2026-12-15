# Valditerra · Negocios Inmobiliarios

Primera maqueta del sitio web. HTML, CSS y JS estáticos, sin dependencias ni paso de build.

## Ver en local

```bash
python3 -m http.server 8000
```

Abrir http://localhost:8000. Las fuentes necesitan un servidor: abriendo el archivo directo no cargan.

## Estructura

- `index.html`: portada (foto, buscador, destacadas, barrios, tasación, servicios, guías, nosotros, el grupo, contacto)
- `propiedades.html`: listado completo con filtros. Acepta filtros por la URL (`?op=venta&tipo=Casa&dorm=2&zona=centro`), que es lo que usa el buscador de la portada.
- `propiedad.html?c=CÓDIGO`: ficha de cada propiedad
- `zona.html?z=barrio`: página de cada barrio, con su descripción y sus propiedades
- `guia-tasacion.html`, `guia-comprar.html`: guías de ejemplo
- `terminos.html`: términos y condiciones (borrador)
- `404.html`: página de "no encontrada"
- `js/propiedades.js`: **datos de las propiedades y de contacto**. Para cargar, cambiar o quitar una propiedad se edita solo este archivo; la portada, el listado, los filtros y las fichas salen de acá. `destacada: true` la muestra en la portada (se toman las 3 primeras).
- `js/zonas.js`: **datos de los barrios** (nombre, textos y qué zonas de `propiedades.js` incluye).
- `assets/fotos/`: fotos de las propiedades (webp). Cada propiedad lista las suyas en `fotos`; la primera es la portada de la tarjeta.
- `css/styles.css`: estilos y paleta (variables en `:root`)
- `js/main.js`: menú, buscador, listado y filtros, ficha y galería, barrios, formularios
- `assets/`: logo crema y verde, isotipo, favicon, `compartir.jpg` (imagen que aparece al compartir el link). `assets/src/` guarda el original.
- `fonts/`: Nexa Light, Regular y Bold (licencia web de Valditerra, de Fontfabric), en woff2. Montserrat queda como respaldo.
- `robots.txt`, `.htaccess`: para buscadores y para el hosting futuro (el `.htaccess` lo ignora GitHub Pages).

## Pasar a un hosting propio

El sitio son archivos estáticos: se suben tal cual (por FTP o el administrador de archivos) a la carpeta pública del hosting (`public_html`). Al tener el dominio definitivo:

1. Reemplazar `https://a3r0xz0r.github.io/valditerra-web/` por el dominio nuevo en las etiquetas `og:` de cada página y en los datos estructurados de `index.html`.
2. Agregar `sitemap.xml` con las URLs del dominio y sumarlo en `robots.txt`.
3. Si el hosting tiene PHP, se puede sumar un panel `/admin` para cargar propiedades y conectar los formularios por email.

## Pendientes

- **Logo en vector** (SVG o AI): los PNG actuales salen de la imagen y pierden nitidez en tamaños grandes.
- Fotos reales y listado de propiedades (las actuales son de ejemplo, en `js/propiedades.js`).
- Plazo de tasación a prometer y teléfonos por área, si los hay.
- Revisar los términos y condiciones con un asesor legal.
- Revisar los textos de ejemplo de los barrios y las guías, y confirmar en qué barrios trabaja Valditerra.
- Horarios, links de redes y texto de "Nosotros" y "El grupo" (marcados con `[completar]`).
- Conectar los formularios (tasación y consulta) a un envío real (email, CRM o WhatsApp).

## Marca del grupo

Valditerra es una marca del grupo Ingeniería Administrativa. Su logo está en `assets/ia/`, sacado del PDF original (`Isologotipo.pdf`) sin modificar la forma, solo el color: versión verde institucional `#525e4f` y versión crema para fondos verdes.

`assets/ia/ia-trazo-verde.png` es la marca de agua de la hoja membretada del grupo: las líneas de las casas del isotipo de IA, completas y sin el escudo, sacadas del mismo vector.

## Paleta

Contraste medido con la fórmula WCAG (mínimo 4,5:1 para texto normal, 3:1 para títulos grandes).

| Color | Hex | Uso |
|---|---|---|
| Verde institucional | `#626959` | fondo del inicio; encima solo texto crema (5,1:1) |
| Verde hondo | `#42463a` | fondo de Servicios y del menú móvil |
| Noche | `#2f3229` | pie de página |
| Crema | `#f7f2e8` | fondo claro; texto tinta `#2c3026` (12:1) |
| Crema 2 | `#ece3d2` | fondo de Nosotros |
| Terracota | `#8a4b30` | precios, links y textos destacados sobre crema (6:1) |
| Terracota botón | `#9a5a3c` | botón "Tasar mi propiedad" y envío del formulario, texto crema (4,8:1) |
| Arena | `#d8c3a0` | detalles sobre verdes oscuros: títulos de servicios, encabezados del pie, líneas (5,6:1) |
| Verde IA | `#525e4f` | solo para el logo de Ingeniería Administrativa |
