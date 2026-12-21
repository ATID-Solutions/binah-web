import type { IconName } from "../../components/modules/icons";
import type { ModuleContent } from "../../components/modules/types";

type ExamplePanel =
  | { channel: "whatsapp" | "instagram"; messages: [string, string, string, string] }
  | {
      url: string;
      label: string;
      activity: Array<{ icon: IconName; title: string; detail: string }>;
    };

// Sectors use the same layout as modules, but span several modules and
// curate their own related solutions instead of inheriting a module's list.
export interface SectorContent extends Omit<ModuleContent, "id" | "path" | "solutions"> {
  path: `/sectores/${string}`;
  icon: IconName;
  cardAlt: string;
  heroLocation: string;
  /** Horizontal focus of the background when cropped on narrow screens. */
  heroFocus?: `${number}%`;
  summary: string;
  faqLead: string;
  solutions: Required<ModuleContent["solutions"]>;
  example: ExamplePanel & {
    contact: string;
    title: string;
    status: string;
    fields: Array<[label: string, value: string]>;
    next: string;
  };
}
