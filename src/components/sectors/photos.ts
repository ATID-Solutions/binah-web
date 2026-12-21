import type { ImageMetadata } from "astro";
import type { SectorContent } from "../../data/sectors/types";

const photos = import.meta.glob<ImageMetadata>("/src/assets/sectores/*.jpg", { eager: true, import: "default" });

export function getSectorPhotos(path: SectorContent["path"]) {
  const card = photos[`/src/assets${path}.jpg`];
  const hero = photos[`/src/assets${path}-hero.jpg`];
  if (!card || !hero) throw new Error(`Missing card or hero photo for ${path}`);
  return { card, hero };
}
