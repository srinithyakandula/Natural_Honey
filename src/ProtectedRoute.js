import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {

  const userPhone = localStorage.getItem("userPhone");

  if (!userPhone) {
    alert("Please login first");
    return <Navigate to="/login" />;
  }

  return children;
}

export default ProtectedRoute;