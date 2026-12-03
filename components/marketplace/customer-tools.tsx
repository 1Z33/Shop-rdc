"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeftRight, Heart, HeartOff, Scale, Sparkles, Trash2 } from "lucide-react";
import { ProductVisual } from "@/components/marketplace/product-visual";
import { formatUSD, products } from "@/data/marketplace";

const FAVORITES_KEY = "shop-rdc-favorites";
const COMPARE_KEY = "shop-rdc-compare";
const RECENT_KEY = "shop-rdc-recently-viewed";
const FAVORITES_EVENT = "shop-rdc-favorites-updated";
const COMPARE_EVENT = "shop-rdc-compare-updated";

function readIds(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(key) ?? "[]");
    return Array.isArray(value) ? value.filter((id): id is string => typeof id === "string") : [];
  } catch { return []; }
}

function writeIds(key: string, ids: string[], eventName: string) {
  window.localStorage.setItem(key, JSON.stringify(ids));
  window.dispatchEvent(new Event(eventName));
}

export function ProductActions({ productId, compact = false }: { productId: string; compact?: boolean }) {
  const [favorite, setFavorite] = useState(false);
  const [compared, setCompared] = useState(false);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    const sync = () => {
      setFavorite(readIds(FAVORITES_KEY).includes(productId));
      setCompared(readIds(COMPARE_KEY).includes(productId));
    };
    sync();
    window.addEventListener(FAVORITES_EVENT, sync);
    window.addEventListener(COMPARE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(FAVORITES_EVENT, sync);
      window.removeEventListener(COMPARE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [productId]);

  const toggleFavorite = () => {
    const current = readIds(FAVORITES_KEY);
    const next = current.includes(productId) ? current.filter((id) => id !== productId) : [...current, productId];
    writeIds(FAVORITES_KEY, next, FAVORITES_EVENT);
    setNotice(next.includes(productId) ? "Ajouté à vos favoris" : "Retiré de vos favoris");
  };
  const toggleCompare = () => {
    const current = readIds(COMPARE_KEY);
    if (!current.includes(productId) && current.length >= 3) {
      setNotice("Trois produits maximum peuvent être comparés.");
      return;
    }
    const next = current.includes(productId) ? current.filter((id) => id !== productId) : [...current, productId];
    writeIds(COMPARE_KEY, next, COMPARE_EVENT);
    setNotice(next.includes(productId) ? "Produit ajouté au comparateur" : "Produit retiré du comparateur");
  };

  return <div className={compact ? "flex items-center gap-1" : "flex flex-wrap items-center gap-2"}>
    <button type="button" onClick={toggleFavorite} aria-pressed={favorite} aria-label={favorite ? "Retirer des favoris" : "Ajouter aux favoris"} title={favorite ? "Retirer des favoris" : "Ajouter aux favoris"} className={compact ? "flex h-9 w-9 items-center justify-center border border-[#ded9cf] text-[#9b7841] hover:bg-[#f5f3ee]" : "inline-flex items-center gap-2 border border-[#ded9cf] px-4 py-3 text-xs font-semibold hover:bg-[#f5f3ee]"}>
      <Heart size={compact ? 15 : 16} fill={favorite ? "currentColor" : "none"}/>{!compact && (favorite ? "Dans vos favoris" : "Ajouter aux favoris")}
    </button>
    <button type="button" onClick={toggleCompare} aria-pressed={compared} title={compared ? "Retirer du comparateur" : "Comparer"} className={compact ? "flex h-9 w-9 items-center justify-center border border-[#ded9cf] text-[#52616b] hover:bg-[#f5f3ee]" : "inline-flex items-center gap-2 border border-[#ded9cf] px-4 py-3 text-xs font-semibold hover:bg-[#f5f3ee]"}>
      <Scale size={compact ? 15 : 16}/>{!compact && (compared ? "Retirer du comparateur" : "Comparer")}
    </button>
    {notice && <span role="status" className="w-full text-[10px] text-[#64717b]">{notice}</span>}
  </div>;
}

export function CustomerToolCounts() {
  const [favorites, setFavorites] = useState(0);
  const [compared, setCompared] = useState(0);
  useEffect(() => {
    const sync = () => { setFavorites(readIds(FAVORITES_KEY).length); setCompared(readIds(COMPARE_KEY).length); };
    sync();
    window.addEventListener(FAVORITES_EVENT, sync);
    window.addEventListener(COMPARE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener(FAVORITES_EVENT, sync); window.removeEventListener(COMPARE_EVENT, sync); window.removeEventListener("storage", sync); };
  }, []);
  return <div className="flex items-center gap-2 text-[10px] text-[#64717b]"><Link href="/favoris" className="hover:text-[#172b3a]">Favoris ({favorites})</Link><span>·</span><Link href="/comparateur" className="hover:text-[#172b3a]">Comparateur ({compared}/3)</Link></div>;
}

export function RecentlyViewedTracker({ productId }: { productId: string }) {
  useEffect(() => {
    const current = readIds(RECENT_KEY).filter((id) => id !== productId);
    window.localStorage.setItem(RECENT_KEY, JSON.stringify([productId, ...current].slice(0, 8)));
  }, [productId]);
  return null;
}

export function RecommendedProducts({ currentProductId }: { currentProductId?: string }) {
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => { setRecent(readIds(RECENT_KEY)); }, []);
  const recommendations = useMemo(() => {
    const anchor = products.find((product) => recent.includes(product.id));
    const category = anchor?.category;
    const filtered = products.filter((product) => product.id !== currentProductId && product.id !== anchor?.id && (!category || product.category === category));
    return (filtered.length ? filtered : products.filter((product) => product.id !== currentProductId)).slice(0, 4);
  }, [currentProductId, recent]);
  return <section className="shell border-t border-[#e6e2d9] py-14">
    <div className="mb-7 flex items-end justify-between gap-4"><div><p className="eyebrow mb-2"><Sparkles size={13} className="mr-1 inline"/> Sélection suggérée</p><h2 className="text-2xl font-semibold tracking-tight">À découvrir également.</h2><p className="mt-2 text-xs text-[#64717b]">Suggestions basées sur les catégories consultées et la sélection disponible.</p></div><Link href="/#catalogue" className="text-xs font-semibold underline underline-offset-4">Tout explorer</Link></div>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{recommendations.map((product) => <article key={product.id} className="product-card"><Link href={`/produit/${product.slug}`} className="block overflow-hidden"><div className="h-[220px]"><ProductVisual product={product}/></div></Link><div className="flex items-start justify-between gap-2 pt-3"><div><Link href={`/produit/${product.slug}`} className="text-xs font-semibold hover:underline">{product.name}</Link><p className="mt-1 text-[10px] text-[#64717b]">{product.shop}</p></div><strong className="text-xs">{formatUSD(product.price)}</strong></div></article>)}</div>
  </section>;
}

