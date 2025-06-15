// import { useState, useRef } from "react";
// import { ChevronDownIcon } from "@heroicons/react/24/outline";
// import { apiRequest } from "../lib/apiRequest";

// const priceOptions = [
//   0, 50000, 100000, 150000, 200000, 250000, 300000, 400000, 500000, 600000,
//   800000, 1000000, 1500000, 2000000,
// ];

// const bedOptions = [1, 2, 3, 4, 5];
// const bathOptions = [1, 2, 3, 4];

// const BuySearchBar = ({
//   onSearch,
//   filters,
//   setFilters,
//   onSaveSearch,
//   onOpenFilters,
// }) => {
//   const [suggestions, setSuggestions] = useState([]);
//   const [showPrice, setShowPrice] = useState(false);
//   const [showBeds, setShowBeds] = useState(false);

//   // For popover click outside
//   const priceRef = useRef();
//   const bedsRef = useRef();

//   // Auto-suggest
//   const handleInputChange = async (e) => {
//     setFilters((f) => ({ ...f, query: e.target.value }));
//     if (e.target.value.length > 2) {
//       const res = await apiRequest.get(
//         `/posts/suggestions?query=${e.target.value}`
//       );
//       setSuggestions(res.data.data);
//     } else {
//       setSuggestions([]);
//     }
//   };

//   // Price popover state
//   const [tempMinPrice, setTempMinPrice] = useState(filters.minPrice || "");
//   const [tempMaxPrice, setTempMaxPrice] = useState(filters.maxPrice || "");

//   // Beds popover state
//   const [tempBeds, setTempBeds] = useState(filters.bedrooms || "");
//   const [tempBaths, setTempBaths] = useState(filters.bathrooms || "");

//   // Apply handlers
//   const applyPrice = () => {
//     setFilters((f) => ({
//       ...f,
//       minPrice: tempMinPrice,
//       maxPrice: tempMaxPrice,
//     }));
//     setShowPrice(false);
//   };

//   const applyBeds = () => {
//     setFilters((f) => ({
//       ...f,
//       bedrooms: tempBeds,
//       bathrooms: tempBaths,
//     }));
//     setShowBeds(false);
//   };

//   return (
//     <div className="flex flex-wrap items-center gap-2 bg-white p-4 border-b border-gray-200 sticky top-0 z-10">
//       {/* Address input with suggestions */}
//       <div className="relative flex-1 min-w-[220px]">
//         <input
//           type="text"
//           placeholder="Address, neighborhood, city, ZIP"
//           className="w-full px-4 py-2 border border-gray-300 rounded-md"
//           value={filters.query || ""}
//           onChange={handleInputChange}
//         />
//         {suggestions.length > 0 && (
//           <ul className="absolute left-0 right-0 bg-white border rounded shadow z-20 mt-1">
//             {suggestions.map((s, i) => (
//               <li
//                 key={i}
//                 className="px-4 py-2 hover:bg-[#8cb4d4]/20 cursor-pointer"
//                 onClick={() => {
//                   setFilters((f) => ({ ...f, query: s }));
//                   setSuggestions([]);
//                 }}
//               >
//                 {s}
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>

