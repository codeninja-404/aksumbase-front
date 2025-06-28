import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
  ArrowLeft,
  FileText,
  BarChart,
  CheckCircle,
  Heart,
} from "lucide-react";
import apiRequest from "../../lib/apiRequest";

const MarketTrends = () => {
  const [isSaved, setIsSaved] = useState(false);
  const [bookmarkLoading, setBookmarkLoading] = useState(false);
  const pageId = "market-trends"; // Static ID for this page
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userId = user?.id;

  useEffect(() => {
    const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");
    setIsSaved(bookmarks.includes(pageId));
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!userId) {
      toast.error("Please login or sign up");
      return;
    }

    setBookmarkLoading(true);
    try {
      const payload = { userId, propertyId: pageId };
      let response;
      const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");

      if (!isSaved) {
        response = await apiRequest.post("/property/bookmark", payload);
        if (response.data.success) {
          localStorage.setItem(
            "bookmarks",
            JSON.stringify([...bookmarks, pageId])
          );
          setIsSaved(true);
        } else {
          throw new Error("Failed to add bookmark");
        }
      } else {
        response = await apiRequest.put("/property/bookmark", payload);
        if (response.data.success) {
          localStorage.setItem(
            "bookmarks",
            JSON.stringify(bookmarks.filter((id) => id !== pageId))
          );
          setIsSaved(false);
        } else {
          throw new Error("Failed to remove bookmark");
        }
      }
    } catch (err) {
      console.error("Error handling bookmark:", err);
      toast.error(`Failed to ${isSaved ? "remove" : "add"} bookmark`);
    } finally {
      setBookmarkLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="relative">
            <Link
              to="/sell"
              className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4 transition duration-200"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Sell
            </Link>
            <div className="absolute top-0 right-0">
              {/* <button
                onClick={handleSave}
                className="p-1.5 bg-white rounded-full shadow-sm hover:bg-gray-100 transition duration-200"
                disabled={bookmarkLoading}
              >
                <Heart
                  className={`h-5 w-5 ${isSaved ? 'text-red-500 fill-red-500' : 'text-gray-600'}`}
                />
              </button> */}
            </div>
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
                Market Trends
              </h1>
              <p className="mt-4 text-xl text-gray-600">
                Stay informed about your local real estate market
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="mt-12 max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Market Overview
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-4 rounded-md">
                  <p className="text-sm text-gray-500">Median Sale Price</p>
                  <p className="text-lg font-semibold text-[#1677ff]">
                    $450,000
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-md">
                  <p className="text-sm text-gray-500">
                    Average Days on Market
                  </p>
                  <p className="text-lg font-semibold text-[#1677ff]">32</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-md">
                  <p className="text-sm text-gray-500">Inventory Levels</p>
                  <p className="text-lg font-semibold text-[#1677ff]">
                    1.8 months
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-md">
                  <p className="text-sm text-gray-500">Price per Sqft</p>
                  <p className="text-lg font-semibold text-[#1677ff]">$250</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Recent Trends
              </h2>
              <ul className="space-y-4">
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="h-5 w-5 text-[#1677ff] mr-2" />
                  <span>Price appreciation: +2.5% last month</span>
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="h-5 w-5 text-[#1677ff] mr-2" />
                  <span>Buyer demand: Increased 10% year-over-year</span>
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="h-5 w-5 text-[#1677ff] mr-2" />
                  <span>Inventory: Low, favoring sellers</span>
                </li>
              </ul>
              <p className="mt-4 text-sm text-gray-500">
                Interactive market chart coming soon.
              </p>
            </div>

            {/* Additional Resources */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <FileText className="h-8 w-8 text-[#1677ff]" />
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  Market Report
                </h3>
                <p className="mt-2 text-gray-600">
                  Download our latest market analysis report.
                </p>
                <a
                  href="#"
                  className="mt-4 text-[#1677ff] hover:text-[#3d7a3e] transition duration-200"
                >
                  Download now →
                </a>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <BarChart className="h-8 w-8 text-[#1677ff]" />
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  Agent Insights
                </h3>
                <p className="mt-2 text-gray-600">
                  Get personalized market insights from a local expert.
                </p>
                <Link
                  to="/find-agent"
                  className="mt-4 text-[#1677ff] hover:text-[#3d7a3e] transition duration-200"
                >
                  Find an agent →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketTrends;
