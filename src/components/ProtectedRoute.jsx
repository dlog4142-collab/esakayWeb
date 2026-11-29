import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const isAuthenticated = Boolean(localStorage.getItem("token"));
  return isAuthenticated ? <Outlet /> : <Navigate to="/signIn" replace />;
};

export default ProtectedRoute;
