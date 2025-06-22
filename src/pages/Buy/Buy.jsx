// // // import { useState, useEffect, useContext } from "react";
// // // import { AuthContext } from "../../context/AuthContext";
// // // import { apiRequest } from "../../lib/apiRequest";
// // // import BuySearchBar from "../../components/BuySearchBar";
// // // import FiltersPanel from "../../components/BuyFiltersPanel";
// // // import PropertyCard from "../../components/PropertyCard";
// // // import { Link } from "react-router-dom";
// // // import GoogleMapComponent from "../../components/map/GoogleMapComponent";

// // // const DEFAULT_CENTER = [46.0, 8.8]; // Center near Lake Maggiore, Switzerland

// // // const Buy = () => {
// // //   const { currentUser } = useContext(AuthContext);
// // //   const [properties, setProperties] = useState([]);
// // //   const [filters, setFilters] = useState({
// // //     query: "",
// // //     type: "buy",
// // //   });
// // //   const [loading, setLoading] = useState(false);
// // //   const [showFilters, setShowFilters] = useState(false);
// // //   const [showLayers, setShowLayers] = useState({
// // //     schoolZones: false,
// // //     priceHeatmap: false,
// // //     crimeHeatmap: false,
// // //   });

// // //   useEffect(() => {
// // //     const fetchProperties = async () => {
// // //       setLoading(true);
// // //       try {
// // //         const params = new URLSearchParams();
// // //         params.append("status", "approved");
// // //         params.append("type", "buy");

// // //         const filtersToSend = { ...filters };
// // //         if (
// // //           filtersToSend.amenities &&
// // //           !Array.isArray(filtersToSend.amenities)
// // //         ) {
// // //           filtersToSend.amenities = [filtersToSend.amenities];
// // //         }
// // //         Object.entries(filtersToSend).forEach(([key, value]) => {
// // //           if (
// // //             value !== "" &&
// // //             value !== undefined &&
// // //             value !== null &&
// // //             key !== "type" &&
// // //             key !== "status"
// // //           ) {
// // //             if (Array.isArray(value)) {
// // //               value.forEach((v) => params.append(key, v));
// // //             } else {
// // //               params.append(key, value);
// // //             }
// // //           }
// // //         });

// // //         const res = await apiRequest.get(`/posts/search?${params.toString()}`);
// // //         console.log("API Response:", res.data.data);

// // //         // Add fallback coordinates based on city
// // //         const validProperties = res.data.data.map((p) => ({
// // //           ...p,
// // //           latitude:
// // //             p.latitude ||
// // //             (p.city === "Brissago"
// // //               ? 46.1201
// // //               : p.city === "Morcote"
// // //               ? 45.9236
// // //               : 46.0),
// // //           longitude:
// // //             p.longitude ||
// // //             (p.city === "Brissago"
// // //               ? 8.7059
// // //               : p.city === "Morcote"
// // //               ? 8.9118
// // //               : 8.8),
// // //         }));
// // //         console.log(
// // //           "Processed Properties:",
// // //           validProperties.map((p) => ({
// // //             id: p.id,
// // //             latitude: p.latitude,
// // //             longitude: p.longitude,
// // //             valid:
// // //               !isNaN(parseFloat(p.latitude)) && !isNaN(parseFloat(p.longitude)),
// // //           }))
// // //         );
// // //         setProperties(validProperties);
// // //       } catch (err) {
// // //         console.error("Buy page - Error:", err);
// // //         setProperties([]);
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     };
// // //     fetchProperties();
// // //   }, [filters]);

// // //   const handleFilterChange = (update) => {
// // //     setFilters((prev) => ({
// // //       ...prev,
// // //       ...(typeof update === "function" ? update(prev) : update),
// // //       type: "buy",
// // //       status: "for-sale",
// // //     }));
// // //   };

// // //   const handleSearch = () => {
// // //     setFilters({ ...filters });
// // //   };

// // //   const handleSaveSearch = () => {
// // //     alert("Search saved!");
// // //   };

// // //   const handleAreaSelect = (bounds) => {
// // //     setFilters((prev) => ({
// // //       ...prev,
// // //       bounds,
// // //     }));
// // //   };

// // //   // Center map on first valid property or default
// // //   const mapCenter = properties.length
// // //     ? [
// // //         parseFloat(properties[0].latitude) || DEFAULT_CENTER[0],
// // //         parseFloat(properties[0].longitude) || DEFAULT_CENTER[1],
// // //       ]
// // //     : DEFAULT_CENTER;

