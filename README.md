# Portfolio : frontend

Site public du portfolio et tableau de bord d'administration.

Nuxt 4 (rendu serveur) · Nuxt UI · Tailwind CSS · pnpm

## Démarrer en local

Prérequis : Node 24, pnpm (`corepack enable`) et le backend lancé sur http://localhost:8080.

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Le site est sur http://localhost:3000.

## Variables d'environnement

| Variable | Rôle | Lue |
|---|---|---|
| `API_URL` | Cible du relais `/api` | à la compilation |
| `NUXT_API_URL` | Adresse du backend pour le rendu serveur | à l'exécution |
| `NUXT_PUBLIC_SITE_URL` | Adresse publique du site (référencement) ; vide : déduite de la requête | à l'exécution |

Les adresses s'écrivent sans `/` final. Si le backend change d'adresse, il faut recompiler.

## Pages

| Adresse | Contenu |
|---|---|
| `/`, `/projets`, `/contact` | Site public |
| `/login` | Connexion |
| `/admin/**` | Dashboard : profil, langages et frameworks, expériences, projets |
| `/robots.txt`, `/sitemap.xml` | Générés par `server/routes` |

## Fonctionnement

- **Données** : tout le contenu vient de l'API. Si elle est injoignable, le site affiche « Contenu indisponible ».
- **Relais** : le navigateur appelle `/api/...` sur le site, qui transmet au backend (`routeRules` de `nuxt.config.ts`). Toute nouvelle route d'API doit y être ajoutée.
- **Appels à l'API** : passer par `$api` (`app/plugins/api.ts`), qui affiche erreurs et succès en toast. Les textes sont dans `app/utils/messages.json`.
- **Connexion** : l'access token reste en mémoire, le refresh token est un cookie HttpOnly (`app/composables/useAuth.ts`).
- **Loader** : affiché tant que la page et ses images ne sont pas chargées.

## Référencement

- Titres et descriptions : `app/utils/seo.ts`.
- Image de partage : `public/og.jpg` (1200 × 630). Elle est fixe, comme les textes : à mettre à jour si le profil change.
- Toute nouvelle page publique doit être ajoutée à `server/routes/sitemap.xml.ts`.

## Vérifications

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Docker

L'image se construit avec le `Dockerfile` de ce dossier, ou avec le `compose.yaml` situé à côté des dossiers `backend` et `frontend`. La compilation demande plusieurs gigaoctets de mémoire.

## Déploiement (Render)

Créer un service web à partir de ce dépôt (langage Docker) avec `API_URL` et `NUXT_API_URL` (adresse du backend), puis `NUXT_PUBLIC_SITE_URL`.
