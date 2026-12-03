import { SiteHeader } from "@/components/marketplace/site-header";
import { ComparePage } from "@/components/marketplace/customer-tools";

export default function CompareRoute() {
  return <main className="min-h-screen"><SiteHeader/><ComparePage/><footer className="shell border-t border-[#ded9cf] py-7 text-[10px] text-[#64717b]">SHOP RDC · COMPARAISON DE TROIS PRODUITS MAXIMUM.</footer></main>;
}
