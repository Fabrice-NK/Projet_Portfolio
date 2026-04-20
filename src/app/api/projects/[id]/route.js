import { NextResponse } from "next/server";
import { initDb } from "@/lib/db";
import { getUserIdFromRequest } from "@/lib/auth";
import { models } from "@/lib/models";

export async function GET(request, { params }) {
  await initDb();
  // Controle auth avant acces au detail.
  const userId = getUserIdFromRequest(request);

  if (!userId) {
    return NextResponse.json({ error: "Non autorise" }, { status: 401 });
  }

  // Recupere le projet par sa cle primaire.
  const project = await models.Project.findByPk(params.id);

  if (!project) {
    return NextResponse.json({ error: "Projet introuvable" }, { status: 404 });
  }

  return NextResponse.json({ project });
}
