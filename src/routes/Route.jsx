import ErrorPage from "../pages/ErrorPage";

import Home from "../components/Home/Home";
import { createBrowserRouter } from "react-router-dom";
import Main from "../layouts/Main/Main";
import Contact from "../pages/Contact";
import LabTests from "../components/LabTests/LabTests";
import AboutUs from "../pages/AboutUs";
import HealthChecks from "../components/HealthChecks/HealthChecks";
import BloodDonations from "../components/BloodDonations/BloodDonation";
import LoginPage from "../pages/login/Login";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/labtests",
        element: <LabTests />,
      },
      {
        path: "/about",
        element: <AboutUs />,
      },
      {
        path: "/health-check",
        element: <HealthChecks />,
      },
      {
        path: "/blood-donate",
        element: <BloodDonations />,
      },
      {
        path: "/login",
        element: <LoginPage />,
      },
    ],
  },
]);

export default router;
