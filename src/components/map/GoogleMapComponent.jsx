// import { useState, useRef, useCallback, useEffect } from "react";
// import {
//   GoogleMap,
//   Marker,
//   InfoWindow,
//   useJsApiLoader,
//   DrawingManager,
//   Polygon,
//   HeatmapLayer,
//   OverlayView,
// } from "@react-google-maps/api";
// import { MapPinIcon } from "@heroicons/react/24/solid";
// import { LucideMapPinHouse, MapPin } from "lucide-react";
// import { Link } from "react-router-dom";
// import { FloatButton, Tooltip } from "antd";
// import { QuestionCircleOutlined } from "@ant-design/icons";
// const containerStyle = { width: "100%", height: "100%" };
// const defaultCenter = { lat: 46.0, lng: 8.8 }; // Switzerland

// const LAYER_OPTIONS = [
//   { key: "schoolZones", label: "School Zones" },
//   { key: "priceHeatmap", label: "Price Heatmap" },
//   { key: "crimeHeatmap", label: "Crime Heatmap" },
//   { key: "commuteIsochrones", label: "Commute Isochrones" },
// ];

// const mockSchoolZones = [
//   {
//     name: "Nashville High School", // Update to relevant Swiss school
//     rating: 8,
//     boundary: [
//       { lat: 46.12, lng: 8.7 },
//       { lat: 46.13, lng: 8.7 },
//       { lat: 46.13, lng: 8.71 },
//       { lat: 46.12, lng: 8.71 },
//     ],
//     center: { lat: 46.125, lng: 8.705 },
//   },
// ];

// const mockCommuteIsochrone = [
//   { lat: 46.12, lng: 8.7 },
//   { lat: 46.13, lng: 8.7 },
//   { lat: 46.13, lng: 8.71 },
//   { lat: 46.12, lng: 8.71 },
// ];

// export default function GoogleMapComponent({
//   properties = [],
//   showLayers = {},
//   setShowLayers,
//   onAreaSelect,
//   center = defaultCenter,
// }) {
//   const { isLoaded, loadError } = useJsApiLoader({
//     googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
//     libraries: ["drawing", "visualization", "geometry"],
//   });

//   const mapRef = useRef();
//   const [selectedProperty, setSelectedProperty] = useState(null);
//   const [layerDropdownOpen, setLayerDropdownOpen] = useState(false);
//   const [drawnPolygon, setDrawnPolygon] = useState(null);
//   const [hoveredSchool, setHoveredSchool] = useState(null);
//   const dropdownRef = useRef();

//   // Mock heatmaps
//   const mockPriceHeatmap = isLoaded
//     ? [
//         { location: new window.google.maps.LatLng(46.12, 8.7), weight: 0.7 },
//         { location: new window.google.maps.LatLng(46.13, 8.71), weight: 1.0 },
//       ]
//     : [];
//   const mockCrimeHeatmap = isLoaded
//     ? [
//         { location: new window.google.maps.LatLng(46.12, 8.7), weight: 0.3 },
//         { location: new window.google.maps.LatLng(46.13, 8.72), weight: 0.8 },
//       ]
//     : [];

//   // Fit map to properties
//   useEffect(() => {
//     if (isLoaded && mapRef.current && properties.length) {
//       const bounds = new window.google.maps.LatLngBounds();
//       properties.forEach((p) => {
//         const lat = parseFloat(p.latitude);
//         const lng = parseFloat(p.longitude);
//         if (!isNaN(lat) && !isNaN(lng)) {
//           bounds.extend({ lat, lng });
//         }
//       });
//       if (!bounds.isEmpty()) {
//         mapRef.current.fitBounds(bounds);
//       }
//     }
//   }, [isLoaded, properties]);

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     if (!layerDropdownOpen) return;
//     const handleClick = (e) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
//         setLayerDropdownOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClick);
//     return () => document.removeEventListener("mousedown", handleClick);
//   }, [layerDropdownOpen]);

