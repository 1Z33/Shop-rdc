export type ProductShape = "bag" | "bottle" | "shoe" | "watch";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  shop: string;
  shopSlug: string;
  price: number;
  city: string;
  tone: string;
  shape: ProductShape;
  description: string;
  details: string[];
  stock: number;
  featured?: boolean;
};

export type Shop = {
  slug: string;
  name: string;
  city: string;
  category: string;
  description: string;
  story: string;
  initials: string;
  accent: string;
  productIds: string[];
};

export type ActivitySector = {
  name: string;
  examples: string;
  model: string;
  description: string;
};

export const categories = [
  "Mode & accessoires",
  "Beauté & coiffure",
  "Restaurants & alimentation",
  "Hôtels & hébergement",
  "Électronique & technologie",
  "Maison & décoration",
  "Automobile & transport",
  "Immobilier & construction",
  "Santé & bien-être",
  "Éducation & formation",
  "Événementiel & création",
  "Services aux particuliers et entreprises",
];

export const activitySectors: ActivitySector[] = [
  {
    name: "Boutiques et magasins",
    examples: "Mode, chaussures, cosmétiques, téléphones, meubles, électroménager",
    model: "Catalogue, stock et panier",
    description: "Présenter les articles, afficher les prix et recevoir des commandes.",
  },
  {
    name: "Salons et beauté",
    examples: "Salons de coiffure, barbiers, instituts, maquilleurs, ongleries",
    model: "Prestations et rendez-vous",
    description: "Afficher les services, les tarifs, les horaires et les disponibilités.",
  },
  {
    name: "Restaurants et alimentation",
    examples: "Restaurants, fast-foods, cafés, pâtisseries, traiteurs, boulangeries",
    model: "Menu et commandes",
    description: "Publier un menu, recevoir des commandes et organiser retrait ou livraison.",
  },
  {
    name: "Hôtels et hébergement",
    examples: "Hôtels, résidences, appartements meublés, maisons d'hôtes",
    model: "Chambres et réservations",
    description: "Présenter les chambres, les équipements, les prix par nuit et les disponibilités.",
  },
  {
    name: "Garages et automobile",
    examples: "Garages, mécaniciens, car wash, pièces détachées, location de véhicules",
    model: "Services, devis et rendez-vous",
    description: "Décrire les interventions, recevoir des demandes de devis et fixer des rendez-vous.",
  },
  {
    name: "Technologie et réparation",
    examples: "Informatique, téléphonie, réparation, accessoires et assistance numérique",
    model: "Produits et prestations",
    description: "Vendre du matériel et présenter les services de réparation ou d'assistance.",
  },
  {
    name: "Maison, artisanat et construction",
    examples: "Mobilier, décoration, plomberie, électricité, peinture, matériaux",
    model: "Catalogue et demandes de devis",
    description: "Mettre en valeur les réalisations, les matériaux et les prestations sur mesure.",
  },
  {
    name: "Transport et logistique",
    examples: "Transporteurs, déménagement, livraison, location et navettes",
    model: "Offres et demandes de service",
    description: "Présenter les zones desservies, les formules et recevoir des demandes.",
  },
  {
    name: "Immobilier",
    examples: "Agences, propriétaires, locations, ventes et gestion immobilière",
    model: "Annonces et visites",
    description: "Publier des biens avec photos, caractéristiques et demandes de visite.",
  },
  {
    name: "Santé et bien-être",
    examples: "Centres de bien-être, salles de sport, nutrition, cabinets et laboratoires",
    model: "Prestations et prise de contact",
    description: "Présenter les services et faciliter les demandes de rendez-vous, dans le respect des règles du secteur.",
  },
  {
    name: "Éducation et formation",
    examples: "Centres de formation, cours particuliers, écoles et ateliers",
    model: "Programmes et inscriptions",
    description: "Présenter les formations, les programmes, les tarifs et les demandes d'inscription.",
  },
  {
    name: "Événementiel et création",
    examples: "Photographes, vidéastes, décorateurs, DJs et organisateurs",
    model: "Portfolio, forfaits et réservation",
    description: "Montrer les réalisations, détailler les forfaits et recevoir des demandes de disponibilité.",
  },
  {
    name: "Services professionnels",
    examples: "Comptabilité, conseil, agences, nettoyage et maintenance",
    model: "Prestations et demandes de devis",
    description: "Présenter les compétences, les offres et les moyens de contacter un prestataire.",
  },
];

