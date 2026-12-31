import { useSyncExternalStore } from "react";
import { type Cart, cartSchema, MOST_OF_ONE } from "./cartSchema";

const KEY = "socis-cart";
const EMPTY = "{}";

const listeners = new Set<() => void>();

function parseCart(text: string): Cart {
  try {
    return cartSchema.parse(JSON.parse(text));
  } catch {
    return {};
  }
}

/** Some browsers don't let sites save anything, so the cart also lives here. */
let memory = EMPTY;

function read(): string {
  try {
    return localStorage.getItem(KEY) ?? EMPTY;
  } catch {
    return memory;
  }
}

function write(cart: Cart): void {
  memory = JSON.stringify(cart);

  try {
    localStorage.setItem(KEY, memory);
  } catch {
    // It still works until you close the page
  }

  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener("storage", listener);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function useCart(): Cart {
  const text = useSyncExternalStore(subscribe, read, () => EMPTY);

  return parseCart(text);
}

export function countItems(cart: Cart): number {
  return Object.values(cart).reduce((sum, count) => sum + count, 0);
}

export function setCount(id: string, count: number): void {
  const cart = parseCart(read());

  if (count < 1) {
    delete cart[id];
  } else {
    cart[id] = Math.min(count, MOST_OF_ONE);
  }

  write(cart);
}

export function addToCart(id: string): void {
  const cart = parseCart(read());

  setCount(id, (cart[id] ?? 0) + 1);
}

export function clearCart(): void {
  write({});
}
