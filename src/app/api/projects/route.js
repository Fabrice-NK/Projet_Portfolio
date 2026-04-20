import { NextResponse } from "next/server";
import { initDb } from "@/lib/db";
import { getUserIdFromRequest } from "@/lib/auth";
import { models } from "@/lib/models";
import { seedProjects } from "@/lib/portfolioData";

async function ensureSeedProjects() {
  // Nettoie des anciens seeds devenus obsoletes.
  const legacyTitles = ["Application de Gestion de Taches", "Plateforme E-learning"];

  await models.Project.destroy({
    where: {
      title: legacyTitles,
    },
  });

  for (const seed of seedProjects) {
    // Upsert manuel: update si existe, sinon create.
    const existing = await models.Project.findOne({
      where: {
        title: seed.title,
      },
    });

    if (existing) {
      await existing.update({
        description: seed.description,
        technologies: seed.technologies,
        githubUrl: seed.githubUrl,
        liveUrl: seed.liveUrl,
      });
    } else {
      await models.Project.create(seed);
    }
  }
}

export async function GET(request) {
  await initDb();
  // Route protegee: utilisateur obligatoire.
  const userId = getUserIdFromRequest(request);

  if (!userId) {
    return NextResponse.json({ error: "Non autorise" }, { status: 401 });
  }

  // Garantit la presence des projets avant lecture.
  await ensureSeedProjects();

  const projects = await models.Project.findAll({
    order: [["createdAt", "DESC"]],
  });

  return NextResponse.json({ projects });
}
