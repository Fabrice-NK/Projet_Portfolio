import jwt from "jsonwebtoken";

// Cle de signature JWT (variable d env en prod).
const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_change_me";

export function signToken(payload) {
  // Genere un token signe valable 12h.
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "12h" });
}

export function verifyToken(token) {
  // Verifie signature + expiration.
  return jwt.verify(token, JWT_SECRET);
}

export function getTokenFromRequest(request) {
  // Priorite au header Authorization: Bearer <token>.
  const authHeader = request.headers.get("authorization") || "";
  if (authHeader.startsWith("Bearer ")) {
    return authHeader.slice(7);
  }

  // Fallback sur le cookie httpOnly pose au login.
  const cookieToken = request.cookies.get("auth_token")?.value;
  return cookieToken || null;
}

export function getUserIdFromRequest(request) {
  const token = getTokenFromRequest(request);
  if (!token) return null;

  try {
    const decoded = verifyToken(token);
    // Le userId est injecte dans le token au login.
    return decoded.userId;
  } catch {
    // Token absent, invalide ou expire.
    return null;
  }
}
