import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

const ProtectedRoute = ({ children }) => {
  const { isAdmin, loading, currentUser } = useContext(AuthContext);
  console.log(
    "Admin :",
    isAdmin,
    "Loading: ",
    loading,
    "Current User: ",
    currentUser ? currentUser.name : "No user logged in"
  );
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4C924D]"></div>
      </div>
    );
  }

  if (!currentUser || !isAdmin) {
    toast.error("You are not authorized to access this page", {
      toastId: "auth-error",
    });
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
