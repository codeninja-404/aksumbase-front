import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../../lib/apiRequest";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

const DemoSearch = ({ onSearch }) => {
  const [searchType, setSearchType] = useState("buy");
  const [location, setLocation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!location.trim()) {
      return; // Don't search with empty location
    }

    setIsLoading(true);

    try {
      // Make API request to search endpoint
      const response = await apiRequest.get(
        `/posts/search?type=${searchType}&location=${encodeURIComponent(
          location
        )}`
      );

      if (response.data.success) {
        // Call the onSearch callback with results and search parameters
        onSearch(response.data.data, { type: searchType, location });
      } else {
        console.error("Search failed:", response.data);
      }
    } catch (error) {
      console.error("Error during search:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewAllProperties = (type) => {
    navigate(`/${type}`);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-4">
      <div className="flex flex-col md:flex-row">
        <div className="flex mb-4 md:mb-0">
          <button
            type="button"
            onClick={() => setSearchType("buy")}
            className={`px-4 py-2 text-sm font-medium rounded-l-md ${
              searchType === "buy"
                ? "bg-[#1e498c] text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Buy
          </button>
          <button
            type="button"
            onClick={() => setSearchType("rent")}
            className={`px-4 py-2 text-sm font-medium rounded-r-md ${
              searchType === "rent"
                ? "bg-[#1e498c] text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Rent
          </button>
        </div>

        <div className="flex-grow">
          <form onSubmit={handleSearch} className="flex">
            <div className="relative flex-grow">
              <input
                type="text"
                placeholder="Enter an address, city, or ZIP code"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-[#1677ff] focus:border-transparent"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="bg-[#1e498c] text-white px-4 py-2 rounded-r-md hover:bg-[#c99133] focus:outline-none focus:ring-2 focus:ring-[#1677ff] focus:ring-offset-2 disabled:opacity-50"
            >
              {isLoading ? (
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
              ) : (
                <MagnifyingGlassIcon className="h-5 w-5" />
              )}
            </button>
          </form>
        </div>
      </div>

      <div className="mt-4 flex justify-between text-sm">
        <button
          onClick={() => handleViewAllProperties(searchType)}
          className="text-[#1677ff] hover:underline"
        >
          View all {searchType === "buy" ? "properties for sale" : "rentals"}
        </button>
      </div>
    </div>
  );
};

export default DemoSearch;
