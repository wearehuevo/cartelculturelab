/**
 * ARCHIVO DE LINKS DE YOUTUBE Y CONTACTOS — CARTEL CULTURE LAB
 * ------------------------------------------------------------------
 * Pega o actualiza aquí cualquier link de YouTube (watch?v=..., youtu.be/..., o shorts/...)
 * para el Showreel principal o cualquiera de los 29 proyectos.
 * Los videos sólo se cargan e incrustan cuando el usuario hace clic para abrir
 * el reproductor en pantalla completa con reproducción automática.
 */
export const YOUTUBE_VIDEO_LINKS: Record<string, string> = {
  // Showreel principal del cabezote ([VER REEL])
  showreel: 'https://www.youtube.com/watch?v=H_EeueA-XD4',

  // 1. Murales Artísticos Patrocinados (6)
  'hendricks-jardines': 'https://www.youtube.com/watch?v=G-9zS6eV02k',
  'pepsi-mixologia': 'https://www.youtube.com/watch?v=6u_eB0C2lm4',
  'seat-ibiza': 'https://www.youtube.com/watch?v=FMZVwinILQ0',
  'don-julio-hay-otra-verdad-mural': 'https://www.youtube.com/watch?v=qIaotOvlaFY',
  'transformers-mural': 'https://www.youtube.com/watch?v=lz2Bj74xWp0',
  'heineken-mural': 'https://www.youtube.com/watch?v=E_tyz-Q0fyM',

  // 2. Mural Mapping (3)
  'wom-vamos-con-toda': 'https://www.youtube.com/watch?v=g50u3Ot2VrQ',
  'decathlon-bici': 'https://www.youtube.com/watch?v=3sLZRyDTQ3I',
  'jurassic-park-mural': 'https://www.youtube.com/watch?v=X4ry6-2clr0',

  // 3. Pantallas LED con Transparencia (4)
  'teatro-panorama': 'https://www.youtube.com/watch?v=y9na87VHK78',
  'bulla-tarima': 'https://www.youtube.com/watch?v=9qVLsXJbW34',
  'dove-empoderamiento': 'https://www.youtube.com/watch?v=kD9gCDE6bLU',
  'jw-music-sessions': 'https://www.youtube.com/watch?v=s9dUd6Y-1gY',

  // 4. Proyecciones Gran Formato (3)
  'rapidos-furiosos-fachada': 'https://www.youtube.com/watch?v=Qxnt6D-NvwI',
  'nubank-frases': 'https://www.youtube.com/watch?v=oafA8m8EEkg',
  'buchanans-don-julio': 'https://www.youtube.com/watch?v=QU23E4jxcu4',

  // 5. Murales Interactivos (3)
  'adidas-boost': 'https://www.youtube.com/watch?v=epyyFg4qnqc',
  'de-todito-ra': 'https://www.youtube.com/watch?v=tDmFFPzCsQM',
  'rapidos-furiosos-ra': 'https://www.youtube.com/watch?v=WFoIRvvqOXI',

  // 6. Experiencias (11)
  'filarmonica-joven': 'https://www.youtube.com/watch?v=0hUmSMhjABI',
  'absolut-graffiti-laser': 'https://www.youtube.com/watch?v=LUv23qA8xOY',
  'aguila-cero-hip-hop': 'https://www.youtube.com/watch?v=C-b0L2R7uiU',
  'coffee-delight-skate': 'https://www.youtube.com/watch?v=R_4xkY5Sj6I',
  'chevrolet-arte-urbano': 'https://www.youtube.com/watch?v=fZDNDAE-Ngw',
  'hp-regalo-perfecto': 'https://www.youtube.com/watch?v=8jfrkd7F3QA',
  'hbo-empanada-mutante': 'https://www.youtube.com/watch?v=DxY720Z5LeM',
  'don-julio-experiencia-1': 'https://www.youtube.com/watch?v=0yNuqGv8bPk',
  'don-julio-experiencia-2': 'https://www.youtube.com/watch?v=FfMcxRxQ9vA',
  'etb-experiencia': 'https://www.youtube.com/watch?v=09jmlIo77uE',
  'ecopetrol-experiencia': 'https://www.youtube.com/watch?v=3lUUSXDnyHw',
};

export interface ContactPerson {
  name: string;
  role: string;
  phone: string;
  email: string;
}

export const TEAM_CONTACTS: ContactPerson[] = [
  {
    name: 'ANDRES MEDELLÍN',
    role: 'Dirección & Medios Alternativos',
    phone: '+57 316 7431805',
    email: 'andresm@cartelurbano.com',
  },
  {
    name: 'DAVID ROA',
    role: 'Producción & Experiencias',
    phone: '+57 318 3728574',
    email: 'davidr@cartelurbano.com',
  },
];
