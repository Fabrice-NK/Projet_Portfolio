import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import projectsReducer from "./slices/projectsSlice";
import testimonialsReducer from "./slices/testimonialsSlice";

// Store global partage entre toutes les pages client.
export const store = configureStore({
  reducer: {
    // Etat utilisateur connecte + erreurs auth.
    auth: authReducer,
    // Liste + detail des projets.
    projects: projectsReducer,
    // Liste + edition des temoignages.
    testimonials: testimonialsReducer,
  },
});
