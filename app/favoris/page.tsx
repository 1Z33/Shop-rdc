import { SiteHeader } from "@/components/marketplace/site-header";
import { FavoritesPage } from "@/components/marketplace/customer-tools";

export default function FavoritesRoute() {
  return <main className="min-h-screen"><SiteHeader/><FavoritesPage/><footer className="shell border-t border-[#ded9cf] py-7 text-[10px] text-[#64717b]">SHOP RDC · VOS FAVORIS SONT CONSERVÉS DANS CE NAVIGATEUR.</footer></main>;
}
