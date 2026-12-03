"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { SiteHeader } from "@/components/marketplace/site-header";
import { ProductVisual } from "@/components/marketplace/product-visual";
import { formatUSD, products } from "@/data/marketplace";
import { readCart, removeFromCart, updateCartQuantity, type CartLine } from "@/lib/cart";

export default function CartPage() {
  const [lines, setLines] = useState<CartLine[]>([]);
  useEffect(() => {
    const refresh = () => setLines(readCart());
    refresh();
    window.addEventListener("shop-rdc-cart-updated", refresh);
    return () => window.removeEventListener("shop-rdc-cart-updated", refresh);
  }, []);
  const items = useMemo(() => lines.flatMap((line) => {
    const product = products.find((item) => item.id === line.productId);
    return product ? [{ ...line, product }] : [];
  }), [lines]);
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <main className="min-h-screen">
      <div className="bg-[#172b3a] px-4 py-2 text-center text-[10px] tracking-[.13em] text-white/80">VOTRE SÉLECTION SHOP RDC</div>
      <SiteHeader/>
      <section className="shell py-12 sm:py-16">
        <Link href="/#catalogue" className="inline-flex items-center gap-2 text-xs text-[#64717b]"><ArrowLeft size={14}/> Continuer mes achats</Link>
        <div className="mt-7 flex items-end justify-between border-b border-[#ded9cf] pb-5"><div><p className="eyebrow mb-3">Votre sélection</p><h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Mon panier</h1></div><span className="text-xs text-[#64717b]">{items.reduce((sum,item)=>sum+item.quantity,0)} article(s)</span></div>
        {items.length === 0 ? <div className="py-20 text-center"><ShoppingBag className="mx-auto text-[#b89555]" size={34}/><h2 className="mt-5 text-xl font-semibold">Votre panier est vide.</h2><p className="mt-2 text-sm text-[#64717b]">Parcourez les boutiques et ajoutez vos découvertes.</p><Link href="/#catalogue" className="btn-primary mt-7">Explorer le catalogue</Link></div> :
          <div className="grid gap-10 py-8 lg:grid-cols-[1fr_330px]"><div className="space-y-5">{items.map(({product,quantity})=><article key={product.id} className="grid grid-cols-[112px_1fr] gap-4 border-b border-[#e6e2d9] pb-5 sm:grid-cols-[150px_1fr]"><Link href={`/produit/${product.slug}`} className="h-[125px] overflow-hidden sm:h-[150px]"><div className="h-full"><ProductVisual product={product}/></div></Link><div className="flex flex-col justify-between"><div><p className="text-[10px] text-[#64717b]">{product.shop}</p><Link href={`/produit/${product.slug}`} className="mt-1 block text-sm font-semibold">{product.name}</Link><p className="mt-2 text-sm">{formatUSD(product.price)}</p></div><div className="flex items-center justify-between"><div className="flex items-center border border-[#ded9cf]"><button className="p-2" aria-label="Diminuer la quantité" onClick={()=>updateCartQuantity(product.id,quantity-1)}><Minus size={13}/></button><span className="min-w-7 text-center text-xs">{quantity}</span><button className="p-2" aria-label="Augmenter la quantité" onClick={()=>updateCartQuantity(product.id,quantity+1)}><Plus size={13}/></button></div><button onClick={()=>removeFromCart(product.id)} className="flex items-center gap-1 text-[11px] text-[#64717b] hover:text-red-700"><Trash2 size={13}/> Retirer</button></div></div></article>)}</div>
            <aside className="h-fit border border-[#ded9cf] bg-[#fefdfb] p-6"><h2 className="text-lg font-semibold">Récapitulatif</h2><div className="mt-6 flex justify-between text-xs text-[#64717b]"><span>Sous-total</span><span>{formatUSD(total)}</span></div><div className="mt-4 flex justify-between border-t border-[#e6e2d9] pt-4 text-sm font-semibold"><span>Total estimé</span><span>{formatUSD(total)}</span></div><Link href="/commande" className="mt-7 flex w-full items-center justify-center bg-[#172b3a] px-4 py-4 text-xs font-semibold text-white transition-colors hover:bg-[#b89555]">Continuer vers la commande</Link><p className="mt-3 text-[10px] leading-5 text-[#64717b]">Prototype de démonstration : aucun paiement ni commande réelle n'est effectué.</p></aside>
          </div>}
      </section>
    </main>
  );
}
