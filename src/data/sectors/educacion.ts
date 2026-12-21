import type { SectorContent } from "./types";

export const educacion: SectorContent = {
  path: "/sectores/educacion-y-membresias",
  icon: "graduation",
  cardAlt: "Dos estudiantes con el uniforme del Marymount de Barranquilla estudian juntos en clase.",
  heroLocation: "Puerto Colombia, Atlántico",
  heroFocus: "92%",
  summary: "Acompaña a cada interesado desde el formulario de inscripción hasta la renovación de su membresía.",
  seo: {
    title: "CRM para academias, inscripciones y membresías — Binah",
    description:
      "Gestiona admisiones, matrículas y renovaciones en Colombia. Conecta formularios, clases de prueba, seguimiento de aspirantes y pagos en el CRM de Binah.",
  },
  demoMessage: "Hola, quiero conocer Binah para organizar inscripciones, pagos y renovaciones en mi academia.",
  hero: {
    crumb: "Educación y membresías",
    eyebrow: "Admisiones · Colombia",
    title: "CRM para academias",
    accent: "y programas de membresía.",
    lead: "Quien pregunta por un curso puede tardar semanas en inscribirse. Guarda el programa que le interesa, agenda una clase de prueba y retoma la conversación cuando se abra el grupo que busca.",
  },
  example: {
    contact: "Paula Vélez",
    url: "app.binah.co/crm/oportunidades",
    label: "Proceso de admisión",
    activity: [
      {
        icon: "checklist",
        title: "Formulario recibido",
        detail: "Paula busca un curso de inglés para principiantes los sábados.",
      },
      {
        icon: "user",
        title: "Contacto con admisiones",
        detail: "Carolina llamó a Paula para contarle cómo funciona el curso.",
      },
      {
        icon: "calendar",
        title: "Asistencia confirmada",
        detail: "La clase de prueba quedó reservada para este sábado.",
      },
    ],
    title: "Inglés · Nivel A1",
    status: "Clase de prueba agendada",
    fields: [
      ["Modalidad", "Presencial"],
      ["Horario", "Sábado · 9 a. m."],
      ["Asesora", "Carolina Pérez"],
    ],
    next: "Consultar si Paula quiere inscribirse",
  },
  features: {
    label: "Admisiones",
    title: "Qué curso busca y cuándo puede asistir.",
    lead: "Una persona quiere comenzar esta semana. Otra solo puede estudiar los sábados. Con esos datos a la vista, el asesor puede ofrecer una opción que les sirva.",
    items: [
      {
        icon: { icon: "checklist" },
        title: "Formularios de inscripción",
        body: "Publica un formulario con preguntas sobre programa, nivel y horario. Configura la captura del teléfono para vincular la respuesta al contacto.",
      },
      {
        icon: { icon: "kanban" },
        title: "Seguimiento de aspirantes",
        body: "Crea una oportunidad por programa y distingue quién pidió información, quién asistió a una prueba y quién está por pagar.",
      },
      {
        icon: { icon: "repeat" },
        title: "Pagos y renovaciones",
        body: "Consulta el estado del cobro y asigna una tarea con fecha para contactar al miembro antes de que termine su periodo.",
      },
    ],
  },
  highlight: {
    label: "Casos de uso",
    title: "La primera matrícula y la siguiente renovación.",
    lead: "El equipo de admisiones necesita saber quién está listo para empezar. Quien gestiona las membresías necesita saber a quién le toca renovar.",
    cards: [
      {
        kicker: "Academias",
        name: "Del formulario a la clase de prueba",
        body: "Revisa las respuestas del aspirante y propón una sesión que encaje con su disponibilidad. Si decide continuar, envía el enlace para pagar la matrícula.",
        visual: {
          type: "rows",
          title: "Solicitud de ingreso",
          rows: [
            { label: "Programa", value: "Inglés A1", tone: "purple" },
            { label: "Jornada", value: "Sábado" },
            { label: "Clase de prueba", value: "Agendada", tone: "green" },
          ],
        },
        points: [],
      },
      {
        kicker: "Membresías",
        name: "Antes del próximo vencimiento",
        body: "Consulta los pagos del periodo y revisa las tareas de renovación. Contacta a quienes autorizaron el seguimiento y registra si desean continuar, cambiar de plan o retirarse.",
        visual: {
          type: "chat",
          in: "Quiero seguir otro mes, pero en la tarde.",
          out: "Hay un grupo a las 4 p. m. ¿Quieres renovar con ese horario?",
          result: "Cambio de horario solicitado",
        },
        points: [],
      },
    ],
  },
  flow: {
    label: "Paso a paso",
    title: "Cómo organizar una nueva convocatoria.",
    lead: "Antes de abrir un grupo, define qué datos necesita el asesor y qué significa que una matrícula esté confirmada.",
    steps: [
      {
        title: "Recibe solicitudes",
        body: "Comparte el enlace del formulario. Revisa las respuestas por programa y disponibilidad.",
        modules: ["crm"],
      },
      {
        title: "Asigna un asesor",
        body: "Abre la oportunidad y deja una tarea para aclarar dudas sobre el curso con cada aspirante.",
        modules: ["crm", "tareas"],
      },
      {
        title: "Agenda la prueba",
        body: "Acuerda la sesión con el aspirante y reserva el horario del docente en la agenda.",
        modules: ["operaciones"],
      },
      {
        title: "Confirma la matrícula",
        body: "Verifica el pago, actualiza la etapa de la oportunidad y deja programado el contacto para el siguiente periodo.",
        modules: ["invoice", "tareas"],
      },
    ],
  },
  solutions: {
    title: "Del interés al pago de la matrícula.",
    lead: "Revisa cómo enviar enlaces de pago y retomar el contacto con miembros que aceptaron recibir novedades.",
    slugs: ["links-de-pago-whatsapp-colombia", "remarketing-clientes-antiguos-whatsapp-colombia"],
  },
  faqLead: "Cómo organizar admisiones y renovaciones en academias, clubes y programas de formación.",
  faqs: [
    {
      q: "¿Puedo recibir solicitudes sin tener una página web?",
      a: "Sí. Publica el formulario en Binah y comparte el enlace por WhatsApp, correo o redes sociales. El equipo de admisiones puede consultar las respuestas desde el CRM.",
    },
    {
      q: "¿Qué hago si un aspirante pregunta por dos programas?",
      a: "Mantén una ficha de contacto y abre una oportunidad por cada programa. Así puedes confirmar la matrícula en uno y dejar el otro pendiente para el próximo periodo.",
    },
    {
      q: "¿Cómo distingo una solicitud de una matrícula pagada?",
      a: "Define etapas separadas para solicitud, clase de prueba y pago pendiente. Cuando el equipo verifique el recaudo, puede actualizar la oportunidad a matrícula confirmada.",
    },
    {
      q: "¿Binah permite hacer seguimiento a membresías mensuales?",
      a: "Sí. Puedes consultar los cobros por cliente y programar tareas para revisar las renovaciones. Si ofreces pagos periódicos, consulta con el equipo la configuración de cobros recurrentes para tu medio de pago.",
    },
  ],
  cta: {
    eyebrow: "Binah para educación",
    heading: "Preparemos tu próxima convocatoria.",
    lead: "En la demo seguimos una inscripción a tu programa, desde las preguntas del formulario hasta el pago y la tarea de renovación.",
  },
};
