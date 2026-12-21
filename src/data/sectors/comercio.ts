import type { SectorContent } from "./types";

export const comercio: SectorContent = {
  path: "/sectores/comercio-y-mayoristas",
  icon: "store",
  cardAlt: "Una encargada de bodega escanea la guía de un paquete de Coordinadora.",
  heroLocation: "Puerto de Barranquilla",
  heroFocus: "18%",
  summary: "Coordina ventas al por mayor y al detal con el inventario disponible en cada bodega.",
  seo: {
    title: "Software para comercios y mayoristas en Colombia — Binah",
    description:
      "Cotiza pedidos, reserva inventario por bodega y prepara despachos. Conecta ventas mayoristas y al detal con pagos y facturación electrónica DIAN.",
  },
  demoMessage: "Hola, quiero una demo de Binah para cotizar pedidos y manejar inventario y despachos.",
  hero: {
    crumb: "Comercio y mayoristas",
    eyebrow: "Ventas · Colombia",
    title: "Software para comercios",
    accent: "y mayoristas.",
    lead: "Antes de prometer una entrega, consulta cuántas unidades quedan en bodega. Arma la cotización, confirma el pedido y sigue el despacho hasta que lo reciba tu cliente.",
  },
  example: {
    contact: "Felipe Peña",
    url: "app.binah.co/ventas/pedidos",
    label: "Venta mayorista",
    activity: [
      { icon: "receipt", title: "Cotización aprobada", detail: "60 termos de 750 ml para la tienda de Cartagena." },
      {
        icon: "warehouse",
        title: "Reserva en Barranquilla",
        detail: "40 negros y 20 verdes separados para este pedido.",
      },
      { icon: "link", title: "Enlace de pago enviado", detail: "Felipe recibió el cobro en su correo de compras." },
    ],
    title: "Pedido #4821",
    status: "Inventario reservado",
    fields: [
      ["Bodega", "Barranquilla"],
      ["Unidades", "60"],
      ["Destino", "Cartagena"],
    ],
    next: "Verificar el pago antes de despachar",
  },
  features: {
    label: "Venta mayorista",
    title: "¿Cuántas unidades",
    soft: "puedes entregar hoy?",
    lead: "Cuando el mostrador y la tienda en línea comparten mercancía, importa distinguir las unidades que ves en el estante de las que ya están comprometidas.",
    items: [
      {
        icon: { icon: "barcode" },
        title: "Catálogo por referencia",
        body: "Distingue color, talla o presentación con un SKU por variante. La bodega recibe la referencia exacta que cotizó el asesor.",
      },
      {
        icon: { icon: "warehouse" },
        title: "Inventario por bodega",
        body: "Revisa existencias y reservas en cada ubicación para decidir desde dónde puedes atender el pedido completo.",
      },
      {
        icon: { icon: "truck" },
        title: "Despachos y devoluciones",
        body: "Prepara la guía y revisa el estado del envío. Si el cliente devuelve una referencia, identifica la venta y la factura que debes ajustar.",
      },
    ],
  },
  highlight: {
    label: "Canales de venta",
    title: "La misma referencia se vende de dos maneras.",
    lead: "Una tienda pide mercancía para surtir su local y un comprador pide una sola unidad. Ambos pedidos salen de la misma bodega.",
    cards: [
      {
        kicker: "Al por mayor",
        name: "Un pedido para surtir la tienda",
        body: "Prepara la cotización con el detalle de cada color. Cuando el comprador la acepte, confirma las cantidades y reserva la mercancía antes de enviarla a preparación.",
        visual: {
          type: "rows",
          title: "Pedido #4821",
          rows: [
            { label: "Termo negro", value: "40 uds.", tone: "purple" },
            { label: "Termo verde", value: "20 uds.", tone: "purple" },
            { label: "Total reservado", value: "60 uds.", tone: "green" },
          ],
        },
        points: [],
      },
      {
        kicker: "Al detal",
        name: "Una compra desde el celular",
        body: "El asesor revisa las unidades que quedan libres después de la reserva mayorista. Puede ofrecer otro color o consultar una segunda bodega antes de cobrar.",
        visual: {
          type: "chat",
          in: "¿Puedo recoger un termo negro hoy?",
          out: "En esta sede quedan verdes. Tengo uno negro en la sede norte.",
          result: "Disponibilidad consultada",
        },
        points: [],
      },
    ],
  },
  flow: {
    label: "Paso a paso",
    title: "Del pedido mayorista a la entrega.",
    lead: "Así puedes preparar las 60 unidades para Cartagena y responder al comprador cuando pregunte por su envío.",
    steps: [
      {
        title: "Confirma el pedido",
        body: "Revisa con el comprador las referencias, las cantidades, el precio acordado y la dirección de entrega.",
        modules: ["crm", "retail"],
      },
      {
        title: "Cobra y factura",
        body: "Envía el enlace de pago y verifica el recaudo. Emite la factura electrónica con los datos del comprador.",
        modules: ["invoice", "facturacion"],
      },
      {
        title: "Prepara la salida",
        body: "Separa las unidades según la lista de empaque. Genera la guía con la transportadora configurada.",
        modules: ["retail"],
      },
      {
        title: "Revisa la entrega",
        body: "Consulta el estado de la guía. Si falta una caja, abre un caso vinculado al pedido para resolver la novedad.",
        modules: ["soporte"],
      },
    ],
  },
  solutions: {
    title: "Herramientas para ventas y bodega.",
    lead: "Profundiza en el manejo de existencias, la preparación de pedidos y el envío con transportadoras colombianas.",
    slugs: [
      "inventario-conectado-ventas-whatsapp-tienda-online",
      "picking-packing-ecommerce-colombia",
      "software-despachos-transportadoras-colombia",
    ],
  },
  faqLead: "Lo que conviene definir cuando vendes por varios canales desde una o más bodegas.",
  faqs: [
    {
      q: "¿Cómo manejo ventas por unidad y por caja?",
      a: "Define cómo identificas cada presentación y en qué unidad llevas el inventario. Si cotizas cinco cajas de doce y controlas el saldo por unidad, registra las 60 unidades que debe separar la bodega.",
    },
    {
      q: "¿Puedo vender por WhatsApp y por mi tienda online?",
      a: "Sí. Con la integración de Shopify o WooCommerce, los pedidos de la tienda llegan a Binah. Tu equipo puede revisar el inventario y las reservas al atender las ventas por chat.",
    },
    {
      q: "¿Cómo evito ofrecer mercancía que ya prometí a otro cliente?",
      a: "Revisa el saldo disponible de la variante en la bodega de salida. Al confirmar el pedido, reserva las cantidades acordadas para que los demás asesores vean qué pueden seguir vendiendo.",
    },
    {
      q: "¿Qué necesita bodega para despachar con una transportadora?",
      a: "Necesita el pedido confirmado, el destino, los datos del destinatario y las medidas y el peso del paquete. Con la transportadora configurada puede generar la guía y consultar las novedades del envío.",
    },
  ],
  cta: {
    eyebrow: "Binah para mayoristas",
    heading: "Probemos con un pedido de tu catálogo.",
    lead: "En la demo revisamos una referencia en dos bodegas, armamos la venta y seguimos el pedido hasta la guía de despacho.",
  },
};
