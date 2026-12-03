"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { AddToCartButton } from "@/components/marketplace/add-to-cart-button";
import { ProductVisual } from "@/components/marketplace/product-visual";
import { formatUSD, products } from "@/data/marketplace";

export function ProductCatalogue() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => products.filter((product) =>
    [product.name, product.shop, product.category, product.city].join(" ").toLowerCase().includes(query.toLowerCase())
  ), [query]);

  return (
    <section id="catalogue" className="shell py-20">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div><p className="eyebrow mb-3">La sélection Shop RDC</p><h2 className="section-title">Des pièces à découvrir.</h2><p className="mt-3 text-sm text-[#64717b]">Une sélection de marques et de créateurs congolais.</p></div>
        <label className="flex h-11 w-full max-w-[340px] items-center gap-3 border border-[#d8d2c7] bg-[#fefdfb] px-3"><Search size={16} className="text-[#64717b]"/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher un produit, une boutique…" className="w-full bg-transparent text-xs outline-none"/></label>
      </div>
      <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((product) => <article key={product.id} className="product-card group">
          <Link href={`/produit/${product.slug}`} className="block overflow-hidden"><div className="h-[260px]"><ProductVisual product={product}/></div></Link>
          <div className="flex items-start justify-between gap-3 pt-4"><div><Link href={`/boutique/${product.shopSlug}`} className="text-[10px] text-[#64717b] hover:underline">{product.shop} · {product.city}</Link><Link href={`/produit/${product.slug}`} className="mt-1 block text-[13px] font-semibold hover:underline">{product.name}</Link></div><strong className="whitespace-nowrap text-[13px]">{formatUSD(product.price)}</strong></div>
          <div className="mt-4 flex items-center justify-between"><Link href={`/produit/${product.slug}`} className="text-[11px] font-semibold text-[#64717b]">Détails du produit <ArrowUpRight size={13} className="inline"/></Link><AddToCartButton productId={product.id} compact/></div>
        </article>)}
      </div>
      {filtered.length === 0 && <p className="py-12 text-center text-sm text-[#64717b]">Aucun résultat pour cette recherche.</p>}
    </section>
  );
}
