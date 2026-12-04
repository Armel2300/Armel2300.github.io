# PLACEHOLDERS À COMPLÉTER

Ce fichier recense toutes les informations manquantes marquées `[À COMPLÉTER : ...]` afin de garantir qu'aucune donnée personnelle, professionnelle ou chiffrée ne soit inventée.

## 1. Identité, contact et liens (`src/config/site.ts`)

- `[À COMPLÉTER : Nom de l’établissement à Cotonou]` — Nom exact de l'école ou université fréquentée à Cotonou.
- `[À COMPLÉTER : Numéro de téléphone]` — Numéro de téléphone professionnel (masqué par défaut via `displayFlags.showPhonePublicly = false`).
- `[À COMPLÉTER : Statut de disponibilité]` — Libellé du badge de disponibilité (`displayFlags.availabilityBadge.label`, bilingue FR/EN). Le badge reste désactivé (`enabled: false`) tant que le statut réel n'est pas fourni.
- `TON_USERNAME_GITHUB` — Remplacer par le véritable nom d'utilisateur GitHub dans `siteConfig.githubUsername` **et** dans `siteConfig.siteUrl` (`https://TON_USERNAME_GITHUB.github.io/`).
- **Liens sociaux** — `siteConfig.socials` est vide par conception. À remplir (LinkedIn, GitHub, autres) lorsque les URL réelles seront fournies, puis activer chaque entrée (`enabled: true`).

> L'e-mail `armelludese015@gmail.com` est renseigné et ne constitue plus un placeholder.

## 2. Médias et documents (`public/`)

- `[À COMPLÉTER : nom-fichier-photo.jpg]` — Photo portrait réelle dans `public/images/` (activer `displayFlags.showPhoto = true` une fois ajoutée).
- `[À COMPLÉTER : portrait]` — Cadre du portrait dans la section Hero : les initiales « AB » sont affichées en attendant la photo réelle.
- `[À COMPLÉTER : cv-armel-bossoukpo-fr.pdf]` — CV PDF en français dans `public/documents/` (activer `displayFlags.showCvDownload = true` une fois ajouté).
- `[À COMPLÉTER : cv-armel-bossoukpo-en.pdf]` — CV PDF en anglais dans `public/documents/`.
- `[À COMPLÉTER : og-image.png]` — Image Open Graph (`1200x630`) dans `public/og/` référencée par `src/config/seo.ts`.

## 3. Configuration EmailJS (`.env.example`)

- `[À COMPLÉTER : EmailJS Service ID]`
- `[À COMPLÉTER : EmailJS Template ID]`
- `[À COMPLÉTER : EmailJS Public Key]`

## 4. Contenus de pages (étapes suivantes)

- `[À COMPLÉTER : politique de confidentialité]` — Contenu juridique de la page `/privacy` (`src/pages/PrivacyPage.tsx`). En attendant, la page affiche un placeholder visible.
