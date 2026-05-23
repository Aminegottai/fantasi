import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./football-effects.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
