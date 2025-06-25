import { useState, useRef, useEffect } from "react";
import { Input, Typography, message, Spin } from "antd";
import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
import cn from "classnames";
import { MapPin } from "lucide-react";

const { Text } = Typography;

const GOOGLE_MAPS_LIBRARIES = ["places"];

export const InputLocation2 = ({
  locationName = "",
  setLocation,
  setCoordinates,
  setAddressDetails,
  className,
  inputSize = "middle",
}) => {
  const [name, setName] = useState(locationName || "");
  const autocompleteRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);

  const { isLoaded, loadError } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: GOOGLE_MAPS_LIBRARIES,
    preventGoogleFontsLoading: true,
  });

  useEffect(() => {
    if (loadError) {
      setIsLoading(false);
      console.error("Google Maps API load error:", loadError);
      message.error("Failed to load Google Maps API");
    } else {
      setIsLoading(!isLoaded);
    }
  }, [isLoaded, loadError]);

  useEffect(() => {
    setName(locationName || "");
  }, [locationName]);

  const handlePlaceChanged = () => {
    if (autocompleteRef.current) {
      const place = autocompleteRef.current.getPlace();

      if (!place.geometry || !place.geometry.location) {
        message.error("Please select a valid address from the suggestions");
        return;
      }

      const location = {
        lat: place.geometry.location.lat(),
        lng: place.geometry.location.lng(),
      };

      const addressComponents = place.address_components || [];
      let streetAddress = "";
      let city = "";
      let state = "";
      let zip = "";

      addressComponents.forEach((component) => {
        const types = component.types;
        if (types.includes("street_number"))
          streetAddress = `${component.long_name} `;
        if (types.includes("route")) streetAddress += component.long_name;
        if (types.includes("locality")) city = component.long_name;
        if (types.includes("administrative_area_level_1"))
          state = component.short_name;
        if (types.includes("postal_code")) zip = component.long_name;
      });

      setLocation(streetAddress || place.formatted_address);
      setName(streetAddress || place.formatted_address);
      setCoordinates(location);
      setAddressDetails({ city, state, zip });
    }
  };

  if (isLoading) return <Spin size="small" />;

  return (
    <Autocomplete
      onLoad={(ref) => (autocompleteRef.current = ref)}
      onPlaceChanged={handlePlaceChanged}
    >
      <div className="relative">
        <Input
          type="search"
          id="address2"
          size={inputSize}
          className={cn("pl-12 rounded-r-none shadow-sm", className)}
          placeholder="Type your location here..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          spellCheck={false}
          autoComplete="off"
        />
        <MapPin
          className="absolute top-1/2 -translate-y-1/2 left-3"
          size={18}
        />
      </div>
    </Autocomplete>
  );
};
