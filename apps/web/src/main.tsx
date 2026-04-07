import { createBrowserHistory, createHashHistory, RouterProvider } from "@tanstack/react-router";
import React from "react";
import { createRoot } from "react-dom/client";
import "./styles/global.css";
import { isElectron } from "./env";
import { getRouter } from "./router";

const history = isElectron ? createHashHistory() : createBrowserHistory();
const router = getRouter(history);

createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);
