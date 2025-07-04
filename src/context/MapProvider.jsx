import React from "react";
import { useJsApiLoader } from "@react-google-maps/api";
import { createContext, useContext } from "react";

const MapContext = createContext();

const libraries = ["drawing", "visualization", "geometry", "places"];

export function MapProvider({ children }) {
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries,
    id: "google-map-script",
    version: "weekly",
    language: "en",
    region: "US",
  });

  return (
    <MapContext.Provider value={{ isLoaded, loadError }}>
      {children}
    </MapContext.Provider>
  );
}

export function useMap() {
  return useContext(MapContext);
}
