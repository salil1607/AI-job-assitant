import React from "react";
import ReactDOM from "react-dom/client";

import "./popup.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
const Popup = React.lazy(() => import("./Popup"));
root.render(
  <React.StrictMode>
    <Popup />
  </React.StrictMode>
);
