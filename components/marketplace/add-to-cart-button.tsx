"use client";

import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { addToCart } from "@/lib/cart";

export function AddToCartButton({ productId, quantity = 1, compact = false }: { productId: string; quantity?: number; compact?: boolean }) {
  const [added, setAdded] = useState(false);
  return (
    <button
      type="button"
      onClick={() => { addToCart(productId, quantity); setAdded(true); window.setTimeout(() => setAdded(false), 1400); }}
      className={compact ? "flex h-10 w-10 items-center justify-center bg-[#172b3a] text-white transition-colors hover:bg-[#b89555]" : "btn-primary"}
      aria-label={compact ? "Ajouter au panier" : undefined}
    >
      {added ? <Check size={16}/> : <ShoppingBag size={16}/>}
      {!compact && (added ? "Ajouté au panier" : "Ajouter au panier")}
    </button>
  );
}
