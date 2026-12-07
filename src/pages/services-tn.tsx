import React from "react";
import ReactDOM from "react-dom/client";
import Shell from "./Shell";
import Services, { TITLES } from "./ServicesPage";
import "../index.css";

// Page Tunisie : prix en dinars, contact WhatsApp, français par défaut
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Shell title={TITLES.tn} defaultLang="fr">
      {(lang) => <Services lang={lang} region="tn" />}
    </Shell>
  </React.StrictMode>
);
