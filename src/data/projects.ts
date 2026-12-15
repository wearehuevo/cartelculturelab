export type PillarId = 'medios' | 'experiencias';

export type DisciplineId =
  | 'murales-artisticos'
  | 'mural-mapping'
  | 'pantallas-led'
  | 'proyecciones-gran-formato'
  | 'murales-interactivos'
  | 'experiencias-btl';

export interface ProjectCase {
  id: string;
  brand: string;
  title: string;
  subtitle: string;
  disciplineId: DisciplineId;
  disciplineLabel: string;
  pillar: PillarId;
  image: string;
  fallbackImage?: string;
  alt: string;
  location: string;
  format: string;
  youtubeQuery: string;
  startSeconds?: number;
}

export interface DisciplineMeta {
  id: DisciplineId;
  pillar: PillarId;
  label: string;
  shortLabel: string;
}

export const BRAND_ASSETS = {
  heroVideoMp4: '/assets/aistudio/Copia_de_CCL_b2bdc05a.mp4',
  heroVideoWebm: '/assets/aistudio/CCL_14f6949a.webm',
  logoFullLockup: '/assets/aistudio/LOGOS_CCL-00_5c4ec671.png',
  logoMonogramWhite: '/assets/aistudio/LOGOS_CCL-01_64e69b45.png',
  logoMonogramOrange: '/assets/aistudio/LOGOS_CCL-03_3a6b656d.png',
  logoMonogramCream: '/assets/aistudio/CCL_BRANDBOOK_15.09.25-27_c22562fb.png',
  logoMonogramNavy: '/assets/aistudio/CCL_BRANDBOOK_15.09.25-31_fadfc8fe.png',
  logoMonogramOrangeBox: '/assets/aistudio/CCL_BRANDBOOK_15.09.25-37_019629c7.png',
  mappingSpotlightPhoto: '/assets/aistudio/juan-vena-tQG9KpE-37A-unsplash_90191bd0.jpg',
  sprayProcessPhoto: '/assets/aistudio/jean-louis-paulin-p1OesvHsSpo-unsplash_7219a21b.jpg',
  contentTextureBg: '/assets/aistudio/fondo_contenidos_22cb3860.jpg',
  desktopParallaxBg: '/assets/aistudio/fondo_unsplash_3006b64a.jpg',
  verReelButton: '/assets/aistudio/VerReel2_0e73fda8.png',
  youtubeChannelUrl: 'https://www.youtube.com/@CartelCultureLab/videos',
  cartelUrbanoUrl: 'https://cartelurbano.com/',
} as const;

export const DISCIPLINES: DisciplineMeta[] = [
  {
    id: 'murales-artisticos',
    pillar: 'medios',
    label: 'Murales Artísticos Patrocinados',
    shortLabel: 'Murales Artísticos',
  },
  {
    id: 'mural-mapping',
    pillar: 'medios',
    label: 'Mural Mapping',
    shortLabel: 'Mural Mapping',
  },
  {
    id: 'pantallas-led',
    pillar: 'medios',
    label: 'Pantallas LED con Transparencia',
    shortLabel: 'Pantallas LED',
  },
  {
    id: 'proyecciones-gran-formato',
    pillar: 'medios',
    label: 'Proyecciones Gran Formato',
    shortLabel: 'Proyecciones',
  },
  {
    id: 'murales-interactivos',
    pillar: 'medios',
    label: 'Murales Interactivos',
    shortLabel: 'Murales Interactivos',
  },
  {
    id: 'experiencias-btl',
    pillar: 'experiencias',
    label: 'Experiencias',
    shortLabel: 'Experiencias',
  },
];

