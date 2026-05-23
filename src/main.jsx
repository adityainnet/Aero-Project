import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// NOTE: BrowserRouter lives inside App.jsx only.
// Do NOT add another router here — double Router = routing crash.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
