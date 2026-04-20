"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "@/store/slices/authSlice";

export default function RegisterPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { loading, error } = useSelector((state) => state.auth);

  // Etat local du formulaire d inscription.
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    // Met a jour le champ cible sans reinitialiser le reste du formulaire.
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const validate = () => {
    // Validation front pour fournir un retour immediat.
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Le nom est obligatoire";
    if (!form.email.trim()) nextErrors.email = "L'email est obligatoire";
    if (!form.password.trim()) nextErrors.password = "Le mot de passe est obligatoire";
    if (form.password && form.password.length < 6) {
      nextErrors.password = "Minimum 6 caracteres";
    }
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // Lance l inscription via Redux Toolkit.
    const result = await dispatch(registerUser(form));
    if (registerUser.fulfilled.match(result)) {
      router.push("/login");
    }
  };

  return (
    <main className="auth-page">
      <section className="card auth-card">
        <h2>Inscription</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <label>Nom complet</label>
          <input name="name" value={form.name} onChange={handleChange} />
          {errors.name ? <p className="error-text">{errors.name}</p> : null}

          <label>Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} />
          {errors.email ? <p className="error-text">{errors.email}</p> : null}

          <label>Mot de passe</label>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
          />
          {errors.password ? <p className="error-text">{errors.password}</p> : null}
          {error ? <p className="error-text">{error}</p> : null}

          <button className="btn" type="submit" disabled={loading}>
            {loading ? "Inscription..." : "S'inscrire"}
          </button>
        </form>
        <p>
          Deja inscrit ? <Link href="/login">Connectez-vous</Link>
        </p>
      </section>
    </main>
  );
}
