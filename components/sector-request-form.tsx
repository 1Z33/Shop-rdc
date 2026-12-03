"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Send } from "lucide-react";
import { formatUSD } from "@/data/marketplace";
import { saveSectorRequest } from "@/lib/sector-requests";

type Props = { sector?: string; offerId?: string; offer?: string; price?: string };
const requestTypes: Record<string, string> = {
  store: "Commande / disponibilité", restaurant: "Commande / réservation", hotel: "Réservation de chambre",
  salon: "Prise de rendez-vous", garage: "Demande de devis / rendez-vous", "real-estate": "Demande de visite",
  transport: "Demande de transport / livraison", education: "Demande d'inscription",
  events: "Demande de disponibilité", services: "Demande de devis", construction: "Demande de devis",
  wellness: "Prise de rendez-vous", technology: "Demande de réparation / devis",
};
const labels: Record<string, string> = {
  store: "Précisez la quantité, la taille ou la variante souhaitée.",
  restaurant: "Précisez les plats, quantités, l'heure ou le mode de retrait/livraison.",
  hotel: "Précisez le nombre de personnes, de chambres et la durée du séjour.",
  salon: "Précisez la prestation souhaitée et vos disponibilités.",
  garage: "Décrivez le véhicule, le problème constaté et les symptômes.",
  "real-estate": "Précisez le nombre de visiteurs et vos critères ou questions.",
  transport: "Indiquez le trajet, les lieux de départ et d'arrivée et les besoins.",
  education: "Précisez le programme, le niveau et les informations utiles à l'inscription.",
  events: "Précisez la date, le lieu et le type d'événement.",
  services: "Décrivez votre besoin, le résultat attendu et les contraintes.",
  construction: "Décrivez les travaux, la surface, le lieu et les matériaux éventuels.",
  wellness: "Précisez la prestation et vos préférences de rendez-vous.",
  technology: "Décrivez l'appareil, le modèle et le problème rencontré.",
};
export function SectorRequestForm({ sector = "services", offerId = "", offer = "", price = "0" }: Props) {
  const [name,setName]=useState(""); const [phone,setPhone]=useState(""); const [city,setCity]=useState("");
  const [preferredDate,setPreferredDate]=useState(""); const [details,setDetails]=useState("");
  const [done,setDone]=useState(false);
  const requestType=requestTypes[sector] || "Demande d'information";
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    saveSectorRequest({id:"SR-"+Date.now(),createdAt:new Date().toISOString(),sector,offerId,offerTitle:offer || "Demande générale",price:Number(price) || 0,requestType,customer:{name:name.trim(),phone:phone.trim(),city:city.trim(),preferredDate,details:details.trim()},status:"Nouvelle"});
    setDone(true);
  }
  if(done) return <main className="min-h-screen bg-[#f4f3ef] px-5 py-20 text-[#172b3a]"><div className="mx-auto max-w-xl border border-[#e5e2da] bg-[#fbfaf7] p-8 text-center"><CheckCircle2 size={38} className="mx-auto text-[#66836e]"/><h1 className="mt-5 text-2xl font-semibold">Demande enregistrée</h1><p className="mt-3 text-sm leading-6 text-[#788389]">Votre demande de démonstration est enregistrée dans ce navigateur. Le professionnel peut la consulter dans son espace de demandes sur ce même appareil.</p><Link href="/" className="btn-primary mt-7 inline-flex">Retour au marché</Link></div></main>;
  return <main className="min-h-screen bg-[#f4f3ef] text-[#172b3a]"><header className="border-b border-[#e5e2da] bg-[#fbfaf7]"><div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-5"><Link href="/" className="inline-flex items-center gap-2 text-xs"><ArrowLeft size={14}/> Retour au marché</Link><b className="text-sm">SHOP RDC · DEMANDE CLIENT</b></div></header><section className="mx-auto max-w-3xl px-5 py-10"><p className="eyebrow">Parcours client · {requestType}</p><h1 className="mt-2 text-3xl font-semibold">Parlons de votre besoin.</h1><p className="mt-2 text-sm leading-6 text-[#788389]">Complétez les informations ci-dessous. Les champs permettent au professionnel de comprendre votre demande et de vous recontacter.</p><div className="mt-7 border border-[#e5e2da] bg-[#fbfaf7] p-5"><p className="text-[10px] uppercase tracking-wider text-[#9b7841]">Offre sélectionnée</p><h2 className="mt-2 text-lg font-semibold">{offer || "Demande auprès d'un professionnel"}</h2><p className="mt-1 text-xs text-[#788389]">Secteur : {sector}{Number(price)>0 ? " · Prix affiché : "+formatUSD(Number(price)) : ""}</p></div><form onSubmit={submit} className="mt-5 space-y-4 border border-[#e5e2da] bg-[#fbfaf7] p-5 sm:p-7"><div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-medium">Votre nom<input required maxLength={100} value={name} onChange={e=>setName(e.target.value)} className="mt-2 h-11 w-full border border-[#ded9cf] bg-white px-3 text-sm"/></label><label className="text-xs font-medium">Téléphone / WhatsApp<input required type="tel" maxLength={30} value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+243…" className="mt-2 h-11 w-full border border-[#ded9cf] bg-white px-3 text-sm"/></label></div><div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-medium">Ville / commune<input required maxLength={100} value={city} onChange={e=>setCity(e.target.value)} placeholder="Ex. Lubumbashi" className="mt-2 h-11 w-full border border-[#ded9cf] bg-white px-3 text-sm"/></label><label className="text-xs font-medium">Date souhaitée (facultatif)<input type="date" value={preferredDate} onChange={e=>setPreferredDate(e.target.value)} className="mt-2 h-11 w-full border border-[#ded9cf] bg-white px-3 text-sm"/></label></div><label className="block text-xs font-medium">Votre demande<textarea required maxLength={1200} rows={5} value={details} onChange={e=>setDetails(e.target.value)} placeholder={labels[sector] || "Décrivez votre besoin et vos questions."} className="mt-2 w-full border border-[#ded9cf] bg-white p-3 text-sm"/></label><button className="btn-primary w-full justify-center"><Send size={15}/> Envoyer ma demande</button><p className="text-[10px] leading-5 text-[#8b9293]">Prototype : aucune notification, réservation ferme, commande ou transaction réelle n'est déclenchée. Les données sont conservées dans le stockage local de cet appareil.</p></form></section></main>;
}
