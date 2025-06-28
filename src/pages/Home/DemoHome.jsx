import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import {
  MagnifyingGlassIcon,
  HomeIcon,
  CurrencyDollarIcon,
  KeyIcon,
  MapPinIcon,
  MicrophoneIcon,
  CalculatorIcon,
  ChartBarIcon,
  BuildingOfficeIcon,
  AcademicCapIcon,
  BellIcon,
  DevicePhoneMobileIcon,
} from "@heroicons/react/24/outline";
import { AuthContext } from "../../context/AuthContext";
import SearchBar from "./SearchBar";
import axios from "axios";
import { toast } from "react-hot-toast";

const DemoHome = () => {
  const { currentUser } = useContext(AuthContext);
  const [searchResults, setSearchResults] = useState(null);
  const [searchParams, setSearchParams] = useState(null);
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  console.log(currentUser);

  const handleSearch = (results, params) => {
    console.log("Search results received:", results);
    console.log("Search params:", params);
    setSearchResults(results);
    setSearchParams(params);

    // Scroll to the properties section
    document.getElementById("properties-section")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const handleEstimateRequest = async (e) => {
    e.preventDefault();

    // Basic email validation
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsLoading(true);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/api/email/estimate`,
        {
          email: email.trim(),
        }
      );

      if (response.data.success) {
        toast.success("Estimate request sent successfully! Check your email.");
        setEmail(""); // Clear the input
      }
    } catch (error) {
      console.error("Error sending estimate request:", error);
      toast.error(
        error.response?.data?.message || "Failed to send estimate request"
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Mock data for market trends
  const marketTrends = [
    {
      city: "Zurich",
      medianPrice: "CHF 1,200,000",
      daysOnMarket: "45",
      status: "Balanced",
    },
    {
      city: "Geneva",
      medianPrice: "CHF 1,100,000",
      daysOnMarket: "38",
      status: "Seller's Market",
    },
    {
      city: "Basel",
      medianPrice: "CHF 950,000",
      daysOnMarket: "52",
      status: "Buyer's Market",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-[600px] md:h-[700px]">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="/hero-dream-house.webp"
            alt="Beautiful house"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#416577]/70 to-[#416577]/40"></div>
        </div>

        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
              Find Your Perfect
              <br />
              <span className="text-[#E1C521]">Dream Home</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8">
              Discover thousands of properties, connect with top agents, and get
              expert guidance every step of the way.
            </p>

            {/* Search Bar Component */}
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>
      </div>

      {/* Properties Section */}
      <div id="properties-section" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {searchResults ? (
            <>
              <h2 className="text-2xl font-bold mb-6">
                {searchResults.length} Properties found in{" "}
                {searchParams?.location}
                {searchParams?.type === "rent" ? " for rent" : " for sale"}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {searchResults.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
              {searchResults.length === 0 && (
                <p className="text-center text-gray-500 mt-8">
                  No properties found matching your criteria. Try adjusting your
                  search.
                </p>
              )}
            </>
          ) : (
            // Your default content when no search has been performed
            <div>
              {/* Your existing featured properties or other content */}
            </div>
          )}
        </div>
      </div>

      {/* Home Value Tool Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-3xl font-bold text-[#416577] mb-4">
                Get Your Home Value
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Use our AKSUMBASE™ tool to get an instant estimate of your
                property's value.
              </p>
              <div className="flex space-x-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#1677ff] focus:outline-none"
                />
                <button
                  onClick={handleEstimateRequest}
                  disabled={isLoading}
                  className={`bg-[#1677ff] text-white px-4 py-2 rounded-lg font-semibold 
          ${
            isLoading ? "opacity-50 cursor-not-allowed" : "hover:bg-[#3d7a3e]"
          }`}
                >
                  {isLoading ? "Sending..." : "Get Estimate"}
                </button>
              </div>
            </div>
            <div className="md:w-1/2 px-5">
              <img
                src="https://englewoodfloridahomes.com/wp-content/uploads/2020/10/whats-your-home-worth.jpg"
                alt="AKSUMBASE illustration"
                className="rounded-lg shadow-md"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Explore By Category Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-[#416577] mb-8">
          Explore By Category
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Foreclosures", icon: HomeIcon, color: "#E91D24" },
            {
              title: "New Construction",
              icon: BuildingOfficeIcon,
              color: "#416577",
            },
            { title: "Open Houses", icon: KeyIcon, color: "#1677ff" },
            { title: "Apartments", icon: BuildingOfficeIcon, color: "#416577" },
            {
              title: "By School Zone",
              icon: AcademicCapIcon,
              color: "#E1C521",
            },
            { title: "Luxury Homes", icon: HomeIcon, color: "#416577" },
          ].map((category) => (
            <Link to="/buy">
              <div
                key={category.title}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow cursor-pointer border-l-4"
                style={{ borderLeftColor: category.color }}
              >
                <div className="flex items-center space-x-4">
                  <div
                    className="p-3 rounded-lg"
                    style={{ backgroundColor: `${category.color}20` }}
                  >
                    <category.icon
                      className="h-6 w-6"
                      style={{ color: category.color }}
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-[#416577]">
                    {category.title}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Market Trends Section */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#416577] mb-8">
            Market Trends
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {marketTrends.map((trend) => (
              <div
                key={trend.city}
                className="bg-white rounded-xl p-6 shadow-md"
              >
                <h3 className="text-xl font-semibold text-[#416577] mb-4">
                  {trend.city}
                </h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500">Median Price</p>
                    <p className="text-lg font-semibold">{trend.medianPrice}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Days on Market</p>
                    <p className="text-lg font-semibold">
                      {trend.daysOnMarket}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Market Status</p>
                    <p className="text-lg font-semibold text-[#1677ff]">
                      {trend.status}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mortgage Tools Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Mortgage Tools
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Monthly Payment", icon: CalculatorIcon },
            { title: "Affordability", icon: ChartBarIcon },
            { title: "Refinance", icon: CurrencyDollarIcon },
          ].map((tool) => (
            <div
              key={tool.title}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="p-3 rounded-lg bg-blue-100">
                  <tool.icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {tool.title}
                </h3>
              </div>
              <p className="text-gray-600 mb-4">
                Calculate your {tool.title.toLowerCase()} and find the best
                mortgage options.
              </p>
              <Link to="/home-loans">
                <button className="text-blue-600 font-semibold hover:text-blue-700">
                  {" "}
                  Calculate Now →{" "}
                </button>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* App & Account Promotion */}
      <div className="bg-[#1677ff] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-3xl font-bold text-white mb-4">
                Get the AKSUMBASE App
              </h2>
              <p className="text-xl text-blue-100 mb-6">
                Search properties, get alerts, and manage your real estate
                journey on the go.
              </p>
              <div className="flex space-x-4">
                <Link
                  to={`https://play.google.com/store/apps?`}
                  target="_blank"
                >
                  <button className="bg-black text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-900">
                    <DevicePhoneMobileIcon className="h-5 w-5 inline-block mr-2" />
                    Download for iOS
                  </button>
                </Link>
                <Link
                  to={`https://play.google.com/store/apps?`}
                  target="_blank"
                >
                  <button className="bg-black text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-900">
                    <DevicePhoneMobileIcon className="h-5 w-5 inline-block mr-2" />
                    Download for Android
                  </button>
                </Link>
              </div>
            </div>
            <div className="md:w-1/2 text-center">
              <img
                src="https://www.mindinventory.com/blog/wp-content/uploads/2018/12/benefits-of-mobile-app-for-business.webp"
                alt="AksumBase App"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DemoHome;
