import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import { AddToCartButton } from "@/components/marketplace/add-to-cart-button";
import { ProductVisual } from "@/components/marketplace/product-visual";
import { SiteHeader } from "@/components/marketplace/site-header";
import { ProductActions } from "@/components/marketplace/customer-tools";
import { formatUSD, getShop, products, shops } from "@/data/marketplace";

export function generateStaticParams() {
  return shops.map((shop) => ({ slug: shop.slug }));
}

export default async function ShopPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const shop = getShop(slug);
  if (!shop) notFound();
  const shopProducts = products.filter((product) => product.shopSlug === shop.slug);
  return (
    <main className="min-h-screen">
      <div className="bg-[#172b3a] px-4 py-2 text-center text-[10px] tracking-[.13em] text-white/80">LES TALENTS ET BOUTIQUES DE LA RDC</div>
      <SiteHeader/>
      <section className="bg-[#e8e3d8] py-14 sm:py-20">
        <div className="shell">
          <Link href="/#boutiques" className="inline-flex items-center gap-2 text-xs text-[#64717b]"><ArrowLeft size={14}/> Toutes les boutiques</Link>
          <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl"><p className="eyebrow">{shop.category}</p><h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">{shop.name}</h1><p className="mt-5 max-w-xl text-sm leading-7 text-[#52616b]">{shop.description}</p></div>
            <div className="flex flex-col gap-3 text-xs text-[#52616b]"><div className="flex items-center gap-2"><MapPin size={15}/>{shop.city}, République démocratique du Congo</div><span className="inline-flex w-fit items-center gap-2 border border-[#cfc9bd] bg-[#fefdfb]/60 px-3 py-2"><span className="h-2 w-2 rounded-full" style={{background:shop.accent}}/> Profil vendeur de démonstration</span></div>
          </div>
        </div>
      </section>
      <section className="shell py-14">
        <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <div><p className="eyebrow mb-3">Notre histoire</p><h2 className="text-2xl font-semibold">Une boutique, une vision.</h2><p className="mt-5 text-sm leading-7 text-[#64717b]">{shop.story}</p><div className="mt-7 border border-[#ded9cf] bg-[#fefdfb] p-5"><p className="eyebrow mb-3">Profil du vendeur</p><div className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center text-xs font-semibold text-white" style={{background:shop.accent}}>{shop.initials}</span><div><h3 className="text-sm font-semibold">{shop.name}</h3><p className="mt-1 text-[10px] text-[#64717b]">{shop.category} · {shop.city}</p></div></div><p className="mt-4 text-xs leading-6 text-[#64717b]">{shop.description}</p><p className="mt-3 border-t border-[#e6e2d9] pt-3 text-[10px] text-[#8a6c3e]">Les informations de cette boutique sont fictives et servent à illustrer le profil vendeur.</p></div></div>
          <div><div className="mb-6 flex items-end justify-between border-b border-[#ded9cf] pb-4"><div><p className="eyebrow mb-2">La collection</p><h2 className="text-2xl font-semibold">Les produits de {shop.name}</h2></div><span className="text-xs text-[#64717b]">{shopProducts.length} article(s)</span></div>
            <div className="grid gap-5 sm:grid-cols-2">{shopProducts.map((product) => <article key={product.id}><Link href={`/produit/${product.slug}`} className="block overflow-hidden"><div className="h-[250px]"><ProductVisual product={product}/></div></Link><div className="flex items-start justify-between gap-3 pt-4"><div><Link href={`/produit/${product.slug}`} className="text-sm font-semibold hover:underline">{product.name}</Link><p className="mt-1 text-xs text-[#64717b]">{formatUSD(product.price)}</p></div><div className="flex items-center gap-1"><ProductActions productId={product.id} compact/><AddToCartButton productId={product.id} compact/></div></div></article>)}</div>
          </div>
        </div>
      </section>
      <footer className="shell border-t border-[#ded9cf] py-7 text-xs text-[#64717b]">Découvrez aussi <Link href="/" className="font-semibold text-[#172b3a]">les autres boutiques Shop RDC <ArrowUpRight className="inline" size={13}/></Link></footer>
    </main>
  );
}
