import Cookies from "js-cookie";
import apiRequest from "./apiRequest";

export const tokenSet = (token) => {
  if (!token) return;

  // Set in localStorage
  localStorage.setItem("token", token);

  // Set in cookies (expires in 7 days)
  Cookies.set("token", token, {
    expires: 7,
    path: "/",
    secure: window.location.protocol === "https:",
    sameSite: "strict",
  });
};

export const currentUserInfo = async () => {
  try {
    const res = await apiRequest.get("/users/me");
    return res.data;
  } catch (error) {
    console.error("Failed to fetch current user info:", error);
    throw error;
  }
};

export const logoutFunc = async () => {
  try {
    // Remove token from localStorage and cookies
    localStorage.removeItem("token");
    Cookies.remove("token");

    // Optionally notify server to clear httpOnly cookie
    await apiRequest.post("/auth/logout"); // Only if you have a route for this

    console.log("User logged out successfully");
  } catch (error) {
    console.error("Logout failed:", error);
  }
};
