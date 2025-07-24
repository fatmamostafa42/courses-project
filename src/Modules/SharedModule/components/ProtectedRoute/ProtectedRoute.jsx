import React, { useContext } from "react";
import { AuthContext } from "../../../../context/AuthContext";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const { loginData } = useContext(AuthContext);

  // Check if the user is logged in (has a role or token)
  if (loginData?.role || localStorage.getItem("token")) {
    return children;
  } else {
    // Redirect to login if not authenticated
    return <Navigate to="/" />;
  }
};

export default ProtectedRoute;
