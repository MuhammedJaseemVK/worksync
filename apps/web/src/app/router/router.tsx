import { createBrowserRouter, Navigate } from "react-router";

import { AuthLayout } from "@/app/layouts/auth-layout";
import { NotFoundPage } from "@/pages/not-found/not-found-page";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    Component: AuthLayout,

    children: [
      {
        path: "/login",
        lazy: async () => ({
          Component: (await import("@/pages/auth/login-page")).LoginPage,
        }),
      },
      {
        path: "/register",
        lazy: async () => ({
          Component: (await import("@/pages/auth/register-page")).RegisterPage,
        }),
      },
    ],
  },
  {
    path: "*",
    Component: NotFoundPage,
  },
]);
