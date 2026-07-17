import { createRoot } from "react-dom/client";
import ThemeProvider from "@/components/theme-provider";
import StructuredData from "@/components/structured-data";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <ThemeProvider>
    <StructuredData />
    <App />
  </ThemeProvider>,
);