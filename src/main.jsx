import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Global styles live inside the assets/styles folder to keep styling separate from logic.
import "./assets/styles/index.css";

import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* BrowserRouter enables page navigation without a full page reload. */}
    <BrowserRouter>
      <App />
    </BrowserRouter>

    {/* Toaster shows small success, error, and information messages across the app. */}
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 3000,
        style: {
          background: "#1e293b",
          color: "#f8fafc",
          borderRadius: "10px",
          fontSize: "14px",
        },
      }}
    />
  </StrictMode>
);