//       {/* Price Dropdown */}
//       <div className="relative" ref={priceRef}>
//         <button
//           className={`px-3 py-2 border rounded-md flex items-center gap-1 ${
//             showPrice ? "bg-gray-100" : ""
//           }`}
//           type="button"
//           onClick={() => setShowPrice((v) => !v)}
//         >
//           Price <ChevronDownIcon className="w-4 h-4" />
//         </button>
//         {showPrice && (
//           <div className="absolute left-0 mt-2 bg-white border rounded shadow-lg z-30 p-4 w-80">
//             <div className="font-semibold mb-2">Price Range</div>
//             <div className="flex gap-4">
//               <div className="flex-1">
//                 <label className="block text-sm font-medium mb-1">
//                   Minimum
//                 </label>
//                 <select
//                   className="w-full border rounded px-2 py-1"
//                   value={tempMinPrice}
//                   onChange={(e) => setTempMinPrice(e.target.value)}
//                 >
//                   <option value="">No Min</option>
//                   {priceOptions.map((p) => (
//                     <option key={p} value={p}>
//                       ${p.toLocaleString()}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="flex-1">
//                 <label className="block text-sm font-medium mb-1">
//                   Maximum
//                 </label>
//                 <select
//                   className="w-full border rounded px-2 py-1"
//                   value={tempMaxPrice}
//                   onChange={(e) => setTempMaxPrice(e.target.value)}
//                 >
//                   <option value="">No Max</option>
//                   {priceOptions.map((p) => (
//                     <option key={p} value={p}>
//                       ${p.toLocaleString()}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>
//             <button
//               className="mt-4 w-full bg-[#1e498c] text-white py-2 rounded font-semibold"
//               onClick={applyPrice}
//               type="button"
//             >
//               Apply
//             </button>
//           </div>
//         )}
//       </div>

//       {/* Beds & Baths Dropdown */}
//       <div className="relative" ref={bedsRef}>
//         <button
//           className={`px-3 py-2 border rounded-md flex items-center gap-1 ${
//             showBeds ? "bg-gray-100" : ""
//           }`}
//           type="button"
//           onClick={() => setShowBeds((v) => !v)}
//         >
//           Beds & Baths <ChevronDownIcon className="w-4 h-4" />
//         </button>
//         {showBeds && (
//           <div className="absolute left-0 mt-2 bg-white border rounded shadow-lg z-30 p-4 w-72">
//             <div className="mb-2">
//               <div className="font-semibold mb-1">Bedrooms</div>
//               <div className="flex gap-2">
//                 {bedOptions.map((b) => (
//                   <button
//                     key={b}
//                     className={`px-3 py-1 rounded border ${
//                       tempBeds == b ? "bg-[#1e498c] text-white" : "bg-white"
//                     }`}
//                     onClick={() => setTempBeds(b)}
//                     type="button"
//                   >
//                     {b}+
//                   </button>
//                 ))}
//               </div>
//             </div>
//             <div>
//               <div className="font-semibold mb-1">Bathrooms</div>
//               <div className="flex gap-2">
//                 {bathOptions.map((b) => (
//                   <button
//                     key={b}
//                     className={`px-3 py-1 rounded border ${
//                       tempBaths == b ? "bg-[#1e498c] text-white" : "bg-white"
//                     }`}
//                     onClick={() => setTempBaths(b)}
//                     type="button"
//                   >
//                     {b}+
//                   </button>
//                 ))}
//               </div>
//             </div>
//             <button
//               className="mt-4 w-full bg-[#1e498c] text-white py-2 rounded font-semibold"
//               onClick={applyBeds}
//               type="button"
//             >
//               Apply
//             </button>
//           </div>
//         )}
//       </div>

//       {/* Home Type */}
//       <select
//         className="px-3 py-2 border rounded-md"
//         value={filters.homeType || ""}
//         onChange={(e) =>
//           setFilters((f) => ({ ...f, homeType: e.target.value }))
//         }
//       >
//         <option value="">Home Type</option>
//         <option value="house">House</option>
//         <option value="condo">Condo</option>
//         <option value="townhome">Townhome</option>
//         <option value="multi-family">Multi-family</option>
//         <option value="land">Land</option>
//       </select>

//       {/* More (opens modal) */}
//       <button
//         className="px-3 py-2 border rounded-md flex items-center gap-1"
//         type="button"
//         onClick={onOpenFilters}
//       >
//         More <ChevronDownIcon className="w-4 h-4" />
//       </button>

//       {/* Search & Save */}
//       <button
//         className="bg-[#1e498c] text-white px-4 py-2 rounded-md font-semibold"
//         onClick={onSearch}
//         type="button"
//       >
//         Search
//       </button>
//       <button
//         className="bg-[#1e498c] text-white px-4 py-2 rounded-md font-semibold"
//         onClick={onSaveSearch}
//         type="button"
//       >
//         Save search
//       </button>
//     </div>
//   );
// };

