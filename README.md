# Shop RDC

Marketplace multiservices congolaise — prototype web interactif de démonstration.

## Vision

Shop RDC accueille les commerces, les indépendants, les artisans et les petites et moyennes entreprises de nombreux secteurs en RDC. La plateforme ne se limite pas à la vente de produits : elle doit aussi permettre de présenter des prestations, de recevoir des demandes de devis, des commandes et des réservations.

## Secteurs prévus

- Boutiques et magasins : mode, chaussures, cosmétiques, téléphones, meubles et électroménager.
- Beauté : salons de coiffure, barbiers, instituts, maquilleurs et ongleries.
- Restauration : restaurants, fast-foods, cafés, pâtisseries, traiteurs et boulangeries.
- Hébergement : hôtels, résidences, appartements meublés et maisons d'hôtes.
- Automobile : garages, mécaniciens, car wash, pièces détachées et location de véhicules.
- Technologie : vente, réparation informatique et téléphonie, assistance numérique.
- Maison et construction : mobilier, décoration, plomberie, électricité, peinture et matériaux.
- Transport et logistique : transporteurs, livraison, déménagement et location.
- Immobilier : agences, locations, ventes et demandes de visite.
- Santé et bien-être : centres de bien-être, sport et services autorisés du secteur.
- Éducation : écoles, centres de formation, cours et ateliers.
- Événementiel et création : photographie, vidéo, décoration, DJ et organisation.
- Services professionnels : conseil, comptabilité, nettoyage et maintenance.

## Modèles d'activité

Chaque secteur doit disposer d'un parcours adapté :
- Commerce : produits, prix, stock et panier.
- Salon : prestations, tarifs, horaires et rendez-vous.
- Restaurant : menu, commandes, retrait et livraison.
- Hôtel : chambres, équipements, prix par nuit et disponibilités.
- Garage : interventions, demandes de devis et rendez-vous.
- Immobilier : annonces, caractéristiques et visites.
- Prestataire : portfolio, forfaits, demandes de devis ou réservation.

La section des secteurs et les modèles ci-dessus présentent la direction produit. Les réservations, devis, commandes de services et paiements ne sont pas encore des fonctionnalités connectées dans ce prototype.

## Stack

- Next.js 15.5 / App Router
- React 19 et TypeScript
- Tailwind CSS v4
- ESLint 8 avec configuration Next.js
- Framer Motion et React Three Fiber / Drei disponibles pour les prochaines interactions animées et scènes 3D

## Fonctionnalités actuelles du prototype

- Accueil marketplace responsive avec présentation multisectorielle
- Espace professionnel de démonstration sur `/espace-pro` avec tableau de bord analytique adapté à six types d'activité
- Espace métier `/espace-pro/activite` avec formulaires adaptés à 13 secteurs : commerce, restaurant, hôtel, salon, garage, immobilier, transport, éducation, événementiel, services, construction, bien-être et technologie
- Gestion locale des menus, chambres, prestations, interventions, annonces, programmes, forfaits et offres sectorielles
- Prévisualisation des offres saisies dans chaque secteur et suppression des entrées de démonstration
- Indicateurs KPI, graphiques avec sélection du chiffre d'affaires, des coûts estimés, du bénéfice estimé et du volume d'activité
- Filtres de période (7, 30, 90 jours, année) et sélection d'une plage de dates personnalisée
- Premiers indicateurs financiers simulés (coûts, bénéfice et marge), explicitement signalés comme hypothèses de démonstration
- Recherche catalogue enrichie : suggestions instantanées, recherche dans les descriptions/caractéristiques, filtres catégorie et ville, tri par prix ou nom
- Favoris client persistants dans le navigateur, accessibles sur `/favoris`
- Comparateur de trois produits maximum avec prix, vendeur, ville, disponibilité et caractéristiques, sur `/comparateur`
- Recommandations contextuelles basées sur les catégories récemment consultées (avec sélection de repli)
- Profils vendeurs enrichis : identité visuelle, présentation, secteur, ville et catalogue
- Fiches produits détaillées : description, caractéristiques, stock fictif et vendeur
- Pages individuelles de boutiques : présentation, histoire et catalogue vendeur
- Panier persistant dans le navigateur (localStorage) : ajout, quantité, suppression et total
- Navigation catalogue → fiche produit → boutique → panier → formulaire de commande → confirmation → historique client
- Parcours client sectoriel depuis chaque offre : commande, réservation, rendez-vous, devis, visite, demande de transport ou inscription sur `/demande`
- Boîte de réception professionnelle `/espace-pro/demandes` avec consultation et changement du statut des demandes
- Gestion professionnelle des commandes de démonstration et modification de leur statut
- Gestion du catalogue, du profil commercial, des horaires et prévisualisation de la vitrine
- Navigation mobile, états de chargement, page 404, récupération après erreur et focus clavier visibles
- Réduction des animations selon la préférence système et retours accessibles après ajout au panier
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
- `/favoris` — sélection personnelle du client
- `/comparateur` — comparaison de produits
- `/espace-pro` — tableau de bord professionnel (données fictives)
- `/espace-pro/gestion` — catalogue et profil professionnel
- `/espace-pro/activite` — outils métier sectoriels
- `/espace-pro/commandes` — suivi des commandes clients de démonstration
- `/espace-pro/demandes` — boîte de réception des demandes sectorielles
- `/demande` — formulaire client sectoriel (également accessible depuis chaque offre)
- `/espace-pro/apercu` — prévisualisation de la vitrine
- `/commande` — formulaire de commande de démonstration
- `/commande/confirmation` — confirmation locale
- `/commandes` — historique client

Les boutiques, produits, stocks et prix sont fictifs. Le panier, les favoris, les produits à comparer et l’historique de consultation sont enregistrés uniquement dans le navigateur. Les recommandations sont calculées à partir de ces données locales et du catalogue de démonstration. Aucun paiement, compte utilisateur, commande réelle, réservation réelle, demande de devis transmise, avis vérifié, profil vendeur vérifié ou service backend n'est connecté. Les demandes sectorielles et les commandes professionnelles restent stockées dans le navigateur utilisé pour la démonstration : client et professionnel doivent utiliser le même navigateur et le même appareil pour voir le même jeu de données. Aucune notification ni synchronisation multi-appareil n'est active. Les données de l'espace professionnel sont fictives et servent uniquement à présenter les interfaces analytiques.
