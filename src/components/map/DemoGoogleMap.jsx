// client/src/components/map/GoogleMapComponent.jsx
import { useState, useRef, useCallback, useEffect } from 'react';
import {
  GoogleMap,
  Marker,
  InfoWindow,
  useJsApiLoader,
  DrawingManager,
  MarkerClusterer
} from '@react-google-maps/api';

const containerStyle = { width: '100%', height: '100%' };
const defaultCenter = { lat: 36.1627, lng: -86.7816 };

const LAYER_OPTIONS = [
  { key: 'schoolZones', label: 'School Zones' },
  { key: 'priceHeatmap', label: 'Price Heatmap' },
  { key: 'crimeHeatmap', label: 'Crime Heatmap' }
];

export default function DemoGoogleMap({
  properties = [],
  showLayers = {},
  setShowLayers,
  onAreaSelect
}) {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: ['drawing', 'visualization'],
  });

  const [selectedProperty, setSelectedProperty] = useState(null);
  const [layerDropdownOpen, setLayerDropdownOpen] = useState(false);
  const dropdownRef = useRef();

  // Close dropdown when clicking outside
  useEffect(() => {
    if (!layerDropdownOpen) return;
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setLayerDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [layerDropdownOpen]);

  // Custom red marker with price label (SVG)
  const getMarkerIcon = (price) => ({
    url: `data:image/svg+xml;utf8,<svg width="44" height="44" xmlns="http://www.w3.org/2000/svg"><circle cx="22" cy="22" r="18" fill="%23b91c1c" stroke="white" stroke-width="4"/><text x="22" y="28" font-size="16" text-anchor="middle" fill="white" font-family="Arial" font-weight="bold">${price ? Math.round(price / 1000) + 'K' : ''}</text></svg>`,
    scaledSize: new window.google.maps.Size(44, 44),
    anchor: new window.google.maps.Point(22, 22)
  });

  // DrawingManager: handle area draw
  const handleDrawingComplete = useCallback(
    (shape) => {
      if (shape.type === window.google.maps.drawing.OverlayType.POLYGON) {
        const path = shape.overlay.getPath().getArray();
        if (onAreaSelect) {
          onAreaSelect(path.map((latLng) => ({ lat: latLng.lat(), lng: latLng.lng() })));
        }
      }
      shape.overlay.setMap(null);
    },
    [onAreaSelect]
  );

  if (!isLoaded) return <div>Loading Map...</div>;

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      {/* Dropdown for layers */}
      <div className="absolute top-4 left-4 z-10" ref={dropdownRef}>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded shadow flex items-center"
          onClick={() => setLayerDropdownOpen((v) => !v)}
        >
          Layers <span className="ml-2">&#9662;</span>
        </button>
        {layerDropdownOpen && (
          <div className="bg-white rounded shadow-lg mt-2 p-2 min-w-[160px]">
            {LAYER_OPTIONS.map(opt => (
              <label key={opt.key} className="flex items-center py-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!showLayers[opt.key]}
                  onChange={e =>
                    setShowLayers(prev => ({
                      ...prev,
                      [opt.key]: e.target.checked
                    }))
                  }
                  className="mr-2"
                />
                {opt.label}
              </label>
            ))}
          </div>
        )}
      </div>

      <GoogleMap
        mapContainerStyle={containerStyle}
        center={defaultCenter}
        zoom={7}
        options={{
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: false,
        }}
      >
        {/* Drawing tool */}
        <DrawingManager
          onOverlayComplete={handleDrawingComplete}
          options={{
            drawingControl: true,
            drawingControlOptions: {
              position: window.google.maps.ControlPosition.TOP_CENTER,
              drawingModes: ['polygon'],
            },
            polygonOptions: {
              fillColor: '#1e498c',
              fillOpacity: 0.1,
              strokeWeight: 2,
              clickable: false,
              editable: false,
              zIndex: 1,
            },
          }}
        />

        {/* Marker clustering */}
        <MarkerClusterer className="z-10 text-red-500">
          {(clusterer) =>
            properties.map((property) => (
              <Marker
                key={property.id}
                position={{
                  lat: parseFloat(property.latitude),
                  lng: parseFloat(property.longitude),
                }}
                icon={getMarkerIcon(property.price)}
                clusterer={clusterer}
                onClick={() => setSelectedProperty(property)}
              />
            ))
          }
        </MarkerClusterer>

        {/* InfoWindow for marker preview */}
        {selectedProperty && (
          <InfoWindow
            position={{
              lat: parseFloat(selectedProperty.latitude),
              lng: parseFloat(selectedProperty.longitude),
            }}
            onCloseClick={() => setSelectedProperty(null)}
          >
            <div style={{ minWidth: 200 }}>
              <img
                src={selectedProperty.image || '/placeholder.jpg'}
                alt=""
                style={{ width: '100%', borderRadius: 4, marginBottom: 4, maxHeight: 100, objectFit: 'cover' }}
              />
              <div style={{ fontWeight: 700, color: '#b91c1c', fontSize: 18 }}>
                ${selectedProperty.price?.toLocaleString()}
              </div>
              <div style={{ fontSize: 14, margin: '4px 0' }}>
                {selectedProperty.title}
              </div>
              <div style={{ fontSize: 12, color: '#555' }}>
                {selectedProperty.address}
              </div>
              {/* Add more info as needed */}
            </div>
          </InfoWindow>
        )}

        {/* TODO: Add overlays for school zones, price heatmap, crime heatmap here */}
      </GoogleMap>
    </div>
  );
}