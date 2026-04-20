import { NextResponse } from "next/server";
import { initDb } from "@/lib/db";
import { getUserIdFromRequest } from "@/lib/auth";
import { models } from "@/lib/models";
import { testimonialSchema, normalizeValidationError } from "@/lib/validation";

export async function GET(request) {
  await initDb();
  // Lecture reservee aux utilisateurs connectes.
  const userId = getUserIdFromRequest(request);

  if (!userId) {
    return NextResponse.json({ error: "Non autorise" }, { status: 401 });
  }

  const testimonials = await models.Testimonial.findAll({
    order: [["createdAt", "DESC"]],
  });

  return NextResponse.json({ testimonials });
}

export async function POST(request) {
  try {
    await initDb();
    // Le create est egalement protege.
    const userId = getUserIdFromRequest(request);

    if (!userId) {
      return NextResponse.json({ error: "Non autorise" }, { status: 401 });
    }

    const body = await request.json();
    // Validation message + auteur.
    await testimonialSchema.validate(body);

    const testimonial = await models.Testimonial.create({
      authorName: body.authorName,
      message: body.message,
      // Lie le temoignage a l utilisateur connecte.
      userId,
    });

    return NextResponse.json({ testimonial }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: normalizeValidationError(error) }, { status: 400 });
  }
}
