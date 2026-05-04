// USWDS compiled Sass MUST come before Tailwind so that
// Tailwind utilities can override USWDS component defaults where needed.
import "./styles/uswds.scss";

// Geist variable fonts — loaded before index.css so CSS vars resolve correctly
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";

import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