// // //   return (
// // //     <div className="bg-gray-50 min-h-screen">
// // //       <BuySearchBar
// // //         mode="buy"
// // //         filters={filters}
// // //         setFilters={handleFilterChange}
// // //         onSearch={handleSearch}
// // //         onSaveSearch={handleSaveSearch}
// // //         onOpenFilters={() => setShowFilters(true)}
// // //       />
// // //       {showFilters && (
// // //         <FiltersPanel
// // //           mode="buy"
// // //           filters={filters}
// // //           setFilters={setFilters}
// // //           onClose={() => setShowFilters(false)}
// // //         />
// // //       )}
// // //       <div className="flex h-[calc(100vh-80px)]">
// // //         <div className="w-1/2 h-full sticky top-[80px] relative">
// // //           <GoogleMapComponent
// // //             properties={properties}
// // //             showLayers={showLayers}
// // //             setShowLayers={setShowLayers}
// // //             onAreaSelect={handleAreaSelect}
// // //             center={mapCenter}
// // //           />
// // //         </div>
// // //         <div className="w-1/2 h-full overflow-y-auto bg-white border-l border-gray-200">
// // //           <div className="p-4">
// // //             <h2 className="text-xl font-bold mb-4">
// // //               Real Estate & Homes For Sale
// // //             </h2>
// // //             {loading ? (
// // //               <div className="text-center text-gray-500 py-8">Loading...</div>
// // //             ) : properties.length === 0 ? (
// // //               <div className="text-center text-gray-500 py-8">
// // //                 No properties found.
// // //               </div>
// // //             ) : (
// // //               <div className="grid grid-cols-2 gap-4">
// // //                 {properties.map((property) => (
// // //                   <Link key={property.id} to={`/property/${property.id}`}>
// // //                     <PropertyCard property={property} />
// // //                   </Link>
// // //                 ))}
// // //               </div>
// // //             )}
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Buy;
// // import { useState, useEffect, useContext } from "react";
// // import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// // import L from "leaflet";
// // import "leaflet/dist/leaflet.css";
// // import { AuthContext } from "../../context/AuthContext";
// // import { apiRequest } from "../../lib/apiRequest";
// // import RentSearchBar from "../../components/RentSearchBar";
// // import RentFiltersPanel from "../../components/RentFiltersPanel";
// // import PropertyCard from "../../components/PropertyCard";
// // import { Link } from "react-router-dom";
// // import GoogleMapComponent from "../../components/map/GoogleMapComponent";
// // import BuySearchBar from "../../components/BuySearchBar";

// // // Fix for default marker icons in react-leaflet
// // delete L.Icon.Default.prototype._getIconUrl;
// // L.Icon.Default.mergeOptions({
// //   iconRetinaUrl:
// //     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
// //   iconUrl:
// //     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
// //   shadowUrl:
// //     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
// // });

// // const DEFAULT_CENTER = [36.1627, -86.7816]; // Example: Nashville, TN

// // const Buy = () => {
// //   const { currentUser } = useContext(AuthContext);
// //   const [properties, setProperties] = useState([]);
// //   const [filters, setFilters] = useState({
// //     query: "",
// //     type: "rent", // Always keep type as 'rent'
// //   });
// //   const [loading, setLoading] = useState(false);
// //   const [showFilters, setShowFilters] = useState(false);
// //   const [showLayers, setShowLayers] = useState({
// //     schoolZones: false,
// //     priceHeatmap: false,
// //     crimeHeatmap: false,
// //   });

