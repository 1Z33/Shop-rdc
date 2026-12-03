import type { Product } from "@/data/marketplace";
export function ProductVisual({product}:{product:Product}) {
 return <div className="product-art relative flex h-full min-h-[230px] items-center justify-center overflow-hidden" style={{background:product.shape==="bottle"?"#dce4df":product.shape==="watch"?"#e5dfd2":"#e9e1d5"}}>
  <div className="absolute inset-0 opacity-30" style={{backgroundImage:"linear-gradient(135deg,transparent 48%,rgba(255,255,255,.7) 49%,transparent 51%)",backgroundSize:"34px 34px"}} />
  {product.shape==="bag"&&<div className="float-slow relative mt-6 h-32 w-36 rounded-[22px_22px_16px_16px] shadow-2xl" style={{background:product.tone}}><div className="absolute -top-9 left-9 h-14 w-18 rounded-t-full border-[7px] border-b-0" style={{borderColor:product.tone}}/><div className="absolute left-1/2 top-5 h-3 w-3 -translate-x-1/2 rounded-full bg-[#d4a477]"/></div>}
  {product.shape==="bottle"&&<div className="float-slow relative mt-5 h-36 w-24 rounded-[18px_18px_12px_12px] shadow-2xl" style={{background:"linear-gradient(90deg,#263e3a,#b9a37d,#263e3a)"}}><div className="absolute -top-7 left-8 h-8 w-8 bg-[#b9a37d]"/><div className="absolute inset-x-2 top-14 border-y border-white/30 py-3 text-center text-[8px] tracking-[.2em] text-white">MAISON</div></div>}
  {product.shape==="shoe"&&<div className="float-slow relative h-20 w-44 -rotate-12 rounded-[55%_35%_22%_30%] shadow-2xl" style={{background:product.tone}}><div className="absolute -bottom-2 left-2 right-1 h-5 rounded-full border-b-4 border-[#263e4d] bg-white"/></div>}
  {product.shape==="watch"&&<div className="float-slow relative flex h-44 w-20 items-center justify-center rounded-full bg-[#b89555]"><div className="z-10 flex h-20 w-20 items-center justify-center rounded-full border-[6px] bg-[#f2eee5] shadow-xl" style={{borderColor:product.tone}}><div className="h-10 w-10 rounded-full border border-slate-400"/></div></div>}
  <span className="absolute bottom-4 right-4 text-[9px] font-semibold tracking-[.2em] text-black/35">SHOP RDC / OBJET</span>
 </div>;
}
