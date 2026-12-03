# Shop RDC

Marketplace multiservices congolaise — prototype web interactif de démonstration.

## Stack

- Next.js 15.5 / App Router
- React 19 et TypeScript
- Tailwind CSS v4
- ESLint 8 avec configuration Next.js
- Framer Motion et React Three Fiber / Drei disponibles pour les prochaines interactions animées et scènes 3D

## Fonctionnalités du prototype

- Accueil marketplace responsive
- Catalogue avec recherche par produit, boutique, catégorie et ville
- Fiches produits détaillées : description, caractéristiques, stock fictif et vendeur
- Pages individuelles de boutiques : présentation, histoire et catalogue vendeur
- Panier persistant dans le navigateur (localStorage) : ajout, quantité, suppression et total
- Navigation catalogue → fiche produit → boutique → panier
- Visuels produits stylisés en CSS avec profondeur et animations discrètes

## Démarrage

```bash
npm install
npm run dev
```

Ouvrir http://localhost:3000.

## Vérifications locales

```bash
npm run typecheck
npm run lint
npm run build
```

## Routes de démonstration

- `/` — marketplace
- `/produit/sac-nuru-cuir-cognac` — fiche produit
- `/boutique/atelier-mwezi` — boutique
- `/panier` — panier

Les boutiques, produits, stocks et prix sont fictifs. Le panier est enregistré uniquement dans le navigateur. Aucun paiement, compte utilisateur, commande réelle ou service backend n'est connecté.
