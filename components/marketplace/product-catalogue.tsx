"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Search, SlidersHorizontal, X } from "lucide-react";
import { AddToCartButton } from "@/components/marketplace/add-to-cart-button";
import { ProductActions, RecommendedProducts } from "@/components/marketplace/customer-tools";
import { ProductVisual } from "@/components/marketplace/product-visual";
import { formatUSD, products } from "@/data/marketplace";

export function ProductCatalogue() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Toutes les catégories");
  const [city, setCity] = useState("Toutes les villes");
  const [sort, setSort] = useState("relevance");
  const [visibleCount, setVisibleCount] = useState(24);
  const categories = [...new Set(products.map((product) => product.category))];
  const cities = [...new Set(products.map((product) => product.city))];
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("fr");
    const matches = products.filter((product) => {
      const searchable = [product.name, product.shop, product.category, product.city, product.description, ...product.details].join(" ").toLocaleLowerCase("fr");
      return (!normalized || searchable.includes(normalized)) &&
        (category === "Toutes les catégories" || product.category === category) &&
        (city === "Toutes les villes" || product.city === city);
    });
    return [...matches].sort((a, b) => sort === "price-asc" ? a.price - b.price : sort === "price-desc" ? b.price - a.price : sort === "name" ? a.name.localeCompare(b.name, "fr") : Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [query, category, city, sort]);
  const suggestions = query.trim() ? products.filter((product) => [product.name, product.shop, product.category, product.city].join(" ").toLocaleLowerCase("fr").includes(query.toLocaleLowerCase("fr"))).slice(0, 3) : [];

  return <>
    <section id="catalogue" className="shell py-20">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div><p className="eyebrow mb-3">La sélection Shop RDC</p><h2 className="section-title">Des pièces à découvrir.</h2><p className="mt-3 text-sm text-[#64717b]">Recherchez, filtrez et comparez les offres disponibles.</p></div>
        <div className="relative w-full max-w-[390px]">
          <label className="flex h-12 items-center gap-3 border border-[#d8d2c7] bg-[#fefdfb] px-3 focus-within:border-[#b89555]"><Search size={17} className="shrink-0 text-[#64717b]"/><input value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === "Escape") setQuery(""); }} placeholder="Produit, vendeur, catégorie, ville…" aria-label="Rechercher dans Shop RDC" className="w-full bg-transparent text-xs outline-none"/>{query && <button onClick={() => setQuery("")} aria-label="Effacer la recherche"><X size={15}/></button>}</label>
          {suggestions.length > 0 && <div className="absolute z-20 mt-1 w-full border border-[#ded9cf] bg-[#fefdfb] p-2 shadow-lg">{suggestions.map((product) => <Link key={product.id} href={`/produit/${product.slug}`} className="flex items-center justify-between gap-3 px-3 py-2 text-xs hover:bg-[#f5f3ee]"><span><strong className="block">{product.name}</strong><small className="text-[#64717b]">{product.shop} · {product.city}</small></span><span className="font-semibold">{formatUSD(product.price)}</span></Link>)}</div>}
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-2 border-y border-[#e6e2d9] py-4">
        <span className="mr-1 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-[#64717b]"><SlidersHorizontal size={13}/> Affiner</span>
        <select aria-label="Filtrer par catégorie" value={category} onChange={(event) => setCategory(event.target.value)} className="h-9 border border-[#ded9cf] bg-transparent px-3 text-[11px]"><option>Toutes les catégories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select>
        <select aria-label="Filtrer par ville" value={city} onChange={(event) => setCity(event.target.value)} className="h-9 border border-[#ded9cf] bg-transparent px-3 text-[11px]"><option>Toutes les villes</option>{cities.map((item) => <option key={item}>{item}</option>)}</select>
        <select aria-label="Trier les produits" value={sort} onChange={(event) => setSort(event.target.value)} className="h-9 border border-[#ded9cf] bg-transparent px-3 text-[11px]"><option value="relevance">Pertinence</option><option value="price-asc">Prix croissant</option><option value="price-desc">Prix décroissant</option><option value="name">Nom A–Z</option></select>
        <span className="ml-auto text-[10px] text-[#64717b]">{filtered.length} article(s) · 20 boutiques</span>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.slice(0, visibleCount).map((product) => <article key={product.id} className="product-card group">
          <div className="relative"><Link href={`/produit/${product.slug}`} className="block overflow-hidden"><div className="h-[260px]"><ProductVisual product={product}/></div></Link><div className="absolute right-3 top-3 bg-[#fefdfb]/95"><ProductActions productId={product.id} compact/></div></div>
          <div className="flex items-start justify-between gap-3 pt-4"><div><Link href={`/boutique/${product.shopSlug}`} className="text-[10px] text-[#64717b] hover:underline">{product.shop} · {product.city}</Link><Link href={`/produit/${product.slug}`} className="mt-1 block text-[13px] font-semibold hover:underline">{product.name}</Link></div><strong className="whitespace-nowrap text-[13px]">{formatUSD(product.price)}</strong></div>
          <div className="mt-4 flex items-center justify-between"><Link href={`/produit/${product.slug}`} className="text-[11px] font-semibold text-[#64717b]">Détails du produit <ArrowUpRight size={13} className="inline"/></Link><AddToCartButton productId={product.id} compact/></div>
        </article>)}
      </div>
      {filtered.length > visibleCount && <div className="mt-10 text-center"><button onClick={() => setVisibleCount((count) => count + 24)} className="btn-secondary">Afficher 24 articles supplémentaires</button><p className="mt-2 text-[10px] text-[#64717b]">{visibleCount} sur {filtered.length} articles affichés</p></div>}
      {filtered.length === 0 && <div className="py-14 text-center"><p className="text-sm font-semibold">Aucun résultat ne correspond à votre recherche.</p><p className="mt-2 text-xs text-[#64717b]">Essayez un autre terme ou réinitialisez les filtres.</p><button onClick={() => { setQuery(""); setCategory("Toutes les catégories"); setCity("Toutes les villes"); setSort("relevance"); setVisibleCount(24); }} className="mt-4 border border-[#ded9cf] px-4 py-2 text-xs font-semibold">Réinitialiser</button></div>}
    </section>
    <RecommendedProducts/>
  </>;
}