//   // Handle polygon drawing
//   const handleDrawingComplete = useCallback(
//     (shape) => {
//       if (shape.type === window.google.maps.drawing.OverlayType.POLYGON) {
//         const path = shape.overlay.getPath().getArray();
//         const polygon = path.map((latLng) => ({
//           lat: latLng.lat(),
//           lng: latLng.lng(),
//         }));
//         setDrawnPolygon(polygon);
//         if (onAreaSelect) onAreaSelect(polygon);
//       }
//       shape.overlay.setMap(null);
//     },
//     [onAreaSelect]
//   );
//   {
//     console.log(selectedProperty);
//   }
//   // Filter properties inside polygon
//   const filteredProperties = drawnPolygon
//     ? properties.filter((p) => {
//         if (!window.google.maps.geometry) return true;
//         const lat = parseFloat(p.latitude);
//         const lng = parseFloat(p.longitude);
//         if (isNaN(lat) || isNaN(lng)) return false;
//         const point = new window.google.maps.LatLng(lat, lng);
//         const polygon = new window.google.maps.Polygon({ paths: drawnPolygon });
//         return window.google.maps.geometry.poly.containsLocation(
//           point,
//           polygon
//         );
//       })
//     : properties;

//   console.log("Filtered Properties:", filteredProperties);

//   if (loadError) return <div>Error loading map: {loadError.message}</div>;
//   if (!isLoaded) return <div>Loading Map...</div>;

//   return (
//     <div style={{ width: "100%", height: "100%", position: "relative" }}>
//       {/* Layers Dropdown */}
//       <div className="absolute top-4 left-4 z-10" ref={dropdownRef}>
//         <button
//           className="bg-blue-600 text-white px-4 py-2 rounded shadow flex items-center"
//           onClick={() => setLayerDropdownOpen((v) => !v)}
//         >
//           Layers <span className="ml-2">▾</span>
//         </button>
//         {layerDropdownOpen && (
//           <div className="bg-white rounded shadow-lg mt-2 p-2 min-w-[180px]">
//             {LAYER_OPTIONS.map((opt) => (
//               <label
//                 key={opt.key}
//                 className="flex items-center py-1 cursor-pointer"
//               >
//                 <input
//                   type="checkbox"
//                   checked={!!showLayers[opt.key]}
//                   onChange={(e) =>
//                     setShowLayers((prev) => ({
//                       ...prev,
//                       [opt.key]: e.target.checked,
//                     }))
//                   }
//                   className="mr-2"
//                 />
//                 {opt.label}
//               </label>
//             ))}
//           </div>
//         )}
//       </div>

//       <GoogleMap
//         mapContainerStyle={containerStyle}
//         center={center}
//         zoom={10}
//         onLoad={(map) => (mapRef.current = map)}
//         options={{
//           mapTypeControl: false,
//           streetViewControl: false,
//           fullscreenControl: false,
//         }}
//       >
//         {/* Drawing Tool */}
//         <DrawingManager
//           onOverlayComplete={handleDrawingComplete}
//           options={{
//             drawingControl: true,
//             drawingControlOptions: {
//               position: window.google.maps.ControlPosition.TOP_CENTER,
//               drawingModes: ["polygon"],
//             },
//             polygonOptions: {
//               fillColor: "#1e498c",
//               fillOpacity: 0.1,
//               strokeWeight: 2,
//               clickable: false,
//               editable: false,
//               zIndex: 1,
//             },
//           }}
//         />

//         {/* Drawn Polygon */}
//         {drawnPolygon && (
//           <Polygon
//             paths={drawnPolygon}
//             options={{
//               fillColor: "#1e498c",
//               fillOpacity: 0.1,
//               strokeWeight: 2,
//               clickable: false,
//               editable: false,
//               zIndex: 2,
//             }}
//           />
//         )}

