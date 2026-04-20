"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects } from "@/store/slices/projectsSlice";

export default function ProjectsPage() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.projects);

  useEffect(() => {
    // Lance le chargement des projets au montage de la page.
    dispatch(fetchProjects());
  }, [dispatch]);

  return (
    <main className="container page-content">
      <h2>Mes projets</h2>
      {loading ? <p>Chargement...</p> : null}
      {error ? <p className="error-text">{error}</p> : null}

      <div className="grid-two">
        {items.map((project) => (
          // Une carte par projet recu depuis l API.
          <article className="card" key={project.id}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p>
              <strong>Technologies:</strong> {project.technologies}
            </p>
            <Link className="btn btn-link" href={`/projects/${project.id}`}>
              Voir les details
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
