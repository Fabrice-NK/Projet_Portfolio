import { DataTypes } from "sequelize";
import { sequelize } from "./db";

const globalForModels = globalThis;

function defineModels() {
  // Table des utilisateurs (authentification).
  const User = sequelize.define(
    "User",
    {
      name: { type: DataTypes.STRING, allowNull: false },
      email: { type: DataTypes.STRING, allowNull: false, unique: true },
      passwordHash: { type: DataTypes.STRING, allowNull: false },
    },
    { tableName: "users" }
  );

  // Table des projets affiches dans le portfolio.
  const Project = sequelize.define(
    "Project",
    {
      title: { type: DataTypes.STRING, allowNull: false },
      description: { type: DataTypes.TEXT, allowNull: false },
      technologies: { type: DataTypes.STRING, allowNull: false },
      githubUrl: { type: DataTypes.STRING, allowNull: true },
      liveUrl: { type: DataTypes.STRING, allowNull: true },
    },
    { tableName: "projects" }
  );

  // Table des temoignages laisses par les visiteurs.
  const Testimonial = sequelize.define(
    "Testimonial",
    {
      authorName: { type: DataTypes.STRING, allowNull: false },
      message: { type: DataTypes.TEXT, allowNull: false },
    },
    { tableName: "testimonials" }
  );

  // Un utilisateur peut creer plusieurs temoignages.
  User.hasMany(Testimonial, { foreignKey: "userId", onDelete: "CASCADE" });
  Testimonial.belongsTo(User, { foreignKey: "userId" });

  return { User, Project, Testimonial };
}

export const models =
  globalForModels.__portfolioModels ||
  (() => {
    // Evite de redefinir les modeles a chaque hot reload.
    const created = defineModels();
    globalForModels.__portfolioModels = created;
    return created;
  })();