// //   const staticProperties = [
// //     {
// //       id: "01",
// //       title: "Lakeview Villa in Locarno",
// //       price: 1200000,
// //       address: "Via alla Riva 12",
// //       city: "Locarno",
// //       state: "Ticino",
// //       zip: "6600",
// //       latitude: "46.162000",
// //       longitude: "8.800000",
// //       neighborhood: "",
// //       type: "buy",
// //       property: "apartment",
// //       bedrooms: 4,
// //       bathrooms: 3,
// //       size: 9500,
// //       lotSize: null,
// //       yearBuilt: null,
// //       hoaFees: null,
// //       listingStatus: "",
// //       listingType: "",
// //       leaseLength: "",
// //       furnished: false,
// //       deposit: null,
// //       moveInDate: null,
// //       amenities: [],
// //       garage: false,
// //       basement: false,
// //       fireplace: false,
// //       pool: false,
// //       pet: "",
// //       utilities: "",
// //       income: "",
// //       school: "",
// //       bus: "",
// //       restaurant: "",
// //       images: [
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_10_hv9r8s.avif",
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_6_wl4bw8.jpg",
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_9_nkgbad.jpg",
// //       ],
// //       description:
// //         "<p>Elegant lakeside villa with panoramic views and spacious living areas.</p>",
// //       createdAt: "2025-06-01T18:19:57.258Z",
// //       updatedAt: "2025-06-01T18:24:26.951Z",
// //       userId: "6826f55d59f1700a049b578c",
// //       userName: "sam",
// //       userAvatar: null,
// //       userEmail: "sam@gmail.com",
// //       status: "approved",
// //       flagged: false,
// //       aiFlagged: false,
// //       reportedBy: [],
// //       flagReason: null,
// //       flagStatus: "approved",
// //       flaggedAt: null,
// //       user: {
// //         id: "6826f55d59f1700a049b578c",
// //         username: "sam",
// //         email: "sam@gmail.com",
// //         avatar: null,
// //       },
// //       Review: [],
// //     },
// //     {
// //       id: "02",
// //       title: "Modern Loft in Lugano",
// //       price: 875000,
// //       address: "Via della Posta 3",
// //       city: "Lugano",
// //       state: "Ticino",
// //       zip: "6900",
// //       latitude: "46.005000",
// //       longitude: "8.948000",
// //       neighborhood: "",
// //       type: "rent",
// //       property: "apartment",
// //       bedrooms: 3,
// //       bathrooms: 2,
// //       size: 7000,
// //       lotSize: null,
// //       yearBuilt: null,
// //       hoaFees: null,
// //       listingStatus: "",
// //       listingType: "",
// //       leaseLength: "",
// //       furnished: false,
// //       deposit: null,
// //       moveInDate: null,
// //       amenities: [],
// //       garage: false,
// //       basement: false,
// //       fireplace: false,
// //       pool: false,
// //       pet: "",
// //       utilities: "",
// //       income: "",
// //       school: "",
// //       bus: "",
// //       restaurant: "",
// //       images: [
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_10_hv9r8s.avif",
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_6_wl4bw8.jpg",
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_9_nkgbad.jpg",
// //       ],
// //       description:
// //         "<p>Stylish downtown loft near the lake and city center.</p>",
// //       createdAt: "2025-06-01T18:19:57.258Z",
// //       updatedAt: "2025-06-01T18:24:26.951Z",
// //       userId: "6826f55d59f1700a049b578c",
// //       userName: "sam",
// //       userAvatar: null,
// //       userEmail: "sam@gmail.com",
// //       status: "approved",
// //       flagged: false,
// //       aiFlagged: false,
// //       reportedBy: [],
// //       flagReason: null,
// //       flagStatus: "approved",
// //       flaggedAt: null,
// //       user: {
// //         id: "6826f55d59f1700a049b578c",
// //         username: "sam",
// //         email: "sam@gmail.com",
// //         avatar: null,
// //       },
// //       Review: [],
// //     },
// //     {
// //       id: "03",
// //       title: "Penthouse in Ascona",
// //       price: 1340000,
// //       address: "Via Muraccio 28",
// //       city: "Ascona",
// //       state: "Ticino",
// //       zip: "6612",
// //       latitude: "46.154000",
// //       longitude: "8.770000",
// //       neighborhood: "",
// //       type: "buy",
// //       property: "apartment",
// //       bedrooms: 4,
// //       bathrooms: 3,
// //       size: 9800,
// //       lotSize: null,
// //       yearBuilt: null,
// //       hoaFees: null,
// //       listingStatus: "",
// //       listingType: "",
// //       leaseLength: "",
// //       furnished: false,
// //       deposit: null,
// //       moveInDate: null,
// //       amenities: [],
// //       garage: false,
// //       basement: false,
// //       fireplace: false,
// //       pool: false,
// //       pet: "",
// //       utilities: "",
// //       income: "",
// //       school: "",
// //       bus: "",
// //       restaurant: "",
// //       images: [
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_10_hv9r8s.avif",
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_6_wl4bw8.jpg",
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_9_nkgbad.jpg",
// //       ],
// //       description:
// //         "<p>Spacious penthouse with stunning lake views and private rooftop access.</p>",
// //       createdAt: "2025-06-01T18:19:57.258Z",
// //       updatedAt: "2025-06-01T18:24:26.951Z",
// //       userId: "6826f55d59f1700a049b578c",
// //       userName: "sam",
// //       userAvatar: null,
// //       userEmail: "sam@gmail.com",
// //       status: "approved",
// //       flagged: false,
// //       aiFlagged: false,
// //       reportedBy: [],
// //       flagReason: null,
// //       flagStatus: "approved",
// //       flaggedAt: null,
// //       user: {
// //         id: "6826f55d59f1700a049b578c",
// //         username: "sam",
// //         email: "sam@gmail.com",
// //         avatar: null,
// //       },
// //       Review: [],
// //     },
// //     {
// //       id: "04",
// //       title: "Elegant Duplex in Bellinzona",
// //       price: 760000,
// //       address: "Via Città Vecchia 10",
// //       city: "Bellinzona",
// //       state: "Ticino",
// //       zip: "6500",
// //       latitude: "46.195000",
// //       longitude: "9.030000",
// //       neighborhood: "",
// //       type: "rent",
// //       property: "apartment",
// //       bedrooms: 3,
// //       bathrooms: 2,
// //       size: 8100,
// //       lotSize: null,
// //       yearBuilt: null,
// //       hoaFees: null,
// //       listingStatus: "",
// //       listingType: "",
// //       leaseLength: "",
// //       furnished: false,
// //       deposit: null,
// //       moveInDate: null,
// //       amenities: [],
// //       garage: false,
// //       basement: false,
// //       fireplace: false,
// //       pool: false,
// //       pet: "",
// //       utilities: "",
// //       income: "",
// //       school: "",
// //       bus: "",
// //       restaurant: "",
// //       images: [
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_10_hv9r8s.avif",
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_6_wl4bw8.jpg",
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_9_nkgbad.jpg",
// //       ],
// //       description:
// //         "<p>Charming duplex apartment in the heart of Bellinzona’s old town.</p>",
// //       createdAt: "2025-06-01T18:19:57.258Z",
// //       updatedAt: "2025-06-01T18:24:26.951Z",
// //       userId: "6826f55d59f1700a049b578c",
// //       userName: "sam",
// //       userAvatar: null,
// //       userEmail: "sam@gmail.com",
// //       status: "approved",
// //       flagged: false,
// //       aiFlagged: false,
// //       reportedBy: [],
// //       flagReason: null,
// //       flagStatus: "approved",
// //       flaggedAt: null,
// //       user: {
// //         id: "6826f55d59f1700a049b578c",
// //         username: "sam",
// //         email: "sam@gmail.com",
// //         avatar: null,
// //       },
// //       Review: [],
// //     },
// //     {
// //       id: "05",
// //       title: "Charming Garden Flat in Mendrisio",
// //       price: 695000,
// //       address: "Via Borromini 7",
// //       city: "Mendrisio",
// //       state: "Ticino",
// //       zip: "6850",
// //       latitude: "45.870000",
// //       longitude: "8.980000",
// //       neighborhood: "",
// //       type: "buy",
// //       property: "apartment",
// //       bedrooms: 3,
// //       bathrooms: 2,
// //       size: 7200,
// //       lotSize: null,
// //       yearBuilt: null,
// //       hoaFees: null,
// //       listingStatus: "",
// //       listingType: "",
// //       leaseLength: "",
// //       furnished: false,
// //       deposit: null,
// //       moveInDate: null,
// //       amenities: [],
// //       garage: false,
// //       basement: false,
// //       fireplace: false,
// //       pool: false,
// //       pet: "",
// //       utilities: "",
// //       income: "",
// //       school: "",
// //       bus: "",
// //       restaurant: "",
// //       images: [
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_10_hv9r8s.avif",
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_6_wl4bw8.jpg",
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_9_nkgbad.jpg",
// //       ],
// //       description:
// //         "<p>Peaceful garden flat with large patio and mountain views.</p>",
// //       createdAt: "2025-06-01T18:19:57.258Z",
// //       updatedAt: "2025-06-01T18:24:26.951Z",
// //       userId: "6826f55d59f1700a049b578c",
// //       userName: "sam",
// //       userAvatar: null,
// //       userEmail: "sam@gmail.com",
// //       status: "approved",
// //       flagged: false,
// //       aiFlagged: false,
// //       reportedBy: [],
// //       flagReason: null,
// //       flagStatus: "approved",
// //       flaggedAt: null,
// //       user: {
// //         id: "6826f55d59f1700a049b578c",
// //         username: "sam",
// //         email: "sam@gmail.com",
// //         avatar: null,
// //       },
// //       Review: [],
// //     },
// //     {
// //       id: "06",
// //       title: "Riverside Apartment in Biasca",
// //       price: 450000,
// //       address: "Via Lucomagno 31",
// //       city: "Biasca",
// //       state: "Ticino",
// //       zip: "6710",
// //       latitude: "46.360000",
// //       longitude: "8.968000",
// //       neighborhood: "",
// //       type: "rent",
// //       property: "apartment",
// //       bedrooms: 2,
// //       bathrooms: 1,
// //       size: 5800,
// //       lotSize: null,
// //       yearBuilt: null,
// //       hoaFees: null,
// //       listingStatus: "",
// //       listingType: "",
// //       leaseLength: "",
// //       furnished: false,
// //       deposit: null,
// //       moveInDate: null,
// //       amenities: [],
// //       garage: false,
// //       basement: false,
// //       fireplace: false,
// //       pool: false,
// //       pet: "",
// //       utilities: "",
// //       income: "",
// //       school: "",
// //       bus: "",
// //       restaurant: "",
// //       images: [
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_10_hv9r8s.avif",
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_6_wl4bw8.jpg",
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_9_nkgbad.jpg",
// //       ],
// //       description:
// //         "<p>Affordable riverside living in the peaceful town of Biasca.</p>",
// //       createdAt: "2025-06-01T18:19:57.258Z",
// //       updatedAt: "2025-06-01T18:24:26.951Z",
// //       userId: "6826f55d59f1700a049b578c",
// //       userName: "sam",
// //       userAvatar: null,
// //       userEmail: "sam@gmail.com",
// //       status: "approved",
// //       flagged: false,
// //       aiFlagged: false,
// //       reportedBy: [],
// //       flagReason: null,
// //       flagStatus: "approved",
// //       flaggedAt: null,
// //       user: {
// //         id: "6826f55d59f1700a049b578c",
// //         username: "sam",
// //         email: "sam@gmail.com",
// //         avatar: null,
// //       },
// //       Review: [],
// //     },
// //     {
// //       id: "07",
// //       title: "Stylish Apartment in Chiasso",
// //       price: 510000,
// //       address: "Corso San Gottardo 25",
// //       city: "Chiasso",
// //       state: "Ticino",
// //       zip: "6830",
// //       latitude: "45.832000",
// //       longitude: "9.030000",
// //       neighborhood: "",
// //       type: "buy",
// //       property: "apartment",
// //       bedrooms: 2,
// //       bathrooms: 2,
// //       size: 6000,
// //       lotSize: null,
// //       yearBuilt: null,
// //       hoaFees: null,
// //       listingStatus: "",
// //       listingType: "",
// //       leaseLength: "",
// //       furnished: false,
// //       deposit: null,
// //       moveInDate: null,
// //       amenities: [],
// //       garage: false,
// //       basement: false,
// //       fireplace: false,
// //       pool: false,
// //       pet: "",
// //       utilities: "",
// //       income: "",
// //       school: "",
// //       bus: "",
// //       restaurant: "",
// //       images: [
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_10_hv9r8s.avif",
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_6_wl4bw8.jpg",
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_9_nkgbad.jpg",
// //       ],
// //       description:
// //         "<p>Modern apartment just minutes from the Italian border.</p>",
// //       createdAt: "2025-06-01T18:19:57.258Z",
// //       updatedAt: "2025-06-01T18:24:26.951Z",
// //       userId: "6826f55d59f1700a049b578c",
// //       userName: "sam",
// //       userAvatar: null,
// //       userEmail: "sam@gmail.com",
// //       status: "approved",
// //       flagged: false,
// //       aiFlagged: false,
// //       reportedBy: [],
// //       flagReason: null,
// //       flagStatus: "approved",
// //       flaggedAt: null,
// //       user: {
// //         id: "6826f55d59f1700a049b578c",
// //         username: "sam",
// //         email: "sam@gmail.com",
// //         avatar: null,
// //       },
// //       Review: [],
// //     },
// //     {
// //       id: "08",
// //       title: "Historic Estate on Lake Maggiore",
// //       price: 985650,
// //       address: "Strada Regina 45",
// //       city: "Brissago",
// //       state: "Ticino",
// //       zip: "6614",
// //       latitude: "46.117000",
// //       longitude: "8.708000",
// //       neighborhood: "",
// //       type: "buy",
// //       property: "apartment",
// //       bedrooms: 5,
// //       bathrooms: 4,
// //       size: 12000,
// //       lotSize: null,
// //       yearBuilt: null,
// //       hoaFees: null,
// //       listingStatus: "",
// //       listingType: "",
// //       leaseLength: "",
// //       furnished: false,
// //       deposit: null,
// //       moveInDate: null,
// //       amenities: [],
// //       garage: false,
// //       basement: false,
// //       fireplace: false,
// //       pool: false,
// //       pet: "",
// //       utilities: "",
// //       income: "",
// //       school: "",
// //       bus: "",
// //       restaurant: "",
// //       images: [
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_10_hv9r8s.avif",
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_6_wl4bw8.jpg",
// //         "https://res.cloudinary.com/johuruljoy/image/upload/v1748801981/posts/real_estate_house_9_nkgbad.jpg",
// //       ],
// //       description:
// //         "<p>Private estate with 2-acre park, multiple residences, and historic charm.</p>",
// //       createdAt: "2025-06-01T18:19:57.258Z",
// //       updatedAt: "2025-06-01T18:24:26.951Z",
// //       userId: "6826f55d59f1700a049b578c",
// //       userName: "sam",
// //       userAvatar: null,
// //       userEmail: "sam@gmail.com",
// //       status: "approved",
// //       flagged: false,
// //       aiFlagged: false,
// //       reportedBy: [],
// //       flagReason: null,
// //       flagStatus: "approved",
// //       flaggedAt: null,
// //       user: {
// //         id: "6826f55d59f1700a049b578c",
// //         username: "sam",
// //         email: "sam@gmail.com",
// //         avatar: null,
// //       },
// //       Review: [],
// //     },
// //   ];

