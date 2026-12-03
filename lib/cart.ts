"use client";

export type CartLine = { productId: string; quantity: number };
const CART_KEY = "shop-rdc-cart";

export function readCart(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(CART_KEY) ?? "[]");
    return Array.isArray(value) ? value.filter((line): line is CartLine =>
      typeof line?.productId === "string" && Number.isInteger(line?.quantity) && line.quantity > 0
    ) : [];
  } catch {
    return [];
  }
}

export function writeCart(lines: CartLine[]) {
  window.localStorage.setItem(CART_KEY, JSON.stringify(lines));
  window.dispatchEvent(new Event("shop-rdc-cart-updated"));
}

export function addToCart(productId: string, quantity = 1) {
  const lines = readCart();
  const existing = lines.find((line) => line.productId === productId);
  if (existing) existing.quantity += quantity;
  else lines.push({ productId, quantity });
  writeCart(lines);
}

export function updateCartQuantity(productId: string, quantity: number) {
  const lines = readCart()
    .map((line) => line.productId === productId ? { ...line, quantity } : line)
    .filter((line) => line.quantity > 0);
  writeCart(lines);
}

export function removeFromCart(productId: string) {
  writeCart(readCart().filter((line) => line.productId !== productId));
}
