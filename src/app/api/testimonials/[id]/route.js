import { NextResponse } from "next/server";
import { initDb } from "@/lib/db";
import { getUserIdFromRequest } from "@/lib/auth";
import { models } from "@/lib/models";
import { testimonialSchema, normalizeValidationError } from "@/lib/validation";

export async function GET(_request, { params }) {
  await initDb();
  // Controle authentification.
  const userId = getUserIdFromRequest(_request);

  if (!userId) {
    return NextResponse.json({ error: "Non autorise" }, { status: 401 });
  }

  const testimonial = await models.Testimonial.findByPk(params.id);

  if (!testimonial) {
    return NextResponse.json({ error: "Temoignage introuvable" }, { status: 404 });
  }

  return NextResponse.json({ testimonial });
}

export async function PUT(request, { params }) {
  try {
    await initDb();
    // Auth obligatoire pour modification.
    const userId = getUserIdFromRequest(request);

    if (!userId) {
      return NextResponse.json({ error: "Non autorise" }, { status: 401 });
    }

    const testimonial = await models.Testimonial.findByPk(params.id);
    if (!testimonial) {
      return NextResponse.json({ error: "Temoignage introuvable" }, { status: 404 });
    }

    // Seul le proprietaire peut modifier son temoignage.
    if (testimonial.userId !== userId) {
      return NextResponse.json({ error: "Acces refuse" }, { status: 403 });
    }

    const body = await request.json();
    await testimonialSchema.validate(body);

    testimonial.authorName = body.authorName;
    testimonial.message = body.message;
    await testimonial.save();

    return NextResponse.json({ testimonial });
  } catch (error) {
    return NextResponse.json({ error: normalizeValidationError(error) }, { status: 400 });
  }
}