// //   // useEffect(() => {
// //   //   const fetchProperties = async () => {
// //   //     setLoading(true);
// //   //     try {
// //   //       // Simulate filter processing (optional)
// //   //       let filtered = staticProperties.filter((p) => p.type === "buy");

// //   //       if (filters.query) {
// //   //         const q = filters.query.toLowerCase();
// //   //         filtered = filtered.filter(
// //   //           (p) =>
// //   //             p.title.toLowerCase().includes(q) ||
// //   //             p.city.toLowerCase().includes(q) ||
// //   //             p.address.toLowerCase().includes(q)
// //   //         );
// //   //       }

// //   //       setProperties(filtered);
// //   //     } catch (err) {
// //   //       console.error("Error loading static properties:", err);
// //   //       setProperties([]);
// //   //     } finally {
// //   //       setLoading(false);
// //   //     }
// //   //   };
// //   //   fetchProperties();
// //   // }, [filters]);

// //   // Fetch properties
// //   useEffect(() => {
// //     const fetchProperties = async () => {
// //       setLoading(true);
// //       try {
// //         const params = new URLSearchParams();
// //         params.append("status", "approved");
// //         params.append("type", "rent"); // Always use 'rent'

// //         // Ensure amenities is always an array if present
// //         const filtersToSend = { ...filters };
// //         if (
// //           filtersToSend.amenities &&
// //           !Array.isArray(filtersToSend.amenities)
// //         ) {
// //           filtersToSend.amenities = [filtersToSend.amenities];
// //         }
// //         Object.entries(filtersToSend).forEach(([key, value]) => {
// //           if (
// //             value !== "" &&
// //             value !== undefined &&
// //             value !== null &&
// //             key !== "type" &&
// //             key !== "status"
// //           ) {
// //             // If value is array, append each value
// //             if (Array.isArray(value)) {
// //               value.forEach((v) => params.append(key, v));
// //             } else {
// //               params.append(key, value);
// //             }
// //           }
// //         });

