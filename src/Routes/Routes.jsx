import { createBrowserRouter } from "react-router-dom";
import Home from "../Pages/Home";
import Apps from "../Pages/Apps";
import MainLayout from "../Layouts/MainLayout";
import ErrorPage from "../Pages/ErrorPage";
import Installation from "../Pages/Installation";
import AppDetails from "../Pages/AppDetails";
import LoginPage from "../Pages/LoginPage";
import SignupPage from "../Pages/SignupPage";
import ForgotPasswordPage from "../Pages/ForgotPasswordPage";
import PrivateRoute from "../Provider/PrivateRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Home />,
        loader: () => fetch("../AppData.json"),
      },
      {
        path: "/books",
        element: <Apps />,
      },
      {
        path: "/bookmark",
        element: (
         
            <Installation />
          
        ),
      },
      {
        path: "/apps-details/:id",
        element: (
          
            <AppDetails />
          
        ),
      },
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/signup",
        element: <SignupPage />,
      },
      {
        path: "/forgot-password",
        element: <ForgotPasswordPage />,
      },
    ],
  },
]);

export default router;
