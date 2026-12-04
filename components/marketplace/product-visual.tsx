import type { Product } from "@/data/marketplace";

export function ProductVisual({ product }: { product: Product }) {
  return (
    <div className="group relative h-full min-h-[230px] overflow-hidden bg-[#e9e5dc]">
      <img
        src={product.imageUrl}
        alt={product.name}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.045]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#172b3a]/20 via-transparent to-white/5" />
      <span className="absolute bottom-3 right-3 bg-[#fefdfb]/90 px-2 py-1 text-[8px] font-semibold tracking-[.16em] text-[#52616b]">SHOP RDC</span>
    </div>
  );
}
