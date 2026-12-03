"use client";

import Link from "next/link";
import { Heart, Scale, ShoppingBag, Store } from "lucide-react";
import { useEffect, useState } from "react";
import { readCart } from "@/lib/cart";
import { CustomerToolCounts } from "@/components/marketplace/customer-tools";

export function SiteHeader() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const refresh = () => setCount(readCart().reduce((sum, line) => sum + line.quantity, 0));
    refresh();
    window.addEventListener("shop-rdc-cart-updated", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("shop-rdc-cart-updated", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  return (
    <header className="shell flex min-h-[78px] items-center justify-between gap-4 border-b border-[#ded9cf] py-3">
      <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Shop RDC, accueil">
        <span className="flex h-10 w-10 items-center justify-center bg-[#172b3a] text-sm font-semibold text-white">S.</span>
        <span><strong className="block text-[17px]">SHOP RDC</strong><small className="block text-[9px] tracking-[.2em] text-[#64717b]">LE MARCHÉ CONGOLAIS</small></span>
      </Link>
      <nav className="hidden items-center gap-7 text-xs font-medium text-[#52616b] md:flex">
        <Link href="/#catalogue">Découvrir</Link><Link href="/#boutiques">Boutiques</Link><Link href="/#vendeurs">Vendre sur Shop RDC</Link>
      </nav>
      <div className="flex items-center gap-2">
        <div className="hidden lg:block"><CustomerToolCounts/></div>
        <Link href="/favoris" className="flex h-10 items-center justify-center border border-[#ded9cf] px-3 text-xs hover:bg-[#f5f3ee]" aria-label="Mes favoris"><Heart size={16}/><span className="ml-2 hidden xl:inline">Favoris</span></Link>
        <Link href="/comparateur" className="flex h-10 items-center justify-center border border-[#ded9cf] px-3 text-xs hover:bg-[#f5f3ee]" aria-label="Comparateur"><Scale size={16}/><span className="ml-2 hidden xl:inline">Comparer</span></Link>
        <Link href="/panier" className="flex h-10 items-center gap-2 border border-[#ded9cf] px-3 text-xs" aria-label={`Panier, ${count} article(s)`}>
          <ShoppingBag size={16}/><span className="hidden sm:inline">Panier</span><span className="rounded-full bg-[#b89555] px-2 py-1 text-[10px] text-white">{count}</span>
        </Link>
        <Link href="/#vendeurs" className="btn-primary hidden sm:inline-flex"><Store size={14}/> Ouvrir une boutique</Link>
      </div>
    </header>
  );
}
