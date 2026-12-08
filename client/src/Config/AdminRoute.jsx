import React from "react";
import { Navigate } from "react-router-dom";
import { getStoredUser } from "./getStoredUser";

const isAdminAuthenticated = () => {
  const user = getStoredUser();
  return user && user.role === "admin";
};

const AdminRoute = ({ children }) => {
  return isAdminAuthenticated() ? children : <Navigate to="/" replace />;
};

export default AdminRoute;
