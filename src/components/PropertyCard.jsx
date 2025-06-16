import { Link } from "react-router-dom";
import { HeartIcon } from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolidIcon } from "@heroicons/react/24/solid";
import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import apiRequest from "../lib/apiRequest";

const PropertyCard = ({ property }) => {
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  // Retrieve userId from localStorage
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userId = user?.id;

  // Initialize isSaved from localStorage bookmarks
  useEffect(() => {
    if (!property.id) return;

    const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");
    setIsSaved(bookmarks.includes(property.id));
  }, [property.id]);

  const handleSave = async (e) => {
    e.preventDefault();

    if (!userId) {
      toast.error("Please login or sign up");
      return;
    }

    setLoading(true);
    try {
      const payload = { userId, propertyId: property.id };
      let response;
      const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");

      if (!isSaved) {
        // Add bookmark
        response = await apiRequest.post("/property/bookmark", payload);
        if (response.data.success) {
          // Update localStorage
          localStorage.setItem(
            "bookmarks",
            JSON.stringify([...bookmarks, property.id])
          );
          setIsSaved(true);
          // if (onSave) {
          //   onSave(property.id);
          // }
        } else {
          throw new Error("Failed to add bookmark");
        }
      } else {
        // Remove bookmark
        response = await apiRequest.put("/property/bookmark", payload);
        if (response.data.success) {
          // Update localStorage
          localStorage.setItem(
            "bookmarks",
            JSON.stringify(bookmarks.filter((id) => id !== property.id))
          );
          setIsSaved(false);
          // if (onSave) {
          //   onSave(property.id);
          // }
        } else {
          throw new Error("Failed to remove bookmark");
        }
      }
    } catch (err) {
      console.error("Error handling bookmark:", err);
      toast.error(`Failed to ${isSaved ? "remove" : "add"} bookmark`);
    } finally {
      setLoading(false);
    }
  };

  console.log(property);

  // Add validation for property type
  const propertyType = property.type === "buy" ? "For Sale" : "For Rent";
  const priceDisplay =
    property.type === "rent"
      ? `$${property.price?.toLocaleString()}/mo`
      : `$${property.price?.toLocaleString()}`;

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
      <div className="relative">
        <img
          src={
            property.images && property.images.length > 0
              ? property.images[0].url
              : "https://via.placeholder.com/300x200?text=No+Image"
          }
          alt={property.title}
          className="h-48 w-full object-cover"
        />

        <button
          onClick={handleSave}
          className="absolute top-2 right-2 p-1.5 bg-white rounded-full shadow-sm hover:bg-gray-100"
          disabled={loading}
        >
          {isSaved ? (
            <HeartSolidIcon className="h-5 w-5 text-red-500" />
          ) : (
            <HeartIcon className="h-5 w-5 text-gray-400" />
          )}
        </button>
        <div className="absolute bottom-0 left-0 bg-[#4C924D] text-white px-2 py-1 text-xs font-medium">
          {propertyType}
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-[#416577] mb-1">
          {property.title}
        </h3>
        <p className="text-xl font-bold text-[#4C924D] mb-2">{priceDisplay}</p>
        <p className="text-sm text-gray-600 mb-2">{property.address}</p>
        <div className="flex items-center text-sm text-gray-500">
          <span className="mr-3">{property.bedrooms} bd</span>
          <span className="mr-3">{property.bathrooms} ba</span>
          <span>{property.size || 0} sqft</span>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
