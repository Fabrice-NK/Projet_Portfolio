"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTestimonials } from "@/store/slices/testimonialsSlice";

export default function TestimonialsPage() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.testimonials);

  useEffect(() => {
    dispatch(fetchTestimonials());
  }, [dispatch]);

  return (
    <main className="container page-content">
      <div className="row-between">
        <h2>Temoignages</h2>
        <Link className="btn" href="/testimonials/edit">
          Ajouter un temoignage
        </Link>
      </div>
      {loading ? <p>Chargement...</p> : null}
      {error ? <p className="error-text">{error}</p> : null}

      <div className="grid-two">
        {items.map((item) => (
          <article className="card" key={item.id}>
            <h3>{item.authorName}</h3>
            <p>{item.message}</p>
            <Link className="btn btn-link" href={`/testimonials/edit?id=${item.id}`}>
              Modifier
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
