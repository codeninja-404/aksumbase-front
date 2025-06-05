import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { apiRequest } from "../../lib/apiRequest";
import BuySearchBar from "../../components/BuySearchBar";
import FiltersPanel from "../../components/BuyFiltersPanel";
import PropertyCard from "../../components/PropertyCard";
import { Link } from "react-router-dom";
import GoogleMapComponent from "../../components/map/GoogleMapComponent";

const DEFAULT_CENTER = [46.0, 8.8]; // Center near Lake Maggiore, Switzerland

const Buy = () => {
  const { currentUser } = useContext(AuthContext);
  const [properties, setProperties] = useState([]);
  const [filters, setFilters] = useState({
    query: "",
    type: "buy",
  });
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showLayers, setShowLayers] = useState({
    schoolZones: false,
    priceHeatmap: false,
    crimeHeatmap: false,
  });

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        params.append("status", "approved");
        params.append("type", "buy");

        const filtersToSend = { ...filters };
        if (
          filtersToSend.amenities &&
          !Array.isArray(filtersToSend.amenities)
        ) {
          filtersToSend.amenities = [filtersToSend.amenities];
        }
        Object.entries(filtersToSend).forEach(([key, value]) => {
          if (
            value !== "" &&
            value !== undefined &&
            value !== null &&
            key !== "type" &&
            key !== "status"
          ) {
            if (Array.isArray(value)) {
              value.forEach((v) => params.append(key, v));
            } else {
              params.append(key, value);
            }
          }
        });

        const res = await apiRequest.get(`/posts/search?${params.toString()}`);
        console.log("API Response:", res.data.data);

        // Add fallback coordinates based on city
        const validProperties = res.data.data.map((p) => ({
          ...p,
          latitude:
            p.latitude ||
            (p.city === "Brissago"
              ? 46.1201
              : p.city === "Morcote"
              ? 45.9236
              : 46.0),
          longitude:
            p.longitude ||
            (p.city === "Brissago"
              ? 8.7059
              : p.city === "Morcote"
              ? 8.9118
              : 8.8),
        }));
        console.log(
          "Processed Properties:",
          validProperties.map((p) => ({
            id: p.id,
            latitude: p.latitude,
            longitude: p.longitude,
            valid:
              !isNaN(parseFloat(p.latitude)) && !isNaN(parseFloat(p.longitude)),
          }))
        );
        setProperties(validProperties);
      } catch (err) {
        console.error("Buy page - Error:", err);
        setProperties([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, [filters]);

  const handleFilterChange = (update) => {
    setFilters((prev) => ({
      ...prev,
      ...(typeof update === "function" ? update(prev) : update),
      type: "buy",
      status: "for-sale",
    }));
  };

  const handleSearch = () => {
    setFilters({ ...filters });
  };

  const handleSaveSearch = () => {
    alert("Search saved!");
  };

  const handleAreaSelect = (bounds) => {
    setFilters((prev) => ({
      ...prev,
      bounds,
    }));
  };

  // Center map on first valid property or default
  const mapCenter = properties.length
    ? [
        parseFloat(properties[0].latitude) || DEFAULT_CENTER[0],
        parseFloat(properties[0].longitude) || DEFAULT_CENTER[1],
      ]
    : DEFAULT_CENTER;

  return (
    <div className="bg-gray-50 min-h-screen">
      <BuySearchBar
        mode="buy"
        filters={filters}
        setFilters={handleFilterChange}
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
      <div className="flex h-[calc(100vh-80px)]">
        <div className="w-1/2 h-full sticky top-[80px] relative">
          <GoogleMapComponent
            properties={properties}
            showLayers={showLayers}
            setShowLayers={setShowLayers}
            onAreaSelect={handleAreaSelect}
            center={mapCenter}
          />
        </div>
        <div className="w-1/2 h-full overflow-y-auto bg-white border-l border-gray-200">
          <div className="p-4">
            <h2 className="text-xl font-bold mb-4">
              Real Estate & Homes For Sale
            </h2>
            {loading ? (
              <div className="text-center text-gray-500 py-8">Loading...</div>
            ) : properties.length === 0 ? (
              <div className="text-center text-gray-500 py-8">
                No properties found.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                {properties.map((property) => (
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
