import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { initDb } from "@/lib/db";
import { models } from "@/lib/models";
import { registerSchema, normalizeValidationError } from "@/lib/validation";

export async function POST(request) {
  try {
    await initDb();
    const body = await request.json();
    await registerSchema.validate(body);

    const existing = await models.User.findOne({ where: { email: body.email } });
    if (existing) {
      return NextResponse.json({ error: "Cet email existe deja" }, { status: 400 });
    }

    const passwordHash = await bcrypt.hash(body.password, 10);
    await models.User.create({
      name: body.name,
      email: body.email,
      passwordHash,
    });

    return NextResponse.json({ message: "Inscription reussie" }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: normalizeValidationError(error) }, { status: 400 });
  }
}