export function FavoritesPage() {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => { const sync = () => setIds(readIds(FAVORITES_KEY)); sync(); window.addEventListener(FAVORITES_EVENT, sync); window.addEventListener("storage", sync); return () => { window.removeEventListener(FAVORITES_EVENT, sync); window.removeEventListener("storage", sync); }; }, []);
  const saved = products.filter((product) => ids.includes(product.id));
  return <main className="shell min-h-[65vh] py-12"><Link href="/" className="inline-flex items-center gap-2 text-xs text-[#64717b]"><ArrowLeftLeftIcon/> Continuer la découverte</Link><div className="mt-8 flex items-end justify-between"><div><p className="eyebrow mb-2">Votre sélection</p><h1 className="text-3xl font-semibold">Mes favoris.</h1></div><span className="text-xs text-[#64717b]">{saved.length} élément(s)</span></div>
    {saved.length ? <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{saved.map((product) => <article key={product.id} className="product-card"><Link href={`/produit/${product.slug}`} className="block overflow-hidden"><div className="h-[230px]"><ProductVisual product={product}/></div></Link><div className="flex items-start justify-between gap-2 pt-3"><div><Link href={`/produit/${product.slug}`} className="text-xs font-semibold">{product.name}</Link><p className="mt-1 text-[10px] text-[#64717b]">{product.shop}</p></div><strong className="text-xs">{formatUSD(product.price)}</strong></div><div className="mt-3 flex justify-between"><Link href={`/produit/${product.slug}`} className="text-[11px] underline">Voir le produit</Link><button onClick={() => writeIds(FAVORITES_KEY, ids.filter((id) => id !== product.id), FAVORITES_EVENT)} className="text-[11px] text-[#8a5145]">Retirer</button></div></article>)}</div> : <div className="mt-10 border border-dashed border-[#cfc9bd] px-6 py-16 text-center"><HeartOff size={25} className="mx-auto text-[#b89555]"/><h2 className="mt-4 text-lg font-semibold">Votre liste est encore vide.</h2><p className="mt-2 text-sm text-[#64717b]">Ajoutez des produits à vos favoris pour les retrouver ici.</p><Link href="/#catalogue" className="btn-primary mt-6">Explorer le catalogue</Link></div>}
  </main>;
}

