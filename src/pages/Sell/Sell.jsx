import React from "react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ChartBarIcon,
  DocumentTextIcon,
  HomeModernIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";
import { apiRequest } from "../../lib/apiRequest";

const Sell = () => {
  const [address, setAddress] = useState("");
  const [showEstimate, setShowEstimate] = useState(false);
  const [estimateValue, setEstimateValue] = useState(null);
  const [selectedTab, setSelectedTab] = useState("estimate"); // 'estimate', 'list', 'resources'
  const [resources, setResources] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch seller resources from API
  useEffect(() => {
    const fetchResources = async () => {
      try {
        setIsLoading(true);
        const response = await apiRequest.get("/get-seller-resources");
        if (response.data.success) {
          // Process resources and parse descriptions
          let fetchedResources = response.data.data
            .slice(0, 5)
            .map((resource) => {
              let descriptionItems = [];
              try {
                if (
                  typeof resource.description === "string" &&
                  resource.description.trim().startsWith("[")
                ) {
                  const parsed = JSON.parse(resource.description.trim());
                  descriptionItems = Array.isArray(parsed)
                    ? parsed
                    : [resource.description || "No description"];
                } else if (typeof resource.description === "string") {
                  // Fallback: split by comma if not a JSON array
                  descriptionItems = resource.description
                    .split(",")
                    .map((item) => item.trim().replace(/['"\[\]]/g, ""));
                } else {
                  descriptionItems = [resource.description || "No description"];
                }
              } catch (error) {
                console.error(
                  `Error parsing description for ${resource.title}:`,
                  error,
                  resource.description
                );
                // Fallback: split by comma if JSON parsing fails
                descriptionItems = resource.description
                  ? resource.description
                      .split(",")
                      .map((item) => item.trim().replace(/['"\[\]]/g, ""))
                  : ["No description"];
              }
              return { ...resource, descriptionItems };
            });

          // Reorder to place Professional Services and Downloadable Resources at the end
          const priorityResources = fetchedResources.filter((r) =>
            ["Selling Guide", "Market Trends", "Home Improvement"].includes(
              r.title
            )
          );
          const endResources = fetchedResources.filter((r) =>
            ["Professional Services", "Downloadable Resources"].includes(
              r.title
            )
          );
          const orderedResources = [...priorityResources, ...endResources];

          // Pad with placeholders if fewer than 5
          const placeholders = Array(5 - orderedResources.length).fill({
            id: `placeholder-${Math.random()}`,
            title: "Resource Unavailable",
            descriptionItems: ["No description available"],
          });
          setResources([...orderedResources, ...placeholders]);
        } else {
          // Use 5 placeholders if API fails
          setResources(
            Array(5)
              .fill()
              .map((_, i) => ({
                id: `placeholder-${i}`,
                title: "Resource Unavailable",
                descriptionItems: ["No description available"],
              }))
          );
        }
      } catch (error) {
        console.error("Error fetching seller resources:", error);
        // Use 5 placeholders on error
        setResources(
          Array(5)
            .fill()
            .map((_, i) => ({
              id: `placeholder-${i}`,
              title: "Resource Unavailable",
              descriptionItems: ["No description available"],
            }))
        );
      } finally {
        setIsLoading(false);
      }
    };
    fetchResources();
  }, []);

  const handleGetEstimate = (e) => {
    e.preventDefault();
    // Simulate AbStimate calculation
    setEstimateValue({
      value: "$450,000",
      range: "$425,000 - $475,000",
      confidence: "High",
      marketTrends: {
        lastMonth: "+2.5%",
        lastYear: "+8.3%",
        localAverage: "$460,000",
      },
      comparables: [
        {
          address: "123 Main St",
          price: "$445,000",
          beds: 3,
          baths: 2,
          sqft: 1800,
        },
        {
          address: "456 Oak Ave",
          price: "$455,000",
          beds: 3,
          baths: 2.5,
          sqft: 1900,
        },
        {
          address: "789 Pine Rd",
          price: "$465,000",
          beds: 4,
          baths: 2,
          sqft: 2000,
        },
      ],
    });
    setShowEstimate(true);
  };

  // Map resource index to specific routes for first 3 cards
  const getResourceLink = (index) => {
    const links = ["/tips", "/insights", "/market-analysis"];
    return index < 3 ? links[index] : null;
  };

  // Map resource title to frontend icon
  const getResourceIcon = (title) => {
    switch (title) {
      case "Selling Guide":
        return <DocumentTextIcon className="h-8 w-8 text-[#4C924D]" />;
      case "Market Trends":
        return <ChartBarIcon className="h-8 w-8 text-[#4C924D]" />;
      case "Home Improvement":
        return <HomeModernIcon className="h-8 w-8 text-[#4C924D]" />;
      case "Downloadable Resources":
        return <></>;
      case "Professional Services":
        return <></>;
      default:
        return <DocumentTextIcon className="h-8 w-8 text-[#4C924D]" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
              Sell your home with confidence
            </h1>
            <p className="mt-4 text-xl text-gray-600">
              Get an instant AbStimate™ and connect with top local agents
            </p>
          </div>

          {/* Navigation Tabs */}
          <div className="mt-8 flex justify-center space-x-4">
            <button
              onClick={() => setSelectedTab("estimate")}
              className={`px-4 py-2 rounded-md ${
                selectedTab === "estimate"
                  ? "bg-[#4C924D] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Get AbStimate
            </button>
            <button
              onClick={() => setSelectedTab("list")}
              className={`px-4 py-2 rounded-md ${
                selectedTab === "list"
                  ? "bg-[#4C924D] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              List Your Home
            </button>
            <button
              onClick={() => setSelectedTab("resources")}
              className={`px-4 py-2 rounded-md ${
                selectedTab === "resources"
                  ? "bg-[#4C924D] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Seller Resources
            </button>
          </div>

          {/* AbStimate Tool */}
          {selectedTab === "estimate" && (
            <div className="mt-12 max-w-xl mx-auto">
              <form onSubmit={handleGetEstimate} className="space-y-4">
                <div>
                  <label htmlFor="address" className="sr-only">
                    Enter your home address
                  </label>
                  <input
                    type="text"
                    id="address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Enter your home address"
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-lg py-4"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#4C924D] text-white rounded-md py-4 text-lg font-semibold hover:bg-blue-700 transition duration-150"
                >
                  Get your AbStimate™
                </button>
              </form>

              {/* Estimate Result */}
              {showEstimate && estimateValue && (
                <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-2xl font-semibold text-gray-900">
                    Your Home's Value
                  </h3>
                  <div className="mt-4">
                    <p className="text-4xl font-bold text-[#4C924D]">
                      {estimateValue.value}
                    </p>
                    <p className="mt-2 text-gray-600">
                      Estimated range: {estimateValue.range}
                    </p>
                    <p className="text-sm text-gray-500">
                      Confidence: {estimateValue.confidence}
                    </p>
                  </div>

                  {/* Market Trends */}
                  <div className="mt-6">
                    <h4 className="text-lg font-semibold text-gray-900">
                      Market Trends
                    </h4>
                    <div className="mt-2 grid grid-cols-3 gap-4">
                      <div className="bg-gray-50 p-3 rounded-md">
                        <p className="text-sm text-gray-500">Last Month</p>
                        <p className="text-lg font-semibold text-green-600">
                          {estimateValue.marketTrends.lastMonth}
                        </p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-md">
                        <p className="text-sm text-gray-500">Last Year</p>
                        <p className="text-lg font-semibold text-green-600">
                          {estimateValue.marketTrends.lastYear}
                        </p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-md">
                        <p className="text-sm text-gray-500">Local Average</p>
                        <p className="text-lg font-semibold text-gray-900">
                          {estimateValue.marketTrends.localAverage}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Comparable Homes */}
                  <div className="mt-6">
                    <h4 className="text-lg font-semibold text-gray-900">
                      Comparable Homes
                    </h4>
                    <div className="mt-2 space-y-3">
                      {estimateValue.comparables.map((home, index) => (
                        <div key={index} className="bg-gray-50 p-3 rounded-md">
                          <p className="font-medium">{home.address}</p>
                          <p className="text-[#4C924D] font-semibold">
                            {home.price}
                          </p>
                          <p className="text-sm text-gray-600">
                            {home.beds} beds • {home.baths} baths • {home.sqft}{" "}
                            sqft
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    <Link
                      to="/list-property"
                      className="block w-full text-center bg-[#4C924D] text-white rounded-md py-3 font-semibold hover:bg-blue-700 transition duration-150"
                    >
                      List Your Property
                    </Link>
                    <Link
                      to="/find-agent"
                      className="block w-full text-center border border-[#4C924D] text-[#4C924D] rounded-md py-3 font-semibold hover:bg-gray-50 transition duration-150"
                    >
                      Connect with an Agent
                    </Link>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* List Your Home Section */}
          {selectedTab === "list" && (
            <div className="mt-12 max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8">
                {/* FSBO Option */}
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900">
                    Sell it yourself
                  </h3>
                  <p className="mt-2 text-gray-600">
                    List your property directly on AksumBase and reach millions
                    of buyers.
                  </p>
                  <ul className="mt-4 space-y-3">
                    <li className="flex items-center text-gray-600">
                      <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
                      Free listing on AksumBase
                    </li>
                    <li className="flex items-center text-gray-600">
                      <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
                      Control your listing details
                    </li>
                    <li className="flex items-center text-gray-600">
                      <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
                      Set your own schedule
                    </li>
                  </ul>
                  <Link
                    to="/list-property"
                    className="mt-6 block w-full text-center bg-[#4C924D] text-white rounded-md py-3 font-semibold hover:bg-blue-700 transition duration-150"
                  >
                    List For Sale By Owner
                  </Link>
                </div>

                {/* Agent Option */}
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900">
                    Sell with an agent
                  </h3>
                  <p className="mt-2 text-gray-600">
                    Work with a local expert to get the best value for your
                    home.
                  </p>
                  <ul className="mt-4 space-y-3">
                    <li className="flex items-center text-gray-600">
                      <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
                      Professional guidance
                    </li>
                    <li className="flex items-center text-gray-600">
                      <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
                      Market analysis & pricing
                    </li>
                    <li className="flex items-center text-gray-600">
                      <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
                      Marketing & negotiations
                    </li>
                  </ul>
                  <Link
                    to="/find-agent"
                    className="mt-6 block w-full text-center border border-[#4C924D] text-[#4C924D] rounded-md py-3 font-semibold hover:bg-gray-50 transition duration-150"
                  >
                    Find an Agent
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Seller Resources Section */}
          {selectedTab === "resources" && (
            <div className="mt-12 max-w-4xl mx-auto">
              {/* Skeleton Loader */}
              {isLoading ? (
                <>
                  <div className="grid md:grid-cols-3 gap-8">
                    {[...Array(3)].map((_, index) => (
                      <div
                        key={index}
                        className="bg-white rounded-lg shadow-lg p-6 animate-pulse"
                      >
                        <div className="h-8 w-8 bg-gray-200 rounded"></div>
                        <div className="mt-4 h-5 w-3/4 bg-gray-200 rounded"></div>
                        <div className="mt-2 h-4 w-full bg-gray-200 rounded"></div>
                        <div className="mt-4 h-4 w-1/2 bg-gray-200 rounded"></div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 grid md:grid-cols-2 gap-8">
                    {[...Array(2)].map((_, index) => (
                      <div
                        key={index}
                        className="bg-white rounded-lg shadow-lg p-6 animate-pulse"
                      >
                        <div className="h-8 w-8 bg-gray-200 rounded"></div>
                        <div className="mt-4 h-5 w-3/4 bg-gray-200 rounded"></div>
                        <div className="mt-2 h-4 w-full bg-gray-200 rounded"></div>
                        <div className="mt-2 h-4 w-full bg-gray-200 rounded"></div>
                        <div className="mt-2 h-4 w-full bg-gray-200 rounded"></div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  {/* Top Row: First 3 Resources with Links */}
                  <div className="grid md:grid-cols-3 gap-8">
                    {resources.slice(0, 3).map((resource, index) => (
                      <div
                        key={resource.id}
                        className="bg-white rounded-lg shadow-lg p-6"
                      >
                        {getResourceIcon(resource.title)}
                        <h3 className="mt-4 text-lg font-semibold text-gray-900">
                          {resource.title}
                        </h3>
                        <p className="mt-2 text-gray-600">
                          {resource.descriptionItems[0]}
                        </p>
                        <Link
                          to={getResourceLink(index)}
                          className="mt-4 text-[#4C924D] hover:text-blue-700"
                        >
                          Learn more →
                        </Link>
                      </div>
                    ))}
                  </div>

                  {/* Bottom Row: Professional Services and Downloadable Resources without Links */}
                  <div className="mt-8 grid md:grid-cols-2 gap-8">
                    {resources.slice(3, 5).map((resource) => (
                      <div
                        key={resource.id}
                        className="bg-white rounded-lg shadow-lg p-6"
                      >
                        {getResourceIcon(resource.title)}
                        <h3 className="mt-4 text-lg font-semibold text-gray-900">
                          {resource.title}
                        </h3>
                        <ul className="mt-4 space-y-2">
                          {resource.descriptionItems.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-center text-gray-600"
                            >
                              <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
                              <span>{item.trim()}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sell;
