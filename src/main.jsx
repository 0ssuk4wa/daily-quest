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

// Register the service worker, but ONLY in the built app.
// import.meta.env.PROD is true after `npm run build` and false during `npm run dev`.
// (A service worker while you're coding would serve you stale files. Confusing!)
if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {
      // Registration failed: the app still works, just without offline support
    });
  });
}