import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  // Example: check localStorage for admin login
  const isAdminLoggedIn = localStorage.getItem("adminToken"); // adjust key as per your login logic

  if (!isAdminLoggedIn) {
    return <Navigate to="/adminlogin" replace />; // redirect to login if not logged in
  }

  return children;
};

export default ProtectedRoute;
