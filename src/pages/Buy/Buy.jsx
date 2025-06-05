import { useState, useEffect, useContext } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { AuthContext } from '../../context/AuthContext';
import { apiRequest } from '../../lib/apiRequest';
import BuySearchBar from '../../components/BuySearchBar';
import FiltersPanel from '../../components/BuyFiltersPanel';
import PropertyCard from '../../components/PropertyCard';
import { Link } from 'react-router-dom';
// import Map from '../../components/map/Map';
import GoogleMapComponent from '../../components/map/GoogleMapComponent';

// Fix for default marker icons in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const DEFAULT_CENTER = [36.1627, -86.7816]; // Example: Nashville, TN

const Buy = () => {
  const { currentUser } = useContext(AuthContext);
  const [properties, setProperties] = useState([]);
  const [filters, setFilters] = useState({
    query: '',
    type: 'buy'  // Always keep type as 'buy'
  });
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showLayers, setShowLayers] = useState({
    schoolZones: false,
    priceHeatmap: false,
    crimeHeatmap: false
  });

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        params.append('status', 'approved');
        params.append('type', 'buy'); // Always use 'buy'

        // Ensure amenities is always an array if present
        const filtersToSend = { ...filters };
        if (filtersToSend.amenities && !Array.isArray(filtersToSend.amenities)) {
          filtersToSend.amenities = [filtersToSend.amenities];
        }
        Object.entries(filtersToSend).forEach(([key, value]) => {
          if (
            value !== '' &&
            value !== undefined &&
            value !== null &&
            key !== 'type' &&
            key !== 'status'
          ) {
            // If value is array, append each value
            if (Array.isArray(value)) {
              value.forEach(v => params.append(key, v));
            } else {
              params.append(key, value);
            }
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
  const handleFilterChange = (update) => {
    setFilters(prev => {
      const next = typeof update === 'function' ? update(prev) : update;
      return {
        ...prev,
        ...next,
        type: 'buy',
        status: 'for-sale'
      };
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

  const handleAreaSelect = (bounds) => {
    // Update filters with the selected area
    setFilters(prev => ({
      ...prev,
      bounds
    }));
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
      <BuySearchBar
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
        <div className="w-1/2 h-full sticky top-[80px] relative">          
          {/* <Map
            items={properties}
            onAreaSelect={handleAreaSelect}
            showLayers={showLayers}
          /> */}
          <GoogleMapComponent
            properties={properties}
            showLayers={showLayers}
            setShowLayers={setShowLayers}
            onAreaSelect={handleAreaSelect}
          />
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

export default Buy; 