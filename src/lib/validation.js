import * as yup from "yup";

export const registerSchema = yup.object({
  name: yup.string().required("Le nom est obligatoire").min(2, "Minimum 2 caracteres"),
  email: yup.string().required("L'email est obligatoire").email("Email invalide"),
  password: yup
    .string()
    .required("Le mot de passe est obligatoire")
    .min(6, "Minimum 6 caracteres"),
});

export const loginSchema = yup.object({
  email: yup.string().required("L'email est obligatoire").email("Email invalide"),
  password: yup.string().required("Le mot de passe est obligatoire"),
});

export const testimonialSchema = yup.object({
  authorName: yup.string().required("Le nom est obligatoire").min(2, "Minimum 2 caracteres"),
  message: yup.string().required("Le message est obligatoire").min(5, "Minimum 5 caracteres"),
});

export function normalizeValidationError(error) {
  if (error?.name === "ValidationError") {
    return error.message;
  }
  return "Donnees invalides";
}
