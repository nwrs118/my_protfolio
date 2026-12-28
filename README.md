# `<Neurova space />` — Portfolio (Created by boukrayanaouras)

Portfolio interactif trilingue (**FR / EN / AR** avec support **RTL**) et double thème (**clair / sombre**), créé par **boukrayanaouras** avec **React 19**, **TypeScript**, **Tailwind CSS v4**, **Three.js** et **Recharts**.

## Fonctionnalités

- **Trilingue FR / EN / AR** (avec mise en page RTL automatique et police arabe Cairo)
- **Mode sombre / clair** accessible en permanence depuis la barre de navigation
- **Bouton flèche retour en haut** fluide au défilement
- **Carte d'identité 3D interactive** (inclinaison au survol et retournement recto/verso)
- **Scène 3D interactive** d'architecture logicielle (Three.js)
- **9 projets interactifs & dépôts GitHub** avec recherche et filtrage par catégorie
- **Radar de compétences** interactif (Recharts)
- **CV intégré** (FR / EN / AR) avec impression / export **PDF A4** propre
- **Formulaire de contact** avec validation côté client

## Installation & Développement local

```bash
bun install
bun run dev
```

## Vérification & Build de production

```bash
bun audit
bun run lint
bun run build
```

## Déploiement sur GitHub Pages

1. Poussez ce dépôt sur GitHub (branche `main`).
2. Dans **Settings → Pages**, choisissez **GitHub Actions** comme source.
3. Le workflow `.github/workflows/deploy.yml` vérifie TypeScript, détecte automatiquement le bon chemin de base (`/` ou `/<nom-du-repo>/`), compile `dist/` et publie le site automatiquement.

## Sécurité

- Aucune clé API ni secret n'est stocké dans le dépôt (`.env*` est ignoré par `.gitignore`).
- Les en-têtes HTTP de sécurité (CSP, HSTS, `Referrer-Policy`, `Permissions-Policy`, `X-Content-Type-Options`) sont configurés dans `public/_headers` pour les hébergeurs comme **Netlify** et **Cloudflare Pages**.
- Tous les liens externes utilisent `rel="noopener noreferrer"`.
- **Action recommandée** : si vous avez utilisé une ancienne clé **Together AI** dans vos fichiers d'archives locaux, pensez à la révoquer/régénérer depuis votre tableau de bord Together AI avant de rendre le dépôt public.
- Voir [`SECURITY.md`](./SECURITY.md) pour la politique de sécurité.
