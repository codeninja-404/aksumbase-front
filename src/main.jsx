import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { AuthContextProvider } from "./context/AuthContext";
import { Toaster } from "react-hot-toast";
import { MapProvider } from "./context/MapProvider";
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <MapProvider>
      <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
        <AuthContextProvider>
          <Toaster />
          <App />
        </AuthContextProvider>
      </GoogleOAuthProvider>
    </MapProvider>
  </React.StrictMode>
);
