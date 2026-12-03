export type Product = { id:string; name:string; category:string; shop:string; price:number; city:string; tone:string; shape:"bag"|"bottle"|"shoe"|"watch" };
export const categories = ["Mode & accessoires","Beauté & bien-être","Maison & décoration","Technologie","Services"];
export const products:Product[] = [
{id:"p1",name:"Sac Nuru — Cuir cognac",category:"Mode",shop:"Atelier Mwezi",price:68,city:"Kinshasa",tone:"#a66c46",shape:"bag"},
{id:"p2",name:"Parfum Élégance 50 ml",category:"Beauté",shop:"Maison Senteur",price:42,city:"Lubumbashi",tone:"#435c54",shape:"bottle"},
{id:"p3",name:"Sneakers Kivu",category:"Mode",shop:"Kivu Studio",price:55,city:"Goma",tone:"#f4f0e7",shape:"shoe"},
{id:"p4",name:"Montre Héritage",category:"Accessoires",shop:"Atelier Mwezi",price:89,city:"Kinshasa",tone:"#263e4d",shape:"watch"}
];
export const formatUSD=(n:number)=>new Intl.NumberFormat("fr-FR",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(n);
