import { useState } from "react";
import { Link } from "react-router-dom";
import { XMarkIcon } from "@heroicons/react/24/outline";
import PropertyCard from "./PropertyCard";

const SearchResultsPopup = ({
  results,
  searchParams,
  onClose,
  onViewDetails,
}) => {
  const [selectedProperty, setSelectedProperty] = useState(null);

  const handlePropertyClick = (property) => {
    setSelectedProperty(property);
    if (onViewDetails) {
      onViewDetails(property);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-[#416577]">
            {results.length} Properties found
            {searchParams?.location ? ` in ${searchParams.location}` : ""}
            {searchParams?.type === "rent" ? " for rent" : " for sale"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="flex-grow overflow-auto p-4">
          {results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.map((property) => (
                <div
                  key={property.id}
                  className="cursor-pointer"
                  onClick={() => handlePropertyClick(property)}
                >
                  <PropertyCard property={property} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">
                No properties found matching your search criteria.
              </p>
              <p className="text-gray-500 mt-2">
                Try adjusting your search parameters.
              </p>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-gray-200 flex justify-end">
          <Link
            to={`/${searchParams?.type || "buy"}`}
            className="px-4 py-2 bg-[#1677ff] text-white rounded-md hover:bg-[#3d7a3e]"
          >
            View All Properties
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SearchResultsPopup;
