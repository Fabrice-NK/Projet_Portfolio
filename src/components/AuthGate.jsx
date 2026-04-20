"use client";

export default function AuthGate({ children }) {
  // Ce composant est volontairement simple pour l instant.
  // Il peut ensuite accueillir un loader global ou une verification supplementaire.
  return children;
}
