import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { initDb } from "@/lib/db";
import { signToken } from "@/lib/auth";
import { models } from "@/lib/models";
import { loginSchema, normalizeValidationError } from "@/lib/validation";

export async function POST(request) {
  try {
    await initDb();
    const body = await request.json();
    await loginSchema.validate(body);

    const user = await models.User.findOne({ where: { email: body.email } });
    if (!user) {
      return NextResponse.json({ error: "Identifiants invalides" }, { status: 401 });
    }

    const isMatch = await bcrypt.compare(body.password, user.passwordHash);
    if (!isMatch) {
      return NextResponse.json({ error: "Identifiants invalides" }, { status: 401 });
    }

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
