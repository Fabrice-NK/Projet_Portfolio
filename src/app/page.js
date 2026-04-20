"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { fetchMe } from "@/store/slices/authSlice";
import { profileData } from "@/lib/portfolioData";

// Couleurs de badges par categorie de competences.
const CATEGORY_COLORS = {
  Web: "#0d6e6e",
  Backend: "#6e3d0d",
  Mobile: "#3d0d6e",
};

export default function Home() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    // Recharge l utilisateur courant pour personnaliser le hero apres connexion.
    dispatch(fetchMe());
  }, [dispatch]);

  return (
    <main className="container page-content">

      {/* Hero */}
      <section className="hero-card card">
        <div className="hero-avatar-wrap">
          <Image
            className="avatar"
            src={profileData.avatarUrl}
            alt="Photo profil"
            width={130}
            height={130}
          />
        </div>
        <div className="hero-body">
          <p className="hero-title-label">{profileData.title}</p>
          <h2 className="hero-name">{user?.name || profileData.fullName}</h2>
          <p className="hero-meta">
            <span>🎓 {profileData.school}</span>
            <span>📍 {profileData.location}</span>
          </p>
          <p className="hero-bio">{profileData.bio}</p>
          <div className="hero-actions">
            <Link className="btn" href="/projects">Voir mes projets</Link>
            <a
              className="btn btn-outline"
              href={profileData.social.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-row">
        {profileData.stats.map((stat) => (
          <div className="stat-card card" key={stat.label}>
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </section>

      {/* Competences par categorie */}
      <section className="card">
        <h3 className="section-title">Competences</h3>
        {["Web", "Backend", "Mobile"].map((cat) => (
          <div key={cat} className="skill-category">
            <span className="skill-cat-label" style={{ color: CATEGORY_COLORS[cat] }}>
              {cat}
            </span>
            <ul className="skills-list">
              {profileData.skills
                // On ne garde que les competences de la categorie courante.
                .filter((s) => s.category === cat)
                .map((s) => (
                  <li
                    key={s.name}
                    className="skill-badge"
                    style={{ borderColor: CATEGORY_COLORS[cat] + "55" }}
                  >
                    {s.name}
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </section>

      {/* CTA temoignages */}
      <section className="cta-card card">
        <div>
          <h3>Vous avez travaille avec moi ?</h3>
          <p>Laissez un temoignage pour partager votre experience.</p>
        </div>
        <Link className="btn" href="/testimonials/edit">
          Laisser un temoignage
        </Link>
      </section>

    </main>
  );
}
