import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AuthLayout from "./Modules/SharedModule/components/AuthLayout/AuthLayout";
import Login from "./Modules/AuthModule/components/Login/Login";
import Register from "./Modules/AuthModule/components/Register/Register";
import AdminLayout from "./Modules/SharedModule/components/AdminLayout/AdminLayout";
import Courses from "./Modules/Courses/components/Courses/Courses";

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
      ],
    },
    {
      path: "/admin",
      Component: AdminLayout,
      children: [{ path: "courses", element: <Courses /> }],
    },
  ]);
  return (
    <div>
      <RouterProvider router={routes} />
    </div>
  );
};

export default App;
