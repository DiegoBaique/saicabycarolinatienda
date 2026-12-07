/**
 * Catálogo centralizado de prendas y pedidos demo de SAICA by Carolina.
 */
(function (global) {
  'use strict';

  const SAICA_PRODUCTS = [
    {
      id: 'vestido-midi-aurora-rosa',
      sku: 'SAICA-V024',
      name: 'Vestido Midi Aurora Rosa',
      cat: 'Vestidos',
      catSlug: 'vestidos',
      price: 189900,
      oldPrice: 239000,
      discount: 20,
      badge: '-20%',
      badgeNote: '-20% · Nueva Colección',
      rating: '4.9 (38)',
      reviewsLabel: '4.9 (38 reseñas)',
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'A medida'],
      cardSizes: ['S', 'M', 'L', 'A medida'],
      colors: [
        { name: 'Rosa Empolvado', chipClass: 'bg-light-secondary-container text-light-on-secondary-container' },
        { name: 'Vino Atelier', chipClass: 'bg-light-primary text-light-on-primary' },
        { name: 'Marfil Seda', chipClass: 'bg-light-surface-container-lowest text-light-on-surface' },
      ],
      inStock: true,
      bespoke: true,
      img: 'assets/images/categories/cat-vestidos.jpg',
      gallery: [
        { src: 'assets/images/categories/cat-vestidos.jpg', alt: 'Vista principal Vestido Midi Aurora Rosa' },
        { src: 'assets/images/editorial/hero-saica-editorial.jpg', alt: 'Vista editorial en estudio del vestido' },
        { src: 'assets/images/editorial/atelier-essence-1.jpg', alt: 'Detalle de tela y confección artesanal' },
        { src: 'assets/images/editorial/atelier-essence-2.jpg', alt: 'Acabados y moldes del taller SAICA' },
      ],
      description:
        'Vestido midi de silueta fluida con caída natural y ajuste favorecedor en cintura. Ideal para grados, celebraciones de día o eventos formales. Si eliges confección a medida, ajustamos el largo y el escote exactamente a tu cuerpo.',
      materials:
        'Seda satinada suave de alta calidad con forro interior transpirable. Costuras reforzadas y acabados revisados en nuestro taller de Pitalito, Huila. Lavar a mano con agua fría.',
    },
    {
      id: 'conjunto-encaje-carolina',
      sku: 'SAICA-L012',
      name: 'Conjunto Encaje Carolina',
      cat: 'Lencería',
      catSlug: 'lenceria',
      price: 115000,
      oldPrice: null,
      discount: 0,
      badge: 'Nuevo',
      badgeNote: 'Nuevo · Diseño Atelier',
      rating: '5.0 (24)',
      reviewsLabel: '5.0 (24 reseñas)',
      sizes: ['XS', 'S', 'M', 'L', 'A medida'],
      cardSizes: ['XS', 'S', 'M', 'A medida'],
      colors: [
        { name: 'Rosa Rubor', chipClass: 'bg-light-secondary-container text-light-on-secondary-container' },
        { name: 'Marfil Seda', chipClass: 'bg-light-surface-container-lowest text-light-on-surface' },
      ],
      inStock: true,
      bespoke: true,
      img: 'assets/images/categories/cat-lenceria.jpg',
      gallery: [
        { src: 'assets/images/categories/cat-lenceria.jpg', alt: 'Conjunto Encaje Carolina en encaje suave' },
        { src: 'assets/images/editorial/atelier-essence-1.jpg', alt: 'Detalles de corte y encaje SAICA' },
        { src: 'assets/images/editorial/atelier-essence-2.jpg', alt: 'Confección artesanal en taller' },
      ],
      description:
        'Conjunto de lencería en encaje floral suave con elásticos delicados que acompañan tu cuerpo con total comodidad y estilo femenino.',
      materials:
        'Encaje elástico hipoalergénico y refuerzo interno en algodón suave. Lavar a mano con jabón neutro.',
    },
    {
      id: 'traje-sastre-san-rafael',
      sku: 'SAICA-F008',
      name: 'Traje Sastre San Rafael',
      cat: 'Moda formal',
      catSlug: 'formal',
      price: 245000,
      oldPrice: 289000,
      discount: 15,
      badge: '-15%',
      badgeNote: '-15% · Sastrería Femenina',
      rating: '4.8 (19)',
      reviewsLabel: '4.8 (19 reseñas)',
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'A medida'],
      cardSizes: ['S', 'M', 'L', 'A medida'],
      colors: [
        { name: 'Vino Atelier', chipClass: 'bg-light-primary text-light-on-primary' },
        { name: 'Rosa Empolvado', chipClass: 'bg-light-secondary-container text-light-on-secondary-container' },
      ],
      inStock: true,
      bespoke: true,
      img: 'assets/images/categories/cat-formal.jpg',
      gallery: [
        { src: 'assets/images/categories/cat-formal.jpg', alt: 'Traje Sastre San Rafael completo' },
        { src: 'assets/images/editorial/atelier-essence-1.jpg', alt: 'Corte de precisión en taller' },
        { src: 'assets/images/editorial/atelier-essence-2.jpg', alt: 'Patronaje exclusivo SAICA' },
      ],
      description:
        'Blazer entallado de solapa clásica y pantalón de tiro alto con caída impecable para eventos corporativos, grados y ocasiones especiales.',
      materials:
        'Paño liviano con elastano y forro interior satinado. Limpieza en seco recomendada.',
    },
    {
      id: 'enterizo-brisa-terracota',
      sku: 'SAICA-B019',
      name: 'Enterizo Brisa Terracota',
      cat: 'Trajes de baño',
      catSlug: 'trajes-de-bano',
      price: 148000,
      oldPrice: null,
      discount: 0,
      badge: 'En stock',
      badgeNote: 'En stock · Envío inmediato',
      rating: '4.9 (31)',
      reviewsLabel: '4.9 (31 reseñas)',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      cardSizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Terracota', chipClass: 'bg-light-primary-container text-light-on-primary-container' },
        { name: 'Rosa Empolvado', chipClass: 'bg-light-secondary-container text-light-on-secondary-container' },
      ],
      inStock: true,
      bespoke: false,
      img: 'assets/images/categories/cat-trajes-bano.jpg',
      gallery: [
        { src: 'assets/images/categories/cat-trajes-bano.jpg', alt: 'Enterizo Brisa Terracota' },
        { src: 'assets/images/editorial/atelier-essence-2.jpg', alt: 'Costura especializada para baño' },
      ],
      description:
        'Traje de baño enterizo con control suave en abdomen, doble forro y protección UV para días de playa, piscina y descanso.',
      materials:
        'Lycra colombiana de alta recuperación con protección solar UV50+ y forro completo.',
    },
    {
      id: 'blusa-lino-pitalito',
      sku: 'SAICA-C031',
      name: 'Blusa Lino Pitalito & Pantalón',
      cat: 'Moda casual',
      catSlug: 'casual',
      price: 162000,
      oldPrice: 190000,
      discount: 15,
      badge: '-15%',
      badgeNote: '-15% · Esenciales de Día',
      rating: '4.7 (15)',
      reviewsLabel: '4.7 (15 reseñas)',
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'A medida'],
      cardSizes: ['S', 'M', 'L', 'A medida'],
      colors: [
        { name: 'Marfil Seda', chipClass: 'bg-light-surface-container-lowest text-light-on-surface' },
        { name: 'Rosa Empolvado', chipClass: 'bg-light-secondary-container text-light-on-secondary-container' },
      ],
      inStock: true,
      bespoke: true,
      img: 'assets/images/categories/cat-casual.jpg',
      gallery: [
        { src: 'assets/images/categories/cat-casual.jpg', alt: 'Blusa Lino Pitalito y Pantalón' },
        { src: 'assets/images/editorial/atelier-essence-1.jpg', alt: 'Textura de lino natural' },
      ],
      description:
        'Conjunto fresco de blusa en lino natural con botones forrados y pantalón fluido de tiro alto ideal para el día a día con identidad propia.',
      materials:
        'Mezcla de lino natural y viscosa fresca. Lavar en ciclo delicado con agua fría.',
    },
    {
      id: 'vestido-seda-gala-huila',
      sku: 'SAICA-V045',
      name: 'Vestido Seda Gala Huila',
      cat: 'Vestidos',
      catSlug: 'vestidos',
      price: 279000,
      oldPrice: null,
      discount: 0,
      badge: 'A medida',
      badgeNote: 'Confección Exclusiva a Medida',
      rating: '5.0 (12)',
      reviewsLabel: '5.0 (12 reseñas)',
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'A medida'],
      cardSizes: ['S', 'M', 'L', 'A medida'],
      colors: [
        { name: 'Rosa Empolvado', chipClass: 'bg-light-secondary-container text-light-on-secondary-container' },
        { name: 'Vino Atelier', chipClass: 'bg-light-primary text-light-on-primary' },
      ],
      inStock: false,
      bespoke: true,
      img: 'assets/images/editorial/hero-saica-editorial.jpg',
      gallery: [
        { src: 'assets/images/editorial/hero-saica-editorial.jpg', alt: 'Vestido Seda Gala Huila en estudio' },
        { src: 'assets/images/categories/cat-vestidos.jpg', alt: 'Silueta del vestido en movimiento' },
        { src: 'assets/images/editorial/atelier-essence-1.jpg', alt: 'Corte de seda a mano' },
      ],
      description:
        'Vestido largo de gala confeccionado sobre tus medidas en seda fluida con acabados hechos a mano en nuestro taller de Pitalito.',
      materials:
        'Seda italiana de caída pesada con forro satinado suave. Tiempo estimado de confección: 5 a 8 días hábiles.',
    },
  ];

  const SAICA_DEMO_ORDERS = {
    'SAICA-2026-0841': {
      code: 'SAICA-2026-0841',
      title: 'Vestido Midi Aurora Rosa (Confección a medida)',
      statusLabel: 'En confección · Avance disponible',
      currentStep: 3,
      steps: [
        { title: '1. Confirmado', detail: 'Medidas validadas' },
        { title: '2. Corte', detail: 'Molde y tela listos' },
        { title: '3. Confección (Actual)', detail: 'Costura en taller' },
        { title: '4. Acabados', detail: 'Fotos y planchado' },
        { title: '5. Envío nacional', detail: 'Entrega a domicilio' },
      ],
    },
    'SAICA-2026-0915': {
      code: 'SAICA-2026-0915',
      title: 'Traje Sastre San Rafael · Talla M',
      statusLabel: 'En ruta nacional · Guía Servientrega',
      currentStep: 5,
      steps: [
        { title: '1. Confirmado', detail: 'Pago PSE aprobado' },
        { title: '2. Corte', detail: 'Talla estándar lista' },
        { title: '3. Confección', detail: 'Control de calidad OK' },
        { title: '4. Acabados', detail: 'Empaque de regalo' },
        { title: '5. Envío nacional (Actual)', detail: 'En tránsito hacia Bogotá' },
      ],
    },
  };

  global.SAICA_DATA = {
    products: SAICA_PRODUCTS,
    demoOrders: SAICA_DEMO_ORDERS,
    whatsappNumber: '573144733197',
  };
})(window);
