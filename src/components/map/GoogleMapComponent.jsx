// client/src/components/map/GoogleMapComponent.jsx
import { useState, useRef, useCallback, useEffect } from 'react';
import {
  GoogleMap,
  Marker,
  InfoWindow,
  useJsApiLoader,
  DrawingManager,
  MarkerClusterer,
  Polygon,
  HeatmapLayer
} from '@react-google-maps/api';

const containerStyle = { width: '100%', height: '100%' };
const defaultCenter = { lat: 36.1627, lng: -86.7816 };

const LAYER_OPTIONS = [
  { key: 'schoolZones', label: 'School Zones' },
  { key: 'priceHeatmap', label: 'Price Heatmap' },
  { key: 'crimeHeatmap', label: 'Crime Heatmap' },
  { key: 'commuteIsochrones', label: 'Commute Isochrones' }
];

// Mock overlays (replace with real API data)
const mockSchoolZones = [
  {
    name: 'Nashville High School',
    rating: 8,
    boundary: [
      { lat: 36.17, lng: -86.78 },
      { lat: 36.18, lng: -86.78 },
      { lat: 36.18, lng: -86.77 },
      { lat: 36.17, lng: -86.77 }
    ],
    center: { lat: 36.175, lng: -86.775 }
  }
];

const mockCommuteIsochrone = [
  { lat: 36.1627, lng: -86.7816 },
  { lat: 36.1727, lng: -86.7816 },
  { lat: 36.1727, lng: -86.7716 },
  { lat: 36.1627, lng: -86.7716 }
];

