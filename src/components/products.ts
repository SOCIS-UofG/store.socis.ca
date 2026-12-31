export interface Product {
  id: string;
  name: string;
}

/** What the store shows. The name also picks the drawing, in src/ui/Goods.tsx. */
export const PRODUCTS: Product[] = [
  { id: "hoodie", name: "The hoodie" },
  { id: "tee", name: "The white tee" },
  { id: "other-tee", name: "The other tee" },
  { id: "white-hoodie", name: "The white hoodie" },
  { id: "tote", name: "The tote" },
  { id: "sticker", name: "The sticker" },
];
