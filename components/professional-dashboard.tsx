"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity, ArrowDownRight, ArrowUpRight, CalendarDays, ChartNoAxesCombined,
  ChevronDown, CircleHelp, ClipboardList, Clock3, Download, Filter,
  LayoutDashboard, LifeBuoy, LogOut, MoreHorizontal, Package, Search,
  Settings2, ShoppingBag, Sparkles, Users, Wallet, Bell, Menu, X,
} from "lucide-react";

type BusinessType = "store" | "restaurant" | "hotel" | "salon" | "garage" | "services";

const businessTypes: { id: BusinessType; label: string; hint: string }[] = [
  { id: "store", label: "Boutique / Magasin", hint: "Ventes, commandes et stock" },
  { id: "restaurant", label: "Restaurant", hint: "Commandes, menu et service" },
  { id: "hotel", label: "Hôtel", hint: "Occupation et réservations" },
  { id: "salon", label: "Salon de coiffure", hint: "Rendez-vous et prestations" },
  { id: "garage", label: "Garage", hint: "Interventions et devis" },
  { id: "services", label: "Prestataire de services", hint: "Missions et demandes" },
];

const datasets: Record<BusinessType, {
  title: string; subtitle: string; metrics: { label: string; value: string; change: string; up: boolean; note: string }[];
  chartTitle: string; chartMetric: string; series: number[]; comparison: number[];
  distributionTitle: string; distribution: { label: string; value: number; color: string }[];
  tableTitle: string; tableLabel: string; rows: { name: string; detail: string; amount: string; status: string; tone: string }[];
  activityLabel: string;
}> = {
  store: {
    title: "Vue d'ensemble", subtitle: "Suivez les performances de votre commerce en un coup d'œil.",
    metrics: [
      { label: "Chiffre d'affaires", value: "$12 840", change: "+12,8 %", up: true, note: "vs période précédente" },
      { label: "Commandes", value: "384", change: "+8,2 %", up: true, note: "vs période précédente" },
      { label: "Panier moyen", value: "$33,44", change: "+3,6 %", up: true, note: "vs période précédente" },
      { label: "Clients actifs", value: "1 248", change: "+6,4 %", up: true, note: "vs période précédente" },
    ],
    chartTitle: "Évolution du chiffre d'affaires", chartMetric: "$12 840", series: [24,31,28,42,37,49,44,55,48,64,58,72], comparison: [18,25,23,31,29,36,34,39,35,43,40,48],
    distributionTitle: "Ventes par catégorie", distribution: [{label:"Mode & accessoires",value:42,color:"#18384a"},{label:"Beauté",value:27,color:"#b89555"},{label:"Maison",value:19,color:"#8c9b91"},{label:"Autres",value:12,color:"#d9d4c9"}],
    tableTitle: "Dernières commandes", tableLabel: "Commande", activityLabel: "Commandes récentes",
    rows: [{name:"Commande #SH-2084",detail:"Nadia M. · Aujourd'hui, 14:32",amount:"$128,00",status:"Payée",tone:"green"},{name:"Commande #SH-2083",detail:"Patrick K. · Aujourd'hui, 13:08",amount:"$64,00",status:"En préparation",tone:"gold"},{name:"Commande #SH-2082",detail:"Sarah L. · Aujourd'hui, 11:46",amount:"$215,00",status:"Payée",tone:"green"},{name:"Commande #SH-2081",detail:"David B. · Hier, 17:21",amount:"$42,00",status:"À confirmer",tone:"slate"}],
  },
  restaurant: {
    title: "Performance du restaurant", subtitle: "Analysez vos commandes, votre service et les ventes de votre menu.",
    metrics: [
      {label:"Ventes du jour",value:"$2 460",change:"+14,2 %",up:true,note:"vs période précédente"},
      {label:"Commandes reçues",value:"186",change:"+9,1 %",up:true,note:"vs période précédente"},
      {label:"Ticket moyen",value:"$13,23",change:"+4,8 %",up:true,note:"vs période précédente"},
      {label:"Temps moyen",value:"24 min",change:"−3,2 %",up:true,note:"temps de préparation"},
    ],
    chartTitle:"Évolution des ventes",chartMetric:"$2 460",series:[20,28,26,38,34,47,42,53,49,62,57,73],comparison:[17,22,20,28,26,34,31,38,34,42,39,47],
    distributionTitle:"Commandes par canal",distribution:[{label:"Sur place",value:46,color:"#18384a"},{label:"À emporter",value:32,color:"#b89555"},{label:"Livraison",value:22,color:"#8c9b91"}],
    tableTitle:"Dernières commandes",tableLabel:"Commande",activityLabel:"Commandes récentes",
    rows:[{name:"Commande #RS-918",detail:"Table 04 · 14:32",amount:"$38,50",status:"En préparation",tone:"gold"},{name:"Commande #RS-917",detail:"Livraison · 14:18",amount:"$24,00",status:"À livrer",tone:"slate"},{name:"Commande #RS-916",detail:"À emporter · 13:54",amount:"$17,50",status:"Terminée",tone:"green"},{name:"Commande #RS-915",detail:"Table 02 · 13:21",amount:"$52,00",status:"Terminée",tone:"green"}],
  },
  hotel: {
    title:"Pilotage de l'hôtel",subtitle:"Visualisez l'occupation, les réservations et les revenus de votre établissement.",
    metrics:[{label:"Revenus hébergement",value:"$18 620",change:"+11,6 %",up:true,note:"vs période précédente"},{label:"Taux d'occupation",value:"78,4 %",change:"+5,2 pts",up:true,note:"vs période précédente"},{label:"Réservations",value:"142",change:"+8,7 %",up:true,note:"vs période précédente"},{label:"Prix moyen / nuit",value:"$86",change:"+2,4 %",up:true,note:"vs période précédente"}],
    chartTitle:"Évolution des revenus",chartMetric:"$18 620",series:[22,30,28,40,37,48,45,55,51,65,61,74],comparison:[16,23,21,29,26,34,31,39,36,44,40,49],
    distributionTitle:"Occupation par type",distribution:[{label:"Chambres standard",value:48,color:"#18384a"},{label:"Suites",value:28,color:"#b89555"},{label:"Appartements",value:24,color:"#8c9b91"}],
    tableTitle:"Réservations récentes",tableLabel:"Réservation",activityLabel:"Arrivées et réservations",
    rows:[{name:"Réservation #HT-402",detail:"M. Ilunga · Arrivée aujourd'hui",amount:"$180,00",status:"Confirmée",tone:"green"},{name:"Réservation #HT-401",detail:"Mme Kabeya · 2 nuits",amount:"$172,00",status:"Arrivée attendue",tone:"gold"},{name:"Réservation #HT-400",detail:"M. Mbuyi · 1 nuit",amount:"$86,00",status:"En séjour",tone:"slate"},{name:"Réservation #HT-399",detail:"Mme Lema · 3 nuits",amount:"$258,00",status:"Confirmée",tone:"green"}],
  },
  salon: {
    title:"Activité du salon",subtitle:"Mesurez vos rendez-vous, vos prestations et la fidélité de vos clients.",
    metrics:[{label:"Chiffre d'affaires",value:"$4 820",change:"+16,3 %",up:true,note:"vs période précédente"},{label:"Rendez-vous",value:"218",change:"+12,4 %",up:true,note:"vs période précédente"},{label:"Taux de présence",value:"91,2 %",change:"+3,8 pts",up:true,note:"vs période précédente"},{label:"Clients fidèles",value:"164",change:"+7,1 %",up:true,note:"vs période précédente"}],
    chartTitle:"Revenus des prestations",chartMetric:"$4 820",series:[18,25,23,37,32,46,41,52,47,61,57,72],comparison:[13,19,18,26,23,31,28,35,32,40,37,45],
    distributionTitle:"Prestations populaires",distribution:[{label:"Coiffure",value:44,color:"#18384a"},{label:"Soins",value:31,color:"#b89555"},{label:"Barbier",value:25,color:"#8c9b91"}],
    tableTitle:"Prochains rendez-vous",tableLabel:"Rendez-vous",activityLabel:"Planning du jour",
    rows:[{name:"Coupe & brushing",detail:"Aline M. · 15:00 · Sarah",amount:"$25,00",status:"Confirmé",tone:"green"},{name:"Tresses africaines",detail:"Chantal K. · 15:45 · Grâce",amount:"$45,00",status:"En attente",tone:"gold"},{name:"Soin capillaire",detail:"Mireille B. · 16:30 · Sarah",amount:"$30,00",status:"Confirmé",tone:"green"},{name:"Coupe homme",detail:"Junior P. · 17:00 · David",amount:"$12,00",status:"Confirmé",tone:"green"}],
  },
  garage: {
    title:"Activité du garage",subtitle:"Suivez les interventions, les devis et la charge de votre atelier.",
    metrics:[{label:"Revenus atelier",value:"$8 240",change:"+10,5 %",up:true,note:"vs période précédente"},{label:"Interventions",value:"96",change:"+7,8 %",up:true,note:"vs période précédente"},{label:"Devis acceptés",value:"72,5 %",change:"+4,2 pts",up:true,note:"vs période précédente"},{label:"Délai moyen",value:"1,8 j",change:"−6,1 %",up:true,note:"durée d'intervention"}],
    chartTitle:"Évolution des revenus atelier",chartMetric:"$8 240",series:[19,27,25,36,33,45,42,51,48,62,58,72],comparison:[15,21,19,27,25,33,30,37,34,42,39,47],
    distributionTitle:"Interventions par type",distribution:[{label:"Mécanique",value:48,color:"#18384a"},{label:"Entretien",value:30,color:"#b89555"},{label:"Diagnostic",value:22,color:"#8c9b91"}],
    tableTitle:"Interventions récentes",tableLabel:"Dossier",activityLabel:"Atelier en cours",
    rows:[{name:"Toyota Rav4 · Révision",detail:"Client : Alain K. · Baie 02",amount:"$180,00",status:"En cours",tone:"gold"},{name:"Hyundai Tucson · Freins",detail:"Client : Marc L. · Baie 01",amount:"$240,00",status:"Terminé",tone:"green"},{name:"Nissan X-Trail · Diagnostic",detail:"Client : Joël M. · Baie 03",amount:"$45,00",status:"À diagnostiquer",tone:"slate"},{name:"Kia Sportage · Vidange",detail:"Client : Eric P. · Baie 02",amount:"$65,00",status:"Terminé",tone:"green"}],
  },
  services: {
    title:"Performance des services",subtitle:"Pilotez vos missions, demandes entrantes et relations clients.",
    metrics:[{label:"Chiffre d'affaires",value:"$6 380",change:"+13,4 %",up:true,note:"vs période précédente"},{label:"Missions actives",value:"38",change:"+8,6 %",up:true,note:"vs période précédente"},{label:"Demandes reçues",value:"124",change:"+11,2 %",up:true,note:"vs période précédente"},{label:"Taux de conversion",value:"31,5 %",change:"+2,9 pts",up:true,note:"vs période précédente"}],
    chartTitle:"Évolution du chiffre d'affaires",chartMetric:"$6 380",series:[17,24,22,35,31,43,40,51,46,60,56,71],comparison:[12,18,17,25,22,30,27,35,31,40,36,45],
    distributionTitle:"Demandes par prestation",distribution:[{label:"Conseil",value:39,color:"#18384a"},{label:"Maintenance",value:34,color:"#b89555"},{label:"Installation",value:27,color:"#8c9b91"}],
    tableTitle:"Dernières demandes",tableLabel:"Demande",activityLabel:"Missions et demandes",
    rows:[{name:"Installation réseau",detail:"Entreprise M. · Aujourd'hui, 14:32",amount:"$320,00",status:"Mission acceptée",tone:"green"},{name:"Maintenance informatique",detail:"Client : Patrick N. · 13:08",amount:"$85,00",status:"À planifier",tone:"gold"},{name:"Audit technique",detail:"Société K. · 11:46",amount:"$450,00",status:"Devis envoyé",tone:"slate"},{name:"Assistance à distance",detail:"Client : Sarah L. · Hier",amount:"$40,00",status:"Terminée",tone:"green"}],
  },
};