export const shops: Shop[] = [
  {
    slug: "atelier-mwezi",
    name: "Atelier Mwezi",
    city: "Kinshasa",
    category: "Maroquinerie & accessoires",
    description: "Des accessoires de caractère, dessinés avec soin et inspirés par le quotidien congolais.",
    story: "Atelier Mwezi imagine des pièces intemporelles qui privilégient les lignes sobres, les matières expressives et le travail bien fini. Chaque création est pensée pour accompagner le quotidien avec élégance.",
    initials: "AM",
    accent: "#a66c46",
    productIds: ["p1", "p4"],
  },
  {
    slug: "maison-senteur",
    name: "Maison Senteur",
    city: "Lubumbashi",
    category: "Parfumerie",
    description: "Une sélection de fragrances pour révéler une signature personnelle.",
    story: "Maison Senteur sélectionne des fragrances élégantes et accessibles. La boutique met l'accent sur le conseil, la découverte olfactive et une expérience d'achat simple.",
    initials: "MS",
    accent: "#435c54",
    productIds: ["p2"],
  },
  {
    slug: "kivu-studio",
    name: "Kivu Studio",
    city: "Goma",
    category: "Mode urbaine",
    description: "Un vestiaire contemporain inspiré par l'énergie des villes congolaises.",
    story: "Kivu Studio propose des essentiels urbains aux silhouettes simples et affirmées. Une approche décontractée, avec une attention particulière portée au confort.",
    initials: "KS",
    accent: "#8b9b91",
    productIds: ["p3"],
  },
];

export const products: Product[] = [
  {
    id: "p1", slug: "sac-nuru-cuir-cognac", name: "Sac Nuru — Cuir cognac",
    category: "Mode", shop: "Atelier Mwezi", shopSlug: "atelier-mwezi",
    price: 68, city: "Kinshasa", tone: "#a66c46", shape: "bag",
    description: "Un sac structuré aux lignes épurées, conçu pour accompagner les journées actives comme les sorties. Sa teinte cognac apporte une touche chaleureuse et facile à associer.",
    details: ["Silhouette structurée", "Finition cognac", "Format quotidien", "Vendu par Atelier Mwezi"],
    stock: 8, featured: true,
  },
  {
    id: "p2", slug: "parfum-elegance-50-ml", name: "Parfum Élégance 50 ml",
    category: "Beauté", shop: "Maison Senteur", shopSlug: "maison-senteur",
    price: 42, city: "Lubumbashi", tone: "#435c54", shape: "bottle",
    description: "Une fragrance élégante présentée dans un flacon compact. Une proposition raffinée pour celles et ceux qui aiment les signatures discrètes.",
    details: ["Contenance : 50 ml", "Flacon vaporisateur", "Format facile à transporter", "Vendu par Maison Senteur"],
    stock: 14, featured: true,
  },
  {
    id: "p3", slug: "sneakers-kivu", name: "Sneakers Kivu",
    category: "Mode", shop: "Kivu Studio", shopSlug: "kivu-studio",
    price: 55, city: "Goma", tone: "#f4f0e7", shape: "shoe",
    description: "Des sneakers au profil polyvalent, pensées pour un style urbain et un usage quotidien. Leur teinte claire s'accorde facilement avec un vestiaire décontracté.",
    details: ["Style urbain", "Coloris ivoire", "Semelle contrastée", "Vendu par Kivu Studio"],
    stock: 6, featured: true,
  },
  {
    id: "p4", slug: "montre-heritage", name: "Montre Héritage", category: "Accessoires",
    shop: "Atelier Mwezi", shopSlug: "atelier-mwezi", price: 89,
    city: "Kinshasa", tone: "#263e4d", shape: "watch",
    description: "Une montre au dessin classique, avec un cadran sobre et une présence affirmée au poignet. Un accessoire facile à porter au quotidien.",
    details: ["Cadran classique", "Bracelet assorti", "Style intemporel", "Vendu par Atelier Mwezi"],
    stock: 4, featured: true,
  },
];

export const formatUSD = (n: number) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export const getProduct = (slug: string) => products.find((product) => product.slug === slug);
export const getShop = (slug: string) => shops.find((shop) => shop.slug === slug);
