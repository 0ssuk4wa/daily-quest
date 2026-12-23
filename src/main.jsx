import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/patrick-hand"; // the handwriting font (bundled, no Google request)
import "./index.css"; // loads Tailwind's styles + our doodle styles
import App from "./App.jsx";

// Finds <div id="root"> in index.html and draws <App /> inside it
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);