function AreaChart({ current, previous, labels }: { current: number[]; previous: number[]; labels: string[] }) {
  const points = (values: number[]) => values.map((v, i) => `${(i / (values.length - 1)) * 680},${190 - v * 2.15}`).join(" ");
  const currentPoints = points(current);
  const previousPoints = points(previous);
  const area = `0,190 ${currentPoints} 680,190`;
  return <div className="relative mt-5">
    <div className="absolute inset-0 flex flex-col justify-between pb-8 pt-1">{[0,1,2,3].map(n=><div key={n} className="border-t border-dashed border-[#e8e5de]"/>)}</div>
    <svg viewBox="0 0 680 210" className="relative z-10 h-[220px] w-full overflow-visible" preserveAspectRatio="none" role="img" aria-label="Graphique d'évolution comparant la période actuelle à la période précédente">
      <defs><linearGradient id="revenueFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#b89555" stopOpacity=".25"/><stop offset="100%" stopColor="#b89555" stopOpacity="0"/></linearGradient></defs>
      <polygon points={area} fill="url(#revenueFill)"/>
      <polyline points={previousPoints} fill="none" stroke="#aeb8b4" strokeWidth="2" strokeDasharray="5 6" strokeLinecap="round" strokeLinejoin="round"/>
      <polyline points={currentPoints} fill="none" stroke="#18384a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
      {current.map((v,i)=><circle key={i} cx={(i/(current.length-1))*680} cy={190-v*2.15} r={i===current.length-1?5:2.4} fill={i===current.length-1?"#b89555":"#18384a"} stroke="#fff" strokeWidth="2"/>)}
    </svg>
    <div className="mt-1 flex justify-between gap-2 text-[10px] text-[#879198]">{labels.map((label,i)=><span key={i}>{label}</span>)}</div>
  </div>;
}

