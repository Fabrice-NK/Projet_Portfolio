"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import {
  createTestimonial,
  fetchTestimonialById,
  updateTestimonial,
} from "@/store/slices/testimonialsSlice";

function EditTestimonialForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  // En mode edition, l id est dans la query string.
  const id = searchParams.get("id");
  const dispatch = useDispatch();
  const { selected, loading, error } = useSelector((state) => state.testimonials);

  const [draft, setDraft] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    // Si id present, charge les donnees existantes du temoignage.
    if (id) dispatch(fetchTestimonialById(id));
  }, [dispatch, id]);

  const form =
    draft ||
    (id && selected
      ? { authorName: selected.authorName || "", message: selected.message || "" }
      : { authorName: "", message: "" });

  const handleChange = (event) => {
    setDraft((prev) => ({ ...form, ...prev, [event.target.name]: event.target.value }));
  };

  const validate = () => {
    // Validation locale pour feedback immediat.
    const nextErrors = {};
    if (!form.authorName.trim()) nextErrors.authorName = "Le nom est obligatoire";
    if (!form.message.trim()) nextErrors.message = "Le message est obligatoire";
    if (form.message && form.message.length < 5) nextErrors.message = "Minimum 5 caracteres";
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    let result;
    // Meme formulaire pour create et update.
    if (id) {
      result = await dispatch(updateTestimonial({ id, payload: form }));
    } else {
      result = await dispatch(createTestimonial(form));
    }

    if (updateTestimonial.fulfilled.match(result) || createTestimonial.fulfilled.match(result)) {
      router.push("/testimonials");
    }
  };

  return (
    <main className="container page-content">
      <section className="card auth-card">
        <h2>{id ? "Modifier le temoignage" : "Ajouter un temoignage"}</h2>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>Nom</label>
          <input name="authorName" value={form.authorName} onChange={handleChange} />
          {errors.authorName ? <p className="error-text">{errors.authorName}</p> : null}

          <label>Message</label>
          <textarea name="message" rows="4" value={form.message} onChange={handleChange} />
          {errors.message ? <p className="error-text">{errors.message}</p> : null}
          {error ? <p className="error-text">{error}</p> : null}

          <button className="btn" type="submit" disabled={loading}>
            {loading ? "Enregistrement..." : "Enregistrer"}
          </button>
        </form>
      </section>
    </main>
  );
}

export default function EditTestimonialPage() {
  return (
    <Suspense fallback={<main className="container page-content">Chargement...</main>}>
      <EditTestimonialForm />
    </Suspense>
  );
}
