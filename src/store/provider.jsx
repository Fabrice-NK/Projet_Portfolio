"use client";

import { Provider } from "react-redux";
import { store } from "./index";

export default function StoreProvider({ children }) {
  // Rend le store Redux accessible a tous les composants enfants.
  return <Provider store={store}>{children}</Provider>;
}
