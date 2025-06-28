import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../../lib/apiRequest";
import { CiLocationOn } from "react-icons/ci";

const SearchBar = () => {
  const [searchType, setSearchType] = useState("buy");
  const [location, setLocation] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (location.trim().length < 1) {
        setSuggestions([]);
        return;
      }

      try {
        const res = await apiRequest.get(
          `search-property?search=${encodeURIComponent(
            location
          )}&type=${searchType}`
        );
        setSuggestions(res.data.data || []);
      } catch (err) {
        console.error("Suggestion fetch error:", err);
        setSuggestions([]);
      }
    };

    fetchSuggestions();
  }, [location, searchType]);

  const handleInputChange = (e) => {
    setLocation(e.target.value);
  };

  console.log(suggestions);

  const handleViewAllProperties = () => {
    navigate(`/${searchType}`);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-4">
      <div className="flex flex-col md:flex-row">
        {/* Buy/Rent Toggle */}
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

        {/* Input Field */}
        <div className="flex-grow relative">
          <input
            type="text"
            placeholder="Enter an address, city, or ZIP code"
            value={location}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1677ff] focus:border-transparent"
          />

          {/* Suggestions */}
          {suggestions?.length > 0 && (
            <ul className="absolute z-10 left-0 right-0 bg-white border border-gray-200 mt-1 rounded-md shadow max-h-48 overflow-y-auto">
              {suggestions?.map((s, index) => (
                <Link
                  to={`/${searchType}?search=${s.city.toLowerCase()}`}
                  key={index}
                  className="flex hover:bg-gray-100 items-center px-4 gap-1"
                >
                  <CiLocationOn />
                  <li className=" py-2  cursor-pointer text-sm">{s.city}</li>
                </Link>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* View All Link */}
      <div className="mt-4 flex justify-between text-sm">
        <button
          onClick={handleViewAllProperties}
          className="text-[#1e498c] hover:underline"
        >
          View all {searchType === "buy" ? "properties for sale" : "rentals"}
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
