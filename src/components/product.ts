export interface Product {
  /** The id of its price in Stripe. */
  id: string;
  name: string;
  description: string | null;
  image: string | null;
  cents: number;
  currency: string;
}

const CENTS = 100;

/** "$45", or "$4.50" when it isn't round. */
export function formatPrice(cents: number, currency = "cad"): string {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: cents % CENTS === 0 ? 0 : 2,
  }).format(cents / CENTS);
}
