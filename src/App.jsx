import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AuthLayout from "./Modules/SharedModule/components/AuthLayout/AuthLayout";
import Login from "./Modules/AuthModule/components/Login/Login";
import Register from "./Modules/AuthModule/components/Register/Register";
import AdminLayout from "./Modules/SharedModule/components/AdminLayout/AdminLayout";
// import Courses from "./Modules/Courses/components/Courses/Courses";
// import Dashbaord from "./Modules/Dashboard/Dashbaord";
import AddCourses from "./Modules/Courses/components/AddCourses/AddCourses";
import ResetPassword from "./Modules/AuthModule/components/ResetPass/ResetPassword";
import ForgetPassword from "./Modules/AuthModule/components/ForgetPass/ForgetPass";
import ChangePassword from "./Modules/AuthModule/components/ChangePass/ChangePassword";
import { ToastContainer } from "react-toastify";
import ProtectedRoute from "./Modules/SharedModule/components/ProtectedRoute/ProtectedRoute";
// import EditCourse from "./Modules/Courses/components/EditCourse/EditCourse";
import Instructors from "./Modules/Instructors/components/Instructors/Instructors";
import UserLayout from "./Modules/SharedModule/components/UserLayout/UserLayout";
import LandingPage from "./Modules/UserModule/components/LandingPage";
import Dashboard from "./Modules/Dashboard/Dashboard";
import AllCourses from "./Modules/Courses/components/course/AllCourses";
import EditCourse from "./Modules/Courses/components/course/EditCourse";



const App = () => {
  const routes = createBrowserRouter([
    {
      path: "/auth",
      element: <AuthLayout />,
      children: [
        {
          path: "",
          element: <Login />,
        },
        { path: "register", element: <Register /> },
        { path: "resetpassword", element: <ResetPassword /> },
        { path: "forgetpassword", element: <ForgetPassword /> },
        { path: "changepassword", element: <ChangePassword /> },
      ],
    },
    {
      path: "/admin",
      element: (
        <ProtectedRoute>
          <AdminLayout />
        </ProtectedRoute>
      ),
      children: [
        { path: "courses", element: <AllCourses /> },
        { path: "add-courses", element: <AddCourses /> },
        { path: "edit-course/:id", element: <EditCourse /> },

        { path: "instructors", element: <Instructors /> },

        { path: "dashboard", element: <Dashboard /> },
      ],
    },
    {
      path: "/",
      element: <UserLayout />,
      children: [
        {
          path: "",
          element: <LandingPage />,
        },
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
