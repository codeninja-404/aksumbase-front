// const BuyFiltersPanel = ({ filters, setFilters, onClose }) => {
//     return (
//       <div className="fixed inset-0 bg-black bg-opacity-30 z-50 flex items-center justify-center">
//         <div className="bg-white rounded-lg p-6 w-full max-w-2xl shadow-lg max-h-[90vh] overflow-y-auto">
//           <h2 className="text-xl font-bold mb-4">More Filters</h2>
//           <div className="grid grid-cols-2 gap-4">
//             {/* Listing Type */}
//             <div>
//               <label className="block text-sm font-medium">Listing Type</label>
//               <select
//                 className="w-full border rounded px-2 py-1"
//                 value={filters.listingType || ''}
//                 onChange={e => setFilters(f => ({ ...f, listingType: e.target.value }))}
//               >
//                 <option value="">Any</option>
//                 <option value="agent">By Agent</option>
//                 <option value="fsbo">FSBO</option>
//                 <option value="foreclosure">Foreclosure</option>
//                 <option value="new-construction">New Construction</option>
//               </select>
//             </div>
//             {/* Keywords */}
//             <div>
//               <label className="block text-sm font-medium">Keywords</label>
//               <input
//                 type="text"
//                 className="w-full border rounded px-2 py-1"
//                 value={filters.keywords || ''}
//                 onChange={e => setFilters(f => ({ ...f, keywords: e.target.value }))}
//                 placeholder="e.g. pool, open kitchen"
//               />
//             </div>
//             {/* Square Footage */}
//             <div>
//               <label className="block text-sm font-medium">Sqft (min)</label>
//               <input
//                 type="number"
//                 className="w-full border rounded px-2 py-1"
//                 value={filters.minSqft || ''}
//                 onChange={e => setFilters(f => ({ ...f, minSqft: e.target.value }))}
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium">Sqft (max)</label>
//               <input
//                 type="number"
//                 className="w-full border rounded px-2 py-1"
//                 value={filters.maxSqft || ''}
//                 onChange={e => setFilters(f => ({ ...f, maxSqft: e.target.value }))}
//               />
//             </div>
//             {/* Lot Size */}
//             <div>
//               <label className="block text-sm font-medium">Lot Size (acres)</label>
//               <select
//                 className="w-full border rounded px-2 py-1"
//                 value={filters.lotSize || ''}
//                 onChange={e => setFilters(f => ({ ...f, lotSize: e.target.value }))}
//               >
//                 <option value="">Any</option>
//                 <option value="0.25">Small (0.25 acre)</option>
//                 <option value="1">Medium (1 acre)</option>
//                 <option value="5">Large (5+ acres)</option>
//               </select>
//             </div>
//             {/* Year Built */}
//             <div>
//               <label className="block text-sm font-medium">Year Built (min)</label>
//               <input
//                 type="number"
//                 className="w-full border rounded px-2 py-1"
//                 value={filters.minYear || ''}
//                 onChange={e => setFilters(f => ({ ...f, minYear: e.target.value }))}
//                 placeholder="e.g. 1950"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium">Year Built (max)</label>
//               <input
//                 type="number"
//                 className="w-full border rounded px-2 py-1"
//                 value={filters.maxYear || ''}
//                 onChange={e => setFilters(f => ({ ...f, maxYear: e.target.value }))}
//                 placeholder="e.g. 2024"
//               />
//             </div>
//             {/* HOA Fees */}
//             <div>
//               <label className="block text-sm font-medium">HOA Fees (max)</label>
//               <input
//                 type="number"
//                 className="w-full border rounded px-2 py-1"
//                 value={filters.maxHOA || ''}
//                 onChange={e => setFilters(f => ({ ...f, maxHOA: e.target.value }))}
//               />
//             </div>
//             {/* Days on AksumBase */}
//             <div>
//               <label className="block text-sm font-medium">Days on AksumBase</label>
//               <select
//                 className="w-full border rounded px-2 py-1"
//                 value={filters.daysOnSite || ''}
//                 onChange={e => setFilters(f => ({ ...f, daysOnSite: e.target.value }))}
//               >
//                 <option value="">Any</option>
//                 <option value="7">Last 7 days</option>
//                 <option value="14">Last 14 days</option>
//                 <option value="30">Last 30 days</option>
//               </select>
//             </div>
//             {/* Listing Status */}
//             <div>
//               <label className="block text-sm font-medium">Listing Status</label>
//               <select
//                 className="w-full border rounded px-2 py-1"
//                 value={filters.listingStatus || ''}
//                 onChange={e => setFilters(f => ({ ...f, listingStatus: e.target.value }))}
//               >
//                 <option value="">For Sale</option>
//                 <option value="sold">Recently Sold</option>
//                 <option value="coming-soon">Coming Soon</option>
//               </select>
//             </div>
//             {/* More Filters */}
//             <div className="col-span-2">
//               <label className="block text-sm font-medium">More Filters</label>
//               <div className="flex flex-wrap gap-2 mt-1">
//                 {['Garage', 'Basement', 'Fireplace', 'Pool'].map((feature) => (
//                   <label key={feature} className="flex items-center gap-1">
//                     <input
//                       type="checkbox"
//                       checked={filters[feature.toLowerCase()] || false}
//                       onChange={e => setFilters(f => ({ ...f, [feature.toLowerCase()]: e.target.checked }))}
//                     />
//                     {feature}
//                   </label>
//                 ))}
//               </div>
//             </div>
//           </div>
//           <div className="flex justify-end gap-2 mt-6">
//             <button
//               onClick={onClose}
//               className="px-4 py-2 rounded bg-[#1e498c] text-white"
//             >
//               Apply
//             </button>
//             <button
//               onClick={onClose}
//               className="px-4 py-2 rounded bg-gray-200"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   export default BuyFiltersPanel;

