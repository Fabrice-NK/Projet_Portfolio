// Donnees statiques du profil affichees sur la page d accueil.
export const profileData = {
  fullName: "Fabrice Nsiedje Kungne",
  title: "Developpeur Fullstack",
  bio: "Etudiant finissant en Technologie de l'information et des communications au College La Cite (Ottawa), je suis passionne par le developpement d'applications web, mobiles et backend. A la recherche d'une premiere opportunite professionnelle pour mettre en pratique mes competences acquises durant mon parcours.",
  school: "College La Cite — Technologie de l'information",
  location: "Ottawa, Ontario, Canada",
  avatarUrl: "/avatar.jpg",
  stats: [
    // Cartes de chiffres cles visibles sous le hero.
    { label: "Projets realises", value: "5+" },
    { label: "Technologies maitrisees", value: "12" },
    { label: "Session de finissant", value: "2026" },
  ],
  skills: [
    // Competences triees par categorie pour simplifier le rendu de l interface.
    { name: "JavaScript", category: "Web" },
    { name: "React", category: "Web" },
    { name: "Next.js", category: "Web" },
    { name: "Redux Toolkit", category: "Web" },
    { name: "HTML / CSS", category: "Web" },
    { name: "Node.js", category: "Backend" },
    { name: "Express.js", category: "Backend" },
    { name: "API REST", category: "Backend" },
    { name: "Sequelize", category: "Backend" },
    { name: "SQL (SQLite / MySQL)", category: "Backend" },
    { name: "C#", category: "Backend" },
    { name: "Python", category: "Backend" },
    { name: "C++", category: "Backend" },
    { name: "iOS (Swift)", category: "Mobile" },
    { name: "Kotlin (Android)", category: "Mobile" },
  ],
  social: {
    github: "https://github.com/Fabrice-NK",
    linkedin: "https://www.linkedin.com/in/fabrice-nsiedje-kungne",
  },
};

// Jeux de donnees injectes dans la base au premier chargement des projets.
export const seedProjects = [
  {
    title: "FAB-African-Langua",
    description:
      "Projet de plateforme educative orientee langues africaines, avec focus initial sur les langues camerounaises et une approche pedagogique progressive.",
    technologies: "JavaScript, React, Next.js, Node.js, REST API, SQLite",
    githubUrl: "https://github.com/Fabrice-NK/FAB-African-Langua",
    liveUrl: "",
  },
  {
    title: "Projet-UA2_WEB_AVANCE",
    description:
      "Application web realisee dans le cadre du cours Web Avance avec architecture frontend/backend et gestion d'entites academiques (laboratoires, equipements, utilisateurs, roles).",
    technologies: "JavaScript, React, CSS, HTML, Node.js",
    githubUrl: "https://github.com/Fabrice-NK/Projet-UA2_WEB_AVANCE",
    liveUrl: "",
  },
  {
    title: "FAB-Chemistry-App",
    description:
      "Depot de projet personnel oriente application de chimie, actuellement initialise avec documentation de base et structure de projet en preparation.",
    technologies: "JavaScript, React, Next.js, CSS, SQLite",
    githubUrl: "https://github.com/Fabrice-NK/FAB-Chemistry-App",
    liveUrl: "",
  },
  {
    title: "GESTION-EMPLOI-DU-TEMPS",
    description:
      "Projet de gestion d'emploi du temps avec planification des seances et organisation des horaires pour un usage academique.",
    technologies: "JavaScript, React, Node.js, Express, MySQL",
    githubUrl: "https://github.com/Fabrice-NK/GESTION-EMPLOI-DU-TEMPS",
    liveUrl: "",
  },
  {
    title: "Groupe-3---Gestion-des-horaires",
    description:
      "Projet collaboratif de gestion des horaires en equipe, axe sur la planification et la coordination de disponibilites.",
    technologies: "JavaScript, React, Node.js, REST API, MongoDB",
    githubUrl: "https://github.com/elhadjdiab/Groupe-3---Gestion-des-horaires",
    liveUrl: "",
  },
];
