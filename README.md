# Portfolio — Armel Bossoukpo

Portfolio personnel d'Armel Bossoukpo (développeur full stack, génie logiciel & réseaux), développé avec React, TypeScript, Vite, Tailwind CSS v4, Framer Motion (`LazyMotion`) et `react-i18next` (FR / EN), déployé sur GitHub Pages (`https://Armel2300.github.io/`).

## Installation

Prérequis : Node.js 22+ et npm.

```bash
npm install
```

Lancer le serveur de développement :

```bash
npm run dev
```

## Scripts disponibles

| Script                 | Description                                                                                                        |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `npm run dev`          | Démarre le serveur Vite en développement                                                                           |
| `npm run build`        | Vérifie les types (`tsc -b`), construit `dist/` et génère les pages SEO pré-rendues, `sitemap.xml` et `robots.txt` |
| `npm run preview`      | Prévisualise le build de production (`dist/`) en local                                                             |
| `npm run typecheck`    | Vérifie le typage TypeScript strict sans émettre de fichiers                                                       |
| `npm run lint`         | Exécute ESLint sur l'ensemble du projet                                                                            |
| `npm run check:i18n`   | Vérifie la parité des clés entre `fr.json` et `en.json`                                                            |
| `npm run format`       | Formate le code avec Prettier                                                                                      |
| `npm run format:check` | Vérifie le formatage Prettier                                                                                      |

## Variables d'environnement

Copier `.env.example` vers `.env` en local (non versionné) :

```env
VITE_BASE_PATH=/
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

- `VITE_BASE_PATH` : chemin de base Vite (`/` pour `Armel2300.github.io`).
- `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` : identifiants publics EmailJS. Tant qu'ils sont vides, le formulaire affiche un repli honnête avec le lien e-mail direct.

## Configuration EmailJS

1. Créer un service et un modèle d'e-mail sur [EmailJS](https://www.emailjs.com/).
2. Variables attendues par le modèle (`src/lib/emailjs.ts`) : `from_name`, `from_email`, `reply_to`, `subject`, `message`.
3. Renseigner les trois variables `VITE_EMAILJS_*` dans `.env` en local et dans **Settings → Secrets and variables → Actions** du dépôt GitHub pour le déploiement.

## Déploiement GitHub Pages

Le workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) déploie automatiquement sur GitHub Pages à chaque push sur `main` :

1. Activer **Settings → Pages → Source : GitHub Actions** sur le dépôt `Armel2300.github.io`.
2. Ajouter les trois secrets `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` et `VITE_EMAILJS_PUBLIC_KEY` dans **Settings → Secrets and variables → Actions**.
3. Le workflow exécute `npm ci`, `check:i18n`, `typecheck`, `lint`, `build`, copie `dist/index.html` vers `dist/404.html` pour le routage SPA et publie `dist/` via `actions/deploy-pages@v4`.

## Où modifier chaque contenu

| Élément                                                                                                  | Fichier(s)                                                                                 |
| -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Identité, palette active (`lumiere`, `nuit`, `lagon`, `crepuscule`, `emeraude`), URLs, réseaux, drapeaux | `src/config/site.ts`                                                                       |
| Tokens de couleurs et palettes                                                                           | `src/styles/tokens.css`                                                                    |
| Ordre de navigation                                                                                      | `src/config/navigation.ts`                                                                 |
| SEO (titres, descriptions, images OG)                                                                    | `src/config/seo.ts`, `src/lib/seo.ts`, `src/seo/prerenderData.ts`                          |
| Textes d'interface FR / EN                                                                               | `src/i18n/locales/fr.json`, `src/i18n/locales/en.json`                                     |
| À propos                                                                                                 | `src/content/fr/about.ts`, `src/content/en/about.ts`                                       |
| Projets et fiches `/projects/:slug`                                                                      | `src/content/fr/projects.ts`, `src/content/en/projects.ts`                                 |
| Compétences                                                                                              | `src/data/skills.ts`                                                                       |
| Certifications                                                                                           | `src/data/certifications.ts`                                                               |
| Parcours (Expérience, Formation, En cours)                                                               | `src/content/fr/parcours.ts`, `src/content/en/parcours.ts`                                 |
| Prestations                                                                                              | `src/content/fr/services.ts`, `src/content/en/services.ts`                                 |
| Notice de confidentialité (`/privacy`)                                                                   | `src/content/fr/privacy.ts`, `src/content/en/privacy.ts`                                   |
| CV PDF FR / EN                                                                                           | `public/documents/cv-armel-bossoukpo-fr.pdf`, `public/documents/cv-armel-bossoukpo-en.pdf` |
| Photo portrait et visuels OG                                                                             | `public/images/`, `public/og/`                                                             |

> Les éléments en attente de confirmation ou de saisie finale sont recensés dans [PLACEHOLDERS.md](PLACEHOLDERS.md).
