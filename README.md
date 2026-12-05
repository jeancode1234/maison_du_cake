# La Maison du Cake — site vitrine

Site vitrine premium de la pâtisserie La Maison du Cake, développé avec **Nuxt 4**, **Vue 3**, **Tailwind CSS 3** et **Lucide**.

## Installation

```bash
npm install
cp .env.example .env   # puis renseigner le numéro WhatsApp et l’URL du site
npm run dev            # http://localhost:3000
```

## Scripts

| Commande | Usage |
| --- | --- |
| `npm run dev` | Développement |
| `npm run build` | Build de production (SSR) |
| `npm run generate` | Site statique (dossier `.output/public`), hébergeable partout |
| `npm run preview` | Prévisualiser le build |

## Configuration

Variables d’environnement (`.env`) :

- `NUXT_PUBLIC_WHATSAPP_NUMBER` : numéro au format international, sans « + » ni espaces (ex. `237600000000`). Toutes les commandes et demandes s’ouvrent vers ce numéro.
- `NUXT_PUBLIC_SITE_URL` : URL définitive du site (balises SEO).

## Modifier le contenu

Tout le contenu éditorial est dans `app/data/` :

| Fichier | Contenu |
| --- | --- |
| `site.js` | Coordonnées, horaires, réseaux sociaux, navigation, page À propos |
| `activities.js` | Les huit univers gourmands de l’accueil |
| `products.js` | Catalogue des créations et catégories |
| `services.js` | Prestations de la page Nos services |
| `gallery.js` | Photos de la galerie et de l’accueil |
| `formations.js` | Formations et prochaines sessions |
| `testimonials.js` | Témoignages (à remplacer, `demo: true` = contenu de démonstration) |

Les champs laissés vides (coordonnées, réseaux) ne sont pas inventés : ils s’affichent « À renseigner » ou disparaissent.

## Photographies

Déposer les images dans `public/images/` selon les chemins listés dans `public/images/README.md`.

## Avant la mise en ligne

- Renseigner `NUXT_PUBLIC_WHATSAPP_NUMBER` et tester un envoi depuis chaque formulaire.
- Remplacer les textes de démonstration (créations, témoignages, formations) et compléter l’histoire de la maison.
- Mettre à jour `public/sitemap.xml` et `public/robots.txt` avec le domaine définitif.
- Optimiser les photos (WebP, 1600 px) et compléter les textes alternatifs.

## Structure

```
app/
  assets/css/main.css      Styles globaux, composants utilitaires, animations
  components/
    layout/                Navbar, MobileMenu, Footer
    common/                Logo, PhotoFrame, SectionHeading, WhatsappButton, Lightbox, FormField…
    home/                  Sections de l’accueil
    products/              ProductCard, CategoryFilter
    services/              ServiceCard
    gallery/               GalleryGrid (masonry)
    contact/               OrderForm, InfoForm
  composables/useWhatsApp.js
  data/                    Contenus éditoriaux
  layouts/default.vue
  pages/                   Accueil, créations, services, à propos, galerie, formation, contact
```

## Ajouter une création

Ajouter un objet dans `app/data/products.js`, déposer sa photo dans `public/images/creations/`. Elle apparaît dans le catalogue, dans le filtre de sa catégorie et dans la galerie du catalogue.
