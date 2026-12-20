import type { SectorContent } from "./types";

export const servicios: SectorContent = {
  path: "/sectores/servicios-y-soporte",
  icon: "ticket",
  summary: "Convierte solicitudes de servicio en tickets con prioridad, responsable y fecha de respuesta.",
  seo: {
    title: "Software de tickets y soporte por WhatsApp — Binah Colombia",
    description:
      "Gestiona solicitudes de servicio y soporte por WhatsApp. Asigna tickets, controla tiempos de respuesta y coordina tareas y visitas técnicas con Binah.",
  },
  demoMessage: "Hola, quiero ver cómo usar Binah para gestionar tickets, tiempos de respuesta y visitas técnicas.",
  hero: {
    crumb: "Servicios y soporte",
    eyebrow: "Atención al cliente · Colombia",
    title: "Software de tickets para",
    accent: "servicios y soporte.",
    lead: "El cliente reporta una falla por WhatsApp. Tu equipo abre un ticket, asigna a quien lo va a resolver y puede decirle al cliente cuándo recibirá la próxima respuesta.",
  },
  example: {
    contact: "Andrea Silva",
    messages: [
      "La impresora de la sede centro dejó de funcionar. ¿Pueden revisarla hoy?",
      "Claro, Andrea. Abrí el caso 318. ¿La pantalla muestra algún error?",
      "Dice que hay un atasco, pero ya revisamos el papel.",
      "Voy a coordinar la visita con el técnico. Te confirmo el horario antes de las 11.",
    ],
    title: "Ticket #318",
    status: "Técnico asignado",
    fields: [
      ["Prioridad", "Alta"],
      ["Responsable", "David Gil"],
      ["Próxima respuesta", "Hoy · 11 a. m."],
    ],
    next: "Confirmar la visita a la sede centro",
  },
  features: {
    label: "Mesa de ayuda",
    title: "Qué necesita saber",
    soft: "quien recibe el caso.",
    lead: "Si el cliente vuelve a escribir durante el cambio de turno, el siguiente asesor necesita saber qué se probó, qué se prometió y cuánto tiempo queda.",
    items: [
      {
        icon: { icon: "history" },
        title: "Historial por cliente",
        body: "Revisa los mensajes, las acciones anteriores y el pedido relacionado antes de pedir más información.",
      },
      {
        icon: { icon: "user" },
        title: "Asignación y prioridades",
        body: "Identifica quién responde por cada solicitud y separa una falla que detiene la operación de una consulta de rutina.",
      },
      {
        icon: { icon: "clock" },
        title: "Tiempos de respuesta y SLA",
        body: "Define el plazo de atención según tu acuerdo de servicio. Revisa qué casos están cerca de vencer para priorizar el siguiente turno.",
      },
    ],
  },
  highlight: {
    label: "Atención por WhatsApp",
    title: "Qué resolver en el chat y qué escalar.",
    lead: "Una misma bandeja recibe preguntas frecuentes y problemas que necesitan trabajo en campo. El equipo decide cómo atender cada solicitud.",
    cards: [
      {
        kicker: "Autoservicio",
        name: "Una pregunta recurrente",
        body: "El agente de soporte puede usar las instrucciones que tu equipo mantiene en la base de conocimiento. Si la respuesta requiere revisar un equipo, deriva la conversación a una persona.",
        visual: {
          type: "chat",
          in: "¿Dónde veo el número de serie?",
          out: "Busca la etiqueta junto al cable de corriente. Empieza por SN.",
          result: "Guía de identificación",
        },
        points: [],
      },
      {
        kicker: "Servicio técnico",
        name: "Una intervención en la sede",
        body: "El responsable del ticket coordina el horario con el cliente. El técnico recibe una tarea con el detalle de la falla y registra el resultado de la revisión.",
        visual: {
          type: "rows",
          title: "Caso 318 · Visita",
          rows: [
            { label: "Revisar reporte", value: "Hecho", tone: "green" },
            { label: "Confirmar horario", value: "En curso", tone: "purple" },
            { label: "Probar impresión", value: "Pendiente", tone: "amber" },
          ],
        },
        points: [],
      },
    ],
  },
  flow: {
    label: "Paso a paso",
    title: "Cómo cerrar una solicitud de servicio.",
    lead: "En el caso de la impresora, agendar al técnico es solo el comienzo. El cierre llega cuando la sede puede volver a imprimir.",
    steps: [
      {
        title: "Abre el ticket",
        body: "Registra la sede afectada, el equipo y las comprobaciones que ya hizo el cliente.",
        modules: ["soporte"],
      },
      {
        title: "Acuerda el plazo",
        body: "Asigna la prioridad y el responsable. Dile al cliente a qué hora recibirá una actualización.",
        modules: ["soporte", "crm"],
      },
      {
        title: "Coordina la visita",
        body: "Reserva el turno del técnico y deja una tarea para revisar el atasco y hacer una prueba de impresión.",
        modules: ["operaciones", "tareas"],
      },
      {
        title: "Verifica y cierra",
        body: "Confirma con la sede que la impresora funciona. Documenta la solución y marca el ticket como resuelto.",
        modules: ["soporte"],
      },
    ],
  },
  solutions: {
    title: "Respuestas para consultas frecuentes.",
    lead: "Prepara las guías que usa el agente y define en qué casos debe intervenir una persona.",
    slugs: ["agente-ia-soporte-clientes-whatsapp", "base-conocimiento-agente-ia-soporte"],
  },
  faqLead: "Cómo repartir el trabajo entre la mesa de ayuda y el equipo que presta el servicio.",
  faqs: [
    {
      q: "¿Cuándo conviene abrir un ticket desde WhatsApp?",
      a: "Cuando la respuesta queda pendiente, interviene otra persona o hay un compromiso de tiempo. El ticket permite seguir el caso aunque el cliente deje de escribir o cambie el asesor.",
    },
    {
      q: "¿Qué diferencia hay entre un ticket y una tarea?",
      a: "El ticket reúne la solicitud y su estado frente al cliente. Las tareas distribuyen el trabajo interno. Por ejemplo, una garantía puede requerir verificar una factura, recoger el producto y autorizar un cambio.",
    },
    {
      q: "¿Qué es un SLA en soporte al cliente?",
      a: "Es un acuerdo de nivel de servicio que define compromisos de atención. Si ofreces una primera respuesta en dos horas, usa ese plazo para ordenar la cola y detectar los casos que necesitan atención inmediata.",
    },
    {
      q: "¿Cómo identifico las fallas que se repiten?",
      a: "Clasifica los tickets por motivo y revisa los reportes de atención. Si se repite un problema, puedes crear una guía para el equipo o actualizar las instrucciones del agente de soporte.",
    },
  ],
  cta: {
    eyebrow: "Binah para servicios y soporte",
    heading: "Sigamos un caso de tu mesa de ayuda.",
    lead: "Elige una solicitud frecuente. Te mostramos cómo asignarla, coordinar el trabajo interno y avisarle al cliente cuando quede resuelta.",
  },
};
