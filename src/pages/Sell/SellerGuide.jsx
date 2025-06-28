import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import { ArrowLeft, CheckCircle, FileText, Heart } from "lucide-react";
import apiRequest from "../../lib/apiRequest";

const SellerGuide = () => {
  const [isSaved, setIsSaved] = useState(false);
  const [bookmarkLoading, setBookmarkLoading] = useState(false);
  const pageId = "seller-guide"; // Static ID for this page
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="relative">
            <Link
              to="/sell"
              className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Sell
            </Link>
            <div className="absolute top-0 right-0">
              {/* <button
                onClick={handleSave}
                className="p-1.5 bg-white rounded-full shadow-sm hover:bg-gray-100"
                disabled={bookmarkLoading}
              >
                <Heart
                  className={`h-5 w-5 ${isSaved ? 'text-red-500 fill-red-500' : 'text-gray-400'}`}
                />
              </button> */}
            </div>
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
                Seller's Guide
              </h1>
              <p className="mt-4 text-xl text-gray-600">
                Your step-by-step guide to selling your home with confidence
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="mt-12 max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Steps to Sell Your Home
              </h2>
              <ol className="space-y-6 list-decimal list-inside">
                <li className="text-gray-600">
                  <span className="font-semibold">Prepare Your Home</span>
                  <p className="mt-2">
                    Declutter, clean, and make minor repairs to enhance appeal.
                  </p>
                  <ul className="mt-2 space-y-2 text-sm text-gray-500 list-disc list-inside ml-4">
                    <li>Stage key rooms for better photos</li>
                    <li>Improve curb appeal with landscaping</li>
                  </ul>
                </li>
                <li className="text-gray-600">
                  <span className="font-semibold">Set the Right Price</span>
                  <p className="mt-2">
                    Use an AbStimate™ or consult an agent for market analysis.
                  </p>
                  <Link
                    to="/sell#estimate"
                    className="text-[#1677ff] hover:text-blue-700"
                  >
                    Get your AbStimate →
                  </Link>
                </li>
                <li className="text-gray-600">
                  <span className="font-semibold">List Your Property</span>
                  <p className="mt-2">
                    Choose to sell by owner or with an agent for maximum
                    exposure.
                  </p>
                  <Link
                    to="/sell#list"
                    className="text-[#1677ff] hover:text-blue-700"
                  >
                    Explore listing options →
                  </Link>
                </li>
                <li className="text-gray-600">
                  <span className="font-semibold">Market Your Home</span>
                  <p className="mt-2">
                    Use professional photos, virtual tours, and open houses.
                  </p>
                </li>
                <li className="text-gray-600">
                  <span className="font-semibold">Negotiate Offers</span>
                  <p className="mt-2">
                    Review offers with your agent and negotiate terms.
                  </p>
                </li>
                <li className="text-gray-600">
                  <span className="font-semibold">Close the Sale</span>
                  <p className="mt-2">
                    Complete inspections, appraisals, and sign closing
                    documents.
                  </p>
                </li>
              </ol>
            </div>

            {/* Additional Resources */}
            <div className="mt-8 grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <FileText className="h-8 w-8 text-[#1677ff]" />
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  Seller Checklist
                </h3>
                <p className="mt-2 text-gray-600">
                  Download our comprehensive checklist to stay organized.
                </p>
                <a href="#" className="mt-4 text-[#1677ff] hover:text-blue-700">
                  Download now →
                </a>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <CheckCircle className="h-8 w-8 text-[#1677ff]" />
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  Agent Support
                </h3>
                <p className="mt-2 text-gray-600">
                  Connect with a local expert for personalized guidance.
                </p>
                <Link
                  to="/find-agent"
                  className="mt-4 text-[#1677ff] hover:text-blue-700"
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

export default SellerGuide;