// //         const res = await apiRequest.get(
// //           `/property/search?${params.toString()}`
// //         );
// //         setProperties(res.data.data || []);
// //       } catch (err) {
// //         console.error("Rent page - Error:", err);
// //         setProperties([]);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     fetchProperties();
// //   }, [filters]);

// //   // Override the filter change handler to maintain 'rent' type
// //   const handleFilterChange = (update) => {
// //     setFilters((prev) => {
// //       const next = typeof update === "function" ? update(prev) : update;
// //       return {
// //         ...prev,
// //         ...next,
// //         type: "buy",
// //         status: "for-buy",
// //       };
// //     });
// //   };

// //   // Handlers
// //   const handleSearch = () => {
// //     // Triggers useEffect by updating filters
// //     setFilters({ ...filters });
// //   };

// //   const handleSaveSearch = () => {
// //     // Implement save search logic if needed
// //     alert("Search saved!");
// //   };

// //   // Center map on first property, or default
// //   const mapCenter = properties.length
// //     ? [
// //         parseFloat(properties[0].latitude) || DEFAULT_CENTER[0],
// //         parseFloat(properties[0].longitude) || DEFAULT_CENTER[1],
// //       ]
// //     : DEFAULT_CENTER;

// //   return (
// //     <div className="bg-gray-50 min-h-screen">
// //       {/* Search Bar */}
// //       <BuySearchBar
// //         filters={filters}
// //         setFilters={handleFilterChange}
// //         onSearch={handleSearch}
// //         onSaveSearch={handleSaveSearch}
// //         onOpenFilters={() => setShowFilters(true)}
// //       />
// //       {showFilters && (
// //         <RentFiltersPanel
// //           filters={filters}
// //           setFilters={setFilters}
// //           onClose={() => setShowFilters(false)}
// //         />
// //       )}

