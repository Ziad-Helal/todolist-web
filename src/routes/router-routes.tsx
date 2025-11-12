import App from "@/App";
import { lazy } from "react";
import { createBrowserRouter } from "react-router";
import { routes } from "./routes";

// Layouts
const Unauthenticated_PageLayout = lazy(() => import("@/layouts/unauthenticated-page-layout"));
const Main_PageLayout = lazy(() => import("@/layouts/main-page-layout"));

// Home Route
const Home_Page = lazy(() => import("@/pages/home-page"));

// Authentication Routes
const SignIn_Page = lazy(() => import("@/pages/sign-in-page"));
const SignUp_Page = lazy(() => import("@/pages/sign-up-page"));

// Fallback Route
const NotFound_Page = lazy(() => import("@/pages/not-found-page"));

export const routerRoutes = createBrowserRouter([
  {
    path: routes.home,
    element: <App />,
    children: [
      // Unauthenticated Layout
      {
        path: routes.home,
        element: <Unauthenticated_PageLayout />,
        children: [
          // Authentication Routes
          {
            path: routes.signIn,
            element: <SignIn_Page />,
          },
          {
            path: routes.signUp,
            element: <SignUp_Page />,
          },

          // Fallback Route
          {
            path: "*",
            element: <NotFound_Page />,
          },
        ],
      },

      // Main Layout
      {
        path: routes.home,
        element: <Main_PageLayout />,
        children: [
          // Home Route
          {
            index: true,
            element: <Home_Page />,
          },
        ],
      },
    ],
  },
]);