export const PROJECTS: ProjectCase[] = [
  // 1. Murales Artísticos Patrocinados (6 proyectos)
  {
    id: 'hendricks-jardines',
    brand: "Hendrick's",
    title: "Los pepinos y jardines victorianos de HENDRICK'S",
    subtitle:
      'Muralismo botánico de gran formato ejecutado en altura con estética surrealista victoriana.',
    disciplineId: 'murales-artisticos',
    disciplineLabel: 'Murales Artísticos Patrocinados',
    pillar: 'medios',
    image: '/assets/aistudio/HENDRICKS_9a442ae5.jpeg',
    alt: "Artista pintando a mano la tipografía y detalles de Hendrick's Gin sobre fachada blanca",
    location: 'Bogotá · Distrito Creativo',
    format: 'Mural Gran Formato',
    youtubeQuery: "Hendrick's Cartel Culture Lab",
    startSeconds: 15,
  },
  {
    id: 'pepsi-mixologia',
    brand: 'Pepsi',
    title: 'Mixología y Arte con PEPSI',
    subtitle:
      'Retrato sonoro y cromático de alto contraste en fachada residencial fusionando música urbana y coctelería.',
    disciplineId: 'murales-artisticos',
    disciplineLabel: 'Murales Artísticos Patrocinados',
    pillar: 'medios',
    image: '/assets/aistudio/PEPSI_1feb1a9c.jpeg',
    alt: 'Vista aérea de mural vertical Sigue tu Flow Pepsi Cero Azúcar junto a avenida principal',
    location: 'Bogotá · Corredor Cultural',
    format: 'Mural Artístico Patrocinado',
    youtubeQuery: 'Pepsi Cartel Culture Lab',
  },
  {
    id: 'seat-ibiza',
    brand: 'SEAT Ibiza',
    title: 'SEAT Ibiza, velocidad e ilustración',
    subtitle:
      'Dinámica automotriz traducida al trazo urbano en una vía principal de alto flujo vehicular.',
    disciplineId: 'murales-artisticos',
    disciplineLabel: 'Murales Artísticos Patrocinados',
    pillar: 'medios',
    image: '/assets/aistudio/SEAT_a18f85d8.jpeg',
    alt: 'Vista aérea de mural vertical azul con ilustración de auto blanco y frase Siempre con Más para SEAT Ibiza',
    location: 'Bogotá · Avenida Principal',
    format: 'Mural Ilustrado',
    youtubeQuery: 'SEAT Ibiza Cartel Culture Lab',
  },
  {
    id: 'transformers-mural',
    brand: 'Transformers',
    title: 'Transformers toma el paisaje urbano',
    subtitle:
      'Muralismo monumental de estreno cinematográfico con ilustración de gran escala en espacio público.',
    disciplineId: 'murales-artisticos',
    disciplineLabel: 'Murales Artísticos Patrocinados',
    pillar: 'medios',
    image: '/assets/aistudio/TRANSFORMERS_ac23e2e2.jpeg',
    alt: 'Muralistas en andamio pintando título Transformers El Despertar de las Bestias sobre fondo negro',
    location: 'Bogotá · Corredor Vial',
    format: 'Mural Cinematográfico',
    youtubeQuery: 'Transformers Mural Cartel Culture Lab',
  },
  {
    id: 'heineken-mural',
    brand: 'Heineken',
    title: 'Heineken · Arte y ciudad al aire libre',
    subtitle:
      'Ejecución mural en gran formato conectando la marca con la escena gráfica contemporánea.',
    disciplineId: 'murales-artisticos',
    disciplineLabel: 'Murales Artísticos Patrocinados',
    pillar: 'medios',
    image: '/assets/aistudio/HEINEKEN_fa73ac33.jpeg',
    alt: 'Artista en elevador retirando cinta de esténcil sobre mural verde de Heineken',
    location: 'Bogotá · Zona Cultural',
    format: 'Mural Artístico Patrocinado',
    youtubeQuery: 'Heineken Cartel Culture Lab',
  },

  // 2. Mural Mapping (3 proyectos)
  {
    id: 'wom-vamos-con-toda',
    brand: 'WOM',
    title: 'El #VamosconToda de WOM le dio vida a sus murales',
    subtitle:
      'Proyecciones mapeadas animaron luces, micrófonos y ondas sonoras sobre el edificio en plena noche.',
    disciplineId: 'mural-mapping',
    disciplineLabel: 'Mural Mapping',
    pillar: 'medios',
    image: '/assets/aistudio/WOM_4a25fcdf.jpeg',
    alt: 'Video mapping nocturno sobre mural de WOM frente a avenida iluminada',
    location: 'Bogotá · Corredor Nocturno',
    format: 'Mural + Video Mapping',
    youtubeQuery: 'WOM Mural Mapping Cartel Culture Lab',
  },
  {
    id: 'decathlon-bici',
    brand: 'Decathlon',
    title: 'La bici de DECATHLON que se mueve en la noche',
    subtitle:
      'Ciclovía nocturna y deporte en movimiento proyectados capa por capa sobre arte mural.',
    disciplineId: 'mural-mapping',
    disciplineLabel: 'Mural Mapping',
    pillar: 'medios',
    image: '/assets/aistudio/mm2_630c19a5.jpg',
    alt: 'Proyección mapeada verde y azul de bicicleta Decathlon sobre muro nocturno',
    location: 'Bogotá · Circuito Urbano',
    format: 'Mural Mapping Deportivo',
    youtubeQuery: 'Decathlon Mural Mapping Cartel Culture Lab',
  },
  {
    id: 'jurassic-park-mural',
    brand: 'Jurassic Park',
    title: 'Jurassic Park en Bogotá',
    subtitle:
      'Criaturas prehistóricas escapando de la pared en tiempo real frente a transeúntes y familias.',
    disciplineId: 'mural-mapping',
    disciplineLabel: 'Mural Mapping',
    pillar: 'medios',
    image: '/assets/aistudio/JURASSIC_970c8483.jpeg',
    alt: 'Transeúntes tomándose selfies frente a proyección de dinosaurios en calle nocturna',
    location: 'Bogotá · Espacio Público',
    format: 'Mural Mapping Cinematográfico',
    youtubeQuery: 'Jurassic Park Cartel Culture Lab',
  },

  // 3. Pantallas LED con Transparencia (4 proyectos)
  {
    id: 'jw-music-sessions',
    brand: 'JW Music Sessions',
    title: 'JW Music Sessions',
    subtitle:
      'Sesiones musicales en vivo envueltas en visuales luminosas de profundidad escénica.',
    disciplineId: 'pantallas-led',
    disciplineLabel: 'Pantallas LED con Transparencia',
    pillar: 'medios',
    image: '/assets/aistudio/JW_985cb920.jpeg',
    alt: 'Cabina de DJ detrás de vitrina con pantallas LED transparentes y gráficas luminosas Keep Walking de Johnnie Walker',
    location: 'Bogotá · Sesión en Vivo',
    format: 'Escenario LED Transparente',
    youtubeQuery: 'JW Music Sessions Cartel Culture Lab',
  },
  {
    id: 'bulla-tarima',
    brand: '¡BULLA!',
    title: 'Hicimos ¡BULLA! con una tarima musical con transparencia',
    subtitle:
      'Escenario híbrido donde una escultura luminosa dialoga con visuales en pantalla LED translúcida.',
    disciplineId: 'pantallas-led',
    disciplineLabel: 'Pantallas LED con Transparencia',
    pillar: 'medios',
    image: '/assets/aistudio/BULLA_e8db9904.jpeg',
    alt: 'Fachada nocturna de ¡BULLA! con pantalla LED transparente de gran formato y mural iluminado',
    location: 'Bogotá · Distrito Cultural',
    format: 'Tarima LED Transparente',
    youtubeQuery: 'BULLA Pantalla Transparente Cartel Culture Lab',
  },
  {
    id: 'dove-empoderamiento',
    brand: 'Dove',
    title: 'DOVE, empoderamiento femenino',
    subtitle:
      'Producción audiovisual íntima que derribó barreras entre conversaciones reales y presencia escénica.',
    disciplineId: 'pantallas-led',
    disciplineLabel: 'Pantallas LED con Transparencia',
    pillar: 'medios',
    image: '/assets/aistudio/DOVE_f9d5ccf6.jpeg',
    alt: 'Set de grabación Dove con mujer sentada conversando frente a pantalla LED transparente',
    location: 'Bogotá · Estudio de Producción',
    format: 'Set Audiovisual LED',
    youtubeQuery: 'Dove Pantallas Transparentes Cartel Culture Lab',
  },
  {
    id: 'teatro-panorama',
    brand: 'Teatro Panorama',
    title: 'Lanzamiento del Teatro Panorama',
    subtitle:
      'Conversatorio escénico y presencia holográfica en tiempo real sobre pantalla LED transparente.',
    disciplineId: 'pantallas-led',
    disciplineLabel: 'Pantallas LED con Transparencia',
    pillar: 'medios',
    image: '/assets/aistudio/PANORAMA_1082c950.jpeg',
    alt: 'Panel en vivo frente a gran pantalla transparente con metahumano proyectado en Teatro Panorama',
    location: 'Bogotá · Teatro Panorama',
    format: 'Escenografía Digital LED',
    youtubeQuery: 'Teatro Panorama Metahumano Cartel Culture Lab',
  },

  // 4. Proyecciones Gran Formato (3 proyectos)
  {
    id: 'rapidos-furiosos-fachada',
    brand: 'Rápidos y Furiosos',
    title: 'RÁPIDOS Y FURIOSOS por los muros de la ciudad',
    subtitle:
      'Proyección itinerante de gran escala tomando fachadas urbanas estratégicas al caer la noche.',
    disciplineId: 'proyecciones-gran-formato',
    disciplineLabel: 'Proyecciones Gran Formato',
    pillar: 'medios',
    image: '/assets/aistudio/pgf1_f919c7ff.jpg',
    alt: 'Proyección nocturna de gran formato de Rápidos y Furiosos sobre fachada de edificio',
    location: 'Bogotá · Múltiples Localidades',
    format: 'Proyección Gran Formato',
    youtubeQuery: 'Rapidos y Furiosos Proyeccion Cartel Culture Lab',
  },
  {
    id: 'nubank-frases',
    brand: 'Nu / Nubank',
    title: 'Las frases catchy de NUBANK en fachadas',
    subtitle:
      'Humor cotidiano proyectado a escala arquitectónica sobre barrios clave de la ciudad.',
    disciplineId: 'proyecciones-gran-formato',
    disciplineLabel: 'Proyecciones Gran Formato',
    pillar: 'medios',
    image: '/assets/aistudio/pgf2_f215b9f1.jpg',
    alt: 'Proyección de Nubank sobre edificio con frase Más notas de voz en 1x, 1.5x, 2x',
    location: 'Bogotá · Chapinero & Zona G',
    format: 'Proyección Tipográfica Urbana',
    youtubeQuery: 'Nubank ViveMasConNu Cartel Culture Lab',
  },
  {
    id: 'buchanans-don-julio',
    brand: "Buchanan's & Don Julio",
    title: "BUCHANAN'S y DON JULIO, dos almas proyectadas",
    subtitle:
      'Luz cromática y atmósfera visual envolviendo arquitectura brutalista en ruta nocturna.',
    disciplineId: 'proyecciones-gran-formato',
    disciplineLabel: 'Proyecciones Gran Formato',
    pillar: 'medios',
    image: '/assets/aistudio/pgf3_d9525cf4.jpg',
    alt: "Proyección luminosa azul y esmeralda de botella Buchanan's sobre edificio",
    location: 'Colombia · Ruta Nocturna',
    format: 'Proyección Arquitectónica',
    youtubeQuery: 'Buchanans Don Julio Cartel Culture Lab',
  },

  // 5. Murales Interactivos (3 proyectos)
  {
    id: 'adidas-boost',
    brand: 'Adidas Boost',
    title: 'Adidas Boost y sus cajas de luz interactivas',
    subtitle:
      'Mural escultórico con tipografía retroiluminada ("SOY PURA ENERGÍA") en relieve tridimensional.',
    disciplineId: 'murales-interactivos',
    disciplineLabel: 'Murales Interactivos',
    pillar: 'medios',
    image: '/assets/aistudio/ADIDASPUREBOOST_e59a3dd0.jpeg',
    alt: 'Mural nocturno en relieve con retrato monocromático y cajas de luz que dicen SOY PURA ENERGÍA para Adidas Boost',
    location: 'Bogotá · Espacio Urbano',
    format: 'Mural + Cajas de Luz',
    youtubeQuery: 'Adidas Boost Soy Pura Energia Cartel Culture Lab',
  },
  {
    id: 'de-todito-ra',
    brand: 'De Todito',
    title: 'La realidad que aumentó DE TODITO',
    subtitle:
      'Código QR integrado al diseño del mural para desbloquear animaciones 3D y música en vivo.',
    disciplineId: 'murales-interactivos',
    disciplineLabel: 'Murales Interactivos',
    pillar: 'medios',
    image: '/assets/aistudio/DETODITO_f113e225.jpeg',
    alt: 'Muralistas pintando personajes musicales ilustrados sobre fondo azul vibrante para De Todito',
    location: 'Bogotá · Zona Universitaria',
    format: 'Muralismo + Realidad Aumentada',
    youtubeQuery: 'De Todito Mural Interactivo Cartel Culture Lab',
  },
  {
    id: 'rapidos-furiosos-ra',
    brand: 'Rápidos y Furiosos',
    title: 'Rápidos y Furiosos se salen de los muros',
    subtitle:
      'Retratos de alto voltaje en amarillo y violeta que cobran volumen 3D desde el celular.',
    disciplineId: 'murales-interactivos',
    disciplineLabel: 'Murales Interactivos',
    pillar: 'medios',
    image: '/assets/aistudio/RAPIDOSYFURIOSOS_bd031367.jpeg',
    alt: 'Cuatro artistas con máscaras frente a mural ilustrado en tonos fuego y amarillo de Rápidos y Furiosos',
    location: 'Bogotá · Circuito Street Art',
    format: 'Muralismo + Realidad Aumentada',
    youtubeQuery: 'Rapidos y Furiosos Realidad Aumentada Cartel Culture Lab',
  },

  // 6. Experiencias (11 proyectos)
  {
    id: 'ecopetrol-experiencia',
    brand: 'Ecopetrol',
    title: 'Ecopetrol · Territorio, arte y comunidad',
    subtitle:
      'Encuentro participativo de arte, pedagogía y transformación cultural junto a las comunidades.',
    disciplineId: 'experiencias-btl',
    disciplineLabel: 'Experiencias',
    pillar: 'experiencias',
    image: '/assets/aistudio/ECOPETROL_82dde73c.jpeg',
    alt: 'Persona interactuando con celular frente a mural de mariposas y naturaleza de Ecopetrol con realidad aumentada',
    location: 'Colombia · Activación Comunitaria',
    format: 'Experiencia Territorial',
    youtubeQuery: 'Ecopetrol Cartel Culture Lab',
  },
  {
    id: 'filarmonica-joven',
    brand: 'Filarmónica Joven',
    title: 'Todos fuimos directores con la Filarmónica',
    subtitle:
      'Sensores de movimiento convirtieron cada gesto en cascadas de partículas luminosas y música sinfónica.',
    disciplineId: 'experiencias-btl',
    disciplineLabel: 'Experiencias',
    pillar: 'experiencias',
    image: '/assets/aistudio/xp2_862c54aa.jpg',
    alt: 'Visitante abriendo los brazos frente a muro interactivo con partículas rojas y doradas',
    location: 'Bogotá · Centro Cultural',
    format: 'Instalación Sensorial',
    youtubeQuery: 'Filarmonica Joven Cartel Culture Lab',
  },
  {
    id: 'absolut-graffiti-laser',
    brand: 'Absolut',
    title: 'Absolut rellenó su botella a punta de Graffiti Láser',
    subtitle:
      'Los asistentes dibujaron en vivo con punteros láser sobre una silueta monumental en tiempo real.',
    disciplineId: 'experiencias-btl',
    disciplineLabel: 'Experiencias',
    pillar: 'experiencias',
    image: '/assets/aistudio/xp1_83b19a0e.jpg',
    alt: 'Proyección interactiva de botella Absolut Vodka rellena con trazos de graffiti láser',
    location: 'Bogotá · Fiesta de Lanzamiento',
    format: 'Graffiti Láser Interactivo',
    youtubeQuery: 'Absolut Graffiti Laser Cartel Culture Lab',
  },
  {
    id: 'aguila-cero-hip-hop',
    brand: 'Águila Cero',
    title: 'Barrio Águila Cero en Hip Hop al Parque',
    subtitle:
      'Escenografía integral, muralismo en vivo y encuentro comunitario dentro del festival.',
    disciplineId: 'experiencias-btl',
    disciplineLabel: 'Experiencias',
    pillar: 'experiencias',
    image: '/assets/aistudio/xp4_5202ca0c.jpg',
    alt: 'Detalle de mural azul y rojo de Águila intervenido para Hip Hop al Parque',
    location: 'Bogotá · Parque Simón Bolívar',
    format: 'Escenografía Festival',
    youtubeQuery: 'Aguila Cero Hip Hop al Parque Cartel Culture Lab',
  },
  {
    id: 'coffee-delight-skate',
    brand: 'Coffee Delight',
    title: 'Skaters arquitectos con Coffee Delight',
    subtitle:
      'Obstáculos intervenidos artísticamente en plaza de ladrillo co-diseñados junto a la escena skate.',
    disciplineId: 'experiencias-btl',
    disciplineLabel: 'Experiencias',
    pillar: 'experiencias',
    image: '/assets/aistudio/xp3_28a499b9.jpg',
    alt: 'Skater saltando sobre módulo intervenido en plaza pública para Coffee Delight',
    location: 'Bogotá · Plaza Pública',
    format: 'Activación Skate',
    youtubeQuery: 'Coffee Delight Skate Cartel Culture Lab',
  },
  {
    id: 'chevrolet-arte-urbano',
    brand: 'Chevrolet',
    title: 'Talleres de Arte Urbano con Chevrolet',
    subtitle:
      'Laboratorios presenciales de aerosol, esténcil y creación gráfica comunitaria en calle.',
    disciplineId: 'experiencias-btl',
    disciplineLabel: 'Experiencias',
    pillar: 'experiencias',
    image: '/assets/aistudio/jean-louis-paulin-p1OesvHsSpo-unsplash_7219a21b.jpg',
    alt: 'Lata de aerosol intervenida durante taller de arte urbano con Chevrolet',
    location: 'Bogotá · Encuentro Comunitario',
    format: 'Talleres en Vivo',
    youtubeQuery: 'Talleres Arte Urbano Chevrolet Cartel Culture Lab',
  },
  {
    id: 'hp-regalo-perfecto',
    brand: 'HP',
    title: 'HP y su regalo perfecto',
    subtitle:
      'Intervención en vivo donde el trazo manual, el color orgánico y la tecnología creativa se encontraron.',
    disciplineId: 'experiencias-btl',
    disciplineLabel: 'Experiencias',
    pillar: 'experiencias',
    image: '/assets/aistudio/xp6_949554d3.jpg',
    alt: 'Muralista trabajando en andamio sobre diseño orgánico en tonos verde y terracota para HP',
    location: 'Bogotá · Activación en Vivo',
    format: 'Live Painting',
    youtubeQuery: 'HP Regalo Perfecto Cartel Culture Lab',
  },
  {
    id: 'hbo-empanada-mutante',
    brand: 'HBO',
    title: '¿Una empanada mutante en un mural gigante?',
    subtitle:
      'Criatura urbana gigante en turquesa, lima y neón sobre toda una fachada de lanzamiento.',
    disciplineId: 'experiencias-btl',
    disciplineLabel: 'Experiencias',
    pillar: 'experiencias',
    image: '/assets/aistudio/xp5_f9ccfc14.jpg',
    alt: 'Mural multicolor vibrante con criatura ilustrada en tonos turquesa, verde lima y fucsia',
    location: 'Bogotá · Circuito Urbano',
    format: 'Muralismo Narrativo',
    youtubeQuery: 'HBO Empanada Mutante Cartel Culture Lab',
  },
  {
    id: 'don-julio-experiencia-1',
    brand: 'Don Julio',
    title: 'Don Julio · #HayOtraVerdad',
    subtitle:
      'Activación inmersiva de marca integrando música, escena visual y encuentro cultural nocturno.',
    disciplineId: 'experiencias-btl',
    disciplineLabel: 'Experiencias',
    pillar: 'experiencias',
    image: 'https://i.ytimg.com/vi/0yNuqGv8bPk/hqdefault.jpg',
    fallbackImage: '/assets/aistudio/xp1_83b19a0e.jpg',
    alt: 'Experiencia cultural de Don Julio #HayOtraVerdad producida por Cartel Culture Lab',
    location: 'Colombia · Experiencia Nocturna',
    format: 'Experiencia Inmersiva',
    youtubeQuery: 'Don Julio HayOtraVerdad Cartel Culture Lab',
  },
  {
    id: 'don-julio-experiencia-2',
    brand: 'Don Julio',
    title: 'Don Julio · #HayOtraVerdad',
    subtitle:
      'Cruce entre artes visuales y curaduría musical para audiencias jóvenes en vivo.',
    disciplineId: 'experiencias-btl',
    disciplineLabel: 'Experiencias',
    pillar: 'experiencias',
    image: 'https://i.ytimg.com/vi/FfMcxRxQ9vA/hqdefault.jpg',
    fallbackImage: '/assets/aistudio/xp2_862c54aa.jpg',
    alt: 'Activación artística de Don Julio #HayOtraVerdad en espacio cultural',
    location: 'Colombia · Encuentro Cultural',
    format: 'Experiencia Cultural',
    youtubeQuery: 'Don Julio HayOtraVerdad Live Cartel Culture Lab',
  },
  {
    id: 'etb-experiencia',
    brand: 'ETB',
    title: 'ETB · Conectando cultura urbana en vivo',
    subtitle:
      'Producción de experiencia audiovisual y tecnología conectada con las audiencias de la ciudad.',
    disciplineId: 'experiencias-btl',
    disciplineLabel: 'Experiencias',
    pillar: 'experiencias',
    image: 'https://i.ytimg.com/vi/09jmlIo77uE/hqdefault.jpg',
    fallbackImage: '/assets/aistudio/xp4_5202ca0c.jpg',
    alt: 'Experiencia urbana ETB producida por Cartel Culture Lab',
    location: 'Bogotá · Ciudad Conectada',
    format: 'Experiencia Interactiva',
    youtubeQuery: 'ETB Cartel Culture Lab',
  },
];
