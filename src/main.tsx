import { routerRoutes } from "@/routes";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  // <StrictMode>
  <RouterProvider router={routerRoutes} />
  // </StrictMode>,
);
