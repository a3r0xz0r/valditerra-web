// Barrios donde trabaja Valditerra.
// Para sumar o cambiar un barrio se edita solo este archivo:
// la portada, la página de cada barrio (zona.html?z=slug) y los enlaces salen de acá.
// `incluye` son los valores de `zona` en propiedades.js que se muestran en ese barrio.
// [Textos de ejemplo para la maqueta: revisar con Valditerra antes de publicar.]
window.ZONAS = [
  {
    slug: 'centro',
    foto: 'assets/fotos/centro.webp',
    nombre: 'Centro',
    incluye: ['Centro', 'Microcentro'],
    resumen: 'Departamentos y locales con todo a pie: comercios, bancos y oficinas.',
    texto: [
      'El centro concentra comercios, oficinas, bancos y servicios, con la peatonal Córdoba y el Monumento a la Bandera a pocas cuadras. Es la zona con más movimiento de la ciudad durante el día.',
      'Predominan los departamentos en edificios de distintas épocas, desde monoambientes hasta pisos amplios, y los locales a la calle. Es una de las zonas más buscadas para alquilar, por estudiantes y por quienes trabajan en el centro.',
    ],
    puntos: ['Departamentos de todos los tamaños', 'Locales y oficinas', 'Muy buscado para alquilar', 'Transporte a toda la ciudad'],
  },
  {
    slug: 'pichincha',
    foto: 'assets/fotos/pichincha.webp',
    nombre: 'Pichincha',
    incluye: ['Pichincha'],
    resumen: 'Casonas recicladas, edificios nuevos y una vida gastronómica intensa.',
    texto: [
      'A pocas cuadras del centro, Pichincha combina casonas antiguas recicladas con edificios nuevos. Tiene una vida gastronómica intensa, con bares y restaurantes que le dan movimiento a toda hora.',
      'Atrae tanto a quienes quieren vivir cerca de todo como a quienes buscan invertir en departamentos para alquilar.',
    ],
    puntos: ['Edificios nuevos y casonas recicladas', 'Bares y restaurantes', 'Cerca del centro', 'Buena salida para alquiler'],
  },
  {
    slug: 'fisherton',
    foto: 'assets/fotos/fisherton.webp',
    nombre: 'Fisherton',
    incluye: ['Fisherton'],
    resumen: 'Casas con jardín, calles arboladas y tranquilidad, al oeste de la ciudad.',
    texto: [
      'Al oeste de la ciudad, Fisherton es una zona residencial de casas con jardín, calles arboladas y clubes. Conserva un ritmo tranquilo sin alejarse de la ciudad.',
      'La eligen sobre todo familias que buscan más espacio, patio y verde, en casas o en barrios más nuevos de la zona.',
    ],
    puntos: ['Casas con jardín y patio', 'Calles arboladas y clubes', 'Ritmo tranquilo', 'Ideal para familias'],
  },
  {
    slug: 'zona-norte',
    foto: 'assets/fotos/costanera.webp',
    nombre: 'Zona norte',
    incluye: ['Zona norte'],
    resumen: 'Cerca del río y de los parques, con casas, PH y edificios nuevos.',
    texto: [
      'La zona norte, con barrios como Alberdi y Arroyito, está cerca del río y de los parques de la costa. Mezcla casas, PH y edificios nuevos, algunos con vista al río.',
      'Es una buena opción para quienes buscan verde y aire libre sin irse lejos del centro.',
    ],
    puntos: ['Cerca del río y los parques', 'Casas, PH y edificios nuevos', 'Barrios residenciales', 'Salida rápida al centro'],
  },
];
