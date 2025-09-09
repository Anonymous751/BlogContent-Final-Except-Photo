// src/sharedComponents/ProtectedRoute.component.jsx
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/auth.context";

export default function ProtectedRoute({ allowedRoles, children }) {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    // User not logged in
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // User role not allowed
    return <Navigate to="/" replace />;
  }

  return children;
}