// export default BuySearchBar;
import { useState, useRef } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { apiRequest } from "../lib/apiRequest";

const priceOptions = [
  0, 50, 100, 150, 200, 250, 300, 400, 500, 600, 800, 1000, 1500, 2000, 5000,
  10000, 50000, 100000, 500000, 1000000, 5000000, 10000000, 12000000,
];

const bedOptions = [1, 2, 3, 4, 5, 6, 7, 8];

const PropertySearchBar = ({
  onSearch,
  filters,
  setFilters,
  onSaveSearch,
  onOpenFilters,
  onResetFilters,
}) => {
  const [suggestions, setSuggestions] = useState([]);
  const [showPrice, setShowPrice] = useState(false);
  const [showBeds, setShowBeds] = useState(false);

  const priceRef = useRef();
  const bedsRef = useRef();

  // Handle search query input with suggestions
  const handleInputChange = async (e) => {
    const query = e.target.value;
    setFilters((f) => ({ ...f, search: query }));
    if (query.length > 2) {
      try {
        const res = await apiRequest.get(
          `/posts/suggestions?query=${encodeURIComponent(query)}`
        );
        setSuggestions(res.data.data || []);
      } catch (err) {
        console.error("Error fetching suggestions:", err);
        setSuggestions([]);
      }
    } else {
      setSuggestions([]);
    }
  };

  // Price state
  const [tempMinPrice, setTempMinPrice] = useState(filters.minPrice || "");
  const [tempMaxPrice, setTempMaxPrice] = useState(filters.maxPrice || "");

  // Bedrooms state
  const [tempBeds, setTempBeds] = useState(filters.bedrooms || "");

  // Furnished state
  const [tempFurnished, setTempFurnished] = useState(
    filters.furnished || false
  );

  // Apply price filter
  const applyPrice = () => {
    setFilters((f) => ({
      ...f,
      minPrice: tempMinPrice,
      maxPrice: tempMaxPrice,
    }));
    setShowPrice(false);
  };

  // Apply bedrooms filter
  const applyBeds = () => {
    setFilters((f) => ({
      ...f,
      bedrooms: tempBeds,
    }));
    setShowBeds(false);
  };

  // Handle property type change
  const handlePropertyTypeChange = (e) => {
    setFilters((f) => ({ ...f, property: e.target.value }));
  };

  // Handle furnished toggle
  const handleFurnishedChange = () => {
    setTempFurnished(!tempFurnished);
    setFilters((f) => ({ ...f, furnished: !tempFurnished }));
  };

  return (
    <div className="flex flex-wrap items-center gap-2 bg-white p-4 border-b border-gray-200 sticky top-0 z-10">
      {/* Search Input */}
      <div className="relative flex-1 min-w-[220px]">
        <input
          type="text"
          placeholder="Address, neighborhood, city, ZIP"
          className="w-full px-4 py-2 border border-gray-300 rounded-md"
          value={filters.search || ""}
          onChange={handleInputChange}
        />
        {suggestions.length > 0 && (
          <ul className="absolute left-0 right-0 bg-white border rounded shadow z-20 mt-1">
            {suggestions.map((s, i) => (
              <li
                key={i}
                className="px-4 py-2 hover:bg-[#8cb4d4]/20 cursor-pointer"
                onClick={() => {
                  setFilters((f) => ({ ...f, search: s }));
                  setSuggestions([]);
                }}
              >
                {s}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Price Dropdown */}
      <div className="relative" ref={priceRef}>
        <button
          className={`px-3 py-2 border rounded-md flex items-center gap-1 ${
            showPrice ? "bg-gray-100" : ""
          }`}
          type="button"
          onClick={() => setShowPrice((v) => !v)}
        >
          Price <ChevronDownIcon className="w-4 h-4" />
        </button>
        {showPrice && (
          <div className="absolute left-0 mt-2 bg-white border rounded shadow-lg z-30 p-4 w-80">
            <div className="font-semibold mb-2">Monthly Rent Range</div>
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium mb-1">
                  Minimum
                </label>
                <select
                  className="w-full border rounded px-2 py-1"
                  value={tempMinPrice}
                  onChange={(e) => setTempMinPrice(e.target.value)}
                >
                  <option value="">No Min</option>
                  {priceOptions.map((p) => (
                    <option key={p} value={p}>
                      ${p.toLocaleString()}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium mb-1">
                  Maximum
                </label>
                <select
                  className="w-full border rounded px-2 py-1"
                  value={tempMaxPrice}
                  onChange={(e) => setTempMaxPrice(e.target.value)}
                >
                  <option value="">No Max</option>
                  {priceOptions.map((p) => (
                    <option key={p} value={p}>
                      ${p.toLocaleString()}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button
              className="mt-4

 w-full bg-[#1e498c] text-white py-2 rounded font-semibold"
              onClick={applyPrice}
              type="button"
            >
              Apply
            </button>
          </div>
        )}
      </div>

      {/* Bedrooms Dropdown */}
      <div className="relative" ref={bedsRef}>
        <button
          className={`px-3 py-2 border rounded-md flex items-center gap-1 ${
            showBeds ? "bg-gray-100" : ""
          }`}
          type="button"
          onClick={() => setShowBeds((v) => !v)}
        >
          Bedrooms <ChevronDownIcon className="w-4 h-4" />
        </button>
        {showBeds && (
          <div className="absolute left-0 mt-2 bg-white border rounded shadow-lg z-30 p-3 w-72">
            <div className="font-semibold mb-1">Bedrooms</div>
            <div className="flex flex-wrap gap-2">
              {bedOptions.map((b) => (
                <button
                  key={b}
                  className={`px-3 py-1 rounded border ${
                    tempBeds == b ? "bg-[#1e498c] text-white" : "bg-white"
                  }`}
                  onClick={() => setTempBeds(b)}
                  type="button"
                >
                  {b}+
                </button>
              ))}
            </div>
            <button
              className="mt-4 w-full bg-[#1e498c] text-white py-2 rounded font-semibold"
              onClick={applyBeds}
              type="button"
            >
              Apply
            </button>
          </div>
        )}
      </div>

      {/* Property Type */}
      <select
        className="px-3 py-2 border rounded-md"
        value={filters.property || ""}
        onChange={handlePropertyTypeChange}
      >
        <option value="">Property Type</option>
        <option value="house">House</option>
        <option value="apartment">Apartment</option>
        <option value="condo">Condo</option>
        <option value="townhome">Townhome</option>
        <option value="multi-family">Multi-family</option>
      </select>

      {/* Furnished Toggle */}
      <label className="flex items-center gap-1 px-3 py-2 border rounded-md">
        <input
          type="checkbox"
          checked={tempFurnished}
          onChange={handleFurnishedChange}
        />
        Furnished
      </label>

      {/* More Filters */}
      <button
        className="px-3 py-2 border rounded-md flex items-center gap-1"
        type="button"
        onClick={onOpenFilters}
      >
        More <ChevronDownIcon className="w-4 h-4" />
      </button>

      {/* Search & Save Buttons */}
      <button
        className="bg-[#1e498c] text-white px-4 py-2 rounded-md font-semibold"
        onClick={onSearch}
        type="button"
      >
        Search
      </button>
      <button
        className="bg-[#1e498c] text-white px-4 py-2 rounded-md font-semibold"
        onClick={onSaveSearch}
        type="button"
      >
        Save Search
      </button>
      {/* Reset Filters Button */}
      <button
        className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md font-semibold"
        onClick={onResetFilters}
        type="button"
      >
        Reset Filters
      </button>
    </div>
  );
};

export default PropertySearchBar;
