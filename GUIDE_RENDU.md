# Guide de rendu et soutenance

## Ordre recommande avant remise

1. Personnaliser les informations dans src/lib/portfolioData.js.
2. Supprimer portfolio.sqlite si tu veux regenerer les projets seed modifies.
3. Relancer l application avec `npm run dev`.
4. Tester inscription, login, projets, temoignages et deconnexion.
5. Faire les captures d ecran.
6. Mettre a jour le README avec les images.
7. Lancer la verification finale avec `npm run check`.

## Captures a prendre

1. Page accueil.
2. Page login.
3. Page inscription.
4. Liste des projets.
5. Detail d un projet.
6. Liste des temoignages.
7. Formulaire ajout ou modification de temoignage.
8. Vue mobile responsive.

## Workflow GitHub conseille

Si le depot Git n est pas encore initialise:

```bash
git init
git add .
git commit -m "chore: initial portfolio setup"
```

Si tu veux montrer des branches et merges comme demande dans le sujet:

```bash
git checkout -b feature/auth
git add .
git commit -m "feat: add authentication and route protection"
git checkout main
git merge feature/auth

git checkout -b feature/projects
git add .
git commit -m "feat: add projects pages and api"
git checkout main
git merge feature/projects

git checkout -b feature/testimonials
git add .
git commit -m "feat: add testimonials pages and api"
git checkout main
git merge feature/testimonials
```

## Push vers GitHub

```bash
git remote add origin TON_URL_GITHUB
git branch -M main
git push -u origin main
git push --all origin
```

## Trame courte pour la presentation

1. Presenter l objectif du portfolio.
2. Montrer la page accueil et les competences.
3. Montrer l inscription et la connexion.
4. Expliquer la protection des pages avec middleware et JWT.
5. Montrer les projets venant du backend Next API.
6. Montrer les temoignages avec ajout et modification.
7. Expliquer Redux Toolkit pour l etat global et les appels API.
8. Terminer par le README, GitHub et les captures d ecran.
