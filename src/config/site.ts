// src/config/site.ts
// Datos centralizados del cliente — editar solo este archivo para personalizar

export const siteConfig = {
  // === Identidad ===
  name: 'JKP.PIXEL',
  tagline: 'Publicidad Gráfica, Señalética y Wrapping Vehicular',
  domain: 'jkppixel.cl',
  url: 'https://jkppixel.cl',

  // === Contacto (confirmar con el cliente) ===
  phone: '+56 9 2213 9014',
  whatsapp: '56922139014',
  email: 'jkp.pixel@gmail.com',
  address: 'San Martín 02140, Temuco, Chile',
  hours: 'Lunes a viernes, 9:00 a 18:00 hrs',
  mapEmbedUrl: '', // Google Maps embed URL — pendiente

  // === Redes Sociales ===
  social: {
    instagram: 'https://www.instagram.com/jkp.pixel',
    facebook: 'https://www.facebook.com/share/1AnH3kCgcB/',
    linkedin: '',
  },

  // === Integraciones ===
  web3formsKey: '585fad3a-a8c2-45ef-ba4e-1373fcbed5b0', // Reemplazar tras verificación
  gtmId: '', // GTM-XXXXXXX — pendiente

  // === SEO ===
  meta: {
    title: 'JKP.PIXEL | Publicidad Gráfica, Señalética y Wrapping en Temuco',
    description:
      'Publicidad gráfica, señalética corporativa, rotulación vehicular y merchandising en Temuco y La Araucanía. +10 años de experiencia. Cotiza en 24 hrs.',
    ogImage: '/images/og-image.jpg',
  },

  // === Navegación ===
  nav: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Proyectos', href: '#proyectos' },
    { label: 'Proceso', href: '#proceso' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Contacto', href: '#contacto' },
  ],

  // === Hero ===
  hero: {
    h1: 'Publicidad Gráfica, Señalética y Wrapping Vehicular en Temuco y el Sur de Chile',
    subtitle:
      'Diseñamos, fabricamos e instalamos publicidad gráfica, señalética corporativa, merchandising personalizado y rotulación vehicular para empresas, instituciones y organismos públicos en La Araucanía y todo el sur de Chile. Más de 10 años transformando marcas en experiencias visuales que generan impacto.',
    ctaPrimary: 'Cotiza Tu Proyecto',
    ctaSecondary: 'Ver Nuestros Proyectos',
    stats: [
      { value: '+500', label: 'proyectos ejecutados' },
      { value: '+10', label: 'años de experiencia' },
      { value: 'Biobío a Los Lagos', label: 'cobertura regional' },
    ],
  },

  // === Servicios ===
  services: [
    {
      title: 'Publicidad Gráfica en Gran Formato',
      description:
        'Gigantografías, pendones, banners, tótems y backs iluminados con impresión UV, eco-solvente y látex. Ideal para fachadas comerciales, puntos de venta y campañas de temporada.',
      cta: 'Cotizar Publicidad Gráfica',
      icon: 'billboard',
    },
    {
      title: 'Señalética Corporativa e Institucional',
      description:
        'Letras corpóreas en acrílico, acero y MDF, placas de identificación, señalética wayfinding y de seguridad. Especialización en señalética bilingüe español + mapudungun.',
      cta: 'Cotizar Señalética',
      icon: 'signage',
    },
    {
      title: 'Rotulación Vehicular y Car Wrapping',
      description:
        'Rotulación parcial o wrapping completo con vinilo fundido de alta conformabilidad. Vida útil de 3 a 7 años. Incluye mockup 3D y laminado de protección UV.',
      cta: 'Cotizar Rotulación Vehicular',
      icon: 'vehicle',
    },
    {
      title: 'Merchandising y Productos Promocionales',
      description:
        'Textil corporativo, artículos de escritorio, línea tecnológica y bebestibles. Técnicas: serigrafía, sublimación, grabado láser, bordado, tampografía y DTF.',
      cta: 'Cotizar Merchandising',
      icon: 'merch',
    },
    {
      title: 'Montajes Gráficos para Retail y Eventos',
      description:
        'Producción e instalación de gráfica en punto de venta, ambientación de vitrinas, backings fotográficos y montaje para eventos corporativos y ferias.',
      cta: 'Cotizar Montaje',
      icon: 'retail',
    },
  ],

  // === Portafolio ===
  portfolio: {
    title: 'Proyectos que Hablan por Nosotros',
    subtitle:
      'Cada proyecto es una oportunidad de demostrar que la comunicación visual bien ejecutada genera impacto medible.',
    categories: ['Todos', 'Señalética', 'Wrapping', 'Publicidad Gráfica'],
    projects: [
      // --- Señalética (5 imágenes) ---
      {
        title: 'Corte de Apelaciones de Temuco',
        category: 'Señalética',
        description:
          'Letras corpóreas metálicas para fachada principal. Instalación en altura con anclaje estructural.',
        image: '/images/portfolio/Senaleticas/senaletica1.webp',
      },
      {
        title: 'Centro Cultural Lautaro',
        category: 'Señalética',
        description:
          'Letrero institucional con elemento escultórico en metal, integrado a fachada de madera.',
        image: '/images/portfolio/Senaleticas/senaletica2.webp',
      },
      {
        title: 'Señalética Inclusiva Bilingüe',
        category: 'Señalética',
        description:
          'Sistema de señalética interior en acrílico con texto en español y mapudungun. Iconografía de accesibilidad universal.',
        image: '/images/portfolio/Senaleticas/senaletica3.webp',
      },
      {
        title: 'Letras Corpóreas Kérastase',
        category: 'Señalética',
        description:
          'Letras corpóreas en acrílico transparente con iluminación integrada para punto de venta.',
        image: '/images/portfolio/Senaleticas/senaletica4.webp',
      },
      {
        title: 'Señalética Corporativa Premium',
        category: 'Señalética',
        description:
          'Diseño y fabricación de señalética institucional con acabados premium. Corte láser y montaje profesional.',
        image: '/images/portfolio/Senaleticas/senaletica5.webp',
      },
      // --- Wrapping (3 imágenes) ---
      {
        title: 'Full Wrap — Circo',
        category: 'Wrapping',
        description:
          'Full wrap en furgón con diseño gráfico de alto impacto visual. Vinilo fundido con laminado de protección UV.',
        image: '/images/portfolio/Car_wrapping/wrapping1.webp',
      },
      {
        title: 'Rotulación Corporativa Full Plagas',
        category: 'Wrapping',
        description:
          'Rotulación corporativa para flota de servicio. Diseño limpio sobre fondo blanco para máxima legibilidad.',
        image: '/images/portfolio/Car_wrapping/wrapping2.webp',
      },
      {
        title: 'Rotulación Vehicular Comercial',
        category: 'Wrapping',
        description:
          'Rotulación parcial con logo, datos de contacto y servicios. Aplicación profesional en vinilo de alta durabilidad.',
        image: '/images/portfolio/Car_wrapping/wrapping3.webp',
      },
      // --- Publicidad Gráfica / Retail (3 imágenes) ---
      {
        title: 'Gigantografía Retail — Fachada',
        category: 'Publicidad Gráfica',
        description:
          'Impresión en gran formato para fachada comercial. Material resistente a condiciones exteriores.',
        image: '/images/portfolio/Publicidad_grafica/giganto_retail1.webp',
      },
      {
        title: 'Montaje Gráfico Punto de Venta',
        category: 'Publicidad Gráfica',
        description:
          'Producción e instalación de gráfica de temporada en tiendas retail. Ambientación de pilares y muros interiores.',
        image: '/images/portfolio/Publicidad_grafica/giganto_retail2.webp',
      },
      {
        title: 'Campaña Visual Gran Formato',
        category: 'Publicidad Gráfica',
        description:
          'Gigantografía y pendones para campaña comercial. Impresión UV de alta resolución con instalación completa.',
        image: '/images/portfolio/Publicidad_grafica/giganto_retail3.webp',
      },
    ],
  },

  // === Proceso ===
  process: {
    title: 'Cómo Trabajamos: De la Idea al Montaje Final',
    steps: [
      {
        title: 'Briefing y Cotización',
        description:
          'Cotización detallada en 24-48 horas. Definimos alcance, materiales, plazos y presupuesto. Sin costos ocultos.',
      },
      {
        title: 'Diseño y Aprobación',
        description:
          'Mockups y visualizaciones para aprobar cada detalle antes de producir. Hasta 2 rondas de correcciones sin costo.',
      },
      {
        title: 'Producción',
        description:
          'Fabricación con equipos propios: plotter de corte, impresión UV, router CNC y corte láser. Control de calidad en cada etapa.',
      },
      {
        title: 'Instalación y Entrega',
        description:
          'Transporte, montaje e instalación profesional. Despacho en Temuco y toda La Araucanía. Envíos nacionales coordinados.',
      },
      {
        title: 'Garantía y Seguimiento',
        description:
          'Garantía de fabricación e instalación. Seguimiento post-entrega para asegurar tu satisfacción.',
      },
    ],
  },

  // === Por qué JKP.PIXEL ===
  whyUs: {
    title: '¿Por Qué Elegirnos?',
    pillars: [
      {
        title: 'Proveedor Local Estratégico',
        description:
          'Operamos desde Temuco. Tiempos de respuesta rápidos, visitas técnicas sin costo de traslado. No dependes de un proveedor a 700 km.',
        icon: 'location',
      },
      {
        title: 'Producción Propia — Sin Intermediarios',
        description:
          'Equipos propios de impresión, corte y fabricación. Control de calidad, plazos asegurados y precios competitivos.',
        icon: 'factory',
      },
      {
        title: 'Experiencia Institucional',
        description:
          'Organismos públicos, municipalidades, centros culturales y el Poder Judicial. Conocemos los estándares y procesos de licitación.',
        icon: 'institution',
      },
      {
        title: 'Solución End-to-End',
        description:
          'Desde la idea creativa hasta el montaje final: diseño, producción, instalación y logística. Un solo interlocutor.',
        icon: 'endtoend',
      },
    ],
  },

  // === Contacto ===
  contact: {
    title: '¿Tienes un Proyecto en Mente? Cotízalo Ahora',
    subtitle:
      'Cuéntanos qué necesitas y te enviamos una cotización detallada en 24-48 horas. Sin compromiso, sin letra chica.',
    whatsappMessage:
      'Hola JKP.PIXEL, me interesa cotizar un proyecto. Mi empresa es [nombre].',
    serviceOptions: [
      'Publicidad Gráfica',
      'Senaletica',
      'Wrapping Vehicular',
      'Merchandising',
      'Montaje Retail',
      'Otro',
    ],
  },
} as const;