// //       {/* Main Content: Map + Property List */}
// //       <div className="flex h-[calc(100vh-80px)]">
// //         {/* Map Section */}
// //         <div className="w-1/2 h-full sticky top-[80px] relative">
// //           <GoogleMapComponent
// //             properties={properties}
// //             showLayers={showLayers}
// //             setShowLayers={setShowLayers}
// //             // You can add onAreaSelect, onPolygonChange, searchAsMove, setSearchAsMove, onMapBoundsChange if needed
// //           />
// //         </div>
// //         {/* Property List Section */}
// //         <div className="w-1/2 h-full overflow-y-auto bg-white border-l border-gray-200">
// //           <div className="p-4">
// //             <h2 className="text-xl font-bold mb-4">
// //               Real Estate & Homes For Sale
// //             </h2>
// //             {loading ? (
// //               <div className="text-center text-gray-500 py-8">Loading...</div>
// //             ) : properties.length === 0 ? (
// //               <div className="text-center text-gray-500 py-8">
// //                 No properties found.
// //               </div>
// //             ) : (
// //               <div className="grid grid-cols-2 gap-4">
// //                 {properties.map((property) => (
// //                   <Link key={property.id} to={`/property/${property.id}`}>
// //                     <PropertyCard property={property} />
// //                   </Link>
// //                 ))}
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Buy;
// import { useState, useEffect } from "react";
// // import { AuthContext } from "../../context/AuthContext";
// import { apiRequest } from "../../lib/apiRequest";

// import PropertyCard from "../../components/PropertyCard";
// import { Link, useSearchParams } from "react-router-dom";
// import GoogleMapComponent from "../../components/map/GoogleMapComponent";
// import PropertySearchBar from "../../components/PropertySearchBar";
// import PropertyFiltersPanel from "../../components/PropertyFiltersPanel";

// const DEFAULT_CENTER = [23.8103, 90.4125]; // Dhaka, Bangladesh

// const Buy = () => {
//   const [searchParams] = useSearchParams();
//   const searchValue = searchParams.get("search");

//   const [properties, setProperties] = useState([]);
//   const [filters, setFilters] = useState({
//     type: "buy",
//     search: searchValue || "",
//     city: "",
//     state: "",
//     zip: "",
//     property: "",
//     minPrice: "",
//     maxPrice: "",
//     bedrooms: "",
//     furnished: false,
//     garage: false,
//     pool: false,
//     listingType: "",
//     listingStatus: "",
//     amenities: [],
//   });
//   const [loading, setLoading] = useState(false);
//   const [showFilters, setShowFilters] = useState(false);
//   const [showLayers, setShowLayers] = useState({
//     schoolZones: false,
//     priceHeatmap: false,
//     crimeHeatmap: false,
//   });

//   // Fetch properties
//   useEffect(() => {
//     const fetchProperties = async () => {
//       setLoading(true);
//       try {
//         const params = new URLSearchParams();

