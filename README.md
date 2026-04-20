# Portfolio Next.js

Portfolio personnel developpe avec Next.js dans le cadre du projet de cours. L'application presente le profil de Fabrice Nsiedje Kungne, ses projets, ainsi qu'un module d'authentification et de gestion de temoignages.

## Objectif du projet

L'objectif est de realiser une application web complete autour d'un portfolio moderne avec:

- une page d'accueil personnalisee
- une authentification utilisateur avec inscription et connexion
- des pages protegees apres connexion
- une liste de projets avec page de detail
- un module de temoignages avec ajout et modification
- une architecture frontend/backend dans un meme projet Next.js

## Fonctionnalites realisees

- page d'accueil avec photo, presentation, competences et liens sociaux
- navigation globale avec Header et Footer
- page de connexion et page d'inscription reliees au backend
- protection des routes via cookie JWT et middleware
- liste des projets depuis l'API Next.js
- page detail pour chaque projet
- liste des temoignages
- ajout et modification d'un temoignage
- validation frontend et backend avec messages d'erreur
- persistance des donnees avec SQLite et Sequelize

## Stack technique

- Next.js 16 avec App Router
- React 19
- Redux Toolkit et React Redux
- Axios
- Sequelize
- SQLite
- bcryptjs
- jsonwebtoken
- Yup

## Structure fonctionnelle

### Pages frontend

- `/`
- `/login`
- `/register`
- `/projects`
- `/projects/[id]`
- `/testimonials`
- `/testimonials/edit`

### Routes API

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/projects`
- `GET /api/projects/[id]`
- `GET /api/testimonials`
- `POST /api/testimonials`
- `GET /api/testimonials/[id]`
- `PUT /api/testimonials/[id]`

## Installation et lancement

1. Copier le fichier d'environnement.

```bash
copy .env.example .env.local
```

2. Ajouter une valeur pour `JWT_SECRET` dans `.env.local`.

3. Installer les dependances.

```bash
npm install
```

4. Lancer le serveur de developpement.

```bash
npm run dev
```

5. Ouvrir l'application sur `http://localhost:3000`.

## Verification du projet

Les commandes de verification disponibles sont:

```bash
npm run lint
npm run build
npm run check
```

Etat actuel de verification:

- lint OK
- build production OK
- check OK

## Donnees et authentification

- la base SQLite est creee automatiquement dans `portfolio.sqlite`
- les projets de presentation sont initialises automatiquement par l'API
- l'authentification repose sur JWT avec cookie httpOnly
- les pages `/login` et `/register` sont publiques
- les autres pages sont protegees par middleware

## Captures d'ecran

Ajouter ici les captures avant la remise finale. Les blocs ci-dessous sont deja prepares: il suffit de remplacer les chemins par les vraies images exportees dans un dossier `screenshots/`.

### 1. Accueil

Description: vue generale du portfolio avec photo, presentation et competences.

```md
![Accueil](./screenshots/accueil.png)
```

### 2. Connexion

Description: formulaire de connexion avec validation.

```md
![Connexion](./screenshots/connexion.png)
```

### 3. Inscription

Description: formulaire d'inscription avec messages d'erreur.

```md
![Inscription](./screenshots/inscription.png)
```

### 4. Liste des projets

Description: affichage des projets sous forme de cartes.

```md
![Liste des projets](./screenshots/projets.png)
```

### 5. Detail d'un projet

Description: page detail avec description, technologies et lien GitHub.

```md
![Detail projet](./screenshots/projet-detail.png)
```

### 6. Liste des temoignages

Description: affichage des temoignages enregistres.

```md
![Temoignages](./screenshots/temoignages.png)
```

### 7. Formulaire de temoignage

Description: ajout ou modification d'un temoignage.

```md
![Formulaire temoignage](./screenshots/temoignage-formulaire.png)
```

### 8. Version mobile

Description: verification du rendu responsive sur petit ecran.

```md
![Version mobile](./screenshots/mobile.png)
```

## Checklist avant remise

- inscription fonctionnelle
- connexion fonctionnelle
- redirection correcte des pages protegees
- affichage des projets et de leur detail
- ajout et modification des temoignages
- messages d'erreur visibles sur les formulaires
- README complete avec captures
- depot GitHub a jour

## Presentation orale

Ordre recommande pour la demonstration:

1. presenter rapidement l'objectif du portfolio
2. montrer la page d'accueil et les informations personnelles
3. demontrer l'inscription puis la connexion
4. expliquer la protection des routes avec le middleware
5. montrer la liste des projets puis le detail d'un projet
6. montrer la liste des temoignages puis le formulaire d'ajout ou modification
7. conclure avec le choix de la stack technique

## Remarque

Le fichier [GUIDE_RENDU.md](./GUIDE_RENDU.md) contient un aide-memoire supplementaire pour la finalisation, le workflow Git et la preparation de la soutenance.
