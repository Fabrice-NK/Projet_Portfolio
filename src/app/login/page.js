"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "@/store/slices/authSlice";

export default function LoginPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { loading, error } = useSelector((state) => state.auth);

  // Etat local du formulaire de connexion.
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    // Met a jour uniquement le champ modifie.
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const validate = () => {
    // Validation front basique avant l appel API.
    const nextErrors = {};
    if (!form.email.trim()) nextErrors.email = "L'email est obligatoire";
    if (!form.password.trim()) nextErrors.password = "Le mot de passe est obligatoire";
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // Le thunk Redux encapsule l appel backend et la gestion d erreur.
    const result = await dispatch(loginUser(form));
    if (loginUser.fulfilled.match(result)) {
      router.push("/");
    }
  };

  return (
    <main className="auth-page">
      <section className="card auth-card">
        <h2>Connexion</h2>
        <form onSubmit={handleSubmit} className="form-grid">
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
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>
        <p>
          Pas de compte ? <Link href="/register">Inscrivez-vous</Link>
        </p>
      </section>
    </main>
  );
}
