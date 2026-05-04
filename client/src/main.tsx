import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import axios from "axios";
import config from "./config/config";
import "./i18n";
import { RouterProvider } from "react-router";
import { router } from "./routes";
// @ts-ignore
import { queryClient } from "./query_client";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <AppRouter /> */}
    <RouterProvider router={router} />
  </StrictMode>,
);
