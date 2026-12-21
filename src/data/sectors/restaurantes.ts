import type { SectorContent } from "./types";

export const restaurantes: SectorContent = {
  path: "/sectores/restaurantes",
  icon: "dining",
  cardAlt: "Una chef termina de emplatar una ensalada en la cocina del restaurante.",
  heroLocation: "Gran Malecón, Barranquilla",
  heroFocus: "84%",
  summary: "Publica tu menú digital, recibe pedidos a domicilio y coordina las reservas del salón.",
  seo: {
    title: "Menú digital y domicilios para restaurantes en Colombia — Binah",
    description:
      "Publica la carta de tu restaurante, recibe pedidos y calcula la tarifa del domicilio por sede. Organiza pagos y reservas en Colombia con Binah.",
  },
  demoMessage: "Hola, quiero una demo del menú digital, los domicilios y las reservas para mi restaurante.",
  hero: {
    crumb: "Restaurantes",
    eyebrow: "Domicilios · Colombia",
    title: "Menú digital y domicilios",
    accent: "para restaurantes.",
    lead: "Tu cliente elige los platos en la carta y te envía el pedido. Tu equipo revisa la dirección, suma el domicilio y confirma el total antes de pasar el pedido a cocina.",
  },
  example: {
    contact: "Daniel Soto",
    channel: "whatsapp",
    messages: [
      "Hola, quiero dos bowls de pollo y dos limonadas a domicilio.",
      "¡Hola, Daniel! ¿Me compartes tu ubicación para calcular el envío?",
      "Ya te la envié. Estoy en Villa Santos.",
      "Sí llegamos. Son $56.000 de comida y $6.000 de domicilio. ¿Te envío el enlace de pago?",
    ],
    title: "Domicilio #126",
    status: "Dentro de cobertura",
    fields: [
      ["Sede", "Calle 98"],
      ["Domicilio", "$6.000"],
      ["Total", "$62.000"],
    ],
    next: "Confirmar el pedido con Daniel",
  },
  features: {
    label: "Venta directa",
    title: "Tu carta, lista para compartir.",
    lead: "Si cambia el precio del almuerzo, actualiza el producto en Binah. La próxima persona que abra el menú verá el nuevo valor en el mismo enlace.",
    items: [
      {
        icon: { icon: "dining" },
        title: "Menú digital por categorías",
        body: "Organiza entradas, platos fuertes, bebidas y postres con sus fotos y precios en pesos colombianos.",
      },
      {
        icon: { icon: "cart" },
        title: "Pedidos desde la carta",
        body: "El cliente abre la carta desde Instagram o el enlace de tu negocio, selecciona los platos y envía la lista por WhatsApp.",
      },
      {
        icon: { icon: "pin" },
        title: "Cobertura y tarifa por sede",
        body: "Define rangos de distancia y tarifas desde cada punto de salida. Valida la ubicación antes de ofrecer una entrega.",
      },
    ],
  },
  highlight: {
    label: "Atención en el restaurante",
    title: "Hay quien pide para la casa y quien reserva para seis.",
    lead: "Desde el mismo canal, el equipo puede tomar un domicilio o consultar la agenda para coordinar una mesa.",
    cards: [
      {
        kicker: "Domicilios",
        name: "Cuánto cuesta llegar hasta allá",
        body: "Con la entrega local configurada, consulta la cobertura y el valor estimado del envío. Si la dirección queda por fuera, ofrece recoger el pedido en el local.",
        visual: {
          type: "rows",
          title: "Entrega local",
          rows: [
            { label: "Sede de salida", value: "Calle 98", tone: "purple" },
            { label: "Cobertura", value: "Disponible", tone: "green" },
            { label: "Tarifa", value: "$6.000" },
          ],
        },
        points: [],
      },
      {
        kicker: "Reservas",
        name: "Una mesa para el sábado",
        body: "Pregunta la hora y el número de personas. Revisa la disponibilidad del espacio en la agenda y guarda la reserva con el nombre y el contacto de quien la solicita.",
        visual: {
          type: "chat",
          in: "¿Tienen mesa para seis el sábado a las 8?",
          out: "Sí, hay espacio en la terraza. ¿A nombre de quién la dejo?",
          result: "Disponibilidad revisada",
        },
        points: [],
      },
    ],
  },
  flow: {
    label: "Paso a paso",
    title: "Cómo tomar un domicilio en hora pico.",
    lead: "Antes de empezar a preparar los platos, deja claros el pedido, la dirección, el total y la forma de pago.",
    steps: [
      {
        title: "Revisa la selección",
        body: "Lee los platos y cantidades que llegaron desde el menú. Aclara los cambios que pidió el cliente.",
        modules: ["crm"],
      },
      {
        title: "Valida la ubicación",
        body: "Comprueba si la sede cubre la dirección y comunica la tarifa y el tiempo estimado de entrega.",
        modules: ["retail"],
      },
      {
        title: "Confirma el total",
        body: "Suma el domicilio y confirma el medio de pago. Si va a pagar en línea, envía el enlace por el chat.",
        modules: ["invoice"],
      },
      {
        title: "Avisa cuando salga",
        body: "Actualiza el pedido al entregarlo al domiciliario y comparte la novedad con el cliente.",
        modules: ["retail", "crm"],
      },
    ],
  },
  solutions: {
    title: "Cobros y reservas por chat.",
    lead: "Conoce cómo cobrar un domicilio en línea y qué puedes configurar para atender solicitudes de reserva.",
    slugs: ["links-de-pago-whatsapp-colombia", "agente-ia-reservas-citas-whatsapp"],
  },
  faqLead: "Cómo publicar el menú y coordinar el servicio de tu restaurante.",
  faqs: [
    {
      q: "¿Necesito una página web propia para tener un menú digital?",
      a: "No. Puedes publicar el catálogo de Binah con el diseño de restaurante y compartir su enlace en WhatsApp o en el perfil de Instagram del negocio.",
    },
    {
      q: "¿El pedido queda confirmado al enviarlo desde la carta?",
      a: "El mensaje del cliente indica qué quiere pedir. Tu equipo revisa la disponibilidad de los platos y las condiciones de entrega antes de confirmar la venta.",
    },
    {
      q: "¿Puedo cobrar distintos valores de domicilio según la distancia?",
      a: "Sí. Configura la ubicación de la sede y los rangos de cobertura con sus tarifas. El radio se calcula desde el punto de salida. Para estimar el tiempo de entrega también conviene considerar el tráfico y la carga de cocina.",
    },
    {
      q: "¿Cómo gestiono una reserva para un grupo?",
      a: "Configura en la agenda los espacios que aceptan reservas. Acuerda la hora y el tamaño del grupo por chat, comprueba la capacidad con el equipo del salón y registra la reserva en el espacio elegido.",
    },
  ],
  cta: {
    eyebrow: "Binah para restaurantes",
    heading: "Haz un pedido de prueba con tu carta.",
    lead: "Elige un plato y una dirección de entrega. Te mostramos cómo recibe tu equipo la selección y cómo confirmar el valor del domicilio.",
  },
};
