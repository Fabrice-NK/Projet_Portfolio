import { NextResponse } from "next/server";
import { initDb } from "@/lib/db";
import { getUserIdFromRequest } from "@/lib/auth";
import { models } from "@/lib/models";

export async function GET(request) {
  // Lit le token (header ou cookie) pour identifier l utilisateur.
  await initDb();
  const userId = getUserIdFromRequest(request);

  if (!userId) {
    return NextResponse.json({ error: "Non autorise" }, { status: 401 });
  }

  const user = await models.User.findByPk(userId, {
    // On ne renvoie jamais le mot de passe.
    attributes: ["id", "name", "email"],
  });

  if (!user) {
    return NextResponse.json({ error: "Utilisateur introuvable" }, { status: 404 });
  }

  return NextResponse.json({ user });
}
