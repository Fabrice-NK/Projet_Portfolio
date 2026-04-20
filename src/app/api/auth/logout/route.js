import { NextResponse } from "next/server";

export async function POST() {
  // Reponse simple de confirmation.
  const response = NextResponse.json({ message: "Deconnexion reussie" });

  // Invalide immediatement le cookie d authentification.
  response.cookies.set("auth_token", "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  return response;
}
