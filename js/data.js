/* Datos editables del sitio
   Todo lo que el cliente va a cambiar seguido vive acá:
   contacto, propiedades y desarrollos.

   Imágenes: cada entrada de "fotos" puede ser
     · un ID de Unsplash (imágenes genéricas de muestra), o
     · una ruta propia, ej: "img/propiedades/pe-101-1.jpg" */

window.SITE = {
  // Números de WhatsApp: 54 + 9 + código de área + número, sin +, espacios ni guiones.
  // Inmobiliaria: propiedades, desarrollos y botón flotante. Estudio: consultas legales.
  whatsapp: "5491167693116",
  whatsappTexto: "11 6769-3116",
  whatsappMensaje: "¡Hola! Quisiera hacer una consulta.",
  whatsappEstudio: "5491144178848",
  whatsappEstudioTexto: "11 4417-8848",
  whatsappEstudioMensaje: "¡Hola! Quisiera hacer una consulta al estudio jurídico.",
  instagram: "https://www.instagram.com/pavanelegeapropiedades/",
  instagramUser: "@pavanelegeapropiedades",
  email: "pavanelegea@gmail.com",

  // Formulario: endpoint que recibe la consulta y la envía por mail.
  // "contacto.php" funciona en hostings con PHP (cPanel / public_html).
  formEndpoint: "contacto.php",
  // Simula el envío donde no hay PHP (GitHub Pages o la computadora). En el hosting envía de verdad, sin tocar nada.
  formDemo: /^(localhost|127\.0\.0\.1|)$|\.github\.io$/.test(location.hostname),
  // true = muestra el aviso "Contenido de ejemplo" en Propiedades y Desarrollos.
  // Pasar a false cuando estén cargados los datos y fotos reales.
  datosDeEjemplo: false,
  // Matrícula del corredor, por ejemplo "Mat. N.º 1234 CUCICBA". Mientras esté vacía, no se muestra.
  matricula: "",
};

/* Propiedades cargadas desde las publicaciones de MercadoLibre del cliente (diciembre 2026).
   "mercadolibre" es solo una referencia interna: no se muestra en la web.
   Fotos en img/propiedades/<ref en minúscula>/. La primera es la portada.
   Cada una tiene su página: propiedad.html?ref=PE-01. Campos opcionales:
     direccion  sin este dato se muestra solo la zona
     planos     lista de imágenes, ej. ["img/propiedades/pe-01/plano.jpg"]
     tour       enlace del tour virtual; sin él, el botón dice "Próximamente"
     video      enlace al video (YouTube) */
/* Características que se pueden filtrar. Para sumar una (cochera, pileta, SUM...), agregala acá
   y poné su clave en "servicios" de cada propiedad que la tenga. Solo aparecen como filtro
   las que tenga al menos una propiedad. */
window.CARACTERISTICAS = {
  balcon: "Balcón",
  terraza: "Terraza",
  parrilla: "Parrilla",
  cochera: "Cochera",
  pileta: "Pileta",
  sum: "SUM",
  mascotas: "Apto mascotas",
  amoblado: "Amoblado",
};

/* Tipos de propiedad: nombre que se muestra en el filtro y en las fichas */
window.TIPOS = { departamento: "Departamento", casa: "Casa", ph: "PH", local: "Local", oficina: "Oficina", terreno: "Terreno", cochera: "Cochera" };

