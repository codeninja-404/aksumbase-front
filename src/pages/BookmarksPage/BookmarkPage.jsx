import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import apiRequest from "../../lib/apiRequest";
import { BookmarkCheck, Heart } from "lucide-react";

const BookmarkPage = () => {
  const [activeTab, setActiveTab] = useState("properties");
  const [propertyBookmarks, setPropertyBookmarks] = useState([]);
  const [blogBookmarks, setBlogBookmarks] = useState([]);
  const [loading, setLoading] = useState({ properties: false, blogs: false });
  const [error, setError] = useState(null);

  // Retrieve userId from localStorage
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userId = user?.id;

  // Fetch property bookmarks
  useEffect(() => {
    if (!userId) {
      setError("Please login or sign up to view your property bookmarks");
      return;
    }

    const fetchPropertyBookmarks = async () => {
      setLoading(prev => ({ ...prev, properties: true }));
      try {
        const response = await apiRequest.get(`/property/bookmark/${userId}`);
        if (response.data.success && Array.isArray(response.data.data)) {
          const bookmarkData = response.data.data;
          setPropertyBookmarks(bookmarkData);
          // Update localStorage bookmarks
          const bookmarkIds = bookmarkData.map(bookmark => bookmark.propertyId);
          localStorage.setItem("bookmarks", JSON.stringify(bookmarkIds));
        } else {
          setPropertyBookmarks([]);
          localStorage.setItem("bookmarks", JSON.stringify([]));
        }
      } catch (err) {
        console.error("Error fetching property bookmarks:", err);
        toast.error("Failed to load property bookmarks");
        setPropertyBookmarks([]);
      } finally {
        setLoading(prev => ({ ...prev, properties: false }));
      }
    };

    fetchPropertyBookmarks();
  }, [userId]);

  // Fetch blog bookmarks
  useEffect(() => {
    const fetchBlogBookmarks = async () => {
      setLoading(prev => ({ ...prev, blogs: true }));
      try {
        const response = await apiRequest.get("/blog");
        if (response.data.success && Array.isArray(response.data.data)) {
          const blogBookmarksData = JSON.parse(localStorage.getItem("blog_bookmarks") || "{}");
          const bookmarkedSlugs = Object.keys(blogBookmarksData).filter(slug => blogBookmarksData[slug]);
          const bookmarkedBlogs = response.data.data.filter(blog => bookmarkedSlugs.includes(blog.slug));
          setBlogBookmarks(bookmarkedBlogs);
        } else {
          setBlogBookmarks([]);
        }
      } catch (err) {
        console.error("Error fetching blog bookmarks:", err);
        toast.error("Failed to load blog bookmarks");
        setBlogBookmarks([]);
      } finally {
        setLoading(prev => ({ ...prev, blogs: false }));
      }
    };

    fetchBlogBookmarks();
  }, []);

  // Handle removing a property bookmark
  const handleRemovePropertyBookmark = async (propertyId) => {
    if (!userId) {
      toast.error("Please login or sign up");
      return;
    }

    try {
      const payload = { userId, propertyId };
      const response = await apiRequest.put("/property/bookmark", payload);
      if (response.data.success) {
        // Update state and localStorage
        setPropertyBookmarks(propertyBookmarks.filter(bookmark => bookmark.propertyId !== propertyId));
        const updatedBookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]").filter(id => id !== propertyId);
        localStorage.setItem("bookmarks", JSON.stringify(updatedBookmarks));
        toast.success("Property bookmark removed");
      } else {
        throw new Error("Failed to remove bookmark");
      }
    } catch (err) {
      console.error("Error removing property bookmark:", err);
      toast.error("Failed to remove property bookmark");
    }
  };

  // Handle removing a blog bookmark
  const handleRemoveBlogBookmark = (slug) => {
    try {
      const blogBookmarksData = JSON.parse(localStorage.getItem("bookmarks") || "{}");
      if (blogBookmarksData[slug]) {
        delete blogBookmarksData[slug];
        localStorage.setItem("bookmarks", JSON.stringify(blogBookmarksData));
        setBlogBookmarks(blogBookmarks.filter(blog => blog.slug !== slug));
        toast.success("Blog bookmark removed");
      }
    } catch (err) {
      console.error("Error removing blog bookmark:", err);
      toast.error("Failed to remove blog bookmark");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 ">
      <h1 className="text-3xl font-bold text-[#1E40AF] mb-8">Your Bookmarks</h1>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-6">
        <button
          onClick={() => setActiveTab("properties")}
          className={`px-4 py-2 text-sm font-medium transition-all duration-300 ${activeTab === "properties" ? "border-b-2 border-[#3B82F6] text-[#3B82F6]" : "text-gray-500 hover:text-[#1E40AF]"}`}
        >
          Properties
        </button>
        <button
          onClick={() => setActiveTab("blogs")}
          className={`px-4 py-2 text-sm font-medium transition-all duration-300 ${activeTab === "blogs" ? "border-b-2 border-[#3B82F6] text-[#3B82F6]" : "text-gray-500 hover:text-[#1E40AF]"}`}
        >
          Blogs
        </button>
      </div>

      {/* Property Bookmarks Tab */}
      {activeTab === "properties" && (
        <section>
          {error && (
            <div className="text-center py-12 bg-white rounded-lg shadow-lg">
              <p className="text-lg text-gray-600 mb-4">{error}</p>
              <Link
                to="/login"
                className="inline-block bg-[#3B82F6] text-white px-6 py-2 rounded-md hover:bg-[#2563EB] transition-colors"
              >
                Login or Sign Up
              </Link>
            </div>
          )}
          {loading.properties && (
            <div className="text-center py-12 bg-white rounded-lg shadow-lg">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#3B82F6] border-r-transparent"></div>
              <p className="text-gray-600 mt-2">Loading property bookmarks...</p>
            </div>
          )}
          {!loading.properties && !error && propertyBookmarks.length === 0 && (
            <p className="text-gray-600 text-center py-12 bg-white rounded-lg shadow-lg">No property bookmarks found.</p>
          )}
          {!loading.properties && !error && propertyBookmarks.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {propertyBookmarks.map(({ property }) => {
                const propertyType = property.type === "buy" ? "For Sale" : "For Rent";
                const priceDisplay =
                  property.type === "rent"
                    ? `$${property.price?.toLocaleString()}/mo`
                    : `$${property.price?.toLocaleString()}`;

                return (
                  <div
                    key={property.id}
                    className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all"
                  >
                    <div className="relative">
                      <Link to={`/property/${property.slug}`}>
                        <img
                          src={
                            property.images && property.images.length > 0
                              ? property.images[0].url
                              : "https://via.placeholder.com/300x128?text=No+Image"
                          }
                          alt={property.title}
                          className="h-32 w-full object-cover"
                        />
                      </Link>
                      <button
                        onClick={() => handleRemovePropertyBookmark(property.id)}
                        className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-sm hover:bg-[#2563EB] hover:text-white z-10"
                        title="Remove Bookmark"
                      >
                        <Heart className="h-4 w-4 text-red-500" />
                      </button>
                      <div className="absolute bottom-2 left-2 bg-[#3B82F6] text-white px-1.5 py-0.5 text-xs font-medium rounded">
                        {propertyType}
                      </div>
                    </div>
                    <div className="p-3">
                      <Link
                        to={`/property/${property.slug}`}
                        className="text-base font-semibold text-[#1E40AF] mb-1 hover:underline truncate block"
                      >
                        {property.title}
                      </Link>
                      <p className="text-lg font-bold text-[#3B82F6] mb-1">{priceDisplay}</p>
                      <p className="text-xs text-gray-600 mb-1 truncate">{property.address}</p>
                      <div className="flex items-center text-xs text-gray-500 space-x-1">
                        <span>{property.bedrooms} bd</span>
                        <span>|</span>
                        <span>{property.bathrooms} ba</span>
                        <span>|</span>
                        <span>{property.size || 0} sqft</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Blog Bookmarks Tab */}
      {activeTab === "blogs" && (
        <section>
          {loading.blogs && (
            <div className="text-center py-12 bg-white rounded-lg shadow-lg">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#3B82F6] border-r-transparent"></div>
              <p className="text-gray-600 mt-2">Loading blog bookmarks...</p>
            </div>
          )}
          {!loading.blogs && blogBookmarks.length === 0 && (
            <p className="text-gray-600 text-center py-12 bg-white rounded-lg shadow-lg">No blog bookmarks found.</p>
          )}
          {!loading.blogs && blogBookmarks.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {blogBookmarks.map(blog => (
                <div
                  key={blog.slug}
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all"
                >
                  <div className="relative">
                    <Link to={`/blog/${blog.slug}`}>
                      <img
                        src={blog.image || "https://via.placeholder.com/300x128?text=No+Image"}
                        alt={blog.title}
                        className="h-32 w-full object-cover"
                      />
                    </Link>
                    <button
                      onClick={() => handleRemoveBlogBookmark(blog.slug)}
                      className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-sm hover:bg-[#2563EB] hover:text-white z-10"
                      title="Remove Bookmark"
                    >
                      <BookmarkCheck className="h-4 w-4 text-[#3B82F6]" />
                    </button>
                  </div>
                  <div className="p-3">
                    <Link
                      to={`/blog/${blog.slug}`}
                      className="text-base font-semibold text-[#1E40AF] mb-1 hover:underline truncate block"
                    >
                      {blog.title}
                    </Link>
                    <p className="text-xs text-gray-600 line-clamp-2">{blog.shortDescription}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};

export default BookmarkPage;