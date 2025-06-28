// AuthGoogleCallback.jsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AuthGoogleCallback = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const token = query.get("token");
    const role = query.get("role");

    if (token) {
      // Store token in localStorage or cookie
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      // Redirect based on role
      if (role === "admin" || role === "super_admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/dashboard");
      }
    } else {
      navigate("/login?error=google_login_failed");
    }
  }, [navigate]);

  return <p>Logging in...</p>;
};

export default AuthGoogleCallback;