//         {/* Markers */}
//         {/* {filteredProperties.map((property) => (
//           <Marker
//             key={property.id}
//             position={{
//               lat: parseFloat(property.latitude),
//               lng: parseFloat(property.longitude),
//             }}
//             icon={{
//               url: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
//               scaledSize: isLoaded
//                 ? new window.google.maps.Size(32, 32)
//                 : undefined,
//             }}
//             onClick={() => setSelectedProperty(property)}
//           />
//         ))} */}
//         {/* Markers */}
//         {filteredProperties.map((property) => (
//           <OverlayView
//             key={property.id}
//             position={{
//               lat: parseFloat(property.latitude),
//               lng: parseFloat(property.longitude),
//             }}
//             mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
//           >
//             <div
//               onClick={() => setSelectedProperty(property)}
//               className="absolute left-0 top-0 transform -translate-x-1/2 -translate-y-1/2"
//             >
//               {/* Marker wrapper */}
//               <div className="relative flex items-center justify-center w-10 h-10">
//                 {/* Pulse background */}
//                 <span className="absolute w-6 h-6 rounded-full bg-red-400 opacity-75 animate-ping"></span>

//                 {/* Fallback circle for testing */}
//                 {/* <div className="z-10 w-6 h-6 bg-red-600 rounded-full" /> */}

//                 {/* Lucide icon */}
//                 <MapPin className="z-10 outline-none text-white fill-red-600 w-8 h-8" />
//               </div>
//             </div>
//           </OverlayView>
//         ))}

//         {/* InfoWindow */}
//         {selectedProperty && (
//           <InfoWindow
//             position={{
//               lat: parseFloat(selectedProperty.latitude),
//               lng: parseFloat(selectedProperty.longitude),
//             }}
//             onCloseClick={() => setSelectedProperty(null)}
//           >
//             <div style={{ minWidth: 200 }}>
//               <Link to={`/property/${selectedProperty.slug}`}>
//                 <Tooltip title="Show property Details">
//                   <img
//                     src={
//                       selectedProperty.images &&
//                       selectedProperty.images.length > 0
//                         ? selectedProperty.images[0].url
//                         : "https://via.placeholder.com/300x200?text=No+Image"
//                     }
//                     alt={selectedProperty.title}
//                     style={{
//                       width: "100%",
//                       borderRadius: 4,
//                       marginBottom: 4,
//                       maxHeight: 100,
//                       objectFit: "cover",
//                     }}
//                   />

//                   <div
//                     style={{ fontWeight: 700, color: "#b91c1c", fontSize: 18 }}
//                   >
//                     ${selectedProperty.price?.toLocaleString()}
//                   </div>
//                   <div style={{ fontSize: 14, margin: "4px 0" }}>
//                     {selectedProperty.title}
//                   </div>
//                   <div style={{ fontSize: 12, color: "#555" }}>
//                     {selectedProperty.address}
//                   </div>
//                   <div style={{ fontSize: 12, color: "#555" }}>
//                     {selectedProperty.bedrooms} bd |{" "}
//                     {selectedProperty.bathrooms} ba |{" "}
//                     {selectedProperty.size || 0} sqft
//                   </div>

//                   {/* <FloatButton
//                   icon={<QuestionCircleOutlined />}
//                   type="default"
//                   style={{ insetInlineEnd: 94 }}
//                 >
//                   View Details{" "}
//                 </FloatButton> */}
//                 </Tooltip>
//               </Link>
//             </div>
//           </InfoWindow>
//         )}

//         {/* School Zones Layer */}
//         {showLayers?.schoolZones &&
//           mockSchoolZones.map((zone, idx) => (
//             <Polygon
//               key={`school-${idx}`}
//               paths={zone.boundary}
//               options={{
//                 fillColor: "#2196f3",
//                 fillOpacity: 0.15,
//                 strokeColor: "#1976d2",
//                 strokeOpacity: 0.7,
//                 strokeWeight: 2,
//               }}
//               onMouseOver={() => setHoveredSchool(zone)}
//               onMouseOut={() => setHoveredSchool(null)}
//             />
//           ))}

//         {/* School Zone Tooltip */}
//         {hoveredSchool && (
//           <InfoWindow
//             position={hoveredSchool.center}
//             onCloseClick={() => setHoveredSchool(null)}
//           >
//             <div>
//               <strong>{hoveredSchool.name}</strong>
//               <div>Rating: {hoveredSchool.rating}/10</div>
//               <div>Distance: 1.2 mi</div>
//             </div>
//           </InfoWindow>
//         )}

//         {/* Price Heatmap Layer */}
//         {showLayers?.priceHeatmap && (
//           <HeatmapLayer
//             data={mockPriceHeatmap}
//             options={{
//               radius: 40,
//               opacity: 0.5,
//               gradient: ["#43a047", "#fbc02d", "#e53935"],
//             }}
//           />
//         )}

