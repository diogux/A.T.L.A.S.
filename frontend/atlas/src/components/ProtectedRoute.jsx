import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const isAuthenticated = !!localStorage.getItem("token");
  console.log("Authenticated user:", isAuthenticated);

  if (!isAuthenticated) {
    console.log("Redirecting to login...");
    return <Navigate to="/" replace />;
  }

  return children;
};


export default ProtectedRoute;