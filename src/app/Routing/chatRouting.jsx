import { createBrowserRouter, Navigate } from "react-router";
import AuthLayout from "../../modules/auth/pages/AuthLayout";
import LandingPage from "../../modules/auth/pages/LandingPage";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <AuthLayout />,
    children: [
      { index: true, element: <Navigate to={"chatapp"} replace={true} /> },
      { path: "chatapp", element: <LandingPage /> },
    ],
  },
]);

export default routes;
