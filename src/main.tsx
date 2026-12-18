import { StrictMode } from "react";
import { loadPage } from "./docs/routing";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/docs.css";

const root = document.getElementById("root")!;
const initialPage = document.querySelector('meta[name="robots"][content="noindex"]')
  ? Promise.resolve(null) : loadPage(window.location.pathname);
void initialPage.then((page) => {
  const app = <StrictMode><App initialPage={page} /></StrictMode>;
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
});