window.PROPIEDADES = [
  {
    ref: "PE-01",
    titulo: "Departamento 2 ambientes a estrenar con balcón",
    tipo: "departamento",
    operacion: "alquiler",
    moneda: "ARS",
    precio: 850000,
    zona: "Villa Maipú, San Martín",
    direccion: "Perdriel 2981",
    ambientes: 2,
    dormitorios: 1,
    banos: 1,
    m2: 50.5,
    cubierta: 44.2,
    descripcion: "Excelente semipiso de dos ambientes muy iluminados, con ventilación cruzada y terminaciones de calidad. Estar comedor con salida al balcón y cocina con muebles bajo mesada, alacenas de primera categoría y conexión para lavarropas. El edificio cuenta con cocheras disponibles para alquilar aparte.",
    caracteristicas: [
      "A estrenar",
      "Balcón",
      "Ventilación cruzada",
      "Conexión para lavarropas"
    ],
    fotos: [
      "img/propiedades/pe-01/07.jpg",
      "img/propiedades/pe-01/09.jpg",
      "img/propiedades/pe-01/10.jpg",
      "img/propiedades/pe-01/13.jpg",
      "img/propiedades/pe-01/14.jpg",
      "img/propiedades/pe-01/16.jpg",
      "img/propiedades/pe-01/11.jpg",
      "img/propiedades/pe-01/12.jpg",
      "img/propiedades/pe-01/15.jpg",
      "img/propiedades/pe-01/01.jpg",
      "img/propiedades/pe-01/02.jpg",
      "img/propiedades/pe-01/03.jpg",
      "img/propiedades/pe-01/06.jpg",
      "img/propiedades/pe-01/04.jpg",
      "img/propiedades/pe-01/05.jpg"
    ],
    planos: ["img/propiedades/pe-01/08.jpg"],
    // Filtros. antiguedad: años del edificio (null = sin dato). servicios: claves de window.CARACTERISTICAS
    aEstrenar: true,
    antiguedad: null,
    servicios: ["balcon"],
    mercadolibre: "MLA-2402574777"
  },
  {
    ref: "PE-02",
    titulo: "2 ambientes con balcón y terraza con parrilla",
    tipo: "departamento",
    operacion: "alquiler",
    moneda: "ARS",
    precio: 1200000,
    expensas: 70000,
    zona: "Villa Maipú, San Martín",
    direccion: "Perdriel 2895",
    ambientes: 2,
    dormitorios: 1,
    banos: 1,
    m2: 50.5,
    cubierta: 41,
    descripcion: "Semipiso de dos ambientes muy luminoso, con ventilación cruzada y excelentes terminaciones. Amplio estar comedor con salida a un balcón con vistas abiertas, cocina equipada, lavadero independiente con conexión para lavarropas y preinstalación de aire acondicionado. Además tiene una amplia terraza propia con parrilla. A una cuadra del nuevo paso bajo nivel de Perdriel, a cuatro cuadras de la estación San Martín del tren Mitre y a seis del centro comercial y gastronómico de San Martín. El edificio fue premiado y publicado en la tapa de la revista de Arquitectura de Clarín.",
    caracteristicas: [
      "Terraza propia con parrilla",
      "Balcón",
      "Admite mascotas",
      "Lavadero independiente",
      "Preinstalación de aire acondicionado"
    ],
    fotos: [
      "img/propiedades/pe-02/18.jpg",
      "img/propiedades/pe-02/11.jpg",
      "img/propiedades/pe-02/19.jpg",
      "img/propiedades/pe-02/20.jpg",
      "img/propiedades/pe-02/12.jpg",
      "img/propiedades/pe-02/03.jpg",
      "img/propiedades/pe-02/13.jpg",
      "img/propiedades/pe-02/10.jpg",
      "img/propiedades/pe-02/06.jpg",
      "img/propiedades/pe-02/07.jpg",
      "img/propiedades/pe-02/08.jpg",
      "img/propiedades/pe-02/09.jpg",
      "img/propiedades/pe-02/04.jpg",
      "img/propiedades/pe-02/14.jpg",
      "img/propiedades/pe-02/17.jpg",
      "img/propiedades/pe-02/01.jpg",
      "img/propiedades/pe-02/15.jpg",
      "img/propiedades/pe-02/16.jpg",
      "img/propiedades/pe-02/05.jpg"
    ],
    planos: ["img/propiedades/pe-02/02.jpg"],
    aEstrenar: false,
    antiguedad: 2, // mismo edificio que PE-05 (Perdriel 2895), que figura con 2 años
    servicios: ["balcon", "terraza", "parrilla", "mascotas"],
    mercadolibre: "MLA-2402575195"
  },
  {
    ref: "PE-03",
    titulo: "2 ambientes remodelado en Coghlan",
    tipo: "departamento",
    operacion: "alquiler",
    moneda: "ARS",
    precio: 860000,
    expensas: 120000,
    zona: "Coghlan, CABA",
    direccion: "Conde 2415",
    ambientes: 2,
    dormitorios: 1,
    banos: 1,
    m2: 30,
    cubierta: 30,
    descripcion: "Dos ambientes remodelado a nuevo, muy bien ubicado en Conde y Monroe. Primer piso al frente, con orientación norte, en un edificio de cuatro pisos y tres departamentos por piso.",
    caracteristicas: [
      "Remodelado",
      "Al frente",
      "Orientación norte",
      "1° piso"
    ],
    fotos: [
      "img/propiedades/pe-03/07.jpg",
      "img/propiedades/pe-03/05.jpg",
      "img/propiedades/pe-03/06.jpg",
      "img/propiedades/pe-03/01.jpg",
      "img/propiedades/pe-03/03.jpg",
      "img/propiedades/pe-03/04.jpg",
      "img/propiedades/pe-03/02.jpg"
    ],
    aEstrenar: false,
    antiguedad: 30,
    servicios: [],
    mercadolibre: "MLA-4340162840"
  },
  {
    ref: "PE-04",
    titulo: "3 ambientes remodelado con balcón, alquiler con opción a compra",
    tipo: "departamento",
    operacion: "alquiler",
    moneda: "ARS",
    precio: 1700000,
    zona: "Villa Ortúzar, CABA",
    direccion: "Caldas y Tronador",
    ambientes: 3,
    dormitorios: 2,
    banos: 1,
    m2: 75,
    cubierta: 65,
    descripcion: "Departamento de tres ambientes remodelado a nuevo, listo para estrenar, en la esquina de Caldas y Tronador. Zona tranquila y residencial, cerca de comercios y plazas, a pasos del subte B y de varias líneas de colectivos. Pisos de madera renovados, ambientes amplios con luz natural, placares completos con interiores y baño renovado. Cocina con gas natural y termotanque. Todas las ventanas tienen persianas. Desde el living, una puerta ventana da al balcón al frente.",
    caracteristicas: [
      "Alquiler con opción a compra",
      "Balcón al frente",
      "Pisos de madera",
      "Placares con interiores",
      "Cerca del subte B"
    ],
    fotos: [
      "img/propiedades/pe-04/02.jpg",
      "img/propiedades/pe-04/04.jpg",
      "img/propiedades/pe-04/08.jpg",
      "img/propiedades/pe-04/07.jpg",
      "img/propiedades/pe-04/03.jpg",
      "img/propiedades/pe-04/05.jpg"
    ],
    aEstrenar: false,
    antiguedad: null,
    servicios: ["balcon"],
    mercadolibre: "MLA-4340163752"
  },
  {
    ref: "PE-05",
    titulo: "Monoambiente a estrenar con balcón",
    tipo: "departamento",
    operacion: "alquiler",
    moneda: "ARS",
    precio: 750000,
    expensas: 70000,
    zona: "Villa Maipú, San Martín",
    direccion: "Perdriel 2895",
    ambientes: 1,
    dormitorios: 0,
    banos: 1,
    m2: 40.5,
    cubierta: 30.5,
    descripcion: "Monoambiente a estrenar en semipiso al frente, en un edificio premiado de ocho pisos y cuatro unidades por piso. Balcón de 10 m².",
    caracteristicas: [
      "A estrenar",
      "Balcón",
      "Admite mascotas",
      "Al frente",
      "Edificio premiado"
    ],
    fotos: [
      "img/propiedades/pe-05/02.jpg",
      "img/propiedades/pe-05/01.jpg",
      "img/propiedades/pe-05/03.jpg",
      "img/propiedades/pe-05/04.jpg",
      "img/propiedades/pe-05/13.jpg",
      "img/propiedades/pe-05/14.jpg",
      "img/propiedades/pe-05/05.jpg",
      "img/propiedades/pe-05/06.jpg",
      "img/propiedades/pe-05/07.jpg",
      "img/propiedades/pe-05/08.jpg",
      "img/propiedades/pe-05/09.jpg",
      "img/propiedades/pe-05/10.jpg",
      "img/propiedades/pe-05/11.jpg",
      "img/propiedades/pe-05/12.jpg"
    ],
    aEstrenar: true,
    antiguedad: 2,
    servicios: ["balcon", "mascotas"],
    mercadolibre: "MLA-4340151484"
  }
];

