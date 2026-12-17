import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// After a new deploy, an open tab still references old hashed chunk files
// that no longer exist on the server; reload once to pick up the new build.
window.addEventListener("vite:preloadError", (event) => {
  const key = "chunk-reload-at";
  const last = Number(sessionStorage.getItem(key) ?? 0);
  if (Date.now() - last > 10_000) {
    event.preventDefault();
    sessionStorage.setItem(key, String(Date.now()));
    window.location.reload();
  }
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
