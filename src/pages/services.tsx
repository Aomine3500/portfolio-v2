import React from "react";
import ReactDOM from "react-dom/client";
import Shell from "./Shell";
import Services, { TITLES } from "./ServicesPage";
import "../index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Shell title={TITLES.intl}>{(lang) => <Services lang={lang} region="intl" />}</Shell>
  </React.StrictMode>
);
