import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const DEFAULT_CENTER = [36.1627, -86.7816]; // Default center coordinates

const Map = ({ items = [] }) => {
  if (!items || items.length === 0) {
    return (
      <div className="h-full bg-gray-200 flex items-center justify-center">
        <p className="text-gray-500">No location data available</p>
      </div>
    );
  }

  // Get the first item's coordinates for the center of the map
  const firstItem = items[0];
  const lat = parseFloat(firstItem.latitude);
  const lng = parseFloat(firstItem.longitude);
  
  // Validate coordinates
  const center = (!isNaN(lat) && !isNaN(lng)) 
    ? [lat, lng] 
    : DEFAULT_CENTER;

  return (
    <MapContainer 
      center={center} 
      zoom={13} 
      style={{ height: '100%', width: '100%' }}
      scrollWheelZoom={false}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      
      {items.map((item) => {
        const itemLat = parseFloat(item.latitude);
        const itemLng = parseFloat(item.longitude);
        
        // Only render marker if coordinates are valid
        if (!isNaN(itemLat) && !isNaN(itemLng)) {
          return (
            <Marker 
              key={item.id}
              position={[itemLat, itemLng]}
            >
              <Popup>
                <div className="p-2">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm">{item.address}</p>
                  <p className="text-sm font-semibold text-[#4C924D]">${item.price?.toLocaleString()}</p>
                </div>
              </Popup>
            </Marker>
          );
        }
        return null;
      })}
    </MapContainer>
  );
};

export default Map; 