function Donut({ items }: { items: {label:string;value:number;color:string}[] }) {
  let offset = 0;
  const circles = items.map(item => {
    const dash = item.value * 2.64;
    const part = { ...item, dash, offset };
    offset += dash;
    return part;
  });
  return <div className="flex items-center gap-6">
    <div className="relative h-[142px] w-[142px] shrink-0">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90"><circle cx="60" cy="60" r="42" fill="none" stroke="#eeeae2" strokeWidth="13"/>{circles.map((c,i)=><circle key={i} cx="60" cy="60" r="42" fill="none" stroke={c.color} strokeWidth="13" strokeDasharray={`${c.dash} 264`} strokeDashoffset={-c.offset} strokeLinecap="butt"/>)}</svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center"><strong className="text-2xl font-semibold text-[#172b3a]">100%</strong><span className="text-[9px] uppercase tracking-wider text-[#879198]">Répartition</span></div>
    </div>
    <div className="min-w-0 flex-1 space-y-3">{items.map(item=><div key={item.label} className="flex items-center justify-between gap-2 text-xs"><span className="flex min-w-0 items-center gap-2 text-[#64717b]"><i className="h-2 w-2 shrink-0" style={{background:item.color}}/><span className="truncate">{item.label}</span></span><strong className="text-[#172b3a]">{item.value}%</strong></div>)}</div>
  </div>;
}

