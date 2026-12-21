import type { SectorContent } from "./types";

export const salud: SectorContent = {
  path: "/sectores/salud-y-belleza",
  icon: "calendar",
  cardAlt: "Una esteticista aplica un tratamiento facial a una clienta.",
  heroLocation: "Provenza, Medellín",
  heroFocus: "82%",
  summary: "Coordina las citas de cada profesional con la disponibilidad de las salas y los equipos.",
  seo: {
    title: "Agenda de citas para salud y belleza en Colombia — Binah",
    description:
      "Gestiona citas en consultorios, centros de estética y salones de belleza. Coordina profesionales, cabinas y reservas por Instagram y WhatsApp.",
  },
  demoMessage: "Hola, quiero conocer la agenda de Binah para coordinar citas, profesionales y espacios.",
  hero: {
    crumb: "Salud, belleza y citas",
    eyebrow: "Agenda · Colombia",
    title: "Agenda de citas para",
    accent: "salud y belleza.",
    lead: "Una hora libre en el calendario de la profesional sirve de poco si la cabina está ocupada. Revisa ambos horarios en Binah antes de confirmar la cita.",
  },
  example: {
    contact: "María Vega",
    channel: "instagram",
    messages: [
      "¿Tienen espacio para una limpieza facial el viernes en la tarde?",
      "María, tengo una hora libre con Sofía a las 3 o a las 5 p. m.",
      "A las cinco me queda bien.",
      "¡Listo! Te esperamos el viernes a las 5 p. m. en la sede norte.",
    ],
    title: "Limpieza facial",
    status: "Cita confirmada",
    fields: [
      ["Hora", "Viernes · 5 p. m."],
      ["Profesional", "Sofía Ruiz"],
      ["Espacio", "Cabina 2 · Sede norte"],
    ],
    next: "Enviar el recordatorio de la cita",
  },
  features: {
    label: "Agenda de servicios",
    title: "Qué revisar antes de ofrecer una hora.",
    lead: "En un consultorio, un centro de estética o una peluquería, cada servicio usa una combinación distinta de tiempo, personas y recursos.",
    items: [
      {
        icon: { icon: "clock" },
        title: "Duración del servicio",
        body: "Configura el tiempo de cada cita. Una valoración de 20 minutos y una sesión de una hora requieren espacios distintos en la agenda.",
      },
      {
        icon: { icon: "users" },
        title: "Horarios por profesional",
        body: "Consulta quién presta el servicio y cuándo está disponible. Si el cliente quiere repetir con alguien, revisa sus próximos turnos.",
      },
      {
        icon: { icon: "calendar" },
        title: "Salas, cabinas y equipos",
        body: "Asocia los recursos necesarios a la reserva para que recepción vea cuándo están ocupados y cuándo puede volver a ofrecerlos.",
      },
    ],
  },
  highlight: {
    label: "Cambios de agenda",
    title: "La cita cambia después de reservar.",
    lead: "El equipo de recepción puede gestionar el cambio por chat. Con el agente de reservas activo, también puedes atender solicitudes fuera del horario de la sede.",
    cards: [
      {
        kicker: "Recordatorios",
        name: "Quién viene mañana",
        body: "Revisa las citas del día siguiente y envía un recordatorio con la hora y la sede. Así puedes concentrar las llamadas en las personas que faltan por confirmar.",
        visual: {
          type: "rows",
          title: "Viernes · Sede norte",
          rows: [
            { label: "2 p. m. · Valoración", value: "Confirmada", tone: "green" },
            { label: "3 p. m. · Sesión", value: "Pendiente", tone: "amber" },
            { label: "5 p. m. · Facial", value: "Confirmada", tone: "green" },
          ],
        },
        points: [],
      },
      {
        agent: "reservas",
        kicker: "Reprogramaciones",
        name: "Otra hora con la misma profesional",
        body: "El cliente pide mover su cita. El agente consulta los horarios disponibles para el servicio habilitado y actualiza la reserva cuando el cliente elige una opción.",
        visual: {
          type: "chat",
          in: "¿Me puedes pasar para el sábado con Sofía?",
          out: "Tiene espacio a las 11 a. m. ¿Te reservo esa hora?",
          result: "Horario disponible",
        },
        points: [],
      },
    ],
  },
  flow: {
    label: "Paso a paso",
    title: "Cómo organizar la próxima sesión.",
    lead: "Cuando una persona quiere volver en un mes, deja el seguimiento acordado antes de que termine la conversación.",
    steps: [
      {
        title: "Identifica al cliente",
        body: "Abre su ficha y revisa con quién reservó la última vez y a qué sede asistió.",
        modules: ["crm"],
      },
      {
        title: "Busca un espacio",
        body: "Elige el servicio y consulta opciones que coincidan con el horario de la profesional y la cabina.",
        modules: ["operaciones"],
      },
      {
        title: "Confirma por chat",
        body: "Comparte el día, la hora y la dirección. Registra la reserva cuando el cliente acepte.",
        modules: ["crm", "operaciones"],
      },
      {
        title: "Retoma el contacto",
        body: "Si todavía no sabe qué día puede volver, deja una tarea con la fecha en que pidió que lo contactaran.",
        modules: ["tareas"],
      },
    ],
  },
  solutions: {
    title: "Reservas y atención al cliente.",
    lead: "Explora el trabajo del agente de reservas y las herramientas del equipo de recepción.",
    slugs: ["agente-ia-reservas-citas-whatsapp", "crm-negocios-servicios-agenda-whatsapp"],
  },
  faqLead: "Dudas de consultorios, centros de estética y salones que comparten personal y espacios.",
  faqs: [
    {
      q: "¿Puedo empezar con una agenda manejada por recepción?",
      a: "Sí. Tu equipo puede crear las citas, asignar profesionales y mover reservas. Si después activas el agente, decides qué servicios podrá agendar por chat.",
    },
    {
      q: "¿Qué pasa si dos profesionales usan el mismo equipo?",
      a: "Configura el equipo como recurso compartido y asígnalo a las citas que lo necesitan. Antes de confirmar otra reserva, comprueba que el equipo esté libre durante toda la sesión.",
    },
    {
      q: "¿Cómo evito que una reprogramación ocupe dos horarios?",
      a: "Busca la cita vigente y cambia su fecha y hora. Verifica la disponibilidad de los recursos en el nuevo horario y envía una confirmación actualizada al cliente.",
    },
    {
      q: "¿La ficha de contacto reemplaza la historia clínica?",
      a: "No. Esta solución cubre la coordinación administrativa de citas y la comunicación con el cliente. Conserva la información clínica en el sistema que utiliza tu institución para ese fin.",
    },
  ],
  cta: {
    eyebrow: "Binah para salud y belleza",
    heading: "Veamos un día en tu agenda.",
    lead: "Cuéntanos cuánto dura un servicio y qué recursos necesita. En la demo reservamos una cita y la cambiamos de hora contigo.",
  },
};
