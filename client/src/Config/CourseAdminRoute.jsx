import React from "react";
import { Navigate } from "react-router-dom";
import { getStoredUser } from "./getStoredUser";

const isCourseAdminAuthenticated = () => {
  const user = getStoredUser();
  return user && (user.isCourseAdmin === true || user.role === "admin");
};

const CourseAdminRoute = ({ children }) => {
  return isCourseAdminAuthenticated() ? (
    children
  ) : (
    <Navigate to="/courses/instructor/signup" replace />
  );
};

export default CourseAdminRoute;
