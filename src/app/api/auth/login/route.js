import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { initDb } from "@/lib/db";
import { signToken } from "@/lib/auth";
import { models } from "@/lib/models";
import { loginSchema, normalizeValidationError } from "@/lib/validation";

export async function POST(request) {
  try {
    // 1) Charge DB + valide le payload de login.
    await initDb();
    const body = await request.json();
    await loginSchema.validate(body);

    // 2) Cherche utilisateur par email.
    const user = await models.User.findOne({ where: { email: body.email } });
    if (!user) {
      return NextResponse.json({ error: "Identifiants invalides" }, { status: 401 });
    }

    // 3) Compare le mot de passe avec le hash en base.
    const isMatch = await bcrypt.compare(body.password, user.passwordHash);
    if (!isMatch) {
      return NextResponse.json({ error: "Identifiants invalides" }, { status: 401 });
    }

    // 4) Genere JWT puis renvoie user + token.
    const token = signToken({ userId: user.id, email: user.email });

    const response = NextResponse.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });

    response.cookies.set("auth_token", token, {
      // Cookie httpOnly pour protection des pages cote serveur.
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    });

    return response;
  } catch (error) {
    return NextResponse.json({ error: normalizeValidationError(error) }, { status: 400 });
  }
}
