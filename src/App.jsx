import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AuthLayout from "./Modules/SharedModule/components/AuthLayout/AuthLayout";
import Login from "./Modules/AuthModule/components/Login/Login";
import Register from "./Modules/AuthModule/components/Register/Register";
import AdminLayout from "./Modules/SharedModule/components/AdminLayout/AdminLayout";
import Courses from "./Modules/Courses/components/Courses/Courses";
import Dashbaord from "./Modules/Dashboard/Dashbaord";
import AddCourses from "./Modules/Courses/components/AddCourses/AddCourses";
import ResetPass from "./Modules/AuthModule/components/ResetPass/ResetPass";
import { ToastContainer } from "react-toastify";

const App = () => {
  const routes = createBrowserRouter([
    {
      path: "/",
      Component: AuthLayout,
      children: [
        {
          path: "",
          Component: Login,
        },
        { path: "register", element: <Register /> },
        { path: "resetpassword", element: <ResetPass /> },

      ],
    },
    {
      path: "/admin",
      Component: AdminLayout,
      children: [
        { path: "courses", element: <Courses /> },
        { path: "add-courses", element: <AddCourses /> },
        { path: "dashboard", element: <Dashbaord /> },
      ],
    },
  ]);
  return (
    <>
      <RouterProvider router={routes} />
      <ToastContainer/>
    </>
  );
};

export default App;
