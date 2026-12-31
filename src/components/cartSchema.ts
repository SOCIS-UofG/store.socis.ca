import { z } from "zod";

export const MOST_OF_ONE = 10;

/** How many of each price. */
export const cartSchema = z.record(
  z.string(),
  z.number().int().min(1).max(MOST_OF_ONE),
);

export type Cart = z.infer<typeof cartSchema>;