//         {/* Crime Heatmap Layer */}
//         {showLayers?.crimeHeatmap && (
//           <HeatmapLayer
//             data={mockCrimeHeatmap}
//             options={{
//               radius: 40,
//               opacity: 0.5,
//               gradient: ["#2196f3", "#f44336"],
//             }}
//           />
//         )}

//         {/* Commute Isochrone Layer */}
//         {showLayers?.commuteIsochrones && (
//           <Polygon
//             paths={mockCommuteIsochrone}
//             options={{
//               fillColor: "#ff9800",
//               fillOpacity: 0.12,
//               strokeColor: "#ff9800",
//               strokeOpacity: 0.7,
//               strokeWeight: 2,
//             }}
//           />
//         )}
//       </GoogleMap>
//     </div>
//   );
// }
import { useState, useRef, useCallback, useEffect } from "react";
import {
  GoogleMap,
  Marker,
  InfoWindow,
  useJsApiLoader,
  DrawingManager,
  Polygon,
  HeatmapLayer,
  OverlayView,
} from "@react-google-maps/api";
import { MapPinIcon } from "@heroicons/react/24/solid";
import { LucideMapPinHouse, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { FloatButton, Tooltip } from "antd";
import { QuestionCircleOutlined } from "@ant-design/icons";

const containerStyle = { width: "100%", height: "100%" };
const defaultCenter = { lat: 46.0, lng: 8.8 }; // Switzerland

const LAYER_OPTIONS = [
  { key: "schoolZones", label: "School Zones" },
  { key: "priceHeatmap", label: "Price Heatmap" },
  { key: "crimeHeatmap", label: "Crime Heatmap" },
  { key: "commuteIsochrones", label: "Commute Isochrones" },
];

const mockSchoolZones = [
  {
    name: "Nashville High School", // Update to relevant Swiss school
    rating: 8,
    boundary: [
      { lat: 46.12, lng: 8.7 },
      { lat: 46.13, lng: 8.7 },
      { lat: 46.13, lng: 8.71 },
      { lat: 46.12, lng: 8.71 },
    ],
    center: { lat: 46.125, lng: 8.705 },
  },
];

const mockCommuteIsochrone = [
  { lat: 46.12, lng: 8.7 },
  { lat: 46.13, lng: 8.7 },
  { lat: 46.13, lng: 8.71 },
  { lat: 46.12, lng: 8.71 },
];

export default function GoogleMapComponent({
  properties = [],
  showLayers = {},
  setShowLayers,
  onAreaSelect,
  center = defaultCenter,
}) {
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: ["drawing", "visualization", "geometry"],
  });

  const mapRef = useRef();
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [layerDropdownOpen, setLayerDropdownOpen] = useState(false);
  const [drawnPolygon, setDrawnPolygon] = useState(null);
  const [hoveredSchool, setHoveredSchool] = useState(null);
  const dropdownRef = useRef();

  // Mock heatmaps
  const mockPriceHeatmap = isLoaded
    ? [
        { location: new window.google.maps.LatLng(46.12, 8.7), weight: 0.7 },
        { location: new window.google.maps.LatLng(46.13, 8.71), weight: 1.0 },
      ]
    : [];
  const mockCrimeHeatmap = isLoaded
    ? [
        { location: new window.google.maps.LatLng(46.12, 8.7), weight: 0.3 },
        { location: new window.google.maps.LatLng(46.13, 8.72), weight: 0.8 },
      ]
    : [];

  // Fit map to properties
  useEffect(() => {
    if (isLoaded && mapRef.current && properties.length) {
      const bounds = new window.google.maps.LatLngBounds();
      properties.forEach((p) => {
        const lat = parseFloat(p.latitude);
        const lng = parseFloat(p.longitude);
        if (!isNaN(lat) && !isNaN(lng)) {
          bounds.extend({ lat, lng });
        }
      });
      if (!bounds.isEmpty()) {
        mapRef.current.fitBounds(bounds);
      }
    }
  }, [isLoaded, properties]);

  // Close dropdown when clicking outside
  useEffect(() => {
    if (!layerDropdownOpen) return;
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setLayerDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [layerDropdownOpen]);

  // Handle polygon drawing
  const handleDrawingComplete = useCallback(
    (shape) => {
      if (shape.type === window.google.maps.drawing.OverlayType.POLYGON) {
        const path = shape.overlay.getPath().getArray();
        const polygon = path.map((latLng) => ({
          lat: latLng.lat(),
          lng: latLng.lng(),
        }));
        setDrawnPolygon(polygon);
        if (onAreaSelect) onAreaSelect(polygon);
      }
      shape.overlay.setMap(null);
    },
    [onAreaSelect]
  );

  // Reset filters handler
  const handleResetFilters = () => {
    setShowLayers({
      schoolZones: false,
      priceHeatmap: false,
      crimeHeatmap: false,
      commuteIsochrones: false,
    });
    setDrawnPolygon(null);
    setLayerDropdownOpen(false);
  };

  // Filter properties inside polygon
  const filteredProperties = drawnPolygon
    ? properties.filter((p) => {
        if (!window.google.maps.geometry) return true;
        const lat = parseFloat(p.latitude);
        const lng = parseFloat(p.longitude);
        if (isNaN(lat) || isNaN(lng)) return false;
        const point = new window.google.maps.LatLng(lat, lng);
        const polygon = new window.google.maps.Polygon({ paths: drawnPolygon });
        return window.google.maps.geometry.poly.containsLocation(
          point,
          polygon
        );
      })
    : properties;

  if (loadError) return <div>Error loading map: {loadError.message}</div>;
  if (!isLoaded) return <div>Loading Map...</div>;

  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      {/* Layers Dropdown */}
      <div className="absolute top-4 left-4 z-10" ref={dropdownRef}>
        <div className="flex space-x-2">
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded-md shadow-md flex items-center hover:bg-blue-700 transition-all duration-300 font-inter text-sm sm:text-base"
            onClick={() => setLayerDropdownOpen((v) => !v)}
          >
            Layers <span className="ml-2">▾</span>
          </button>
          <button
            className="bg-white text-gray-700 px-4 py-2 rounded-md shadow-md hover:bg-gray-100 transition-all duration-300 font-inter text-sm sm:text-base border border-gray-200"
            onClick={handleResetFilters}
          >
            Reset Filters
          </button>
        </div>
        {layerDropdownOpen && (
          <div className="bg-white rounded-lg shadow-xl mt-2 p-3 min-w-[200px] border border-gray-200">
            {LAYER_OPTIONS.map((opt) => (
              <label
                key={opt.key}
                className="flex items-center py-2 px-2 cursor-pointer hover:bg-gray-50 rounded transition-colors duration-200"
              >
                <input
                  type="checkbox"
                  checked={!!showLayers[opt.key]}
                  onChange={(e) =>
                    setShowLayers((prev) => ({
                      ...prev,
                      [opt.key]: e.target.checked,
                    }))
                  }
                  className="mr-2 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-gray-800 font-inter text-sm">
                  {opt.label}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={10}
        onLoad={(map) => (mapRef.current = map)}
        options={{
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: false,
        }}
      >
        {/* Drawing Tool */}
        <DrawingManager
          onOverlayComplete={handleDrawingComplete}
          options={{
            drawingControl: true,
            drawingControlOptions: {
              position: window.google.maps.ControlPosition.TOP_CENTER,
              drawingModes: ["polygon"],
            },
            polygonOptions: {
              fillColor: "#1e498c",
              fillOpacity: 0.1,
              strokeWeight: 2,
              clickable: false,
              editable: false,
              zIndex: 1,
            },
          }}
        />

        {/* Drawn Polygon */}
        {drawnPolygon && (
          <Polygon
            paths={drawnPolygon}
            options={{
              fillColor: "#1e498c",
              fillOpacity: 0.1,
              strokeWeight: 2,
              clickable: false,
              editable: false,
              zIndex: 2,
            }}
          />
        )}

        {/* Markers */}
        {filteredProperties.map((property) => (
          <OverlayView
            key={property.id}
            position={{
              lat: parseFloat(property.latitude),
              lng: parseFloat(property.longitude),
            }}
            mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
          >
            <div
              onClick={() => setSelectedProperty(property)}
              className="absolute left-0 top-0 transform -translate-x-1/2 -translate-y-1/2"
            >
              <div className="relative flex items-center justify-center w-10 h-10">
                <span className="absolute w-6 h-6 rounded-full bg-red-400 opacity-75 animate-ping"></span>
                <MapPin className="z-10 outline-none text-white fill-red-600 w-8 h-8" />
              </div>
            </div>
          </OverlayView>
        ))}

        {/* InfoWindow */}
        {selectedProperty && (
          <InfoWindow
            position={{
              lat: parseFloat(selectedProperty.latitude),
              lng: parseFloat(selectedProperty.longitude),
            }}
            onCloseClick={() => setSelectedProperty(null)}
          >
            <div className="min-w-[200px] p-2">
              <Link to={`/property/${selectedProperty.slug}`}>
                <Tooltip title="Show Property Details">
                  <img
                    src={
                      selectedProperty.images &&
                      selectedProperty.images.length > 0
                        ? selectedProperty.images[0].url
                        : "https://via.placeholder.com/300x200?text=No+Image"
                    }
                    alt={selectedProperty.title}
                    className="w-full rounded-md mb-2 max-h-[100px] object-cover"
                  />
                  <div className="text-red-600 font-bold text-lg">
                    ${selectedProperty.price?.toLocaleString()}
                  </div>
                  <div className="text-gray-800 text-sm font-medium my-1">
                    {selectedProperty.title}
                  </div>
                  <div className="text-gray-600 text-xs">
                    {selectedProperty.address}
                  </div>
                  <div className="text-gray-600 text-xs mt-1">
                    {selectedProperty.bedrooms} bd |{" "}
                    {selectedProperty.bathrooms} ba |{" "}
                    {selectedProperty.size || 0} sqft
                  </div>
                </Tooltip>
              </Link>
            </div>
          </InfoWindow>
        )}

        {/* School Zones Layer */}
        {showLayers?.schoolZones &&
          mockSchoolZones.map((zone, idx) => (
            <Polygon
              key={`school-${idx}`}
              paths={zone.boundary}
              options={{
                fillColor: "#2196f3",
                fillOpacity: 0.15,
                strokeColor: "#1976d2",
                strokeOpacity: 0.7,
                strokeWeight: 2,
              }}
              onMouseOver={() => setHoveredSchool(zone)}
              onMouseOut={() => setHoveredSchool(null)}
            />
          ))}

        {/* School Zone Tooltip */}
        {hoveredSchool && (
          <InfoWindow
            position={hoveredSchool.center}
            onCloseClick={() => setHoveredSchool(null)}
          >
            <div className="p-2">
              <strong className="text-gray-800 text-sm">
                {hoveredSchool.name}
              </strong>
              <div className="text-gray-600 text-xs">
                Rating: {hoveredSchool.rating}/10
              </div>
              <div className="text-gray-600 text-xs">Distance: 1.2 mi</div>
            </div>
          </InfoWindow>
        )}

        {/* Price Heatmap Layer */}
        {showLayers?.priceHeatmap && (
          <HeatmapLayer
            data={mockPriceHeatmap}
            options={{
              radius: 40,
              opacity: 0.5,
              gradient: ["#43a047", "#fbc02d", "#e53935"],
            }}
          />
        )}

        {/* Crime Heatmap Layer */}
        {showLayers?.crimeHeatmap && (
          <HeatmapLayer
            data={mockCrimeHeatmap}
            options={{
              radius: 40,
              opacity: 0.5,
              gradient: ["#2196f3", "#f44336"],
            }}
          />
        )}

        {/* Commute Isochrone Layer */}
        {showLayers?.commuteIsochrones && (
          <Polygon
            paths={mockCommuteIsochrone}
            options={{
              fillColor: "#ff9800",
              fillOpacity: 0.12,
              strokeColor: "#ff9800",
              strokeOpacity: 0.7,
              strokeWeight: 2,
            }}
          />
        )}
      </GoogleMap>
    </div>
  );
}