import { useState } from "react";

const PropertyFiltersPanel = ({ filters, setFilters, onClose, type }) => {
  // Temporary state for filters
  const [tempFilters, setTempFilters] = useState({ ...filters });

  // Apply filters
  const applyFilters = () => {
    setFilters(tempFilters);
    onClose();
  };

  // Reset filters
  const resetFilters = () => {
    const clearedFilters = {
      type: type || "",
      search: "",
      city: "",
      state: "",
      zip: "",
      property: "",
      minPrice: "",
      maxPrice: "",
      bedrooms: "",
      furnished: false,
      garage: false,
      pool: false,
      listingType: "",
      listingStatus: "",
      amenities: [],
    };
    setTempFilters(clearedFilters);
    setFilters(clearedFilters);
    onClose();
  };

  // Handle input changes
  const handleChange = (key, value) => {
    setTempFilters((f) => ({ ...f, [key]: value }));
  };

  // Handle checkbox changes
  const handleCheckboxChange = (key) => {
    setTempFilters((f) => ({ ...f, [key]: !f[key] }));
  };

  // Handle amenities (array)
  const handleAmenityChange = (amenity) => {
    setTempFilters((f) => {
      const amenities = f.amenities || [];
      if (amenities.includes(amenity)) {
        return { ...f, amenities: amenities.filter((a) => a !== amenity) };
      } else {
        return { ...f, amenities: [...amenities, amenity] };
      }
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 z-50 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl shadow-lg max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">More Filters</h2>
        <div className="grid grid-cols-2 gap-4">
          {/* City */}
          <div>
            <label className="block text-sm font-medium">City</label>
            <input
              type="text"
              className="w-full border rounded px-2 py-1"
              value={tempFilters.city || ""}
              onChange={(e) => handleChange("city", e.target.value)}
              placeholder="e.g. Dhaka"
            />
          </div>
          {/* State */}
          <div>
            <label className="block text-sm font-medium">State</label>
            <input
              type="text"
              className="w-full border rounded px-2 py-1"
              value={tempFilters.state || ""}
              onChange={(e) => handleChange("state", e.target.value)}
              placeholder="e.g. Dhaka"
            />
          </div>
          {/* ZIP Code */}
          <div>
            <label className="block text-sm font-medium">ZIP Code</label>
            <input
              type="text"
              className="w-full border rounded px-2 py-1"
              value={tempFilters.zip || ""}
              onChange={(e) => handleChange("zip", e.target.value)}
              placeholder="e.g. 1207"
            />
          </div>
          {/* Listing Type */}
          <div>
            <label className="block text-sm font-medium">Listing Type</label>
            <select
              className="w-full border rounded px-2 py-1"
              value={tempFilters.listingType || ""}
              onChange={(e) => handleChange("listingType", e.target.value)}
            >
              <option value="">Any</option>
              <option value="agent">By Agent</option>
              <option value="fsbo">For Sale By Owner</option>
            </select>
          </div>
          {/* Listing Status */}
          <div>
            <label className="block text-sm font-medium">Listing Status</label>
            <select
              className="w-full border rounded px-2 py-1"
              value={tempFilters.listingStatus || ""}
              onChange={(e) => handleChange("listingStatus", e.target.value)}
            >
              <option value="">Any</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
            </select>
          </div>
          {/* Amenities */}
          <div className="col-span-2">
            <label className="block text-sm font-medium">Amenities</label>
            <div className="flex flex-wrap gap-2 mt-1">
              {["Gym", "Parking", "Laundry", "AC"].map((amenity) => (
                <label key={amenity} className="flex items-center gap-1">
                  <input
                    type="checkbox"
                    checked={(tempFilters.amenities || []).includes(amenity)}
                    onChange={() => handleAmenityChange(amenity)}
                  />
                  {amenity}
                </label>
              ))}
            </div>
          </div>
          {/* Features */}
          <div className="col-span-2">
            <label className="block text-sm font-medium">Features</label>
            <div className="flex flex-wrap gap-2 mt-1">
              <label className="flex items-center gap-1">
                <input
                  type="checkbox"
                  checked={tempFilters.garage || false}
                  onChange={() => handleCheckboxChange("garage")}
                />
                Garage
              </label>
              <label className="flex items-center gap-1">
                <input
                  type="checkbox"
                  checked={tempFilters.pool || false}
                  onChange={() => handleCheckboxChange("pool")}
                />
                Pool
              </label>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <button
            onClick={applyFilters}
            className="px-4 py-2 rounded bg-[#1e498c] text-white"
          >
            Apply
          </button>
          <button
            onClick={resetFilters}
            className="px-4 py-2 rounded bg-gray-200 text-gray-800"
          >
            Reset Filters
          </button>
          <button onClick={onClose} className="px-4 py-2 rounded bg-gray-200">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyFiltersPanel;
