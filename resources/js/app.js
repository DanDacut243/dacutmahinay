import React from "react";
import { createRoot } from "react-dom/client";
import Dashboard from "./components/Dashboard.js";
import "../css/app.css";

const container = document.getElementById("root");
if (container) {
  const root = createRoot(container);
  root.render(
    React.createElement(React.StrictMode, null, React.createElement(Dashboard))
  );
} else {
  console.error("❌ Root container not found in DOM!");
}
