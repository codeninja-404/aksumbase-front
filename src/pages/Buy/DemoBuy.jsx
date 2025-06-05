import { useState, useEffect, useContext } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { AuthContext } from '../../context/AuthContext';
import { apiRequest } from '../../lib/apiRequest';
import SearchBar from '../../components/SearchBar';
import FiltersPanel from '../../components/FiltersPanel';
import PropertyCard from '../../components/PropertyCard';
import { Link } from 'react-router-dom';

// Fix for default marker icons in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const DEFAULT_CENTER = [36.1627, -86.7816]; // Example: Nashville, TN

const DemoBuy = () => {
  const { currentUser } = useContext(AuthContext);
  const [properties, setProperties] = useState([]);
  const [filters, setFilters] = useState({
    query: '',
    type: 'buy'  // Always keep type as 'buy'
  });
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        params.append('status', 'approved');
        params.append('type', 'buy'); // Always use 'buy'

        Object.entries(filters).forEach(([key, value]) => {
          if (value !== '' && value !== undefined && value !== null && key !== 'type') {
            params.append(key, value);
          }
        });

        const res = await apiRequest.get(`/posts/search?${params.toString()}`);
        setProperties(res.data.data || []);
      } catch (err) {
        console.error('Buy page - Error:', err);
        setProperties([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, [filters]);

  // Override the filter change handler to maintain 'buy' type
  const handleFilterChange = (newFilters) => {
    setFilters({
      ...newFilters,
      type: 'buy',  // Always keep type as 'buy'
      status: 'for-sale'  // Always keep status as 'for-sale'
    });
  };

  // Handlers
  const handleSearch = () => {
    // Triggers useEffect by updating filters
    setFilters({ ...filters });
  };

  const handleSaveSearch = () => {
    // Implement save search logic if needed
    alert('Search saved!');
  };

  // Center map on first property, or default
  const mapCenter = properties.length
    ? [
      parseFloat(properties[0].latitude) || DEFAULT_CENTER[0],
      parseFloat(properties[0].longitude) || DEFAULT_CENTER[1],
    ]
    : DEFAULT_CENTER;

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Search Bar */}
      <SearchBar
        mode="buy"
        filters={filters}
        setFilters={handleFilterChange}  // Use the override handler
        onSearch={handleSearch}
        onSaveSearch={handleSaveSearch}
        onOpenFilters={() => setShowFilters(true)}
      />
      {showFilters && (
        <FiltersPanel
          mode="buy"
          filters={filters}
          setFilters={setFilters}
          onClose={() => setShowFilters(false)}
        />
      )}

      {/* Main Content: Map + Property List */}
      <div className="flex h-[calc(100vh-80px)]">
        {/* Map Section */}
        <div className="w-1/2 h-full sticky top-[80px]">
          <MapContainer
            center={mapCenter}
            zoom={10}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            {properties.map((property) => (
              <Marker
                key={property.id}
                position={[
                  parseFloat(property.latitude),
                  parseFloat(property.longitude),
                ]}
              >
                <Popup>
                  <div className="p-2">
                    <div className="font-bold text-[#1e498c]">${property.price?.toLocaleString()}</div>
                    <div className="text-sm">{property.address}</div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
        {/* Property List Section */}
        <div className="w-1/2 h-full overflow-y-auto bg-white border-l border-gray-200">
          <div className="p-4">
            <h2 className="text-xl font-bold mb-4">
              Real Estate & Homes For Sale
            </h2>
            {loading ? (
              <div className="text-center text-gray-500 py-8">Loading...</div>
            ) : properties.length === 0 ? (
              <div className="text-center text-gray-500 py-8">No properties found.</div>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                {properties.map(property => (
                  <Link key={property.id} to={`/property/${property.id}`}>
                    <PropertyCard property={property} />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DemoBuy;   