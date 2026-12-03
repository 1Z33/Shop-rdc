import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, PackageCheck, Store } from "lucide-react";
import { AddToCartButton } from "@/components/marketplace/add-to-cart-button";
import { ProductVisual } from "@/components/marketplace/product-visual";
import { SiteHeader } from "@/components/marketplace/site-header";
import { ProductActions, RecentlyViewedTracker, RecommendedProducts } from "@/components/marketplace/customer-tools";
import { getProduct, getShop, products, formatUSD } from "@/data/marketplace";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const shop = getShop(product.shopSlug);
  return (
    <main className="min-h-screen">
      <div className="bg-[#172b3a] px-4 py-2 text-center text-[10px] tracking-[.13em] text-white/80">LE COMMERCE CONGOLAIS, À PORTÉE DE CLIC</div>
      <SiteHeader/>
      <RecentlyViewedTracker productId={product.id}/>
      <div className="shell py-8">
        <Link href="/#catalogue" className="inline-flex items-center gap-2 text-xs text-[#64717b] hover:text-[#172b3a]"><ArrowLeft size={14}/> Retour au catalogue</Link>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div className="min-h-[390px] overflow-hidden sm:min-h-[540px]"><ProductVisual product={product}/></div>
          <div className="py-2 lg:py-8">
            <p className="eyebrow">{product.category} · {product.city}</p>
            <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">{product.name}</h1>
            <p className="mt-5 text-2xl font-semibold">{formatUSD(product.price)}</p>
            <p className="mt-7 max-w-xl text-sm leading-7 text-[#64717b]">{product.description}</p>
            <div className="mt-8 flex flex-wrap gap-3"><AddToCartButton productId={product.id}/><Link href="/panier" className="btn-secondary">Voir le panier</Link></div><div className="mt-4"><ProductActions productId={product.id}/></div>
            <div className="mt-8 border-y border-[#e6e2d9] py-5">
              <div className="flex items-center gap-3 text-xs"><PackageCheck size={17} className="text-[#b89555]"/><span>{product.stock > 0 ? `Disponible — ${product.stock} en stock (démo)` : "Indisponible"}</span></div>
              <div className="mt-4 flex items-center gap-3 text-xs"><MapPin size={17} className="text-[#b89555]"/><span>Vendeur basé à {product.city}, RDC</span></div>
            </div>
            <div className="mt-7 flex items-center justify-between gap-4 border border-[#e6e2d9] bg-[#fefdfb] p-5">
              <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center bg-[#e8e3d8] text-xs font-semibold">{shop?.initials ?? "SR"}</span><span><small className="block text-[10px] text-[#64717b]">Vendu par</small><strong className="text-sm">{product.shop}</strong></span></div>
              <Link href={`/boutique/${product.shopSlug}`} className="inline-flex items-center gap-2 text-xs font-semibold">Voir la boutique <Store size={14}/></Link>
            </div>
            <div className="mt-8"><h2 className="text-sm font-semibold">À propos de ce produit</h2><ul className="mt-4 space-y-3">{product.details.map((detail) => <li key={detail} className="border-b border-[#e6e2d9] pb-3 text-xs text-[#64717b]">{detail}</li>)}</ul></div>
          </div>
        </div>
      </div>
      <RecommendedProducts currentProductId={product.id}/>
    </main>
  );
}