//         // Only add non-empty filters
//         const filtersToSend = { ...filters };
//         if (
//           filtersToSend.amenities &&
//           !Array.isArray(filtersToSend.amenities)
//         ) {
//           filtersToSend.amenities = [filtersToSend.amenities];
//         }

//         Object.entries(filtersToSend).forEach(([key, value]) => {
//           if (
//             value !== "" &&
//             value !== undefined &&
//             value !== null &&
//             value !== false &&
//             !(Array.isArray(value) && value.length === 0)
//           ) {
//             if (Array.isArray(value)) {
//               value.forEach((v) => params.append(key, v));
//             } else {
//               params.append(key, value);
//             }
//           }
//         });

//         // Use /property if no filters are applied
//         const endpoint = params.toString()
//           ? `/property?${params.toString()}`
//           : "/property";

//         const res = await apiRequest.get(endpoint);
//         const validProperties = res.data.data.map((p) => ({
//           ...p,
//           latitude: p.latitude || DEFAULT_CENTER[0],
//           longitude: p.longitude || DEFAULT_CENTER[1],
//         }));
//         setProperties(validProperties);
//       } catch (err) {
//         console.error("Rent page - Error:", err);
//         setProperties([]);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchProperties();
//   }, [filters]);

//   // Filter change handler
//   const handleFilterChange = (update) => {
//     setFilters((prev) => ({
//       ...prev,
//       ...(typeof update === "function" ? update(prev) : update),
//       type: "buy",
//     }));
//   };

//   // Search handler
//   const handleSearch = () => {
//     setFilters({ ...filters });
//   };

//   // Save search handler
//   const handleSaveSearch = () => {
//     alert("Search saved!");
//   };

//   // Reset filters handler
//   const resetFilters = () => {
//     setFilters({
//       type: "buy",
//       search: "",
//       city: "",
//       state: "",
//       zip: "",
//       property: "",
//       minPrice: "",
//       maxPrice: "",
//       bedrooms: "",
//       furnished: false,
//       garage: false,
//       pool: false,
//       listingType: "",
//       listingStatus: "",
//       amenities: [],
//     });
//   };

//   // Map center
//   const mapCenter = properties.length
//     ? [
//         parseFloat(properties[0].latitude) || DEFAULT_CENTER[0],
//         parseFloat(properties[0].longitude) || DEFAULT_CENTER[1],
//       ]
//     : DEFAULT_CENTER;

//   return (
//     <div className="bg-gray-50 min-h-screen">
//       <PropertySearchBar
//         filters={filters}
//         setFilters={handleFilterChange}
//         onSearch={handleSearch}
//         onSaveSearch={handleSaveSearch}
//         onOpenFilters={() => setShowFilters(true)}
//         onResetFilters={resetFilters}
//       />
//       {showFilters && (
//         <PropertyFiltersPanel
//           filters={filters}
//           setFilters={setFilters}
//           onClose={() => setShowFilters(false)}
//         />
//       )}
//       <div className="flex h-[calc(100vh-80px)]">
//         <div className="w-1/2 h-full sticky top-[80px] ">
//           <GoogleMapComponent
//             properties={properties}
//             showLayers={showLayers}
//             setShowLayers={setShowLayers}
//             center={mapCenter}
//           />
//         </div>
//         <div className="w-1/2 h-full overflow-y-auto bg-white border-l border-gray-200">
//           <div className="p-4">
//             <h2 className="text-xl font-bold mb-4">Homes For Buy</h2>
//             {loading ? (
//               <div className="text-center text-gray-500 py-8">Loading...</div>
//             ) : properties.length === 0 ? (
//               <div className="text-center text-gray-500 py-8">
//                 No properties found.
//               </div>
//             ) : (
//               <div className="grid grid-cols-2 gap-4">
//                 {properties.map((property) => (
//                   <Link key={property.id} to={`/property/${property.slug}`}>
//                     <PropertyCard property={property} />
//                   </Link>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Buy;
import { useState, useEffect } from "react";
import { apiRequest } from "../../lib/apiRequest";
import PropertyCard from "../../components/PropertyCard";
import { Link, useSearchParams } from "react-router-dom";
import GoogleMapComponent from "../../components/map/GoogleMapComponent";
import PropertySearchBar from "../../components/PropertySearchBar";
import PropertyFiltersPanel from "../../components/PropertyFiltersPanel";

const DEFAULT_CENTER = [23.8103, 90.4125]; // Dhaka, Bangladesh

