import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import ErrorFallback from "./ui/ErrorFallback.jsx";
import { ErrorBoundary } from "react-error-boundary";
import { isSupabaseConfigured } from "./services/supabase.js";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={() => window.location.replace("/")}
    >
      {isSupabaseConfigured ? (
        <App />
      ) : (
        <main style={{ fontFamily: "sans-serif", padding: "2rem", maxWidth: "42rem", margin: "4rem auto" }}>
          <h1>Supabase configuration needed</h1>
          <p>Copy .env.example to .env, add your project URL and public publishable key, then restart the app.</p>
        </main>
      )}
    </ErrorBoundary>
  </React.StrictMode>,
);
