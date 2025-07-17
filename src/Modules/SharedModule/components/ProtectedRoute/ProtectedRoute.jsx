import React, { useContext } from "react";
import { AuthContext } from "../../../../context/AuthContext";
import { Navigate, useNavigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const { loginData } = useContext(AuthContext);
  console.log(loginData);

  const navigate = useNavigate();

  // Check if user is logged in
  if (loginData?.role || localStorage.getItem("token")) {
    return children;
  } else {
    navigate("/");
  }
};

export default ProtectedRoute;
