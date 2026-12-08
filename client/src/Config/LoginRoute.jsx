import React from "react";
import { Navigate } from "react-router-dom";
import { getStoredUser } from "./getStoredUser";

const isLoginAuthenticated = () => {
  const user = getStoredUser();
  const token = localStorage.getItem("token");
  return user && token;
};

const LoginRoute = ({ children }) => {
  return !isLoginAuthenticated() ? children : <Navigate to="/" replace />;
};

export default LoginRoute;
