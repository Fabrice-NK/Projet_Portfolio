import { Sequelize } from "sequelize";
import path from "path";

const storagePath = path.join(process.cwd(), "portfolio.sqlite");

const globalForSequelize = globalThis;

export const sequelize =
  globalForSequelize.__sequelize ||
  new Sequelize({
    dialect: "sqlite",
    storage: storagePath,
    logging: false,
  });

if (!globalForSequelize.__sequelize) {
  globalForSequelize.__sequelize = sequelize;
}

let initPromise;

export async function initDb() {
  if (!initPromise) {
    initPromise = sequelize.authenticate().then(() => sequelize.sync());
  }
  return initPromise;
}