export default function GoogleMapComponent({
  properties = [],
  showLayers = {},
  setShowLayers,
  onAreaSelect,
  onPolygonChange,
  searchAsMove,
  setSearchAsMove,
  onMapBoundsChange
}) {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: ['drawing', 'visualization', 'geometry'],
  });

  const [selectedProperty, setSelectedProperty] = useState(null);
  const [layerDropdownOpen, setLayerDropdownOpen] = useState(false);
  const [drawnPolygon, setDrawnPolygon] = useState(null);
  const [hoveredSchool, setHoveredSchool] = useState(null);
  const dropdownRef = useRef();

   // Only define overlays after isLoaded
   const mockPriceHeatmap = isLoaded
   ? [
       { location: new window.google.maps.LatLng(36.16, -86.79), weight: 0.7 },
       { location: new window.google.maps.LatLng(36.18, -86.77), weight: 1.0 }
     ]
   : [];
 const mockCrimeHeatmap = isLoaded
   ? [
       { location: new window.google.maps.LatLng(36.16, -86.78), weight: 0.3 },
       { location: new window.google.maps.LatLng(36.17, -86.80), weight: 0.8 }
     ]
   : [];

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

  // Always red marker with price label
  const getMarkerIcon = (property) => {
    const color = '#b91c1c';
    return {
      url: `data:image/svg+xml;utf8,<svg width="44" height="44" xmlns="http://www.w3.org/2000/svg"><circle cx="22" cy="22" r="18" fill="${encodeURIComponent(
        color
      )}" stroke="white" stroke-width="4"/><text x="22" y="28" font-size="16" text-anchor="middle" fill="white" font-family="Arial" font-weight="bold">${property.price ? Math.round(
        property.price / 1000
      ) + 'K' : ''}</text></svg>`,
      scaledSize: new window.google.maps.Size(44, 44),
      anchor: new window.google.maps.Point(22, 22)
    };
  };

  // DrawingManager: handle area draw
  const handleDrawingComplete = useCallback(
    (shape) => {
      if (shape.type === window.google.maps.drawing.OverlayType.POLYGON) {
        const path = shape.overlay.getPath().getArray();
        const polygon = path.map((latLng) => ({ lat: latLng.lat(), lng: latLng.lng() }));
        setDrawnPolygon(polygon);
        if (onAreaSelect) onAreaSelect(polygon);
        if (onPolygonChange) onPolygonChange(polygon);
      }
      shape.overlay.setMap(null);
    },
    [onAreaSelect, onPolygonChange]
  );

  // Real-time filter: only show properties inside polygon
  const filteredProperties = drawnPolygon
    ? properties.filter((p) => {
        if (!window.google.maps.geometry) return true;
        const point = new window.google.maps.LatLng(p.latitude, p.longitude);
        const polygon = new window.google.maps.Polygon({ paths: drawnPolygon });
        return window.google.maps.geometry.poly.containsLocation(point, polygon);
      })
    : properties;

  // "Search as I move the map"
  const handleMapIdle = (map) => {
    if (searchAsMove && onMapBoundsChange) {
      const bounds = map.getBounds();
      onMapBoundsChange({
        north: bounds.getNorthEast().lat(),
        south: bounds.getSouthWest().lat(),
        east: bounds.getNorthEast().lng(),
        west: bounds.getSouthWest().lng(),
      });
    }
  };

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
          <div className="bg-white rounded shadow-lg mt-2 p-2 min-w-[180px]">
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
      {/* Search as I move the map toggle */}
      <div className="absolute bottom-4 left-4 z-10 bg-white px-3 py-2 rounded shadow flex items-center">
        <input
          type="checkbox"
          checked={!!searchAsMove}
          onChange={e => setSearchAsMove && setSearchAsMove(e.target.checked)}
          className="mr-2"
        />
        <span className="text-sm">Search as I move the map</span>
      </div>

      <GoogleMap
        mapContainerStyle={containerStyle}
        center={defaultCenter}
        zoom={7}
        onIdle={handleMapIdle}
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

        {/* Drawn polygon */}
        {drawnPolygon && (
          <Polygon
            paths={drawnPolygon}
            options={{
              fillColor: '#1e498c',
              fillOpacity: 0.1,
              strokeWeight: 2,
              clickable: false,
              editable: false,
              zIndex: 2,
            }}
          />
        )}

        {/* Marker clustering */}
        <MarkerClusterer>
          {(clusterer) =>
            filteredProperties.map((property) => (
              <Marker
                key={property.id}
                position={{
                  lat: parseFloat(property.latitude),
                  lng: parseFloat(property.longitude),
                }}
                icon={getMarkerIcon(property)}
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
              <div style={{ fontSize: 12, color: '#555' }}>
                {selectedProperty.beds} bd | {selectedProperty.baths} ba | {selectedProperty.sqft} sqft
              </div>
              {/* Add more info as needed */}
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
                fillColor: '#2196f3',
                fillOpacity: 0.15,
                strokeColor: '#1976d2',
                strokeOpacity: 0.7,
                strokeWeight: 2,
              }}
              onMouseOver={() => setHoveredSchool(zone)}
              onMouseOut={() => setHoveredSchool(null)}
            />
          ))}
        {/* School zone tooltip */}
        {hoveredSchool && (
          <InfoWindow
            position={hoveredSchool.center}
            onCloseClick={() => setHoveredSchool(null)}
          >
            <div>
              <strong>{hoveredSchool.name}</strong>
              <div>Rating: {hoveredSchool.rating}/10</div>
              <div>Distance: 1.2 mi</div>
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
              gradient: ['#43a047', '#fbc02d', '#e53935'],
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
              gradient: ['#2196f3', '#f44336'],
            }}
          />
        )}

        {/* Commute Isochrone Layer (mock polygon) */}
        {showLayers?.commuteIsochrones && (
          <Polygon
            paths={mockCommuteIsochrone}
            options={{
              fillColor: '#ff9800',
              fillOpacity: 0.12,
              strokeColor: '#ff9800',
              strokeOpacity: 0.7,
              strokeWeight: 2,
            }}
          />
        )}
      </GoogleMap>
    </div>
  );
}