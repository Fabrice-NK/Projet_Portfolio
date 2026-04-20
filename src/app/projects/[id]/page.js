"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjectById } from "@/store/slices/projectsSlice";

export default function ProjectDetailPage() {
  // Next fournit l id dynamique via le segment [id].
  const params = useParams();
  const dispatch = useDispatch();
  const { selected, loading, error } = useSelector((state) => state.projects);

  useEffect(() => {
    // Charge le projet cible quand l id change.
    if (params.id) dispatch(fetchProjectById(params.id));
  }, [dispatch, params.id]);

  // Etats d affichage progressifs: chargement, erreur, vide, contenu.
  if (loading) return <main className="container page-content">Chargement...</main>;
  if (error) return <main className="container page-content error-text">{error}</main>;
  if (!selected) return <main className="container page-content">Projet indisponible</main>;

  return (
    <main className="container page-content">
      <article className="card">
        <h2>{selected.title}</h2>
        <p>{selected.description}</p>
        <p>
          <strong>Technologies:</strong> {selected.technologies}
        </p>
        {selected.githubUrl ? (
          <p>
            <a href={selected.githubUrl} target="_blank" rel="noreferrer">
              Code GitHub
            </a>
          </p>
        ) : null}
        {selected.liveUrl ? (
          <p>
            <a href={selected.liveUrl} target="_blank" rel="noreferrer">
              Version en ligne
            </a>
          </p>
        ) : null}
        <Link className="btn btn-link" href="/projects">
          Retour aux projets
        </Link>
      </article>
    </main>
  );
}
