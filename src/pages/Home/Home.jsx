// import { useState, useContext } from 'react';
// import { Link } from 'react-router-dom';
// import {
//   MagnifyingGlassIcon,
//   HomeIcon,
//   CurrencyDollarIcon,
//   KeyIcon,
//   MapPinIcon,
//   MicrophoneIcon,
//   CalculatorIcon,
//   ChartBarIcon,
//   BuildingOfficeIcon,
//   AcademicCapIcon,
//   BellIcon,
//   DevicePhoneMobileIcon,
// } from '@heroicons/react/24/outline';
// import { AuthContext } from '../../context/AuthContext';
// import SearchBar from './SearchBar';
// import { toast } from 'react-hot-toast';
// import SearchResultsPopup from '../../components/SearchResultsPopup';
// import PropertyDetailsPopup from '../../components/PropertyDetailsPopup';
// import PropertyCard from '../../components/PropertyCard';
// import { apiRequest } from '../../lib/apiRequest';

// const Home = () => {
//   const { currentUser } = useContext(AuthContext);
//   const [searchResults, setSearchResults] = useState(null);
//   const [searchParams, setSearchParams] = useState(null);
//   const [email, setEmail] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [showSearchResults, setShowSearchResults] = useState(false);
//   const [selectedProperty, setSelectedProperty] = useState(null);

//   console.log(currentUser);

//   const handleSearch = (results, params) => {
//     console.log('Search results received:', results);
//     console.log('Search params:', params);
//     setSearchResults(results);
//     setSearchParams(params);
//     setShowSearchResults(true);
//   };

//   const handleCloseSearchResults = () => {
//     setShowSearchResults(false);
//   };

//   const handleViewPropertyDetails = (property) => {
//     setSelectedProperty(property);
//   };

//   const handleBackToSearchResults = () => {
//     setSelectedProperty(null);
//   };

//   const handleEstimateRequest = async (e) => {
//     e.preventDefault();

//     // Basic email validation
//     if (!email.trim() || !email.includes('@')) {
//       toast.error('Please enter a valid email address');
//       return;
//     }

//     setIsLoading(true);

//     try {
//       const response = await apiRequest.post(`/email/estimate`, {
//         email: email.trim()
//       });

