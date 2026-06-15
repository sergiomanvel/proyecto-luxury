/**
 * Copy centralizado de la demo. Pensado para pulirse fácil con el cliente.
 * Marca ficticia: ninguna alianza, premio o proveedor real.
 */

export const brand = {
  name: "Materia & Luz",
  short: "M&L",
  claim: "Interiorismo sensorial para espacios que se viven con calma.",
  intro:
    "Diseñamos interiores donde la luz, los materiales y la proporción trabajan juntos para crear ambientes elegantes, funcionales y memorables.",
};

export const nav = [
  { label: "Concepto", href: "#concepto" },
  { label: "Showroom 3D", href: "#showroom" },
  { label: "Iluminación", href: "#iluminacion" },
  { label: "Proceso", href: "#proceso" },
  { label: "Contacto", href: "#contacto" },
] as const;

export const cta = {
  primary: { label: "Solicitar propuesta", href: "#contacto" },
  showroom: { label: "Explorar showroom 3D", href: "#showroom" },
};

export const hero = {
  eyebrow: "Estudio de interiorismo e iluminación",
  title: "El espacio empieza donde llega la luz.",
  // Titular editorial: parte normal + palabra en cursiva (misma familia)
  titleLead: "El espacio empieza donde llega la",
  titleEmphasis: "luz.",
  subtitle:
    "Proyectos donde la materia, la proporción y la luz se piensan juntas. Una atmósfera serena, precisa y duradera.",
  trust: [
    {
      title: "Interiorismo premium",
      note: "Materiales nobles y detalle medido.",
    },
    {
      title: "Iluminación escénica",
      note: "Luz indirecta, de acento y de ambiente.",
    },
    {
      title: "Visualización 3D",
      note: "El proyecto se recorre antes de existir.",
    },
  ],
};

export const showroom = {
  eyebrow: "Showroom 3D",
  title: "Un ambiente que se recorre antes de existir.",
  intro:
    "Una escena conceptual que muestra el lenguaje del estudio: proporción, materia y, sobre todo, luz. Cambia la atmósfera y descubre los puntos de interés.",
  a11y: "Escena 3D interactiva de un ambiente conceptual con un volumen de asiento, una mesa auxiliar, una lámpara y paneles con luz indirecta. Permite girar la cámara y alternar entre tres atmósferas de iluminación.",
  notes:
    "Arrastra para girar · Rueda o pellizca para acercar · Toca un punto para descubrir",
  loadTitle: "Showroom 3D",
  loadSubtitle: "Preparando la escena…",
  errorTitle: "Vista 3D no disponible",
  errorSubtitle:
    "Tu navegador o dispositivo no puede mostrar la escena interactiva. El proyecto se presentaría igualmente en una sesión guiada.",
};

export const concepto = {
  eyebrow: "Concepto",
  title: "Espacio, luz y materia, pensados a la vez.",
  lead: "Un interior funciona cuando nada sobra. Trabajamos la proporción, la luz y los materiales como un solo gesto, hasta que el ambiente se sostiene por sí mismo.",
  pillars: [
    {
      title: "Proporción",
      note: "La medida del espacio antes que el objeto. El vacío también compone.",
    },
    {
      title: "Luz",
      note: "Define qué se mira y cómo se siente. Es estructura, no adorno.",
    },
    {
      title: "Materia",
      note: "Materiales nobles que envejecen bien y se reconocen al tacto.",
    },
  ],
};

export const iluminacion = {
  eyebrow: "Iluminación",
  title: "La luz como primer material del proyecto.",
  intro:
    "Pensamos la luz por capas. Cada una cumple una función y, juntas, construyen la atmósfera.",
  cards: [
    {
      title: "Luz indirecta",
      note: "Baña las superficies y suaviza el contraste. Da volumen sin deslumbrar.",
    },
    {
      title: "Luz de acento",
      note: "Dirige la mirada hacia lo que importa: una textura, una pieza, un recorrido.",
    },
    {
      title: "Temperatura de color",
      note: "Del cálido íntimo al neutro preciso. La hora del día dentro del espacio.",
    },
    {
      title: "Confort visual",
      note: "Sin reflejos molestos ni sombras duras. La vista descansa, el ambiente acompaña.",
    },
  ],
};

export const proceso = {
  eyebrow: "Proceso",
  title: "Del brief a la presentación, con método.",
  steps: [
    {
      title: "Brief",
      note: "Escuchamos el espacio, el uso y la intención.",
    },
    {
      title: "Concepto",
      note: "Una idea rectora: proporción, luz y materiales.",
    },
    {
      title: "Modelado 3D",
      note: "El ambiente toma forma y se puede recorrer.",
    },
    {
      title: "Propuesta lumínica",
      note: "Capas de luz, temperatura y escenas según el momento.",
    },
    {
      title: "Presentación",
      note: "El proyecto se muestra como se vivirá, sin sorpresas.",
    },
  ],
};

export const contacto = {
  eyebrow: "Contacto",
  title: "Cuéntanos el espacio. Te proponemos una atmósfera.",
  intro: "Una primera conversación para entender el proyecto. Sin compromiso.",
  aside: {
    lead: "Cuéntanos el espacio, el uso y la intención. Te respondemos con una primera lectura del proyecto y una propuesta de atmósfera.",
    items: [
      { label: "Escríbenos", value: "hola@materiayluz.studio" },
      { label: "Respuesta", value: "En 48 h laborables" },
      { label: "Alcance", value: "Vivienda, hostelería y retail" },
    ],
  },
  projectTypes: [
    "Vivienda",
    "Hostelería / Restauración",
    "Retail / Showroom",
    "Espacio de trabajo",
    "Otro",
  ],
  submitLabel: "Solicitar valoración",
  success:
    "Gracias. Esto es una demostración: el formulario aún no envía datos. En la versión final, tu solicitud llegaría directamente al estudio.",
};

export const footer = {
  tagline: brand.claim,
  email: "hola@materiayluz.studio",
  availability: "Proyectos en España y en remoto",
  disciplines: ["Interiorismo", "Diseño lumínico", "Visualización 3D"],
  note: "Proyecto conceptual de demostración. Materia & Luz es una marca ficticia creada para ilustrar una propuesta de showroom 3D.",
};
