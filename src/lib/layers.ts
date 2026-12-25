import type { Skill } from "@/types";

/**
 * The three sheets of the stack, top to bottom. Each one stands for a group of
 * skills and has one colour, set in globals.css.
 */
export type LayerId = "frontend" | "backend" | "tools";

export const layers: LayerId[] = ["frontend", "backend", "tools"];

export const isLayer = (category: Skill["category"]): category is LayerId =>
  (layers as string[]).includes(category);

export const layerColor = (layer: LayerId) => `var(--layer-${layer})`;