function ArrowLeftLeftIcon() { return <ArrowLeftRight size={14}/>; }

export function ComparePage() {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => { const sync = () => setIds(readIds(COMPARE_KEY)); sync(); window.addEventListener(COMPARE_EVENT, sync); window.addEventListener("storage", sync); return () => { window.removeEventListener(COMPARE_EVENT, sync); window.removeEventListener("storage", sync); }; }, []);
  const selected = products.filter((product) => ids.includes(product.id));
  const rows: { label: string; value: (typeof products)[number] extends infer T ? (product: typeof products[number]) => string : never }[] = [
    { label: "Prix", value: (product) => formatUSD(product.price) },
    { label: "Catégorie", value: (product) => product.category },
    { label: "Vendeur", value: (product) => product.shop },
    { label: "Ville", value: (product) => product.city },
    { label: "Disponibilité", value: (product) => product.stock > 0 ? "Disponible (stock de démonstration)" : "Indisponible" },
    { label: "Description", value: (product) => product.description },
    { label: "Caractéristiques", value: (product) => product.details.join(" · ") },
  ];
  return <main className="shell min-h-[65vh] py-12"><Link href="/#catalogue" className="text-xs text-[#64717b] underline">Continuer la découverte</Link><div className="mt-8"><p className="eyebrow mb-2">Aide au choix</p><h1 className="text-3xl font-semibold">Comparer les produits.</h1><p className="mt-2 text-sm text-[#64717b]">Sélectionnez jusqu'à trois articles pour examiner leurs différences.</p></div>
    {selected.length ? <div className="mt-8 overflow-x-auto border border-[#ded9cf]"><table className="w-full min-w-[620px] border-collapse text-left text-xs"><thead><tr><th className="w-36 bg-[#f5f3ee] p-4 font-semibold">Critère</th>{selected.map((product) => <th key={product.id} className="min-w-[170px] border-l border-[#ded9cf] p-4 align-top"><div className="h-32 overflow-hidden"><ProductVisual product={product}/></div><Link href={`/produit/${product.slug}`} className="mt-3 block font-semibold hover:underline">{product.name}</Link><button onClick={() => writeIds(COMPARE_KEY, ids.filter((id) => id !== product.id), COMPARE_EVENT)} className="mt-3 inline-flex items-center gap-1 text-[10px] text-[#8a5145]"><Trash2 size={12}/> Retirer</button></th>)}</tr></thead><tbody>{rows.map((row) => <tr key={row.label} className="border-t border-[#ded9cf]"><th className="bg-[#f5f3ee] p-4 font-medium">{row.label}</th>{selected.map((product) => <td key={product.id} className="border-l border-[#ded9cf] p-4 leading-5 text-[#52616b]">{row.value(product)}</td>)}</tr>)}</tbody></table></div> : <div className="mt-10 border border-dashed border-[#cfc9bd] px-6 py-16 text-center"><Scale size={25} className="mx-auto text-[#b89555]"/><h2 className="mt-4 text-lg font-semibold">Aucun produit à comparer.</h2><p className="mt-2 text-sm text-[#64717b]">Utilisez le bouton « Comparer » sur les fiches produits ou dans le catalogue.</p><Link href="/#catalogue" className="btn-primary mt-6">Choisir des produits</Link></div>}
  </main>;
}
