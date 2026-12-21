import type { SectorContent } from "./types";

export const inmobiliarias: SectorContent = {
  path: "/sectores/inmobiliarias",
  icon: "building",
  cardAlt: "Una asesora presenta la maqueta de un edificio en una oficina con el logo de Inurbanas.",
  heroLocation: "El Poblado, Medellín",
  heroFocus: "75%",
  summary: "Sigue cada consulta por inmueble, desde la primera pregunta hasta la visita con el asesor.",
  seo: {
    title: "CRM inmobiliario para arriendos y ventas en Colombia — Binah",
    description:
      "Organiza interesados, inmuebles y visitas en un CRM inmobiliario. Asigna cada oportunidad a un asesor y retoma las consultas por chat o teléfono.",
  },
  demoMessage: "Hola, quiero ver cómo gestionar interesados, inmuebles y visitas en una demo de Binah.",
  hero: {
    crumb: "Inmobiliarias",
    eyebrow: "Inmuebles · Colombia",
    title: "CRM inmobiliario para",
    accent: "convertir consultas en visitas.",
    lead: "Una persona puede preguntar por tres apartamentos en el mismo chat. En Binah ves qué le interesó de cada uno, quién la atiende y para cuándo quedó la visita.",
  },
  example: {
    contact: "Laura Díaz",
    channel: "whatsapp",
    messages: [
      "¿Sigue disponible el apartamento 804 de Alto Prado?",
      "Sí, Laura. Es el de dos habitaciones con balcón. ¿Quieres conocerlo el sábado?",
      "¿Puede ser a las diez?",
      "Listo, te espera Camilo el sábado a las 10 a. m. en la portería.",
    ],
    title: "Alto Prado · Apto. 804",
    status: "Visita confirmada",
    fields: [
      ["Operación", "Arriendo"],
      ["Asesor", "Camilo Rojas"],
      ["Visita", "Sábado · 10 a. m."],
    ],
    next: "Llamar a Laura después del recorrido",
  },
  features: {
    label: "Gestión comercial",
    title: "Un contacto puede tener",
    soft: "varias oportunidades.",
    lead: "Si Laura descarta un apartamento por el precio y quiere visitar otro, registra las dos decisiones por separado. La conversación sigue en su ficha.",
    items: [
      {
        icon: { icon: "building" },
        title: "Inventario de inmuebles",
        body: "Consulta la ficha, el código, el precio y las características de la propiedad antes de responderle al interesado.",
      },
      {
        icon: { icon: "kanban" },
        title: "Oportunidades por inmueble",
        body: "Vincula el inmueble a la oportunidad. Asigna un asesor y usa etapas como contacto inicial, visita y negociación.",
      },
      {
        icon: { icon: "calendar" },
        title: "Visitas y seguimiento",
        body: "Acuerda una hora en la agenda y deja una tarea para que el asesor pregunte qué le pareció el inmueble.",
      },
    ],
  },
  highlight: {
    label: "Casos de uso",
    title: "Dos consultas, dos formas de atender.",
    lead: "Algunos interesados envían un código. Otros apenas tienen claro el barrio y el presupuesto. El asesor puede comenzar con la información que recibe.",
    cards: [
      {
        kicker: "Arriendos",
        name: "Cuando ya eligió el inmueble",
        body: "Busca la referencia en el inventario, revisa la disponibilidad y responde la pregunta puntual. Si quiere conocerlo, acuerda la visita desde esa conversación.",
        visual: {
          type: "chat",
          in: "Me interesa el 804. ¿Tiene parqueadero?",
          out: "Sí, tiene uno cubierto. ¿Te muestro el apartamento?",
          result: "Inmueble vinculado",
        },
        points: [],
      },
      {
        kicker: "Venta de vivienda",
        name: "Cuando compara opciones",
        body: "Anota el presupuesto y las características que necesita. Consulta las fichas de los proyectos y abre una oportunidad para cada alternativa que quiera evaluar.",
        visual: {
          type: "rows",
          title: "Búsqueda de vivienda",
          rows: [
            { label: "Presupuesto", value: "$420 millones", tone: "purple" },
            { label: "Habitaciones", value: "3" },
            { label: "Zona", value: "Riomar", tone: "blue" },
          ],
        },
        points: [],
      },
    ],
  },
  flow: {
    label: "Paso a paso",
    title: "Cómo retomar una visita pendiente.",
    lead: "Al terminar el día, revisa las oportunidades de cada asesor. Distingue a quien espera una fecha de quien ya hizo el recorrido y necesita una llamada.",
    steps: [
      {
        title: "Ubica la consulta",
        body: "Abre el chat del interesado y verifica el código del inmueble antes de ofrecer una fecha.",
        modules: ["crm"],
      },
      {
        title: "Revisa la etapa",
        body: "Comprueba si el asesor ya contactó a la persona y qué horario le propuso.",
        modules: ["crm"],
      },
      {
        title: "Confirma la visita",
        body: "Reserva el espacio con el asesor y comparte la hora y el punto de encuentro.",
        modules: ["operaciones"],
      },
      {
        title: "Registra la decisión",
        body: "Después del recorrido, anota el resultado y programa el envío de documentos o una segunda visita.",
        modules: ["tareas"],
      },
    ],
  },
  solutions: {
    title: "Canales para tu equipo inmobiliario.",
    lead: "Atiende por escrito y retoma por teléfono las conversaciones que necesitan una explicación más larga.",
    slugs: ["crm-whatsapp-instagram-colombia", "llamadas-celulares-colombia-crm"],
  },
  faqLead: "Cómo organizar las consultas de arriendo y venta cuando trabajan varios asesores.",
  faqs: [
    {
      q: "¿Qué diferencia hay entre un contacto y una oportunidad inmobiliaria?",
      a: "El contacto es la persona. La oportunidad representa una gestión comercial concreta. Si una persona quiere arrendar un local y comprar un apartamento, el equipo puede trabajar cada proceso con una etapa y un responsable distintos.",
    },
    {
      q: "¿Qué hago si el interesado escribe sin el código del inmueble?",
      a: "Empieza por el tipo de operación, la zona y el presupuesto. Cuando identifiques la propiedad en el catálogo, vincúlala a la oportunidad para que el siguiente asesor sepa cuál mostrar.",
    },
    {
      q: "¿Puedo organizar el seguimiento por asesor?",
      a: "Sí. Filtra las oportunidades por responsable y revisa en qué etapa está cada una. Si una visita queda pendiente, asigna una tarea con fecha para volver a llamar.",
    },
    {
      q: "¿Cómo registro que el cliente descartó una propiedad?",
      a: "Cierra la oportunidad correspondiente y deja constancia del motivo. Las demás opciones que está evaluando el mismo contacto pueden seguir abiertas.",
    },
  ],
  cta: {
    eyebrow: "Binah para inmobiliarias",
    heading: "Veamos cómo agendarías la próxima visita.",
    lead: "Elige un inmueble de tu portafolio. En la demo seguimos una consulta hasta que el asesor confirma el recorrido y registra el resultado.",
  },
};
