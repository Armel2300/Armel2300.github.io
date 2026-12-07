# PLACEHOLDERS À COMPLÉTER

Ce fichier recense l'ensemble des informations marquées `[À COMPLÉTER]` ou `[À CONFIRMER]` dans le portfolio afin qu'aucune donnée personnelle, professionnelle ou technique ne soit inventée.

## 1. Médias et documents (`public/` & `src/config/site.ts`)

- **Photo portrait** (`src/config/site.ts` → `photoPath: '/images/[À COMPLÉTER : nom-fichier-photo.jpg]'`) — Ajouter la photo dans `public/images/` et passer `displayFlags.showPhoto` à `true`. Tant qu'elle est absente, le cercle « AB » est affiché dans le Hero.
- **`CV_FR`** (`public/documents/cv-armel-bossoukpo-fr.pdf`) — Détecté automatiquement au build : tant qu'il est absent, le bouton FR est désactivé avec « CV bientôt disponible ».
- **`CV_EN`** (`public/documents/cv-armel-bossoukpo-en.pdf`) — Détecté automatiquement au build : tant qu'il est absent, le bouton EN est désactivé avec « CV bientôt disponible » / « CV coming soon ».
- **Images Open Graph** (`public/og/og-image-fr.png`, `public/og/og-image-en.png`) — Visuels sobres `1200×630` générés en attendant d'éventuels visuels définitifs (`src/config/seo.ts`).

## 2. Configuration EmailJS (`.env` / Secrets GitHub)

- `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` — Laissées vides dans `.env.example` ; à renseigner dans `.env` (local) et dans les secrets GitHub Actions pour activer l'envoi du formulaire.

## 3. Projets (`src/content/fr/projects.ts`, `src/content/en/projects.ts`)

- **`ln-cura-sante-360-bj` (LN CURA / SANTÉ 360 BJ)** : `technologies` (`[À COMPLÉTER]`), `status` (`[À COMPLÉTER]`), `image` (`[À COMPLÉTER : capture]`), `githubUrl`, `demoUrl`, et sections détaillées `/projects/ln-cura-sante-360-bj`.
- **`candy-maison-candy` (CANDY / Maison CANDY)** : `categoryLabel` (`[À COMPLÉTER : catégorie]`), `summary` (`[À COMPLÉTER : description]`), `technologies` (`[À COMPLÉTER]`), `status` (`[À COMPLÉTER]`), `image`, `githubUrl`, `demoUrl`, et fiche détaillée.
- **`shirtvintage-by-judi` (ShirtVintage by Judi)** :
  - `summary` : `Rôle : [À COMPLÉTER : conception, développement, déploiement]`.
  - `note` : `[À CONFIRMER : présence d’un panier ou confirmation directe par WhatsApp sans paiement en ligne.]`
  - `githubUrl` : `[À COMPLÉTER : dépôt, s'il est public]` (bouton GitHub masqué tant que vide).
  - `image` (`[À COMPLÉTER : capture]`) et fiche détaillée.
- **`projets-reseaux-academiques` (Laboratoires réseaux — Cisco Packet Tracer)** : `[À COMPLÉTER : détail de chaque laboratoire]`, `status` (`[À COMPLÉTER]`), `image`, `githubUrl`, et fiche détaillée.
- **`upcoming`** : `[À COMPLÉTER : prochains projets]` pour la carte « À suivre ».

## 4. Certifications (`src/data/certifications.ts`)

- **CCNA : Switching, Routing, and Wireless Essentials** :
  - `issueDate` : `[À COMPLÉTER : date d’obtention]`
  - `badgeImage` : `[À COMPLÉTER : capture du badge Credly]` (cadre propre affiché tant que absent).
- **Langue russe — niveau courant** :
  - `issuer` : `[À COMPLÉTER : organisme]`
  - `issueDate` : `[À COMPLÉTER : date de l’attestation]`
  - `badgeImage` : `[À COMPLÉTER : attestation]`

## 5. Parcours (`src/content/fr/parcours.ts`, `src/content/en/parcours.ts`)

- **Président de la communauté béninoise en Russie (2023–2025)** :
  - `organization` : `[À COMPLÉTER : nom officiel de l’association]`
  - `items` : `[À COMPLÉTER : 2 ou 3 missions réelles]`
- **NevaTravel (Нева) (2021–2022)** :
  - `role` : `[À COMPLÉTER : intitulé du poste]`
- **Formation en anglais (2020–2021)** :
  - `note` : `[À CONFIRMER : nom exact de l’établissement]` (pour _Eagle Vision University, Ghana_).
- **Formation en cours — Oracle Database** :
  - `issuer` : `[À COMPLÉTER : organisme]`