//       if (response.data.success) {
//         toast.success('Estimate request sent successfully! Check your email.');
//         setEmail(''); // Clear the input
//       }
//     } catch (error) {
//       console.error('Error sending estimate request:', error);
//       toast.error(error.response?.data?.message || 'Failed to send estimate request');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Mock data for market trends
//   const marketTrends = [
//     {
//       city: 'Zurich',
//       medianPrice: 'CHF 1,200,000',
//       daysOnMarket: '45',
//       status: 'Balanced',
//     },
//     {
//       city: 'Geneva',
//       medianPrice: 'CHF 1,100,000',
//       daysOnMarket: '38',
//       status: 'Seller\'s Market',
//     },
//     {
//       city: 'Basel',
//       medianPrice: 'CHF 950,000',
//       daysOnMarket: '52',
//       status: 'Buyer\'s Market',
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-[#2e261d]/5">
//       {/* Hero Section */}
//       <div className="relative h-[600px] md:h-[700px]">
//         {/* Background Image with Overlay */}
//         <div className="absolute inset-0">
//           <img
//             src="/hero-dream-house.webp"
//             alt="Beautiful house"
//             className="w-full h-full object-cover"
//           />
//           <div className="absolute inset-0 bg-[#1e498c]/60"></div>
//         </div>

//         {/* Hero Content */}
//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
//           <div className="max-w-2xl">
//             <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
//               Find Your Perfect
//               <br />
//               <span className="text-[#f6ae31]">Dream Home</span>
//             </h1>
//             <p className="text-2xl text-white font-semibold mb-8">
//               Discover thousands of properties, connect with top agents, and get expert guidance every step of the way.
//             </p>
//             <SearchBar onSearch={handleSearch} />

//           </div>
//         </div>
//       </div>

//       {/* Home Value Tool Section */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
//         <div className="bg-white rounded-xl shadow-lg p-8">
//           <div className="flex flex-col md:flex-row items-center justify-between">
//             <div className="md:w-1/2 mb-8 md:mb-0">
//               <h2 className="text-3xl font-bold text-[#416577] mb-4">Get Your Home Value</h2>
//               <p className="text-lg text-gray-600 mb-6">
//                 Use our AKSUMBASE™ tool to get an instant estimate of your property's value.
//                 <br />
//               </p>
//               <div className="flex space-x-4">
//                 <input
//                   type="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   placeholder="Enter your email address"
//                   className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#4C924D] focus:outline-none"
//                 />
//                 <button
//                   onClick={handleEstimateRequest}
//                   disabled={isLoading}
//                   className={`bg-[#1e498c] text-white px-4 py-2 rounded-lg font-semibold
//           ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#c99133]'}`}
//                 >
//                   {isLoading ? 'Sending...' : 'Get Estimate'}
//                 </button>
//               </div>
//             </div>
//             <div className="md:w-1/2 px-5">
//               <img
//                 src="https://englewoodfloridahomes.com/wp-content/uploads/2020/10/whats-your-home-worth.jpg"
//                 alt="AKSUMBASE illustration"
//                 className="rounded-lg shadow-md"
//               />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Explore By Category Section */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
//         <h2 className="text-3xl font-bold text-[#416577] mb-8">Explore By Category</h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {[
//             { title: 'Foreclosures', icon: HomeIcon, color: '#E91D24' },
//             { title: 'New Construction', icon: BuildingOfficeIcon, color: '#416577' },
//             { title: 'Open Houses', icon: KeyIcon, color: '#4C924D' },
//             { title: 'Apartments', icon: BuildingOfficeIcon, color: '#416577' },
//             { title: 'By School Zone', icon: AcademicCapIcon, color: '#E1C521' },
//             { title: 'Luxury Homes', icon: HomeIcon, color: '#416577' },
//           ].map((category) => (
//             <Link
//               key={category.title}
//               to='/buy'
//               className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow cursor-pointer border-l-4"
//               style={{ borderLeftColor: category.color }}
//             >
//               <div className="flex items-center space-x-4">
//                 <div className="p-3 rounded-lg" style={{ backgroundColor: `${category.color}20` }}>
//                   <category.icon className="h-6 w-6" style={{ color: category.color }} />
//                 </div>
//                 <h3 className="text-lg font-semibold text-[#416577]">{category.title}</h3>
//               </div>
//             </Link>
//           ))}
//         </div>
//       </div>

//       {/* Market Trends Section */}
//       <div className="bg-[#8cb4d4]/10 py-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <h2 className="text-3xl font-bold text-[#1e498c] mb-8">Market Trends</h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {marketTrends.map((trend) => (
//               <div key={trend.city} className="bg-white rounded-xl p-6 shadow-md">
//                 <h3 className="text-xl font-semibold text-[#1e498c] mb-4">{trend.city}</h3>
//                 <div className="space-y-4">
//                   <div>
//                     <p className="text-sm text-[#2e261d]/60">Median Price</p>
//                     <p className="text-lg font-semibold text-[#2e261d]">{trend.medianPrice}</p>
//                   </div>
//                   <div>
//                     <p className="text-sm text-[#2e261d]/60">Days on Market</p>
//                     <p className="text-lg font-semibold text-[#2e261d]">{trend.daysOnMarket}</p>
//                   </div>
//                   <div>
//                     <p className="text-sm text-[#2e261d]/60">Market Status</p>
//                     <p className="text-lg font-semibold text-[#c99133]">{trend.status}</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Mortgage Tools Section */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
//         <h2 className="text-3xl font-bold text-[#1e498c] mb-8">Mortgage Tools</h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {[
//             { title: 'Monthly Payment', icon: CalculatorIcon },
//             { title: 'Affordability', icon: ChartBarIcon },
//             { title: 'Refinance', icon: CurrencyDollarIcon },
//           ].map((tool) => (
//             <div key={tool.title} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
//               <div className="flex items-center space-x-4 mb-4">
//                 <div className="p-3 rounded-lg bg-[#8cb4d4]/20">
//                   <tool.icon className="h-6 w-6 text-[#1e498c]" />
//                 </div>
//                 <h3 className="text-lg font-semibold text-[#2e261d]">{tool.title}</h3>
//               </div>
//               <p className="text-[#2e261d]/80 mb-4">
//                 Calculate your {tool.title.toLowerCase()} and find the best mortgage options.
//               </p>
//               <Link to='/home-loans'>
//                 <button className="text-[#1e498c] font-semibold hover:text-[#1e498c]/80">
//                   Calculate Now →
//                 </button>
//               </Link>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* App & Account Promotion */}
//       <div className="bg-[#1e498c] py-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex flex-col md:flex-row items-center justify-between">
//             <div className="md:w-1/2 mb-8 md:mb-0">
//               <h2 className="text-3xl font-bold text-white mb-4">Get the AKSUMBASE App</h2>
//               <p className="text-xl text-white mb-6">
//                 Search properties, get alerts, and manage your real estate journey on the go.
//               </p>
//               <div className="flex space-x-4">
//                 <Link to={`https://play.google.com/store/apps?`} target='_blank'>
//                   <button className="bg-[#2e261d] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#2e261d]/90">
//                     <DevicePhoneMobileIcon className="h-5 w-5 inline-block mr-2" />
//                     Download for iOS
//                   </button>
//                 </Link>
//                 <Link to={`https://play.google.com/store/apps?`} target='_blank'>
//                   <button className="bg-[#2e261d] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#2e261d]/90">
//                     <DevicePhoneMobileIcon className="h-5 w-5 inline-block mr-2" />
//                     Download for Android
//                   </button>
//                 </Link>
//               </div>
//             </div>
//             <div className="md:w-1/2 text-center">
//               <img
//                 src="https://www.mindinventory.com/blog/wp-content/uploads/2018/12/benefits-of-mobile-app-for-business.webp"
//                 alt="AKSUMBASE App"
//                 className="rounded-lg shadow-xl"
//               />
//             </div>
//           </div>
//         </div>
//       </div>

//       {showSearchResults && !selectedProperty && (
//         <SearchResultsPopup
//           results={searchResults}
//           searchParams={searchParams}
//           onClose={handleCloseSearchResults}
//           onViewDetails={handleViewPropertyDetails}
//         />
//       )}

//       {selectedProperty && (
//         <PropertyDetailsPopup
//           property={selectedProperty}
//           onClose={handleCloseSearchResults}
//           onBack={handleBackToSearchResults}
//         />
//       )}
//     </div>
//   );
// };

// export default Home;

import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import {
  MagnifyingGlassIcon,
  HomeIcon,
  KeyIcon,
  MapPinIcon,
  MicrophoneIcon,
  BanknotesIcon,
  ChartPieIcon,
  ArrowPathIcon,
  DocumentChartBarIcon,
  BuildingOfficeIcon,
  AcademicCapIcon,
  BellIcon,
  DevicePhoneMobileIcon,
} from "@heroicons/react/24/outline";
import { AuthContext } from "../../context/AuthContext";
import SearchBar from "./SearchBar";
import { toast } from "react-hot-toast";
import SearchResultsPopup from "../../components/SearchResultsPopup";
import PropertyDetailsPopup from "../../components/PropertyDetailsPopup";
import PropertyCard from "../../components/PropertyCard";
import { apiRequest } from "../../lib/apiRequest";

const Home = () => {
  const { currentUser } = useContext(AuthContext);
  const [searchResults, setSearchResults] = useState(null);
  const [searchParams, setSearchParams] = useState(null);
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [heroBanner, setHeroBanner] = useState(null);
  const [mortgageTools, setMortgageTools] = useState([]);
  const [marketTrends, setMarketTrends] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(false);

  console.log(currentUser);

  // Fetch data for hero banner, mortgage tools, and market trends
  useEffect(() => {
    const fetchData = async () => {
      setIsDataLoading(true);
      try {
        const [heroResponse, mortgageResponse, trendsResponse] =
          await Promise.all([
            apiRequest.get("hero-banner"),
            apiRequest.get("/get-mortage-tools"),
            apiRequest.get("/get-market-trends"),
          ]);

        // Hero Banner
        if (heroResponse.data.success && heroResponse.data.data.length > 0) {
          const heroData = heroResponse.data.data[0];
          setHeroBanner({
            image: heroData.image || "",
            title: heroData.title || "Loading...",
            subtitle: heroData.description || "Loading...",
          });
        } else {
          setHeroBanner(null);
        }

        // Mortgage Tools
        if (
          mortgageResponse.data.success &&
          mortgageResponse.data.data.length > 0
        ) {
          setMortgageTools(
            mortgageResponse.data.data.map((tool) => ({
              title: tool.name || "Tool",
              description:
                tool.description || "Calculate your mortgage options.",
              ctaName: tool.ctaName || "Calculate Now",
              ctaLink: tool.ctaLink || "/home-loans",
              icon: tool.name.toLowerCase().includes("payment")
                ? BanknotesIcon
                : tool.name.toLowerCase().includes("afford")
                ? ChartPieIcon
                : tool.name.toLowerCase().includes("refinance")
                ? ArrowPathIcon
                : DocumentChartBarIcon,
            }))
          );
        } else {
          setMortgageTools([]);
        }

        // Market Trends
        if (
          trendsResponse.data.success &&
          trendsResponse.data.data.length > 0
        ) {
          setMarketTrends(
            trendsResponse.data.data.map((trend) => ({
              city: trend.name || "Unknown City",
              medianPrice: `CHF ${trend.price || 0}`,
              daysOnMarket: `${trend.day || 0}`,
              status: trend.status || "Unknown",
            }))
          );
        } else {
          setMarketTrends([]);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        toast.error("Failed to load content. Please try again later.");
        setHeroBanner(null);
        setMortgageTools([]);
        setMarketTrends([]);
      } finally {
        setIsDataLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSearch = (results, params) => {
    console.log("Search results received:", results);
    console.log("Search params:", params);
    setSearchResults(results);
    setSearchParams(params);
    setShowSearchResults(true);
  };

  const handleCloseSearchResults = () => {
    setShowSearchResults(false);
  };

  const handleViewPropertyDetails = (property) => {
    setSelectedProperty(property);
  };

  const handleBackToSearchResults = () => {
    setSelectedProperty(null);
  };

  const handleEstimateRequest = async (e) => {
    e.preventDefault();

    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsLoading(true);

    try {
      const response = await apiRequest.post(`/email/estimate`, {
        email: email.trim(),
      });

      if (response.data.success) {
        toast.success("Estimate request sent successfully! Check your email.");
        setEmail("");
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

  // Skeleton Loader Component
  const SkeletonLoader = ({ className }) => (
    <div className={`animate-pulse bg-gray-200 rounded ${className}`}></div>
  );

  return (
    <div className="min-h-screen bg-[#2e261d]/5">
      {/* Hero Section */}
      <div className="relative h-[600px] md:h-[700px]">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          {isDataLoading || !heroBanner ? (
            <SkeletonLoader className="w-full h-full" />
          ) : (
            <>
              <img
                src={heroBanner.image}
                alt="Beautiful house"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#1e498c]/60"></div>
            </>
          )}
        </div>

        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <div className="max-w-2xl">
            {isDataLoading || !heroBanner ? (
              <>
                <SkeletonLoader className="h-16 md:h-24 w-3/4 mb-6" />
                <SkeletonLoader className="h-8 w-full mb-8" />
                <SkeletonLoader className="h-12 w-1/2" />
              </>
            ) : (
              <>
                <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
                  {heroBanner.title.split("Dream Home").map((part, index) => (
                    <span key={index}>
                      {part}
                      {index === 0 &&
                        heroBanner.title.includes("Dream Home") && (
                          <span className="text-[#f6ae31]">Dream Home</span>
                        )}
                    </span>
                  ))}
                </h1>
                <p className="text-2xl text-white font-semibold mb-8">
                  {heroBanner.subtitle}
                </p>
                <SearchBar onSearch={handleSearch} />
              </>
            )}
          </div>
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
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#4C924D] focus:outline-none"
                />
                <button
                  onClick={handleEstimateRequest}
                  disabled={isLoading}
                  className={`bg-[#1e498c] text-white px-4 py-2 rounded-lg font-semibold 
                  ${
                    isLoading
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:bg-[#c99133]"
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
            { title: "Open Houses", icon: KeyIcon, color: "#4C924D" },
            { title: "Apartments", icon: BuildingOfficeIcon, color: "#416577" },
            {
              title: "By School Zone",
              icon: AcademicCapIcon,
              color: "#E1C521",
            },
            { title: "Luxury Homes", icon: HomeIcon, color: "#416577" },
          ].map((category) => (
            <Link
              key={category.title}
              to="/buy"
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
            </Link>
          ))}
        </div>
      </div>

      {/* Market Trends Section */}
      <div className="bg-[#8cb4d4]/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#1e498c] mb-8">
            Market Trends
          </h2>
          {isDataLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...Array(3)].map((_, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                  <SkeletonLoader className="h-6 w-1/2 mb-4" />
                  <div className="space-y-4">
                    <div>
                      <SkeletonLoader className="h-4 w-1/4" />
                      <SkeletonLoader className="h-5 w-1/3 mt-1" />
                    </div>
                    <div>
                      <SkeletonLoader className="h-4 w-1/4" />
                      <SkeletonLoader className="h-5 w-1/3 mt-1" />
                    </div>
                    <div>
                      <SkeletonLoader className="h-4 w-1/4" />
                      <SkeletonLoader className="h-5 w-1/3 mt-1" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : marketTrends.length === 0 ? (
            <p className="text-[#2e261d]/80">No market trends available.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {marketTrends.map((trend) => (
                <div
                  key={trend.city}
                  className="bg-white rounded-xl p-6 shadow-md"
                >
                  <h3 className="text-xl font-semibold text-[#1e498c] mb-4">
                    {trend.city}
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-[#2e261d]/60">Median Price</p>
                      <p className="text-lg font-semibold text-[#2e261d]">
                        {trend.medianPrice}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-[#2e261d]/60">
                        Days on Market
                      </p>
                      <p className="text-lg font-semibold text-[#2e261d]">
                        {trend.daysOnMarket}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-[#2e261d]/60">Market Status</p>
                      <p className="text-lg font-semibold text-[#c99133]">
                        {trend.status}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mortgage Tools Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-[#1e498c] mb-8">
          Mortgage Tools
        </h2>
        {isDataLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center space-x-4 mb-4">
                  <SkeletonLoader className="h-10 w-10 rounded-lg" />
                  <SkeletonLoader className="h-6 w-1/2" />
                </div>
                <SkeletonLoader className="h-4 w-full mb-4" />
                <SkeletonLoader className="h-4 w-1/3" />
              </div>
            ))}
          </div>
        ) : mortgageTools.length === 0 ? (
          <p className="text-[#2e261d]/80">No mortgage tools available.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mortgageTools.map((tool) => (
              <div
                key={tool.title}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 rounded-lg bg-[#8cb4d4]/20">
                    <tool.icon className="h-6 w-6 text-[#1e498c]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#2e261d]">
                    {tool.title}
                  </h3>
                </div>
                <p className="text-[#2e261d]/80 mb-4">{tool.description}</p>
                <Link to={tool.ctaLink}>
                  <button className="text-[#1e498c] font-semibold hover:text-[#1e498c]/80">
                    {tool.ctaName} →
                  </button>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* App & Account Promotion */}
      <div className="bg-[#1e498c] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-3xl font-bold text-white mb-4">
                Get the AKSUMBASE App
              </h2>
              <p className="text-xl text-white mb-6">
                Search properties, get alerts, and manage your real estate
                journey on the go.
              </p>
              <div className="flex space-x-4">
                <Link to="https://play.google.com/store/apps?" target="_blank">
                  <button className="bg-[#2e261d] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#2e261d]/90">
                    <DevicePhoneMobileIcon className="h-5 w-5 inline-block mr-2" />
                    Download for iOS
                  </button>
                </Link>
                <Link to="https://play.google.com/store/apps?" target="_blank">
                  <button className="bg-[#2e261d] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#2e261d]/90">
                    <DevicePhoneMobileIcon className="h-5 w-5 inline-block mr-2" />
                    Download for Android
                  </button>
                </Link>
              </div>
            </div>
            <div className="md:w-1/2 text-center">
              <img
                src="https://www.mindinventory.com/blog/wp-content/uploads/2018/12/benefits-of-mobile-app-for-business.webp"
                alt="AKSUMBASE App"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>

      {showSearchResults && !selectedProperty && (
        <SearchResultsPopup
          results={searchResults}
          searchParams={searchParams}
          onClose={handleCloseSearchResults}
          onViewDetails={handleViewPropertyDetails}
        />
      )}

      {selectedProperty && (
        <PropertyDetailsPopup
          property={selectedProperty}
          onClose={handleCloseSearchResults}
          onBack={handleBackToSearchResults}
        />
      )}
    </div>
  );
};

export default Home;
