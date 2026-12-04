export type ProductShape = "bag" | "bottle" | "shoe" | "watch";
export type Product = {
  id: string; slug: string; name: string; category: string; shop: string; shopSlug: string;
  price: number; city: string; tone: string; shape: ProductShape; description: string;
  details: string[]; stock: number; featured?: boolean; imageUrl: string;
};
export type Shop = {
  slug: string; name: string; city: string; category: string; description: string;
  story: string; initials: string; accent: string; productIds: string[];
  imageUrl: string; sector: string;
};
export type ActivitySector = { name: string; examples: string; model: string; description: string };

export const categories = [
  "Mode & accessoires","Beauté & coiffure","Restaurants & alimentation","Hôtels & hébergement",
  "Électronique & technologie","Maison & décoration","Automobile & transport",
  "Immobilier & construction","Santé & bien-être","Éducation & formation",
  "Événementiel & création","Services aux particuliers et entreprises",
];
export const activitySectors: ActivitySector[] = [
  {name:"Boutiques et magasins",examples:"Mode, chaussures, cosmétiques, téléphones, meubles, électroménager",model:"Catalogue, stock et panier",description:"Présenter les articles, afficher les prix et recevoir des commandes."},
  {name:"Salons et beauté",examples:"Salons de coiffure, barbiers, instituts, maquilleurs, ongleries",model:"Prestations et rendez-vous",description:"Afficher les services, les tarifs, les horaires et les disponibilités."},
  {name:"Restaurants et alimentation",examples:"Restaurants, fast-foods, cafés, pâtisseries, traiteurs, boulangeries",model:"Menu et commandes",description:"Publier un menu, recevoir des commandes et organiser retrait ou livraison."},
  {name:"Hôtels et hébergement",examples:"Hôtels, résidences, appartements meublés, maisons d'hôtes",model:"Chambres et réservations",description:"Présenter les chambres, les équipements, les prix par nuit et les disponibilités."},
  {name:"Garages et automobile",examples:"Garages, mécaniciens, car wash, pièces détachées, location de véhicules",model:"Services, devis et rendez-vous",description:"Décrire les interventions, recevoir des demandes de devis et fixer des rendez-vous."},
  {name:"Technologie et réparation",examples:"Informatique, téléphonie, réparation, accessoires et assistance numérique",model:"Produits et prestations",description:"Vendre du matériel et présenter les services de réparation ou d'assistance."},
  {name:"Maison, artisanat et construction",examples:"Mobilier, décoration, plomberie, électricité, peinture, matériaux",model:"Catalogue et demandes de devis",description:"Mettre en valeur les réalisations, les matériaux et les prestations sur mesure."},
  {name:"Transport et logistique",examples:"Transporteurs, déménagement, livraison, location et navettes",model:"Offres et demandes de service",description:"Présenter les zones desservies, les formules et recevoir des demandes."},
  {name:"Immobilier",examples:"Agences, propriétaires, locations, ventes et gestion immobilière",model:"Annonces et visites",description:"Publier des biens avec photos, caractéristiques et demandes de visite."},
  {name:"Santé et bien-être",examples:"Centres de bien-être, salles de sport, nutrition, cabinets et laboratoires",model:"Prestations et prise de contact",description:"Présenter les services et faciliter les demandes de rendez-vous."},
  {name:"Éducation et formation",examples:"Centres de formation, cours particuliers, écoles et ateliers",model:"Programmes et inscriptions",description:"Présenter les formations, les programmes, les tarifs et les demandes d'inscription."},
  {name:"Événementiel et création",examples:"Photographes, vidéastes, décorateurs, DJs et organisateurs",model:"Portfolio, forfaits et réservation",description:"Montrer les réalisations, détailler les forfaits et recevoir des demandes."},
  {name:"Services professionnels",examples:"Comptabilité, conseil, agences, nettoyage et maintenance",model:"Prestations et demandes de devis",description:"Présenter les compétences, les offres et les moyens de contacter un prestataire."},
];

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;
const photos = {
  fashion: ["photo-1542291026-7eec264c27ff","photo-1548036328-c9fa89d128fa","photo-1529139574466-a303027c1d8","photo-1491553895911-0055d8b5a6e8","photo-1515886657613-9f3515b0c78f"],
  tech: ["photo-1511707171634-5f897ff02aa9","photo-1517336714731-489689fd1ca8","photo-1523275335684-37898b6baf30","photo-1505740420928-5e560c06d30e","photo-1546868871-7041f2a55e12"],
  beauty: ["photo-1596462502278-27bfdc403348","photo-1608571423902-eed4a5ad8108","photo-1592945403244-b3fbafd7f539","photo-1608248543803-ba4f8c70ae0b","photo-1611930022073-b7a4ba5fcccd"],
  home: ["photo-1555041469-a586c61ea9bc","photo-1616486338812-3dadae4b4ace","photo-1600210492486-724fe5c67fb0","photo-1493663284031-b7e3aefcae8e","photo-1618221195710-dd6b41faaea6"],
  food: ["photo-1546069901-ba9599a7e63c","photo-1565299624946-b28f40a0ae38","photo-1509440159596-0249088772ff","photo-1555939594-58d7cb561ad1","photo-1540189549336-e6e99c3679fe"],
  sport: ["photo-1461896836934-ffe607ba8211","photo-1517836357463-d25dfeac3438","photo-1530549387789-4c1017266635","photo-1571019613454-1cb2f99b2d8b","photo-1518611012118-696072aa579a"],
  auto: ["photo-1492144534655-ae79c964c9d7","photo-1503376780353-7e6692767b70","photo-1486262715619-67b85e0b08d3","photo-1489824904134-891ab64532f1","photo-1487754180451-c456f719a1fc"],
  baby: ["photo-1519689680058-324335c77eba","photo-1516627145497-ae6968895b74","photo-1503919005314-30d93d07d823","photo-1515488042361-ee00e0ddd4e4","photo-1519689680058-324335c77eba"],
  books: ["photo-1507842217343-583bb7270b66","photo-1544947950-fa07a98d237f","photo-1512820790803-83ca734da794","photo-1497633762265-9d179a990aa6","photo-1519682337058-a94d519337bc"],
  jewelry: ["photo-1611652022419-a9419f74343d","photo-1617038220319-276d3cfab638","photo-1611591437281-460bfbe1220a","photo-1535632066927-ab7c9ab60908","photo-1617038220319-276d3cfab638"],
};
type Sector = keyof typeof photos;
const inventories: Record<Sector, string[]> = {
 fashion:["Chemise Oxford","Jean coupe droite","Robe urbaine","Sac quotidien","Sneakers Street","Veste légère","Polo premium","Pantalon chino","Sac à dos","Sandales cuir","T-shirt essentiel","Ensemble décontracté","Ceinture classique","Portefeuille compact","Lunettes solaires","Montre minimaliste","Casquette brodée","Pull en maille","Sac de voyage","Chaussures habillées"],
 tech:["Smartphone 128 Go","Écouteurs sans fil","Ordinateur portable","Montre connectée","Enceinte Bluetooth","Chargeur rapide","Coque antichoc","Clavier mécanique","Souris sans fil","Écran 24 pouces","Tablette tactile","Disque SSD","Power bank","Routeur Wi-Fi","Webcam HD","Casque audio","Manette gaming","Câble USB-C","Support ordinateur","Microphone USB"],
 beauty:["Parfum signature","Crème hydratante","Sérum vitamine C","Huile capillaire","Gel nettoyant","Lait corporel","Palette maquillage","Rouge à lèvres","Shampooing doux","Masque visage","Eau de toilette","Crème solaire","Beurre de karité","Brume parfumée","Soin barbe","Brosse coiffante","Lotion tonique","Gommage doux","Gloss brillant","Coffret beauté"],
 home:["Canapé contemporain","Lampe de table","Table basse","Chaise design","Vase décoratif","Tapis salon","Miroir mural","Étagère bois","Coussin décoratif","Suspension moderne","Commode compacte","Linge de lit","Fauteuil lounge","Horloge murale","Set de table","Rideaux occultants","Table à manger","Panier rangement","Cadre mural","Meuble TV"],
 food:["Café du Kivu 250 g","Miel naturel 500 g","Jus gingembre 1 L","Chocolat artisanal","Granola maison","Huile de palme 1 L","Farine de manioc","Riz parfumé 5 kg","Pâte d'arachide","Thé citronnelle","Confiture mangue","Biscuits artisanaux","Épices maison","Eau minérale pack","Chips banane","Sauce pimentée","Haricots sélection","Maïs moulu 2 kg","Cacao en poudre","Panier découverte"],
 sport:["Tapis de yoga","Haltères 5 kg","Ballon football","Gourde sport","Sac de training","Corde à sauter","Tapis fitness","Gants de gym","Maillot running","Chaussures training","Bandes résistance","Genouillères sport","Chronomètre digital","Vélo fitness","Casque vélo","Serviette microfibre","Brassière sport","Short technique","Sac randonnée","Foam roller"],
 auto:["Kit entretien auto","Huile moteur 5 L","Filtre à air","Chargeur batterie","Compresseur portable","Tapis de voiture","Caméra de recul","Support téléphone","Kit nettoyage","Ampoules LED auto","Cric hydraulique","Housse de siège","Essuie-glaces","Pneu tourisme","Batterie 12 V","Casque moto","Gilet sécurité","Organiseur coffre","Câble démarrage","Pompe à pneus"],
 baby:["Poussette compacte","Siège bébé","Sac à langer","Body coton","Couverture douce","Chaise haute","Jouet sensoriel","Biberon anti-colique","Veilleuse bébé","Tapis d'éveil","Pyjama coton","Porte-bébé","Baignoire bébé","Set repas enfant","Hochet bois","Lit parapluie","Thermomètre bébé","Linge de bain","Boîte rangement","Mobile musical"],
 books:["Roman contemporain","Carnet premium","Livre jeunesse","Agenda annuel","Guide pratique","Stylo plume","Bloc-notes A5","Atlas illustré","Livre de cuisine","Dictionnaire français","Cahier scolaire","Biographie inspirante","Livre business","Marque-page cuir","Set papeterie","Roman policier","Livre de langues","Pochette ordinateur","Calendrier mural","Kit dessin"],
 jewelry:["Collier doré","Bracelet perlé","Boucles d'oreilles","Bague ajustable","Montre élégante","Pendentif minimaliste","Bracelet cuir","Parure cérémonie","Chaîne argentée","Broche artisanale","Bague pierre","Créoles fines","Bracelet manchette","Collier superposé","Bijou de cheville","Boutons de manchette","Porte-bijoux","Coffret cadeau","Bracelet acier","Boucles pendantes"],
};
const shopSeed: {slug:string;name:string;city:string;category:string;sector:Sector;accent:string;description:string}[] = [
{slug:"atelier-mwezi",name:"Atelier Mwezi",city:"Kinshasa",category:"Mode & accessoires",sector:"fashion",accent:"#a66c46",description:"Un vestiaire contemporain et des accessoires de caractère."},
{slug:"maison-senteur",name:"Maison Senteur",city:"Lubumbashi",category:"Beauté & parfumerie",sector:"beauty",accent:"#435c54",description:"Parfums et soins choisis avec exigence."},
{slug:"kivu-studio",name:"Kivu Studio",city:"Goma",category:"Mode urbaine",sector:"fashion",accent:"#8b9b91",description:"Des essentiels urbains inspirés par les villes du Congo."},
{slug:"tech-hub-lubum",name:"Tech Hub Lubum",city:"Lubumbashi",category:"Électronique",sector:"tech",accent:"#35556a",description:"Téléphones, informatique et accessoires connectés."},
{slug:"maison-nova",name:"Maison Nova",city:"Kinshasa",category:"Maison & décoration",sector:"home",accent:"#9b8067",description:"Du mobilier et des objets pour mieux habiter."},
{slug:"saveurs-du-congo",name:"Saveurs du Congo",city:"Kinshasa",category:"Épicerie fine",sector:"food",accent:"#9a6844",description:"Des produits gourmands et des saveurs locales."},
{slug:"sportivo",name:"Sportivo RDC",city:"Kolwezi",category:"Sport & fitness",sector:"sport",accent:"#506b63",description:"L'équipement pour bouger et progresser."},
{slug:"auto-plus",name:"Auto Plus",city:"Lubumbashi",category:"Auto & accessoires",sector:"auto",accent:"#52616b",description:"Accessoires et entretien pour prendre la route."},
{slug:"bebe-doux",name:"Bébé Doux",city:"Kinshasa",category:"Puériculture",sector:"baby",accent:"#b28c7a",description:"Les essentiels du quotidien pour les tout-petits."},
{slug:"librairie-papyrus",name:"Librairie Papyrus",city:"Goma",category:"Livres & papeterie",sector:"books",accent:"#806d50",description:"Livres, fournitures et idées pour apprendre."},
{slug:"or-de-ville",name:"Or de Ville",city:"Kinshasa",category:"Bijoux & accessoires",sector:"jewelry",accent:"#a8894d",description:"Des bijoux raffinés pour les moments précieux."},
{slug:"mode-kin",name:"Mode Kin",city:"Kinshasa",category:"Prêt-à-porter",sector:"fashion",accent:"#735d55",description:"Des pièces actuelles pour toutes les occasions."},
{slug:"digital-house",name:"Digital House",city:"Goma",category:"High-tech",sector:"tech",accent:"#3f6478",description:"Les équipements numériques pour travailler et créer."},
{slug:"deco-katanga",name:"Déco Katanga",city:"Lubumbashi",category:"Décoration",sector:"home",accent:"#9a765c",description:"Une sélection chaleureuse pour votre intérieur."},
{slug:"panier-vert",name:"Le Panier Vert",city:"Kolwezi",category:"Produits alimentaires",sector:"food",accent:"#607b54",description:"Des produits du quotidien et des découvertes locales."},
{slug:"fit-zone",name:"Fit Zone",city:"Kinshasa",category:"Sport & fitness",sector:"sport",accent:"#4b655c",description:"Tout pour l'entraînement et la vie active."},
{slug:"moto-center",name:"Moto Center",city:"Lubumbashi",category:"Mobilité",sector:"auto",accent:"#5b6670",description:"Équipements et accessoires pour vos déplacements."},
{slug:"petit-tresor",name:"Petit Trésor",city:"Goma",category:"Enfants & bébés",sector:"baby",accent:"#a47d78",description:"Des essentiels confortables pour les familles."},
{slug:"savoir-plus",name:"Savoir Plus",city:"Kinshasa",category:"Éducation & livres",sector:"books",accent:"#6e6b55",description:"Des ressources pour apprendre à chaque étape."},
{slug:"atelier-precieux",name:"Atelier Précieux",city:"Lubumbashi",category:"Bijoux",sector:"jewelry",accent:"#a08049",description:"Des accessoires choisis pour leur finesse."},
];
const palette = ["#a66c46","#435c54","#8b9b91","#35556a","#9b8067"];
export const shops: Shop[] = shopSeed.map((s,i)=>({
  ...s, initials:s.name.split(/\\s+/).map(x=>x[0]).join("").slice(0,2).toUpperCase(),
  story:`${s.name} est une boutique de démonstration basée à ${s.city}. Elle sélectionne des articles utiles et actuels, avec une attention portée à la qualité, au conseil et à la proximité.`,
  productIds:Array.from({length:20},(_,n)=>`${s.slug}-${n+1}`),
  imageUrl:photo(photos[s.sector][i%photos[s.sector].length]),
}));
export const products: Product[] = shopSeed.flatMap((s,shopIndex)=>inventories[s.sector].map((name,index)=>{
  const id=`${s.slug}-${index+1}`;
  const imageUrl=photo(photos[s.sector][(index+shopIndex)%photos[s.sector].length]);
  const priceBase={fashion:18,tech:15,beauty:8,home:12,food:3,sport:9,auto:7,baby:6,books:4,jewelry:10}[s.sector];
  const price=priceBase+((index*7+shopIndex*5)%85);
  return {id,slug:id,name,category:s.category,shop:s.name,shopSlug:s.slug,price,city:s.city,tone:palette[shopIndex%palette.length],shape:(["bag","bottle","shoe","watch"] as ProductShape[])[index%4],description:`${name} sélectionné par ${s.name}, à ${s.city}. Un article pensé pour un usage quotidien, avec un excellent équilibre entre style, utilité et budget.`,details:[`Catégorie : ${s.category}`,`Boutique : ${s.name}`,`Disponible à ${s.city}`,"Article de démonstration — prix indicatif"],stock:3+((index*3+shopIndex)%28),featured:index<3,imageUrl};
}));
export const formatUSD=(n:number)=>new Intl.NumberFormat("fr-FR",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(n);
export const getProduct=(slug:string)=>products.find(p=>p.slug===slug);
export const getShop=(slug:string)=>shops.find(s=>s.slug===slug);
