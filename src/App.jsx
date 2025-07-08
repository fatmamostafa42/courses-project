import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AuthLayout from "./Modules/SharedModule/components/AuthLayout/AuthLayout";
import Login from "./Modules/AuthModule/components/Login/Login";
import Register from "./Modules/AuthModule/components/Register/Register";
import AdminLayout from "./Modules/SharedModule/components/AdminLayout/AdminLayout";
import Courses from "./Modules/Courses/components/Courses/Courses";
import Dashbaord from "./Modules/Dashboard/Dashbaord";
import AddCourses from "./Modules/Courses/components/AddCourses/AddCourses";
import { ToastContainer, toast } from "react-toastify";
import ForgotPassword from "./Modules/AuthModule/components/ForgetPass/ForgetPass";
import ForgetPassword from "./Modules/AuthModule/components/ForgetPass/ForgetPass";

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
        { path: "forget-password", element: <ForgetPassword /> },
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
    <div>
      <RouterProvider router={routes} />
      <ToastContainer />
    </div>
  );
};

export default App;
