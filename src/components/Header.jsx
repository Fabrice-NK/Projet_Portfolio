"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { profileData } from "@/lib/portfolioData";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  // Les pages publiques gardent une interface minimale sans navigation privee.
  const isPublic = pathname === "/login" || pathname === "/register";

  const handleLogout = async () => {
    try {
      // Supprime le cookie d authentification cote serveur.
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // Ignore network failures during logout and continue local cleanup.
    }
    // Nettoie aussi le token local utilise par Axios.
    localStorage.removeItem("token");
    router.replace("/login");
  };

  if (isPublic) return null;

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <h1 className="brand">{profileData.fullName}</h1>
        <nav className="nav-links">
          <Link href="/">Accueil</Link>
          <Link href="/projects">Projets</Link>
          <Link href="/testimonials">Temoignages</Link>
          <button className="btn btn-outline" onClick={handleLogout} type="button">
            Deconnexion
          </button>
        </nav>
      </div>
    </header>
  );
}
