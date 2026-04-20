"use client";

import { usePathname } from "next/navigation";
import { profileData } from "@/lib/portfolioData";

export default function Footer() {
  const pathname = usePathname();
  // Meme logique que le header: footer masque sur login/register.
  const isPublic = pathname === "/login" || pathname === "/register";

  if (isPublic) return null;

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>Portfolio Next.js - 2026</p>
        <div className="social-links">
          <a href={profileData.social.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profileData.social.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