export function ProfessionalDashboard() {
  const [type,setType] = useState<BusinessType>("store");
  const [range,setRange] = useState("30 derniers jours");
  const [customStart,setCustomStart] = useState("2026-11-04");
  const [customEnd,setCustomEnd] = useState("2026-12-03");
  const [chartMode,setChartMode] = useState<"revenue"|"costs"|"profit"|"activity">("revenue");
  const [mobileOpen,setMobileOpen] = useState(false);
  const data = useMemo(()=>datasets[type],[type]);
  const periodDays = useMemo(() => {
    if (range === "7 derniers jours") return 7;
    if (range === "90 derniers jours") return 90;
    if (range === "Cette année") return 365;
    if (range !== "Personnalisée") return 30;
    const start = new Date(customStart + "T12:00:00");
    const end = new Date(customEnd + "T12:00:00");
    if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime()) || end < start) return 30;
    return Math.max(1,Math.floor((end.getTime()-start.getTime())/86400000)+1);
  },[range,customStart,customEnd]);
  const sampleCount = Math.min(12,Math.max(2,Math.ceil(periodDays/7)));
  const sample = (values:number[]) => Array.from({length:sampleCount},(_,i)=>values[Math.round(i*(values.length-1)/(sampleCount-1))]);
  const revenueTotal = Number(data.chartMetric.replace(/[^0-9,]/g,"").replace(",","."));
  const chartFactors = {revenue:1,costs:.62,profit:.38,activity:.72};
  const chartTitles = {revenue:data.chartTitle,costs:"Évolution des coûts estimés",profit:"Évolution du bénéfice estimé",activity:"Évolution du volume d'activité"};
  const chartTotal = chartMode==="costs"?revenueTotal*.62:chartMode==="profit"?revenueTotal*.38:chartMode==="activity"?Number(data.metrics[1].value.replace(/[^0-9,]/g,"").replace(",",".")):revenueTotal;
  const chartCurrent = sample(data.series).map(v=>v*chartFactors[chartMode]);
  const chartPrevious = sample(data.comparison).map(v=>v*chartFactors[chartMode]);
  const chartLabels = Array.from({length:Math.min(7,sampleCount)},(_,i)=>{
    const start = new Date((range==="Personnalisée"?customStart:"2026-12-03")+"T12:00:00");
    if (range!=="Personnalisée") start.setDate(start.getDate()-periodDays+1);
    const date = new Date(start);
    date.setDate(date.getDate()+Math.round(i*(periodDays-1)/(Math.min(7,sampleCount)-1)));
    return date.toLocaleDateString("fr-FR",{day:"2-digit",month:"short"});
  });
  const formatMoney = (v:number) => "$"+Math.round(v).toLocaleString("fr-FR");
  const financeMetrics = [
    {label:"Coûts estimés",value:formatMoney(revenueTotal*.62),change:"62 % du CA",up:false,note:"hypothèse de démonstration"},
    {label:"Bénéfice estimé",value:formatMoney(revenueTotal*.38),change:"38 % du CA",up:true,note:"hypothèse de démonstration"},
    {label:"Marge estimée",value:"38,0 %",change:"marge simulée",up:true,note:"à recalculer avec les coûts réels"},
  ];
  const nav = [
    {label:"Vue d'ensemble",icon:LayoutDashboard,active:true},
    {label:"Commandes & activité",icon:ClipboardList},
    {label:"Catalogue & services",icon:Package},
    {label:"Clients",icon:Users},
    {label:"Analyses",icon:ChartNoAxesCombined},
  ];
  return <div className="min-h-screen bg-[#f4f3ef] text-[#172b3a]">
    <aside className={`fixed inset-y-0 left-0 z-40 flex w-[258px] flex-col border-r border-[#e5e2da] bg-[#fbfaf7] transition-transform duration-200 lg:translate-x-0 ${mobileOpen?"translate-x-0":"-translate-x-full"}`}>
      <div className="flex h-[76px] items-center justify-between border-b border-[#e9e6df] px-6"><a href="/" className="text-[21px] font-semibold tracking-[-.06em]">shop<span className="text-[#b89555]">.</span>rdc</a><button onClick={()=>setMobileOpen(false)} className="lg:hidden" aria-label="Fermer le menu"><X size={19}/></button></div>
      <div className="px-4 pt-6"><p className="px-3 text-[9px] font-semibold uppercase tracking-[.18em] text-[#9aa1a2]">Espace professionnel</p><div className="mt-3 flex items-center gap-3 border border-[#e8e4dc] bg-white p-3"><div className="flex h-9 w-9 items-center justify-center bg-[#e8e2d6] text-xs font-semibold text-[#715d3b]">AM</div><div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold">Atelier Mwezi</p><p className="mt-1 text-[10px] text-[#879198]">Compte de démonstration</p></div><ChevronDown size={14} className="text-[#879198]"/></div></div>
      <nav className="mt-8 px-4"><p className="px-3 pb-3 text-[9px] font-semibold uppercase tracking-[.18em] text-[#9aa1a2]">Gestion</p>{nav.map(item=><Link key={item.label} href={item.label==="Vue d'ensemble"?"/espace-pro":item.label==="Commandes & activité"?"/espace-pro/commandes":"/espace-pro/activite"} className={`mb-1 flex w-full items-center gap-3 px-3 py-3 text-left text-xs transition-colors ${item.active?"bg-[#172b3a] text-white":"text-[#65727a] hover:bg-[#f0eee8]"}`}><item.icon size={16}/>{item.label}{item.label==="Commandes & activité"&&<span className="ml-auto text-[10px] opacity-70">8</span>}</Link>)}</nav>
      <div className="mt-auto px-4 pb-5"><div className="mb-4 border border-[#e8e4dc] bg-[#f4f1e9] p-4"><div className="flex items-center gap-2 text-[#9b7841]"><Sparkles size={14}/><span className="text-[10px] font-semibold uppercase tracking-wider">Shop RDC Insights</span></div><p className="mt-2 text-xs font-medium leading-5">Vos données, des décisions plus éclairées.</p><p className="mt-1 text-[10px] leading-4 text-[#7d8585]">Bientôt : recommandations intelligentes et prévisions.</p></div><Link href="/espace-pro/activite" className="flex w-full items-center gap-3 px-3 py-2.5 text-xs text-[#65727a] hover:bg-[#f0eee8]"><Settings2 size={16}/>Outils par secteur</Link><button className="flex w-full items-center gap-3 px-3 py-2.5 text-xs text-[#65727a] hover:bg-[#f0eee8]"><LifeBuoy size={16}/>Centre d'aide</button></div>
    </aside>
    {mobileOpen&&<button aria-label="Fermer le menu" onClick={()=>setMobileOpen(false)} className="fixed inset-0 z-30 bg-[#172b3a]/30 lg:hidden"/>}
    <div className="lg:pl-[258px]">
      <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-[#e5e2da] bg-[#fbfaf7]/95 px-5 backdrop-blur-sm md:px-9">
        <div className="flex items-center gap-3"><button onClick={()=>setMobileOpen(true)} className="lg:hidden" aria-label="Ouvrir le menu"><Menu size={20}/></button><div><p className="text-[10px] text-[#899295]">Jeudi 3 décembre 2026</p><p className="mt-1 text-sm font-semibold">Bonjour, Atelier Mwezi <span className="text-[#b89555]">.</span></p></div></div>
        <div className="flex items-center gap-2 md:gap-4"><button aria-label="Rechercher" className="hidden h-9 w-9 items-center justify-center text-[#758087] hover:bg-[#f0eee8] sm:flex"><Search size={17}/></button><button aria-label="Notifications" className="relative flex h-9 w-9 items-center justify-center text-[#758087] hover:bg-[#f0eee8]"><Bell size={17}/><i className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#b89555]"/></button><div className="hidden h-8 w-px bg-[#e5e2da] sm:block"/><div className="flex h-9 w-9 items-center justify-center bg-[#172b3a] text-[10px] font-semibold text-white">AM</div></div>
      </header>
      <main className="mx-auto max-w-[1500px] px-5 py-8 md:px-9 md:py-10">
        <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-end"><div><div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[.16em] text-[#9b7841]"><span className="h-px w-6 bg-[#b89555]"/>Tableau de pilotage</div><h1 className="mt-3 text-[30px] font-semibold tracking-[-.045em] sm:text-[36px]">{data.title}</h1><p className="mt-2 max-w-xl text-sm leading-6 text-[#788389]">{data.subtitle}</p></div><div className="flex flex-wrap items-center gap-2"><label className="relative"><span className="sr-only">Type d'activité</span><select value={type} onChange={e=>setType(e.target.value as BusinessType)} className="h-11 min-w-[205px] appearance-none border border-[#dedbd3] bg-[#fbfaf7] pl-4 pr-10 text-xs font-medium outline-none focus:border-[#b89555]">{businessTypes.map(b=><option key={b.id} value={b.id}>{b.label}</option>)}</select><ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#788389]"/></label><label className="relative"><span className="sr-only">Période</span><select value={range} onChange={e=>setRange(e.target.value)} className="h-11 appearance-none border border-[#dedbd3] bg-[#fbfaf7] pl-4 pr-9 text-xs outline-none focus:border-[#b89555]"><option>7 derniers jours</option><option>30 derniers jours</option><option>90 derniers jours</option><option>Cette année</option><option>Personnalisée</option></select><ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#788389]"/></label>{range==="Personnalisée"&&<div className="flex flex-wrap items-center gap-2"><label className="text-[10px] text-[#788389]">Du <input aria-label="Date de début" type="date" value={customStart} max={customEnd} onChange={e=>setCustomStart(e.target.value)} className="ml-1 h-11 border border-[#dedbd3] bg-[#fbfaf7] px-2 text-xs"/></label><label className="text-[10px] text-[#788389]">Au <input aria-label="Date de fin" type="date" value={customEnd} min={customStart} onChange={e=>setCustomEnd(e.target.value)} className="ml-1 h-11 border border-[#dedbd3] bg-[#fbfaf7] px-2 text-xs"/></label></div>}<button className="flex h-11 items-center gap-2 border border-[#dedbd3] bg-[#fbfaf7] px-3 text-xs text-[#65727a] hover:bg-white"><Download size={14}/><span className="hidden sm:inline">Exporter</span></button></div></div>
        <div className="mt-6 flex items-center gap-2 border border-[#e5ddca] bg-[#f5f0e4] px-4 py-3 text-[11px] text-[#806b43]"><Activity size={14}/><span><strong>Données de démonstration.</strong> Les coûts (62 %) et bénéfices (38 %) sont des hypothèses de simulation, pas des résultats comptables.</span></div>
        <section className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">{[...data.metrics,...financeMetrics].map((m,i)=><article key={m.label} className="border border-[#e7e4dc] bg-[#fbfaf7] p-5"><div className="flex items-center justify-between"><p className="text-xs text-[#7c878b]">{m.label}</p><span className="flex h-8 w-8 items-center justify-center bg-[#f0eee8] text-[#8b784f]">{[Wallet,ShoppingBag,ChartNoAxesCombined,Users].map((Icon,j)=>j===i?<Icon key={j} size={15}/>:null)}</span></div><div className="mt-4 flex flex-wrap items-end justify-between gap-2"><strong className="text-[28px] font-semibold tracking-[-.04em]">{m.value}</strong><span className="mb-1 flex items-center gap-1 text-[10px] font-semibold text-[#4e806a]">{m.up?<ArrowUpRight size={13}/>:<ArrowDownRight size={13}/>}{m.change}</span></div><p className="mt-2 text-[10px] text-[#9aa1a2]">{m.note}</p><div className="mt-4 h-[2px] bg-[#eeeae2]"><div className="h-full bg-[#b89555]" style={{width:`${[76,61,48,68][i]}%`}}/></div></article>)}</section>
        <section className="mt-4 grid gap-4 2xl:grid-cols-[1.65fr_1fr]">
          <article className="border border-[#e7e4dc] bg-[#fbfaf7] p-5 md:p-6"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-sm font-semibold">{chartTitles[chartMode]}</p><p className="mt-1 text-[10px] text-[#929b9d]">{range==="Personnalisée"?customStart+" → "+customEnd:range} · Comparaison avec la période précédente</p></div><label><span className="sr-only">Indicateur du graphique</span><select value={chartMode} onChange={e=>setChartMode(e.target.value as typeof chartMode)} className="h-9 border border-[#dedbd3] bg-white px-3 text-[10px] outline-none"><option value="revenue">Chiffre d'affaires</option><option value="costs">Coûts estimés</option><option value="profit">Bénéfice estimé</option><option value="activity">Volume d'activité</option></select></label></div><div className="mt-5 flex items-end gap-3"><strong className="text-[32px] font-semibold tracking-[-.05em]">{chartMode==="activity"?"":"$"}{Math.round(chartTotal).toLocaleString("fr-FR")}</strong><span className="mb-1 text-[10px] font-medium text-[#9b7841]">Estimation de démonstration</span></div><AreaChart current={chartCurrent} previous={chartPrevious} labels={chartLabels}/><div className="mt-4 flex flex-wrap gap-5 text-[10px] text-[#788389]"><span className="flex items-center gap-2"><i className="h-[3px] w-5 bg-[#18384a]"/>Période actuelle</span><span className="flex items-center gap-2"><i className="h-[2px] w-5 border-t-2 border-dashed border-[#aeb8b4]"/>Période précédente</span></div></article>
          <article className="border border-[#e7e4dc] bg-[#fbfaf7] p-5 md:p-6"><div><p className="text-sm font-semibold">{data.distributionTitle}</p><p className="mt-1 text-[10px] text-[#929b9d]">Répartition de l'activité</p></div><div className="mt-7"><Donut items={data.distribution}/></div><div className="mt-7 border-t border-[#ebe8e1] pt-4"><div className="flex items-center justify-between text-[11px]"><span className="text-[#788389]">Analyse de la période</span><span className="font-medium text-[#9b7841]">Voir le rapport <ArrowUpRight size={12} className="inline"/></span></div></div></article>
        </section>
        <section className="mt-4 grid gap-4 2xl:grid-cols-[1.5fr_1fr]">
          <article className="border border-[#e7e4dc] bg-[#fbfaf7]"><div className="flex items-center justify-between border-b border-[#ebe8e1] px-5 py-5 md:px-6"><div><h2 className="text-sm font-semibold">{data.tableTitle}</h2><p className="mt-1 text-[10px] text-[#929b9d]">Suivi des dernières opérations enregistrées</p></div><button className="text-[10px] font-semibold text-[#9b7841]">Tout afficher <ArrowUpRight size={12} className="inline"/></button></div><div className="divide-y divide-[#efede7]">{data.rows.map((r,i)=><div key={r.name} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 md:px-6"><div className="flex min-w-[190px] items-center gap-3"><span className="flex h-9 w-9 items-center justify-center bg-[#f0eee8] text-[#7a806f]">{i===0?<ShoppingBag size={15}/>:i===1?<CalendarDays size={15}/>:i===2?<Users size={15}/>:<ClipboardList size={15}/>}</span><span><strong className="block text-xs font-medium">{r.name}</strong><small className="mt-1 block text-[10px] text-[#929b9d]">{r.detail}</small></span></div><div className="ml-12 flex items-center gap-4 sm:ml-0"><strong className="text-xs font-semibold">{r.amount}</strong><span className={`min-w-[94px] px-2 py-1 text-center text-[9px] ${r.tone==="green"?"bg-[#e9f0eb] text-[#4d7862]":r.tone==="gold"?"bg-[#f5efdf] text-[#92743e]":"bg-[#edf0f1] text-[#64717b]"}`}>{r.status}</span></div></div>)}</div></article>
          <article className="border border-[#e7e4dc] bg-[#fbfaf7] p-5 md:p-6"><div className="flex items-center justify-between"><div><h2 className="text-sm font-semibold">Aperçu opérationnel</h2><p className="mt-1 text-[10px] text-[#929b9d]">Points à surveiller aujourd'hui</p></div><span className="flex h-8 w-8 items-center justify-center bg-[#f0eee8] text-[#9b7841]"><Clock3 size={15}/></span></div><div className="mt-5 space-y-4"><div className="flex gap-3"><span className="mt-0.5 h-2 w-2 bg-[#b89555]"/><div><p className="text-xs font-medium">8 éléments nécessitent votre attention</p><p className="mt-1 text-[10px] leading-4 text-[#929b9d]">Consultez les demandes en attente et les opérations à confirmer.</p></div></div><div className="flex gap-3"><span className="mt-0.5 h-2 w-2 bg-[#8c9b91]"/><div><p className="text-xs font-medium">Votre activité reste régulière</p><p className="mt-1 text-[10px] leading-4 text-[#929b9d]">Les indicateurs de démonstration montrent une progression sur la période.</p></div></div><div className="flex gap-3"><span className="mt-0.5 h-2 w-2 bg-[#18384a]"/><div><p className="text-xs font-medium">Complétez votre vitrine professionnelle</p><p className="mt-1 text-[10px] leading-4 text-[#929b9d]">Ajoutez des photos, vos horaires et vos informations de contact.</p></div></div></div><button className="mt-7 flex w-full items-center justify-center gap-2 border border-[#dcd7cb] py-3 text-[10px] font-semibold hover:bg-[#f4f1e9]">Gérer ma boutique <ArrowUpRight size={13}/></button></article>
        </section>
        <footer className="mt-8 flex flex-col justify-between gap-2 border-t border-[#e3e0d8] pt-5 text-[10px] text-[#9aa1a2] sm:flex-row"><span>SHOP RDC · ESPACE PROFESSIONNEL</span><span>Interface de démonstration · Les données ne sont pas connectées à un backend</span></footer>
      </main>
    </div>
  </div>;
}