/* DESARROLLOS
   Cada desarrollo tiene su propia página: desarrollo.html?d=<slug>
   Fotos y planos en img/desarrollos/<slug>/ (cada foto tiene su versión -800.jpg
   para celulares). Si un dato no está, la página lo omite: no hace falta inventarlo. */
window.DESARROLLOS = [
  {
    slug: "miller-3165",
    nombre: "Miller 3165",
    barrio: "Villa Urquiza",
    direccion: "Miller 3165, Villa Urquiza, CABA",
    lema: "Un proyecto pensado para vos.",
    // Estado: "construccion", "preventa" o "lanzamiento". Vacío = no se muestra.
    estado: "",
    avance: null,          // % de obra (número) o null
    entrega: "",           // ej. "Diciembre 2027"
    tour: "",              // enlace del tour virtual; vacío = botón "Próximamente"
    portada: "fachada",
    resumen:
      "Edificio residencial con departamentos de 1, 2 y 3 ambientes, amplios balcones con parrilla, unidades con jardín y terrazas privadas.",
    descripcion: [
      "El edificio se ubica sobre la calle Miller 3165, en un entorno barrial, cercano a la avenida Congreso y a las estaciones de tren Coghlan y Drago. La vinculación directa con la avenida General Paz y la autopista Panamericana le da una gran conectividad.",
      "Su ubicación se complementa con una oferta diversa de recreación, educación y entretenimiento: los parques Saavedra y Sarmiento, el corredor gastronómico de Donado y Holmberg y el shopping Dot Baires.",
    ],
    amenities: [
      "Departamentos de 1, 2 y 3 ambientes",
      "Espacio cowork, apto consultorio y estudios",
      "Parking de bicicletas",
      "Cocheras optativas en subsuelo",
      "Amplios balcones con parrilla",
      "Unidades con jardín y terrazas privadas",
    ],
    cercania: ["Av. Congreso", "Estaciones Coghlan y Drago", "Av. General Paz", "Autopista Panamericana", "Parques Saavedra y Sarmiento", "Polo gastronómico Donado Holmberg", "Dot Baires Shopping"],
    fotos: [
      { src: "fachada", titulo: "Fachada" },
      { src: "fachada-lateral", titulo: "Fachada" },
      { src: "fachada-noche", titulo: "Fachada de noche" },
      { src: "ingreso", titulo: "Ingreso y cocheras" },
      { src: "palier", titulo: "Ingreso y palier" },
      { src: "palier-bicicletas", titulo: "Palier y parking de bicicletas" },
      { src: "escaleras", titulo: "Escaleras y palier" },
      { src: "circulacion", titulo: "Circulación" },
      { src: "circulacion-2", titulo: "Circulación" },
      { src: "contrafrente", titulo: "Contrafrente y patio de la unidad B (PB)" },
      { src: "3amb-pb-cocina", titulo: "3 ambientes en planta baja" },
      { src: "3amb-pb-comedor", titulo: "3 ambientes en planta baja" },
      { src: "3amb-pb-dormitorio", titulo: "3 ambientes en planta baja" },
      { src: "3amb-4p-living", titulo: "3 ambientes, 4° piso" },
      { src: "3amb-4p-living-2", titulo: "3 ambientes, 4° piso" },
      { src: "1amb", titulo: "1 ambiente, 1° a 3° piso" },
      { src: "balcones", titulo: "Balcones, 1° a 3° piso" },
      { src: "terraza-dia", titulo: "Terrazas de las unidades del 4° piso" },
      { src: "terraza-noche", titulo: "Terrazas de las unidades del 4° piso" },
      { src: "terraza-4p", titulo: "Terrazas de las unidades del 4° piso" },
    ],
    // Superficies en m², tal como figuran en el brochure
    unidades: [
      { amb: 1, titulo: "1 ambiente", piso: "1° a 3° piso", cubierta: 36.2, expansion: 8.5, total: 44.7, plano: "1amb" },
      { amb: 1, titulo: "Unidad B", piso: "Planta baja y 1° piso", cubierta: 36.2, expansion: 8.5, total: 44.7, plano: "unidad-b-pb-1p" },
      { amb: 2, titulo: "2 ambientes", piso: "2° piso", cubierta: 38.4, expansion: 17.6, total: 56, plano: "2amb-2p" },
      { amb: 3, titulo: "3 ambientes", piso: "2° piso", cubierta: 57.25, expansion: 16.4, total: 73.65, plano: "3amb-2p" },
      { amb: 3, titulo: "3 ambientes", piso: "1° a 3° piso", cubierta: 58.7, expansion: 17.75, total: 76.45, plano: "3amb-1-3p" },
      { amb: 3, titulo: "3 ambientes con jardín", piso: "Planta baja", cubierta: 85, expansion: 13.15, total: 98.15, extra: "+ jardín", plano: "3amb-pb-a" },
      { amb: 3, titulo: "3 ambientes con jardín", piso: "Planta baja", cubierta: 85, expansion: 21.85, total: 106.85, extra: "+ jardín", plano: "3amb-pb-b" },
      { amb: 3, titulo: "3 ambientes con terraza", piso: "4° piso", cubierta: 80, expansion: 16, total: 96, extra: "+ terraza", plano: "3amb-4p" },
      { amb: 3, titulo: "Terraza privada A", piso: "5° piso (de la unidad del 4° piso)", cubierta: 10, total: 80, plano: "terraza-5p-a" },
      { amb: 3, titulo: "Terraza privada C", piso: "5° piso (de la unidad del 4° piso)", cubierta: 10, total: 96.9, plano: "terraza-5p-c" },
    ],
    planos: [
      { src: "subsuelo", titulo: "Subsuelo (cocheras)" },
      { src: "planta-baja", titulo: "Planta baja" },
      { src: "piso-1", titulo: "1° piso" },
      { src: "piso-2", titulo: "2° piso" },
      { src: "piso-3", titulo: "3° piso" },
      { src: "piso-4", titulo: "4° piso" },
      { src: "terraza", titulo: "Terraza" },
      { src: "frente-contrafrente", titulo: "Frente y contrafrente" },
      { src: "fachadas-internas", titulo: "Fachadas internas" },
      { src: "corte", titulo: "Corte" },
    ],
    mapa: "mapa",
    nota:
      "Las medidas y superficies de cada unidad funcional surgirán del respectivo título y planos finales aprobados por las autoridades competentes. Las imágenes son de carácter ilustrativo. Las unidades no se entregan con mobiliario ni accesorios adicionales o amurados que aparecen en las imágenes.",
  },
];
