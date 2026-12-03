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

export const categories = [
  "Mode & accessoires",
  "Beauté & bien-être",
  "Maison & décoration",
  "Technologie",
  "Services",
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
