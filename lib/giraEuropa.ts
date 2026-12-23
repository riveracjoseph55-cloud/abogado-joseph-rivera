export const ANCLA_GIRA = "gira-europa-central";
export const ANCLA_LEMAN = "lago-leman";
export const RUTA_GIRA = "/images/atestados/gira-europa-2026";

export type Fuente = { entidad: string; titulo: string; url: string };
export type Foto = { src: string; alt: string; lugar: string; posicion: string };
export type Video = {
  ciudad: string;
  titulo: string;
  src: string;
  poster: string;
  posicion?: string;
  subtitulos?: string;
  fechaPublicacion?: string;
};
export type Destino = {
  pais: string;
  ciudad: string;
  resumen: string;
  recorrido: string;
  medida: string;
  ventaja: string;
  reflexion: string;
  fuentes: Fuente[];
  fotos: Foto[];
};

// La primera imagen de cada ciudad es su portada. El resto sigue el orden del álbum.
function album(carpeta: string, lugar: string) {
  return (archivo: string, alt: string, posicion = "50% 50%"): Foto => ({
    src: `${RUTA_GIRA}/${carpeta}/${archivo}.webp`, alt, lugar, posicion,
  });
}

const varsovia = album("polonia/varsovia", "Varsovia, Polonia");
const cracovia = album("polonia/cracovia", "Cracovia, Polonia");
const budapest = album("hungria/budapest", "Budapest, Hungría");
const bratislava = album("eslovaquia/bratislava", "Bratislava, Eslovaquia");
const viena = album("austria/viena", "Viena, Austria");
const praga = album("republica-checa/praga", "Praga, República Checa");

export const FOTOS_LEMAN = [
  album("leman/suiza", "Montreux, Suiza")("orilla", "Joseph Rivera Cheves junto al lago Lemán con las montañas al fondo", "50% 35%"),
  album("leman/suiza", "Vevey, Suiza")("vevey", "Joseph en el paseo de Vevey junto a la estatua de Charles Chaplin", "50% 23%"),
  album("leman/suiza", "Lausana, Suiza")("lausana", "Joseph frente al letrero de Lausana en la orilla del lago"),
  album("leman/francia", "Ribera francesa del Lemán")("fachada", "Joseph delante de un edificio de piedra con dos torres durante el recorrido por el Lemán", "50% 17%"),
  album("leman/francia", "Thonon-les-Bains, Francia")("puerto", "Joseph en un mirador con vistas al puerto de Thonon-les-Bains", "50% 28%"),
];

export const FOTOS_VARSOVIA = [
  varsovia("palacio", "Joseph Rivera Cheves con abrigo café frente al Palacio de la Cultura y la Ciencia de Varsovia", "50% 12%"),
  varsovia("noche", "Joseph frente a una fachada institucional iluminada de Varsovia", "50% 45%"),
  varsovia("mirador", "Vista nocturna de Varsovia desde un mirador con Joseph en primer plano", "50% 18%"),
  varsovia("avion", "Joseph junto a un avión en una exposición al aire libre en Varsovia"),
  varsovia("helicopteros", "Helicópteros en exhibición durante el recorrido por Varsovia"),
];

export const FOTOS_POLONIA = [
  cracovia("plaza", "Joseph en la Plaza del Mercado de Cracovia con la basílica de Santa María al fondo", "50% 44%"),
  cracovia("tranvia", "Calle de Cracovia con una iglesia de dos torres al atardecer", "50% 47%"),
  cracovia("wawel", "Joseph ante las murallas de Wawel en Cracovia por la noche", "50% 23%"),
  cracovia("cartel", "Joseph observa un cartel del Museo de Cracovia sobre la Farmacia del Águila", "50% 29%"),
  cracovia("iglesia", "Joseph en una plaza de Cracovia iluminada de noche", "50% 29%"),
  ...FOTOS_VARSOVIA,
];

