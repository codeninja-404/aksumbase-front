import {
  XMarkIcon,
  HeartIcon,
  ShareIcon,
  ArrowLeftIcon,
} from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolidIcon } from "@heroicons/react/24/solid";
import { useState } from "react";
import { Link } from "react-router-dom";
import DOMPurify from "dompurify";

const PropertyDetailsPopup = ({ property, onClose, onBack }) => {
  const [isSaved, setIsSaved] = useState(false);

  if (!property) return null;

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="text-gray-500 hover:text-gray-700"
            >
              <ArrowLeftIcon className="h-5 w-5" />
            </button>
            <h2 className="text-xl font-semibold text-[#416577]">
              {property.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="flex-grow overflow-auto">
          <div className="relative h-64 bg-gray-200">
            <img
              src={
                property.images && property.images.length > 0
                  ? property.images[0]
                  : "https://via.placeholder.com/800x400?text=No+Image"
              }
              alt={property.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 flex space-x-2">
              <button
                onClick={handleSave}
                className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-100"
              >
                {isSaved ? (
                  <HeartSolidIcon className="h-5 w-5 text-red-500" />
                ) : (
                  <HeartIcon className="h-5 w-5 text-gray-500" />
                )}
              </button>
              <button className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-100">
                <ShareIcon className="h-5 w-5 text-gray-500" />
              </button>
            </div>
          </div>

          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-2xl font-bold text-[#416577]">
                  {property.title}
                </h1>
                <p className="text-gray-600">{property.address}</p>
              </div>
              <div className="text-2xl font-bold text-[#1677ff]">
                ${property.price?.toLocaleString()}
                {property.type === "rent" && "/mo"}
              </div>
            </div>

            <div className="flex items-center space-x-6 mb-6 text-gray-700">
              <div className="flex flex-col items-center">
                <span className="font-semibold">{property.bedrooms}</span>
                <span className="text-sm">Beds</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="font-semibold">{property.bathrooms}</span>
                <span className="text-sm">Baths</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="font-semibold">
                  {property.post?.size || property.size || 0}
                </span>
                <span className="text-sm">Sq Ft</span>
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-2">Description</h2>
              <div
                className="prose max-w-none text-gray-700"
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(
                    property.description ||
                      property.postDetail?.desc ||
                      "No description available"
                  ),
                }}
              ></div>
            </div>

            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-2">Features</h2>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center text-gray-700">
                  <span className="w-3 h-3 bg-[#1677ff] rounded-full mr-2"></span>
                  <span>Property Type: {property.property}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <span className="w-3 h-3 bg-[#1677ff] rounded-full mr-2"></span>
                  <span>Year Built: {property.post?.yearBuilt || "N/A"}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <span className="w-3 h-3 bg-[#1677ff] rounded-full mr-2"></span>
                  <span>Parking: {property.post?.parking || "N/A"}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <span className="w-3 h-3 bg-[#1677ff] rounded-full mr-2"></span>
                  <span>Heating: {property.post?.heating || "N/A"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-gray-200 flex justify-between">
          <button
            onClick={onBack}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
          >
            Back to Results
          </button>
          <Link
            to={`/property/${property.id}`}
            className="px-4 py-2 bg-[#1677ff] text-white rounded-md hover:bg-[#3d7a3e]"
          >
            View Full Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetailsPopup;
