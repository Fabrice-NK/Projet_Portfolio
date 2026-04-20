import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { initDb } from "@/lib/db";
import { models } from "@/lib/models";
import { registerSchema, normalizeValidationError } from "@/lib/validation";

export async function POST(request) {
  try {
    // 1) Prepare la base puis lit le JSON de la requete.
    await initDb();
    const body = await request.json();

    // 2) Validation metier (nom, email, password).
    await registerSchema.validate(body);

    // 3) Verifie unicite email avant creation.
    const existing = await models.User.findOne({ where: { email: body.email } });
    if (existing) {
      return NextResponse.json({ error: "Cet email existe deja" }, { status: 400 });
    }

    // 4) Hash du mot de passe avant stockage.
    const passwordHash = await bcrypt.hash(body.password, 10);
    await models.User.create({
      name: body.name,
      email: body.email,
      passwordHash,
    });

    return NextResponse.json({ message: "Inscription reussie" }, { status: 201 });
  } catch (error) {
    // Retourne un message propre en cas d erreur de validation.
    return NextResponse.json({ error: normalizeValidationError(error) }, { status: 400 });
  }
}