const Buy = () => {
  const [searchParams] = useSearchParams();
  const searchValue = searchParams.get("search");

  const [properties, setProperties] = useState([]);
  const [filters, setFilters] = useState({
    type: "buy",
    search: searchValue || "",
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
  });
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showLayers, setShowLayers] = useState({
    schoolZones: false,
    priceHeatmap: false,
    crimeHeatmap: false,
  });
  const [showMap, setShowMap] = useState(false); // Toggle map on mobile

  // Fetch properties
  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();

        // Only add non-empty filters
        const filtersToSend = { ...filters };
        if (
          filtersToSend.amenities &&
          !Array.isArray(filtersToSend.amenities)
        ) {
          filtersToSend.amenities = [filtersToSend.amenities];
        }

        Object.entries(filtersToSend).forEach(([key, value]) => {
          if (
            value !== "" &&
            value !== undefined &&
            value !== null &&
            value !== false &&
            !(Array.isArray(value) && value.length === 0)
          ) {
            if (Array.isArray(value)) {
              value.forEach((v) => params.append(key, v));
            } else {
              params.append(key, value);
            }
          }
        });

        // Use /property if no filters are applied
        const endpoint = params.toString()
          ? `/property?${params.toString()}`
          : "/property";

        const res = await apiRequest.get(endpoint);
        const validProperties = res.data.data.map((p) => ({
          ...p,
          latitude: p.latitude || DEFAULT_CENTER[0],
          longitude: p.longitude || DEFAULT_CENTER[1],
        }));
        setProperties(validProperties);
      } catch (err) {
        console.error("Buy page - Error:", err);
        setProperties([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, [filters]);

  // Filter change handler
  const handleFilterChange = (update) => {
    setFilters((prev) => ({
      ...prev,
      ...(typeof update === "function" ? update(prev) : update),
      type: "buy",
    }));
  };

  // Search handler
  const handleSearch = () => {
    setFilters({ ...filters });
  };

  // Save search handler
  const handleSaveSearch = () => {
    alert("Search saved!");
  };

  // Reset filters handler
  const resetFilters = () => {
    setFilters({
      type: "buy",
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
    });
  };

  // Map center
  const mapCenter = properties.length
    ? [
        parseFloat(properties[0].latitude) || DEFAULT_CENTER[0],
        parseFloat(properties[0].longitude) || DEFAULT_CENTER[1],
      ]
    : DEFAULT_CENTER;

  // Skeleton Loader Component
  const SkeletonCard = () => (
    <div className="animate-pulse bg-white rounded-lg shadow-md overflow-hidden">
      <div className="h-48 bg-gray-200"></div>
      <div className="p-4">
        <div className="h-5 bg-gray-200 rounded w-3/4 mb-3"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-1/4"></div>
      </div>
    </div>
  );

  return (
    <div className="bg-white min-h-screen flex flex-col font-inter">
      {/* Search Bar */}
      <div className="sticky top-0 z-20 bg-white p-4 sm:p-6 border-b border-gray-200 shadow-sm">
        <PropertySearchBar
          filters={filters}
          setFilters={handleFilterChange}
          onSearch={handleSearch}
          onSaveSearch={handleSaveSearch}
          onOpenFilters={() => setShowFilters(true)}
          onResetFilters={resetFilters}
        />
      </div>
      {/* Filters Panel */}
      {showFilters && (
        <div className="fixed inset-0 z-30 bg-black/50 flex items-center justify-center p-4 sm:p-6 transition-opacity duration-500">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[85vh] overflow-y-auto p-6 sm:p-8">
            <PropertyFiltersPanel
              filters={filters}
              setFilters={setFilters}
              onClose={() => setShowFilters(false)}
              type="buy"
            />
          </div>
        </div>
      )}
      {/* Mobile Map Toggle */}
      <div className="lg:hidden p-4 bg-white border-b border-gray-200 sticky top-[80px] z-10">
        <div className="flex justify-between items-center">
          <h2 className="text-lg sm:text-xl font-semibold text-blue-600">
            {showMap ? "Map View" : "List View"}
          </h2>
          <button
            className="px-4 py-2 rounded-md bg-blue-600 text-white font-medium text-sm sm:text-base hover:bg-blue-700 transition-colors duration-300"
            onClick={() => setShowMap(!showMap)}
          >
            {showMap ? "Show List" : "Show Map"}
          </button>
        </div>
      </div>
      {/* Main Content */}
      <div className="flex flex-col lg:flex-row flex-1">
        {/* Map Section */}
        <div
          className={`${
            showMap ? "block" : "hidden"
          } lg:block w-full lg:w-1/2 h-[50vh]  lg:h-[calc(100vh-110px)] transition-opacity duration-500`}
        >
          <GoogleMapComponent
            properties={properties}
            showLayers={showLayers}
            setShowLayers={setShowLayers}
            center={mapCenter}
          />
        </div>
        {/* Property List Section */}
        <div className="w-full lg:w-1/2 flex-1 bg-gray-50">
          <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 tracking-tight">
              Luxury Homes For Sale
            </h2>
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                {[...Array(6)].map((_, index) => (
                  <SkeletonCard key={index} />
                ))}
              </div>
            ) : properties.length === 0 ? (
              <div className="text-center text-gray-600 py-12 text-lg sm:text-xl">
                No properties found. Try adjusting your filters.
              </div>
            ) : (
              <div className="grid grid-cols also this grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                {properties.map((property) => (
                  <Link
                    key={property.id}
                    to={`/property/${property.slug}`}
                    className="group transform hover:-translate-y-1 transition-transform duration-300"
                  >
                    <PropertyCard property={property} />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Buy;
