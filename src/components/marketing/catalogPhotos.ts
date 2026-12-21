import type { ImageMetadata } from "astro";
import type { ModuleId } from "../binah/modules";
import type { SectorContent } from "../../data/sectors/types";

const images = import.meta.glob<ImageMetadata>("/src/assets/{modulos,sectores}/*.jpg", {
  eager: true,
  import: "default",
});

function photos(path: SectorContent["path"] | `/modulos/${ModuleId}`) {
  const card = images[`/src/assets${path}.jpg`];
  const hero = images[`/src/assets${path}-hero.jpg`];
  if (!card || !hero) throw new Error(`Missing card or hero photo for ${path}`);
  return { card, hero };
}

export function getSectorPhotos({ path, cardAlt, heroFocus, heroLocation }: SectorContent) {
  return { ...photos(path), cardAlt, heroFocus, location: heroLocation };
}

const moduleImages: Record<ModuleId, { cardAlt: string; heroFocus: string; location: string }> = {
  crm: {
    location: "El Poblado, Medellín",
    cardAlt: "Una asesora conversa por teléfono mientras consulta su portátil.",
    heroFocus: "83%",
  },
  soporte: {
    location: "Buenavista, Barranquilla",
    cardAlt: "Un agente con diadema atiende una llamada de soporte.",
    heroFocus: "24%",
  },
  retail: {
    location: "Zona T, Bogotá",
    cardAlt: "Una vendedora de ropa entrega la compra a su cliente.",
    heroFocus: "78%",
  },
  facturacion: {
    location: "Plaza de los Coches, Cartagena",
    cardAlt: "Factura electrónica con el logo de la DIAN en un portátil.",
    heroFocus: "82%",
  },
  contabilidad: {
    location: "Calle 72, Bogotá",
    cardAlt: "Un contador coteja los documentos de compra con sus cálculos.",
    heroFocus: "76%",
  },
  chat: {
    location: "San Antonio, Cali",
    cardAlt: "Un diseñador graba una nota de voz para su equipo.",
    heroFocus: "22%",
  },
  operaciones: {
    location: "Bahía de Cartagena",
    cardAlt: "Una técnica revisa en su tableta el servicio de aire acondicionado.",
    heroFocus: "22%",
  },
  tareas: {
    location: "Alto Prado, Barranquilla",
    cardAlt: "Una arquitecta organiza las tareas del proyecto en un tablero.",
    heroFocus: "22%",
  },
  invoice: {
    location: "Provenza, Medellín",
    cardAlt: "Un cliente escanea el código de Nequi para pagar en una cafetería.",
    heroFocus: "82%",
  },
  reportes: {
    location: "Monserrate, Bogotá",
    cardAlt: "Dos colegas revisan las gráficas de un informe de ventas.",
    heroFocus: "77%",
  },
};

export function getModulePhotos(id: ModuleId) {
  return { ...photos(`/modulos/${id}`), ...moduleImages[id] };
}
