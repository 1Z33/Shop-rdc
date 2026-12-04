"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ShoppingBag, Store, UserRound } from "lucide-react";

type Role = "client" | "vendeur";

export default function ConnexionPage() {
  const router = useRouter();
  const [role, setRole] = useState<Role>("client");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("role");
    if (requested === "vendeur") setRole("vendeur");
  }, []);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || password.length < 4) {
      setError("Renseignez votre nom, votre e-mail et un mot de passe d'au moins 4 caractères.");
      return;
    }
    const session = { role, name: name.trim(), email: email.trim(), createdAt: new Date().toISOString() };
    localStorage.setItem("shop-rdc-demo-session", JSON.stringify(session));
    window.dispatchEvent(new Event("shop-rdc-session-updated"));
    router.push(role === "vendeur" ? "/espace-pro" : "/compte");
  }

  return (
    <main className="min-h-screen bg-[#f5f3ee] text-[#172b3a]">
      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 py-10 lg:grid-cols-[.9fr_1.1fr] lg:px-10">
        <section>
          <Link href="/" className="inline-flex items-center gap-2 text-xs text-[#64717b] hover:text-[#172b3a]"><ArrowLeft size={14}/> Retour à Shop RDC</Link>
          <p className="eyebrow mt-14">Bienvenue sur le marché congolais</p>
          <h1 className="display mt-4 max-w-xl">Votre commerce, <span className="font-normal italic text-[#b89555]">votre espace.</span></h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-[#64717b]">Connectez-vous comme client pour découvrir les boutiques, ou comme vendeur pour présenter votre activité et gérer votre vitrine.</p>
          <div className="mt-10 border-t border-[#ded9cf] pt-5 text-[10px] tracking-[.12em] text-[#899198]">MODE DÉMONSTRATION · SANS BACKEND</div>
        </section>
        <section className="border border-[#e1ddd4] bg-[#fefdfb] p-6 shadow-sm sm:p-9">
          <div className="mb-7"><p className="eyebrow">Accès à votre compte</p><h2 className="mt-2 text-2xl font-semibold">Se connecter / S'inscrire</h2><p className="mt-2 text-xs text-[#64717b]">Choisissez votre espace pour continuer.</p></div>
          <div className="grid grid-cols-2 border border-[#ded9cf] p-1">
            <button type="button" onClick={() => setRole("client")} className={`flex items-center justify-center gap-2 py-3 text-xs font-semibold transition-colors ${role === "client" ? "bg-[#172b3a] text-white" : "text-[#64717b] hover:bg-[#f5f3ee]"}`}><ShoppingBag size={15}/> Client</button>
            <button type="button" onClick={() => setRole("vendeur")} className={`flex items-center justify-center gap-2 py-3 text-xs font-semibold transition-colors ${role === "vendeur" ? "bg-[#172b3a] text-white" : "text-[#64717b] hover:bg-[#f5f3ee]"}`}><Store size={15}/> Vendeur</button>
          </div>
          <form onSubmit={submit} className="mt-7 space-y-4">
            <label className="block text-xs font-medium">Nom complet<input value={name} onChange={e => setName(e.target.value)} autoComplete="name" placeholder="Ex. Grâce Ilunga" className="mt-2 h-12 w-full border border-[#ded9cf] bg-white px-4 text-sm outline-none focus:border-[#b89555]" /></label>
            <label className="block text-xs font-medium">Adresse e-mail<input type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" placeholder="vous@exemple.com" className="mt-2 h-12 w-full border border-[#ded9cf] bg-white px-4 text-sm outline-none focus:border-[#b89555]" /></label>
            <label className="block text-xs font-medium">Mot de passe<input type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" placeholder="4 caractères minimum" className="mt-2 h-12 w-full border border-[#ded9cf] bg-white px-4 text-sm outline-none focus:border-[#b89555]" /></label>
            {error && <p role="alert" className="text-xs text-red-700">{error}</p>}
            <button type="submit" className="btn-primary flex h-12 w-full items-center justify-center gap-2">{role === "vendeur" ? "Accéder à mon espace vendeur" : "Accéder à mon espace client"} <UserRound size={15}/></button>
          </form>
          <p className="mt-5 text-[10px] leading-5 text-[#899198]">Démo uniquement : les informations sont conservées dans le stockage local de ce navigateur. Aucun compte réel ni authentification sécurisée n'est créé.</p>
        </section>
      </div>
    </main>
  );
}
