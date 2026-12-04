"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, Package, ShoppingBag, Store, LogOut, ArrowUpRight } from "lucide-react";

type DemoSession = { role: "client" | "vendeur"; name: string; email: string };
export default function ClientAccountPage() {
  const router = useRouter();
  const [session, setSession] = useState<DemoSession | null>(null);
  useEffect(() => {
    const raw = localStorage.getItem("shop-rdc-demo-session");
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as DemoSession;
        if (parsed.role === "client") setSession(parsed);
      } catch { localStorage.removeItem("shop-rdc-demo-session"); }
    }
  }, []);
  function logout() {
    localStorage.removeItem("shop-rdc-demo-session");
    window.dispatchEvent(new Event("shop-rdc-session-updated"));
    router.push("/");
  }
  return <main className="min-h-screen bg-[#f5f3ee] text-[#172b3a]"><header className="shell flex h-20 items-center justify-between border-b border-[#ded9cf]"><Link href="/" className="text-xl font-semibold">SHOP RDC</Link><button onClick={logout} className="flex items-center gap-2 text-xs text-[#64717b]"><LogOut size={15}/> Déconnexion</button></header><section className="shell py-14"><p className="eyebrow">Espace client</p><h1 className="mt-3 text-4xl font-semibold">Bonjour{session?.name ? `, ${session.name.split(" ")[0]}` : ""}.</h1><p className="mt-3 text-sm text-[#64717b]">Retrouvez vos découvertes et vos achats sur Shop RDC.</p><div className="mt-8 border border-[#e5ddca] bg-[#f5f0e4] p-4 text-xs text-[#806b43]">Compte de démonstration : vos données restent dans ce navigateur et ne sont pas synchronisées.</div><div className="mt-8 grid gap-4 sm:grid-cols-3"><Link href="/commandes" className="border border-[#ded9cf] bg-[#fefdfb] p-6 hover:bg-white"><Package size={20}/><h2 className="mt-5 font-semibold">Mes commandes</h2><p className="mt-2 text-xs text-[#64717b]">Consulter votre historique de démonstration.</p><ArrowUpRight className="mt-5" size={15}/></Link><Link href="/favoris" className="border border-[#ded9cf] bg-[#fefdfb] p-6 hover:bg-white"><Heart size={20}/><h2 className="mt-5 font-semibold">Mes favoris</h2><p className="mt-2 text-xs text-[#64717b]">Retrouver les articles enregistrés.</p><ArrowUpRight className="mt-5" size={15}/></Link><Link href="/#catalogue" className="border border-[#ded9cf] bg-[#fefdfb] p-6 hover:bg-white"><ShoppingBag size={20}/><h2 className="mt-5 font-semibold">Continuer mes achats</h2><p className="mt-2 text-xs text-[#64717b]">Explorer les boutiques et les produits.</p><ArrowUpRight className="mt-5" size={15}/></Link></div><Link href="/connexion?role=vendeur" className="mt-8 inline-flex items-center gap-2 text-xs font-semibold text-[#8c7043]"><Store size={15}/> Je souhaite vendre sur Shop RDC</Link></section></main>;
}
