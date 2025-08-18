import { createContext, useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { apiRequest } from "../lib/apiRequest";

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch user on initial load
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setCurrentUser(null);
          setLoading(false);
          return;
        }

        const user = JSON.parse(localStorage.getItem("user"));
        if (!user?.email) {
          throw new Error("Invalid user data in localStorage");
        }

        const res = await apiRequest.get(
          `/authentication/user-profile/${user.email}`
        );
        if (res.data.success) {
          setCurrentUser(res.data.payload);
        } else {
          throw new Error(res.data.message || "Failed to fetch user profile");
        }
      } catch (error) {
        console.error("Error fetching user:", error);
        toast.error("Session expired. Please log in again.", {
          toastId: "session-error",
        });
        setCurrentUser(null);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const isAdmin =
    currentUser?.role === "admin" || currentUser?.role === "super_admin";

  // Register with dynamic endpoint based on role
  const register = async (
    email,
    password,
    username,
    role = "user",
    phone = ""
  ) => {
    try {
      const allowedRoles = ["user", "seller", "admin"];
      if (!allowedRoles.includes(role)) {
        throw new Error("Invalid role provided");
      }

      const endpoint = `authentication/${role}-register`;

      const payload = {
        email,
        password,
        username,
        role,
      };

      if (role !== "user") {
        payload.phone = phone;
      }

      const response = await apiRequest.post(endpoint, payload);
      console.log(response, "response");
      if (response.data.success) {
        if (role === "user") {
          toast.success("Please verify your email!");
        } else {
          // const userData = {
          //   id: response.data.payload._id,
          //   email: response.data.payload.email,
          //   username: response.data.payload.username,
          //   role: response.data.payload.role,
          //   status: response.data.payload.status,
          // };
          // setCurrentUser(userData);
          // localStorage.setItem("user", JSON.stringify(userData));
          // localStorage.setItem("token", response.data.payload.token);
        }
      }

      return response.data;
    } catch (error) {
      console.error("Registration error:", error);
      toast.error(error.message || "Registration failed");
      throw error;
    }
  };

  // Login with API
  const login = async (email, password) => {
    try {
      const res = await apiRequest.post("/authentication/login", {
        email,
        password,
      });
      if (res?.data?.success) {
        const userData = {
          id: res?.data?.payload?._id,
          email: res?.data?.payload?.email,
          username: res?.data?.payload?.name,
          role: res?.data?.payload?.role,
          status: res?.data?.payload?.status,
        };

        localStorage.setItem("token", res.data.payload.token);
        localStorage.setItem("user", JSON.stringify(userData));
        setCurrentUser(userData);
      }
      return res.data;
    } catch (error) {
      console.error("Login error:", error);
      toast.error(error.message || "Login failed");
      throw error;
    }
  };

  // Update local user info
  const updateUser = async (userData) => {
    try {
      const updatedUser = {
        ...currentUser,
        ...userData,
      };
      setCurrentUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
      return updatedUser;
    } catch (error) {
      console.error("Error updating user:", error);
      toast.error("Failed to update user profile");
      throw error;
    }
  };

  // Logout
  const logout = async () => {
    try {
      const email = await currentUser?.email;
      const res = await apiRequest.post("authentication/logout", { email });
      if (res.data.success) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setCurrentUser(null);
        toast.success("Logout Successfully");
      }
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Failed to logout");
    }
  };

  const value = {
    currentUser,
    register,
    login,
    logout,
    updateUser,
    loading,
    isAdmin,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
