import { Sequelize } from "sequelize";
import path from "path";

// Base SQLite locale creee a la racine du projet.
const storagePath = path.join(process.cwd(), "portfolio.sqlite");

const globalForSequelize = globalThis;

export const sequelize =
  globalForSequelize.__sequelize ||
  new Sequelize({
    dialect: "sqlite",
    storage: storagePath,
    logging: false,
  });

// Reutilise la meme instance entre hot reloads en dev.
if (!globalForSequelize.__sequelize) {
  globalForSequelize.__sequelize = sequelize;
}

let initPromise;

export async function initDb() {
  // Evite plusieurs initialisations concurrentes.
  if (!initPromise) {
    initPromise = sequelize.authenticate().then(() => sequelize.sync());
  }
  return initPromise;
}
