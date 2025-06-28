import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import { ArrowLeft, Home, CheckCircle, Heart, Hammer } from "lucide-react";
import apiRequest from "../../lib/apiRequest";

const HomeImprovement = () => {
  const [isSaved, setIsSaved] = useState(false);
  const [bookmarkLoading, setBookmarkLoading] = useState(false);
  const pageId = "home-improvement"; // Static ID for this page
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
                Home Improvement
              </h1>
              <p className="mt-4 text-xl text-gray-600">
                Maximize your home's value with smart upgrades
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="mt-12 max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                High-ROI Improvements
              </h2>
              <ul className="space-y-4">
                <li className="flex items-start text-gray-600">
                  <CheckCircle className="h-5 w-5 text-[#1677ff] mr-2 mt-1" />
                  <div>
                    <span className="font-semibold">Kitchen Remodel</span>
                    <p className="text-sm">
                      Update appliances and countertops for a modern look.
                    </p>
                  </div>
                </li>
                <li className="flex items-start text-gray-600">
                  <CheckCircle className="h-5 w-5 text-[#1677ff] mr-2 mt-1" />
                  <div>
                    <span className="font-semibold">Curb Appeal</span>
                    <p className="text-sm">
                      Enhance landscaping and exterior paint.
                    </p>
                  </div>
                </li>
                <li className="flex items-start text-gray-600">
                  <CheckCircle className="h-5 w-5 text-[#1677ff] mr-2 mt-1" />
                  <div>
                    <span className="font-semibold">Bathroom Upgrade</span>
                    <p className="text-sm">
                      Replace fixtures and add new lighting.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                DIY Tips
              </h2>
              <ul className="space-y-4">
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="h-5 w-5 text-[#1677ff] mr-2" />
                  <span>Repaint walls in neutral colors</span>
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="h-5 w-5 text-[#1677ff] mr-2" />
                  <span>Update light fixtures for energy efficiency</span>
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="h-5 w-5 text-[#1677ff] mr-2" />
                  <span>Declutter and organize storage spaces</span>
                </li>
              </ul>
            </div>

            {/* Additional Resources */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <Hammer className="h-8 w-8 text-[#1677ff]" />
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  Improvement Guide
                </h3>
                <p className="mt-2 text-gray-600">
                  Download our guide to high-value home upgrades.
                </p>
                <a
                  href="#"
                  className="mt-4 text-[#1677ff] hover:text-[#3d7a3e] transition duration-200"
                >
                  Download now →
                </a>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <Home className="h-8 w-8 text-[#1677ff]" />
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  Professional Services
                </h3>
                <p className="mt-2 text-gray-600">
                  Find contractors for your home improvement projects.
                </p>
                <Link
                  to="/find-contractor"
                  className="mt-4 text-[#1677ff] hover:text-[#3d7a3e] transition duration-200"
                >
                  Find a contractor →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeImprovement;
