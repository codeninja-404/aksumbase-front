import { RouterProvider } from "react-router-dom";
import { router } from "./routes/Router";
import { AuthContextProvider } from "./context/AuthContext";
import { useEffect } from "react";

import "./index.css";
import "./styles/quill.css";
import apiRequest from "./lib/apiRequest";
import useSiteConfiguration from "./shared/hooks/useSiteConfiguration";

function App() {
  const { config } = useSiteConfiguration();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const userId = user?.id;

    // Skip fetching bookmarks if no user or userId
    if (!userId) {
      return;
    }

    const fetchBookmarks = async () => {
      try {
        const response = await apiRequest.get(`/property/bookmark/${userId}`);
        if (response.data.success && Array.isArray(response.data.data)) {
          const bookmarkIds = response.data.data.map(
            (bookmark) => bookmark.propertyId
          );
          localStorage.setItem("bookmarks", JSON.stringify(bookmarkIds));
        }
      } catch (err) {
        console.error("Error fetching bookmarks in App:", err);
        // Silently fail to avoid disrupting app
      }
    };

    fetchBookmarks();
  }, []);

  useEffect(() => {
    if (config?.favicon) {
      // Set standard favicon
      const existingFavicon = document.querySelector("link[rel~='icon']");
      if (existingFavicon) {
        existingFavicon.href = config.favicon;
      } else {
        const newFavicon = document.createElement("link");
        newFavicon.rel = "icon";
        newFavicon.href = config.favicon;
        document.head.appendChild(newFavicon);
      }

      // Set Apple touch icon
      const existingAppleIcon = document.querySelector(
        "link[rel='apple-touch-icon']"
      );
      if (existingAppleIcon) {
        existingAppleIcon.href = config.favicon;
      } else {
        const newAppleIcon = document.createElement("link");
        newAppleIcon.rel = "apple-touch-icon";
        newAppleIcon.href = config.favicon;
        document.head.appendChild(newAppleIcon);
      }
    }
  }, [config?.favicon]);

  return (
    <AuthContextProvider>
      <RouterProvider router={router} />
    </AuthContextProvider>
  );
}

export default App;
