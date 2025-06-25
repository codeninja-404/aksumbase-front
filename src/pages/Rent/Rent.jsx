import React from "react";
import { useState, useEffect } from "react";
import { apiRequest } from "../../lib/apiRequest";
import PropertyCard from "../../components/PropertyCard";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import GoogleMapComponent from "../../components/map/GoogleMapComponent";
import PropertySearchBar from "../../components/PropertySearchBar";
import PropertyFiltersPanel from "../../components/PropertyFiltersPanel";
import { Pagination, Select } from "antd"; // Import antd Pagination and Select
import "antd/dist/reset.css"; // Import antd CSS

const DEFAULT_CENTER = [23.8103, 90.4125]; // Dhaka, Bangladesh

const Rent = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const searchValue = searchParams.get("search");

  const [properties, setProperties] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    skip: 0,
    limit: 10,
    currentPage: 1,
    totalPages: 0,
  });
  const [filters, setFilters] = useState({
    type: "rent",
    search: searchValue || "",
    city: "",
    state: "",
    zip: "",
    property: "",
    minPrice: "",
    maxPrice: "",
    bedrooms: "",
    furnished: false,
    garage: false,
    pool: false,
    listingType: "",
    listingStatus: "",
    amenities: [],
  });
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showLayers, setShowLayers] = useState({
    schoolZones: false,
    priceHeatmap: false,
    crimeHeatmap: false,
  });
  const [showMap, setShowMap] = useState(false); // Toggle map on mobile

  // Get pagination params from URL
  useEffect(() => {
    const page = Number.parseInt(searchParams.get("page")) || 1;
    const limit = Number.parseInt(searchParams.get("limit")) || 10;

    setPagination((prev) => ({
      ...prev,
      currentPage: page,
      limit: limit,
      skip: (page - 1) * limit,
    }));
  }, [searchParams]);

  // Fetch properties
  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();

        // Add pagination parameters
        params.append("page", pagination.currentPage.toString());
        params.append("limit", pagination.limit.toString());

        // Only add non-empty filters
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
            value !== false &&
            !(Array.isArray(value) && value.length === 0)
          ) {
            if (Array.isArray(value)) {
              value.forEach((v) => params.append(key, v));
            } else {
              params.append(key, value);
            }
          }
        });

        const endpoint = `/property?${params.toString()}`;

        const res = await apiRequest.get(endpoint);
        const validProperties = res.data.data.map((p) => ({
          ...p,
          latitude: p.latitude || DEFAULT_CENTER[0],
          longitude: p.longitude || DEFAULT_CENTER[1],
        }));

        setProperties(validProperties);

        // Update pagination state with response data
        if (res.data.pagination) {
          setPagination((prev) => ({
            ...prev,
            total: res.data.pagination.total,
            skip: res.data.pagination.skip,
            totalPages: Math.ceil(res.data.pagination.total / prev.limit),
          }));
        }
      } catch (err) {
        console.error("Rent page - Error:", err);
        setProperties([]);
        setPagination((prev) => ({
          ...prev,
          total: 0,
          totalPages: 0,
        }));
      } finally {
        setLoading(false);
      }
    };

    if (pagination.currentPage && pagination.limit) {
      fetchProperties();
    }
  }, [filters, pagination.currentPage, pagination.limit]);

  // Handle page change
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= Math.max(1, pagination.totalPages)) {
      const newSearchParams = new URLSearchParams(searchParams);
      newSearchParams.set("page", newPage.toString());
      newSearchParams.set("limit", pagination.limit.toString());
      setSearchParams(newSearchParams);

      // Scroll to top when page changes
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Handle limit change
  const handleLimitChange = (newLimit) => {
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set("page", "1"); // Reset to first page
    newSearchParams.set("limit", newLimit.toString());
    setSearchParams(newSearchParams);
  };

  // Filter change handler
  const handleFilterChange = (update) => {
    setFilters((prev) => ({
      ...prev,
      ...(typeof update === "function" ? update(prev) : update),
      type: "rent",
    }));

    // Reset to first page when filters change
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set("page", "1");
    setSearchParams(newSearchParams);
  };

  // Search handler
  const handleSearch = () => {
    setFilters({ ...filters });
    // Reset to first page when searching
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set("page", "1");
    setSearchParams(newSearchParams);
  };

  // Save search handler
  const handleSaveSearch = () => {
    alert("Search saved!");
  };

  // Reset filters handler
  const resetFilters = () => {
    setFilters({
      type: "rent",
      search: "",
      city: "",
      state: "",
      zip: "",
      property: "",
      minPrice: "",
      maxPrice: "",
      bedrooms: "",
      furnished: false,
      garage: false,
      pool: false,
      listingType: "",
      listingStatus: "",
      amenities: [],
    });

    // Reset pagination when filters are reset
    const newSearchParams = new URLSearchParams();
    newSearchParams.set("page", "1");
    newSearchParams.set("limit", pagination.limit.toString());
    setSearchParams(newSearchParams);
  };

  // Map center
  const mapCenter = properties.length
    ? [
        Number.parseFloat(properties[0].latitude) || DEFAULT_CENTER[0],
        Number.parseFloat(properties[0].longitude) || DEFAULT_CENTER[1],
      ]
    : DEFAULT_CENTER;

  // Skeleton Loader Component
  const SkeletonCard = () => (
    <div className="animate-pulse bg-white rounded-lg shadow-md overflow-hidden">
      <div className="h-48 bg-gray-200"></div>
      <div className="p-4">
        <div className="h-5 bg-gray-200 rounded w-3/4 mb-3"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-1/4"></div>
      </div>
    </div>
  );

  // Pagination Component
  const PaginationComponent = () => {
    const { currentPage, totalPages, total, limit } = pagination;

    const startItem = (currentPage - 1) * limit + 1;
    const endItem = Math.min(currentPage * limit, total);

    return (
      <div className="px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6 mt-8">
        <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center space-x-4 mb-4 sm:mb-0">
            <div className="flex items-center space-x-2">
              <label htmlFor="limit-select" className="text-sm text-gray-700">
                Show:
              </label>
              <Select
                id="limit-select"
                value={limit}
                onChange={handleLimitChange}
                style={{ width: 80 }}
                options={[
                  { value: 5, label: "5" },
                  { value: 10, label: "10" },
                  { value: 20, label: "20" },
                  { value: 50, label: "50" },
                ]}
              />
            </div>
          </div>
          <p className="text-sm text-gray-700">
            Showing <span className="font-medium">{startItem}</span> to{" "}
            <span className="font-medium">{endItem}</span> of{" "}
            <span className="font-medium">{total}</span> results
          </p>
          <div>
            <Pagination
              current={currentPage}
              total={total}
              pageSize={limit}
              onChange={handlePageChange}
              showSizeChanger={false}
              showQuickJumper={false}
              className="ant-pagination"
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white min-h-screen flex flex-col font-inter">
      {/* Search Bar */}
      <div className="sticky top-0 z-20 bg-white p-4 sm:p-6 border-b border-gray-200 shadow-sm">
        <PropertySearchBar
          filters={filters}
          setFilters={handleFilterChange}
          onSearch={handleSearch}
          onSaveSearch={handleSaveSearch}
          onResetFilters={resetFilters}
        />
      </div>

      {/* Mobile Map Toggle */}
      <div className="lg:hidden p-4 bg-white border-b border-gray-200 sticky top-[80px] z-10">
        <div className="flex justify-between items-center">
          <h2 className="text-lg sm:text-xl font-semibold text-blue-600">
            {showMap ? "Map View" : "List View"}
          </h2>
          <button
            className="px-4 py-2 rounded-md bg-blue-600 text-white font-medium text-sm sm:text-base hover:bg-blue-700 transition-colors duration-300"
            onClick={() => setShowMap(!showMap)}
          >
            {showMap ? "Show List" : "Show Map"}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row flex-1">
        {/* Map Section */}
        <div
          className={`${
            showMap ? "block" : "hidden"
          } lg:block w-full lg:w-1/2 h-[50vh] lg:h-[calc(100vh-128px)] transition-opacity duration-500 lg:sticky top-[120px] space-y-6`}
        >
          <GoogleMapComponent
            properties={properties}
            showLayers={showLayers}
            setShowLayers={setShowLayers}
            center={mapCenter}
          />
        </div>

        {/* Property List Section */}
        <div className="w-full lg:w-1/2 flex-1 bg-gray-50">
          <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                Luxury Homes For Rent
              </h2>
              {pagination.total > 0 && (
                <p className="text-sm text-gray-600">
                  {pagination.total} properties found
                </p>
              )}
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                {[...Array(pagination.limit)].map((_, index) => (
                  <SkeletonCard key={index} />
                ))}
              </div>
            ) : properties.length === 0 ? (
              <div className="text-center text-gray-600 py-12 text-lg sm:text-xl">
                No properties found. Try adjusting your filters.
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                  {properties.map((property) => (
                    <Link
                      key={property.id}
                      to={`/property/${property.slug}`}
                      className="group transform hover:-translate-y-1 transition-transform duration-300"
                    >
                      <PropertyCard property={property} />
                    </Link>
                  ))}
                </div>

                {/* Pagination Component */}
                <PaginationComponent />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rent;