export const FUENTES_POLONIA: Fuente[] = [
  {
    entidad: "Ministerio de Justicia de Polonia",
    titulo: "Protección inmediata frente a la violencia doméstica y alcance de las órdenes de 14 días",
    url: "https://www.gov.pl/web/sprawiedliwosc/natychmiastowa-ochrona-przed-przemoca2",
  },
  {
    entidad: "Municipalidad de Cracovia",
    titulo: "Refuerzo de las patrullas en el centro de Cracovia durante el verano de 2026",
    url: "https://krakow.pl/burmistrz_nocny_i_komisja_zrownowazonej_gospodarki_nocy/350305%2C2016%2Ckomunikat%2Cmniej_wykroczen_w_centrum_krakowa__podsumowanie_sezonu_letniego_2026_.html",
  },
];

export const CAPITALES: Destino[] = [
  {
    pais: "Hungría",
    ciudad: "Budapest",
    resumen: "Vigilancia y seguridad en el transporte público y sus paradas.",
    recorrido: "A orillas del Danubio, frente al Parlamento húngaro, Joseph reflexiona en su video sobre la presencia policial, la investigación de los delitos y la protección de las víctimas. El transporte público ofrece un ejemplo concreto de cómo se organiza la asistencia.",
    medida: "El Centro de Transporte de Budapest (BKK) coordina personal de seguridad a bordo y en las paradas. Una central recibe los avisos las 24 horas y moviliza a la unidad que pueda llegar antes.",
    ventaja: "El pasajero puede acudir al personal cercano o pedir al conductor que transmita el aviso, incluso si el vehículo ya dejó la parada.",
    reflexion: "En Costa Rica se podría evaluar un protocolo común para operadores de autobús y policías. Una prueba en rutas nocturnas permitiría medir cuánto tarda en llegar la ayuda desde el primer aviso.",
    fuentes: [{
      entidad: "Centro de Transporte de Budapest (BKK)",
      titulo: "Coordinación de la seguridad y la asistencia a pasajeros",
      url: "https://bkk.hu/en/news/2025/01/new-organisation-to-be-responsible-for-increased-sense-of-security-and-social-assistance-to-passengers.13747/",
    }],
    fotos: [
      budapest("parlamento", "Joseph a orillas del Danubio con el Parlamento húngaro iluminado al fondo", "50% 45%"),
      budapest("colina", "Joseph junto a un monumento de Budapest al atardecer", "50% 35%"),
    ],
  },
  {
    pais: "Eslovaquia",
    ciudad: "Bratislava",
    resumen: "Prevención del delito y programas de la policía municipal contra el acoso escolar.",
    recorrido: "Joseph recorrió el centro histórico de Bratislava y los alrededores del castillo. En esta capital, el análisis se centró en la prevención de la violencia entre estudiantes.",
    medida: "La Policía Municipal de Bratislava ofrece a los centros educativos charlas sobre acoso escolar, seguridad en las redes sociales y prevención de adicciones.",
    ventaja: "El aula permite abordar con los estudiantes una situación concreta, como la difusión de mensajes intimidatorios, y explicar a quién pueden acudir.",
    reflexion: "Una opción para Costa Rica sería acompañar los talleres con una vía confidencial de consulta y definir quién dará seguimiento a cada aviso dentro del centro educativo.",
    fuentes: [{
      entidad: "Policía Municipal de Bratislava",
      titulo: "Actividades preventivas en centros educativos",
      url: "https://msp.bratislava.sk/23037/preventivne-aktivity-v-skolach-a-v-centrach-seniorov",
    }],
    fotos: [
      bratislava("castillo", "Joseph con el castillo de Bratislava sobre la colina", "50% 28%"),
      bratislava("teatro", "Joseph ante el edificio histórico del Teatro Nacional Eslovaco", "50% 13%"),
      bratislava("cumil", "Joseph junto a la escultura de Čumil en una calle del centro histórico", "50% 59%"),
    ],
  },
  {
    pais: "Austria",
    ciudad: "Viena",
    resumen: "Atención especializada a mujeres víctimas de violencia las 24 horas.",
    recorrido: "En Viena, Joseph recorrió los alrededores del Parlamento austriaco y la catedral de San Esteban. El foco de esta etapa es el acceso a la ayuda especializada. ¿Qué opciones tiene una mujer que necesita orientación de madrugada o durante un día festivo?",
    medida: "La ciudad mantiene una línea de atención las 24 horas para mujeres y adolescentes a partir de los 14 años que sufren o han sufrido violencia física, sexual o psicológica.",
    ventaja: "En una crisis, el equipo puede acompañar a la persona al hospital, a la policía o al tribunal. La orientación inicial puede continuar durante esos trámites.",
    reflexion: "En Costa Rica convendría examinar qué ocurre después de la primera llamada, quién coordina el acompañamiento y cómo se garantiza la continuidad de la atención fuera del horario habitual.",
    fuentes: [{
      entidad: "Municipalidad de Viena",
      titulo: "Línea de atención de emergencia para mujeres y servicios de acompañamiento",
      url: "https://www.wien.gv.at/en/living-together/women-emergency-helpline",
    }],
    fotos: [
      viena("parlamento", "Joseph Rivera Cheves frente al Parlamento de Austria en Viena", "50% 5%"),
      viena("calle", "Joseph junto a las vías del tranvía en una avenida de Viena", "50% 34%"),
      viena("pasaje", "Joseph sobre un pasaje entre fachadas históricas en Viena", "50% 40%"),
      viena("catedral", "Joseph ante la catedral de San Esteban en Viena", "50% 0%"),
      viena("fachada", "Joseph junto a una fachada de columnas en el centro de Viena", "50% 8%"),
    ],
  },
  {
    pais: "República Checa",
    ciudad: "Praga",
    resumen: "Videovigilancia en espacios públicos, prevención del delito y atención de emergencias.",
    recorrido: "El recorrido de Joseph por Praga incluyó el centro histórico y el río Moldava. En calles y plazas concurridas, la videovigilancia plantea una cuestión jurídica sobre quién puede consultar las imágenes y con qué propósito.",
    medida: "El plan municipal de prevención del delito 2024–2028 describe una red de cámaras en espacios públicos. Entre sus usuarios autorizados figuran la policía, los bomberos y los servicios médicos de emergencia.",
    ventaja: "Ante una emergencia, la información visual puede ayudar a situar el incidente y orientar a los equipos que se desplazan al lugar.",
    reflexion: "Para Costa Rica, una pregunta clave es cómo evaluar el tiempo de respuesta y proteger la privacidad. Un programa piloto podría registrar cada consulta de imágenes y limitar su conservación a un plazo justificado.",
    fuentes: [{
      entidad: "Municipalidad de Praga",
      titulo: "Plan de prevención del delito 2024–2028. Sistema municipal de cámaras, págs. 122–123",
      url: "https://www.praha.eu/documents/d/praha/koncepce-prevence-kriminality-hl-m-prahy-na-leta-2024-az-2028#page=122",
    }],
    fotos: [
      praga("puente", "Joseph en el puente de Carlos con el río Moldava al fondo", "50% 37%"),
      praga("reloj", "Joseph junto al reloj astronómico de la Plaza de la Ciudad Vieja", "50% 14%"),
      praga("catedral", "Joseph ante la fachada de la catedral de San Vito", "50% 22%"),
      praga("calle", "Joseph junto a la Casa Danzante al atardecer en Praga", "50% 25%"),
      praga("libros", "Joseph entre estanterías de libros durante su recorrido por Praga"),
    ],
  },
];

// El primer video abre el reportaje. Cada panel filtra la lista por ciudad.
export const VIDEOS_GIRA: Video[] = [
  {
    ciudad: "Budapest",
    titulo: "Seguridad en Hungría y lecciones para Costa Rica",
    src: "/videos/atestados/gira-europa-2026/budapest.mp4",
    poster: `${RUTA_GIRA}/posters/budapest.webp`,
    posicion: "50% 18%",
  },
];
