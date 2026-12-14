# Valditerra · Negocios Inmobiliarios

Primera maqueta del sitio web. HTML, CSS y JS estáticos, sin dependencias ni paso de build.

## Ver en local

```bash
python3 -m http.server 8000
```

Abrir http://localhost:8000. Las fuentes necesitan un servidor: abriendo el archivo directo no cargan.

## Estructura

- `index.html`: portada (hero con buscador, listado con filtros, tasación, servicios, nosotros, el grupo, contacto)
- `propiedad.html?c=CÓDIGO`: ficha de cada propiedad
- `terminos.html`: términos y condiciones (borrador)
- `zona.html?z=barrio`: página de cada barrio, con su descripción y sus propiedades
- `guia-tasacion.html`, `guia-comprar.html`: guías de ejemplo
- `js/zonas.js`: **datos de los barrios** (nombre, textos y qué zonas de `propiedades.js` incluye). Para sumar un barrio se edita solo este archivo.
- `js/propiedades.js`: **datos de las propiedades y de contacto**. Para cargar, cambiar o quitar una propiedad se edita solo este archivo; el listado, los filtros y las fichas salen de acá.
- `css/styles.css`: estilos y paleta (variables en `:root`)
- `js/main.js`: menú móvil, listado y filtros, ficha, validación de formularios
- `assets/`: logo en versión crema y verde con fondo transparente, isotipo, favicon. `assets/src/` guarda el original.
- `fonts/`: tipografías. Nexa Light, Regular y Bold (licencia web de Valditerra, de Fontfabric), convertidas a woff2 desde los .otf originales. Montserrat queda como respaldo.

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
