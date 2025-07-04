// // import { useState, useContext, useEffect } from "react";
// // import { Link, useNavigate, useParams } from "react-router-dom";
// // import DOMPurify from "dompurify";
// // import { AuthContext } from "../../context/AuthContext";
// // import { apiRequest } from "../../lib/apiRequest";
// // import Slider from "../../components/slider/Slider";
// // import Map from "../../components/map/Map";
// // import { toast } from "react-hot-toast";
// // import { Button, Modal, Form, Input } from "antd";
// // import PropertyCard from "../../components/PropertyCard";
// // import useSiteConfiguration from "../../shared/hooks/useSiteConfiguration";
// // import useSocialNetwork from "../../shared/hooks/useSocialNetwork";
// // import { UserCircleIcon } from "lucide-react";
// // const { TextArea } = Input;

// // function SinglePageDetails() {
// //   const { slug } = useParams();
// //   const [post, setPost] = useState(null);
// //   const [relevantPost, setRelevantPost] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);
// //   const [isSaved, setIsSaved] = useState(false);
// //   const [bookmarkLoading, setBookmarkLoading] = useState(false);
// //   const { currentUser } = useContext(AuthContext);
// //   const navigate = useNavigate();
// //   const [selectedImage, setSelectedImage] = useState(0);
// //   const { config } = useSiteConfiguration();
// //   const { socialLinks } = useSocialNetwork();

// //   // Modal states
// //   const [isTourModalOpen, setIsTourModalOpen] = useState(false);
// //   const [isContactModalOpen, setIsContactModalOpen] = useState(false);
// //   const [tourStep, setTourStep] = useState(1);
// //   const [form] = Form.useForm();

// //   // Form states
// //   const [tourForm, setTourForm] = useState({
// //     name: "",
// //     phone: "",
// //     message: "tour this property",
// //     selectedTimes: [
// //       { date: "", time: "" },
// //       { date: "", time: "" },
// //       { date: "", time: "" },
// //     ],
// //   });

// //   const [contactForm, setContactForm] = useState({
// //     name: "",
// //     phone: "",
// //     message: "I am interested in this property",
// //   });

// //   useEffect(() => {
// //     const trackPropertyView = async () => {
// //       if (!post?.id || currentUser?.id) return;

// //       try {
// //         await apiRequest.post("/property/track-view", {
// //           propertyId: post?.id,
// //           userId: currentUser?.id || null,
// //         });
// //       } catch (error) {
// //         console.error("Failed to track property view", error);
// //       }
// //     };

// //     trackPropertyView();
// //   }, [post?.id, currentUser?.id]);

// //   useEffect(() => {
// //     const fetchProperty = async () => {
// //       try {
// //         setLoading(true);
// //         const response = await apiRequest.get(`/property-details/${slug}`);
// //         if (response.data && response.data.success) {
// //           setPost({
// //             ...response.data.data.property,
// //             user: {
// //               username: response.data.data.userName || "Property Agent",
// //               avatar:
// //                 response.data.data.userAvatar ||
// //                 "https://via.placeholder.com/40",
// //               email: response.data.data.userEmail || "",
// //             },
// //             post: {
// //               utilities: response.data.data.utilities,
// //               pet: response.data.data.pet,
// //               income: response.data.data.income,
// //               school: response.data.data.school,
// //               bus: response.data.data.bus,
// //               restaurant: response.data.data.restaurant,
// //             },
// //             isSaved: false,
// //           });
// //           setRelevantPost(response.data.data.relevantProperties);

// //           console.log(relevantPost);
// //           const bookmarks = JSON.parse(
// //             localStorage.getItem("bookmarks") || "[]"
// //           );
// //           setIsSaved(bookmarks.includes(response.data.data.id));
// //         } else {
// //           setError("Property not found");
// //         }
// //       } catch (err) {
// //         console.error("Error fetching property:", err);
// //         setError("Failed to load property details");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     if (slug) {
// //       fetchProperty();
// //     } else {
// //       setError("Invalid property ID");
// //       setLoading(false);
// //     }
// //   }, [slug]);

// //   const handleSave = async (e) => {
// //     e.preventDefault();

// //     if (!currentUser?.id) {
// //       toast.error("Please login or sign up");
// //       return;
// //     }

// //     if (!post?.id) {
// //       toast.error("Invalid property");
// //       return;
// //     }

// //     setBookmarkLoading(true);
// //     try {
// //       const payload = { userId: currentUser.id, propertyId: post.id };
// //       let response;
// //       const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");

// //       if (!isSaved) {
// //         response = await apiRequest.post("/property/bookmark", payload);
// //         if (response.data.success) {
// //           localStorage.setItem(
// //             "bookmarks",
// //             JSON.stringify([...bookmarks, post.id])
// //           );
// //           setIsSaved(true);
// //           toast.success("Property saved!");
// //         } else {
// //           throw new Error("Failed to add bookmark");
// //         }
// //       } else {
// //         response = await apiRequest.put("/property/bookmark", payload);
// //         if (response.data.success) {
// //           localStorage.setItem(
// //             "bookmarks",
// //             JSON.stringify(
// //               bookmarks.filter((bookmarkId) => bookmarkId !== post.id)
// //             )
// //           );
// //           setIsSaved(false);
// //           toast.success("Property removed from saved!");
// //         } else {
// //           throw new Error("Failed to remove bookmark");
// //         }
// //       }
// //     } catch (err) {
// //       console.error("Error handling bookmark:", err);
// //       toast.error(`Failed to ${isSaved ? "remove" : "add"} bookmark`);
// //     } finally {
// //       setBookmarkLoading(false);
// //     }
// //   };

// //   const handleContactSubmit = async (e) => {
// //     e.preventDefault();
// //     if (!currentUser) {
// //       navigate("/login");
// //       return;
// //     }

// //     const formData = new FormData(e.target);
// //     try {
// //       const payload = {
// //         name: formData.get("name"),
// //         phone: formData.get("phone"),
// //         message: formData.get("message"),
// //         propertyId: post.id,
// //       };

// //       console.log("Sending contact payload:", JSON.stringify(payload, null, 2));

// //       const response = await apiRequest.post(
// //         "/property/contact-user",
// //         payload,
// //         {
// //           headers: {
// //             "Content-Type": "application/json",
// //           },
// //         }
// //       );

// //       console.log("Contact response:", response.data);

// //       toast.success("Message sent successfully!");
// //       e.target.reset();
// //     } catch (err) {
// //       console.error("Error sending message:", err);
// //       console.error("Error response:", err.response?.data);
// //       toast.error("Failed to send message");
// //     }
// //   };

// //   const handleTourSubmit = async () => {
// //     if (tourStep === 1) {
// //       const validTimes = tourForm.selectedTimes.filter(
// //         (time) => time.date && time.time
// //       );
// //       if (validTimes.length === 0) {
// //         toast.error("Please select at least one tour time");
// //         return;
// //       }
// //       setTourStep(2);
// //       return;
// //     }

// //     if (!tourForm.name || !tourForm.phone) {
// //       toast.error("Please fill in all required fields");
// //       return;
// //     }

// //     try {
// //       const validTimes = tourForm.selectedTimes.filter(
// //         (time) => time.date && time.time
// //       );

// //       const payload = {
// //         name: tourForm.name.trim(),
// //         phone: tourForm.phone.trim(),
// //         message: tourForm.message.trim(),
// //         tourTimes: validTimes,
// //         propertyId: post.id,
// //       };

// //       console.log(
// //         "Sending tour request payload:",
// //         JSON.stringify(payload, null, 2)
// //       );

// //       const response = await apiRequest.post(
// //         "/property/tour-request",
// //         payload,
// //         {
// //           headers: {
// //             "Content-Type": "application/json",
// //           },
// //         }
// //       );

// //       console.log("Tour request response:", response.data);

// //       toast.success("Tour request submitted successfully!");
// //       setIsTourModalOpen(false);
// //       setTourStep(1);
// //       setTourForm({
// //         name: "",
// //         phone: "",
// //         message: "tour this property",
// //         selectedTimes: [
// //           { date: "", time: "" },
// //           { date: "", time: "" },
// //           { date: "", time: "" },
// //           { date: "", time: "" },
// //         ],
// //       });
// //     } catch (err) {
// //       console.error("Error submitting tour request:", err);
// //       console.error("Error response:", err.response?.data);
// //       toast.error("Failed to submit tour request");
// //     }
// //   };

// //   const handleModalContactSubmit = async () => {
// //     if (!contactForm.name || !contactForm.phone) {
// //       toast.error("Please fill in all required fields");
// //       return;
// //     }

// //     try {
// //       const payload = {
// //         name: contactForm.name,
// //         phone: contactForm.phone,
// //         message: contactForm.message,
// //         propertyId: post.id,
// //       };

// //       await apiRequest.post("/property/contact-user", payload);
// //       toast.success("Message sent successfully!");
// //       setIsContactModalOpen(false);
// //       setContactForm({
// //         name: "",
// //         phone: "",
// //         message: "I am interested in this property",
// //       });
// //     } catch (err) {
// //       console.error("Error sending message:", err);
// //       toast.error("Failed to send message");
// //     }
// //   };

// //   const handleTimeSelection = (time) => {
// //     setTourForm((prev) => ({
// //       ...prev,
// //       selectedTimes: [time], // Only allow one selection
// //     }));
// //   };

// //   // Add these helper functions before the main component return
// //   const getNextDays = (count = 7) => {
// //     const days = [];
// //     const today = new Date();
// //     for (let i = 0; i < count; i++) {
// //       const date = new Date(today);
// //       date.setDate(today.getDate() + i);
// //       days.push({
// //         date: date.toISOString().split("T")[0],
// //         dayName: date
// //           .toLocaleDateString("en-US", { weekday: "short" })
// //           .toUpperCase(),
// //         dayNumber: date.getDate(),
// //         monthName: date.toLocaleDateString("en-US", { month: "short" }),
// //       });
// //     }
// //     return days;
// //   };

// //   const availableDays = getNextDays(7);

// //   const updateTourTime = (index, field, value) => {
// //     setTourForm((prev) => ({
// //       ...prev,
// //       selectedTimes: prev.selectedTimes.map((time, i) =>
// //         i === index ? { ...time, [field]: value } : time
// //       ),
// //     }));
// //   };

// //   if (loading) {
// //     return (
// //       <div className="min-h-screen flex items-center justify-center">
// //         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1677ff]"></div>
// //       </div>
// //     );
// //   }

// //   if (error || !post) {
// //     return (
// //       <div className="min-h-screen flex items-center justify-center">
// //         <div className="text-center">
// //           <h2 className="text-2xl font-bold text-gray-800 mb-2">Oops!</h2>
// //           <p className="text-gray-600">{error || "Property not found"}</p>
// //           <button
// //             onClick={() => navigate(-1)}
// //             className="mt-4 px-4 py-2 bg-[#1677ff] text-white rounded-md hover:bg-[#3d7a3e]"
// //           >
// //             Go Back
// //           </button>
// //         </div>
// //       </div>
// //     );
// //   }

// //   const propertyImages =
// //     Array.isArray(post.images) && post.images.length > 0
// //       ? post.images.map((img) => (typeof img === "string" ? img : img.url))
// //       : ["https://via.placeholder.com/800x500?text=No+Image+Available"];

// //   const allowedTimes = [
// //     "09:00 AM",
// //     "09:30 AM",
// //     "10:00 AM",
// //     "10:30 AM",
// //     "11:00 AM",
// //     "11:30 AM",
// //     "12:00 PM",
// //     "12:30 PM",
// //     "01:00 PM",
// //     "01:30 PM",
// //     "02:00 PM",
// //     "02:30 PM",
// //     "03:00 PM",
// //     "03:30 PM",
// //     "04:00 PM",
// //     "04:30 PM",
// //     "05:00 PM",
// //     "05:30 PM",
// //     "06:00 PM",
// //     "06:30 PM",
// //     "07:00 PM",
// //   ];

// //   return (
// //     <div className="min-h-screen bg-gray-50">
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// //         {/* Image Gallery Section */}
// //         <div className="flex flex-col lg:flex-row gap-4 mb-8">
// //           <div className="lg:w-2/3 relative">
// //             <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden bg-gray-200">
// //               <Slider images={propertyImages} />
// //             </div>
// //             <div className="absolute top-4 right-4 flex gap-2 z-10">
// //               <button
// //                 onClick={() =>
// //                   navigator.clipboard.writeText(window.location.href)
// //                 }
// //                 className="bg-white rounded-full p-2 shadow hover:bg-gray-100 transition-colors"
// //                 title="Copy Link"
// //               >
// //                 <svg
// //                   className="w-5 h-5 text-[#416577]"
// //                   fill="none"
// //                   stroke="currentColor"
// //                   strokeWidth={2}
// //                   viewBox="0 0 24 24"
// //                 >
// //                   <path d="M13.828 10.172a4 4 0 010 5.656l-3.535 3.535a4 4 0 01-5.657-5.657l1.414-1.414" />
// //                   <path d="M10.172 13.828a4 4 0 010-5.656l3.535-3.535a4 4 0 015.657 5.657l-1.414 1.414" />
// //                 </svg>
// //               </button>
// //               <a
// //                 href={`mailto:?subject=Check out this property&body=${window.location.href}`}
// //                 className="bg-white rounded-full p-2 shadow hover:bg-gray-100 transition-colors"
// //                 title="Share by Email"
// //               >
// //                 <svg
// //                   className="w-5 h-5 text-[#416577]"
// //                   fill="none"
// //                   stroke="currentColor"
// //                   strokeWidth={2}
// //                   viewBox="0 0 24 24"
// //                 >
// //                   <path d="M16 12H8m8 0a4 4 0 11-8 0 4 4 0 018 0zm0 0v4m0-4V8" />
// //                 </svg>
// //               </a>
// //               <a
// //                 href={socialLinks.facebookLink}
// //                 target="_blank"
// //                 rel="noopener noreferrer"
// //                 className="bg-white rounded-full p-2 shadow hover:bg-gray-100 transition-colors"
// //                 title="Share on Facebook"
// //               >
// //                 <svg
// //                   className="w-5 h-5 text-[#416577]"
// //                   fill="currentColor"
// //                   viewBox="0 0 24 24"
// //                 >
// //                   <path d="M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 5 3.657 9.127 8.438 9.877v-6.987h-2.54v-2.89h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.632.771-1.632 1.562v1.875h2.773l-.443 2.89h-2.33v6.987C18.343 21.127 22 17 22 12z" />
// //                 </svg>
// //               </a>
// //               <button
// //                 className="bg-white rounded-full p-2 shadow hover:bg-gray-100 transition-colors"
// //                 title="3D Tour (Coming Soon)"
// //               >
// //                 <span className="text-xs text-[#416577] font-bold">3D</span>
// //               </button>
// //               <button
// //                 className="bg-white rounded-full p-2 shadow hover:bg-gray-100 transition-colors"
// //                 title="Video Tour (Coming Soon)"
// //               >
// //                 <svg
// //                   className="w-5 h-5 text-[#416577]"
// //                   fill="none"
// //                   stroke="currentColor"
// //                   strokeWidth={2}
// //                   viewBox="0 0 24 24"
// //                 >
// //                   <path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M4 6h8a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z" />
// //                 </svg>
// //               </button>
// //               <button
// //                 className="bg-white rounded-full p-2 shadow hover:bg-gray-100 transition-colors"
// //                 title="View Map"
// //                 onClick={() =>
// //                   window.scrollTo({
// //                     top: document.body.scrollHeight,
// //                     behavior: "smooth",
// //                   })
// //                 }
// //               >
// //                 <svg
// //                   className="w-5 h-5 text-[#416577]"
// //                   fill="none"
// //                   stroke="currentColor"
// //                   strokeWidth={2}
// //                   viewBox="0 0 24 24"
// //                 >
// //                   <path d="M9 20l-5.447-2.724A2 2 0 013 15.382V5.618a2 2 0 011.553-1.894L9 2m6 18l5.447-2.724A2 2 0 0021 15.382V5.618a2 2 0 00-1.553-1.894L15 2m-6 0v18m6-18v18" />
// //                 </svg>
// //               </button>
// //             </div>
// //           </div>
// //           <div className="lg:w-1/3 flex flex-col gap-4">
// //             {propertyImages.slice(0, 3).map((image, index) => (
// //               <div
// //                 key={index}
// //                 onClick={() => setSelectedImage(index)}
// //                 className={`relative h-[120px] lg:h-[156px] rounded-lg overflow-hidden cursor-pointer transition-all ${
// //                   selectedImage === index
// //                     ? "ring-2 ring-[#1677ff]"
// //                     : "hover:opacity-90"
// //                 }`}
// //               >
// //                 <img
// //                   src={image || "https://via.placeholder.com/400x300"}
// //                   alt={`View ${index + 1}`}
// //                   className="w-full h-full object-cover"
// //                 />
// //               </div>
// //             ))}
// //           </div>
// //         </div>

// //         {/* Main Content */}
// //         <div className="flex flex-col lg:flex-row gap-8">
// //           {/* Left Column - Property Details */}
// //           <div className="lg:w-2/3">
// //             <div className="bg-white rounded-xl shadow-sm overflow-hidden">
// //               {/* Property Header */}
// //               <div className="p-6 border-b border-gray-100">
// //                 <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
// //                   <div className="flex-1">
// //                     <h1 className="text-2xl lg:text-3xl font-bold text-[#416577] mb-2">
// //                       {post.title}
// //                     </h1>
// //                     <div className="flex items-center text-gray-600 mb-3">
// //                       <svg
// //                         xmlns="http://www.w3.org/2000/svg"
// //                         className="h-5 w-5 mr-2 text-[#1677ff]"
// //                         fill="none"
// //                         viewBox="0 0 24 24"
// //                         stroke="currentColor"
// //                       >
// //                         <path
// //                           strokeLinecap="round"
// //                           strokeLinejoin="round"
// //                           strokeWidth={2}
// //                           d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
// //                         />
// //                         <path
// //                           strokeLinecap="round"
// //                           strokeLinejoin="round"
// //                           strokeWidth={2}
// //                           d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
// //                         />
// //                       </svg>
// //                       <span className="text-sm lg:text-base">
// //                         {post.address}, {post.city}, {post.state} {post.zip}
// //                       </span>
// //                     </div>
// //                     <div className="flex flex-wrap gap-4 text-sm text-gray-500">
// //                       <span>{post.bedrooms} beds</span>
// //                       <span>• {post.bathrooms} baths</span>
// //                       <span>• {post.size} sqft</span>
// //                       {post.mls && <span>• MLS#: {post.mls}</span>}
// //                     </div>
// //                   </div>
// //                   <div className="flex flex-col items-end gap-3">
// //                     <div className="text-2xl lg:text-3xl font-bold text-[#1677ff]">
// //                       ${post.price?.toLocaleString()}
// //                     </div>
// //                     <div className="flex flex-col sm:flex-row gap-2">
// //                       <button
// //                         onClick={() => setIsTourModalOpen(true)}
// //                         className="flex items-center justify-center px-4 py-2 bg-[#1677ff] text-white rounded-md hover:bg-[#3d7a3e] transition-colors"
// //                       >
// //                         <svg
// //                           xmlns="http://www.w3.org/2000/svg"
// //                           className="h-4 w-4 mr-2"
// //                           fill="none"
// //                           viewBox="0 0 24 24"
// //                           stroke="currentColor"
// //                         >
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth={2}
// //                             d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
// //                           />
// //                         </svg>
// //                         {post.type === "rent"
// //                           ? "Request a Tour"
// //                           : "Schedule Tour"}
// //                       </button>
// //                       {post.type === "buy" && (
// //                         <button
// //                           onClick={() => setIsContactModalOpen(true)}
// //                           className="flex items-center justify-center px-4 py-2 border border-[#1677ff] text-[#1677ff] rounded-md hover:bg-[#1677ff]/10 transition-colors"
// //                         >
// //                           Contact Agent
// //                         </button>
// //                       )}
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Price History */}
// //               <div className="p-6 border-b border-gray-100">
// //                 <h2 className="text-xl font-semibold text-[#416577] mb-4">
// //                   Price History & Estimate
// //                 </h2>
// //                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// //                   <div>
// //                     <div className="text-2xl font-bold text-[#c99133] mb-1">
// //                       ${post.price?.toLocaleString()}
// //                     </div>
// //                     <div className="text-gray-500 text-sm mb-2">
// //                       {config?.name} Estimate
// //                     </div>
// //                     <div className="text-xs text-gray-400">
// //                       Confidence: High
// //                     </div>
// //                   </div>
// //                   <div>
// //                     <div className="font-semibold text-gray-700 mb-2">
// //                       Price History
// //                     </div>
// //                     <ul className="text-sm text-gray-500 space-y-1">
// //                       <li>
// //                         Listed for ${post.price?.toLocaleString()} on{" "}
// //                         {new Date(post.createdAt).toLocaleDateString()}
// //                       </li>
// //                       <li>Previous sale: $850,000 (2021)</li>
// //                       <li>Price change: -$23,000 (2022)</li>
// //                     </ul>
// //                   </div>
// //                   <div>
// //                     <div className="font-semibold text-gray-700 mb-2">
// //                       Nearby Comps
// //                     </div>
// //                     <ul className="text-sm text-gray-500 space-y-1">
// //                       <li>123 Oak St: $1,020,000</li>
// //                       <li>456 Pine Ave: $1,080,000</li>
// //                     </ul>
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Monthly Cost Breakdown */}
// //               <div className="p-6 border-b border-gray-100">
// //                 <h2 className="text-xl font-semibold text-[#416577] mb-4">
// //                   Monthly Cost Breakdown
// //                 </h2>
// //                 <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
// //                   <div>
// //                     <label className="block text-xs text-gray-500 mb-1">
// //                       Principal & Interest
// //                     </label>
// //                     <div className="font-semibold">$2,500</div>
// //                   </div>
// //                   <div>
// //                     <label className="block text-xs text-gray-500 mb-1">
// //                       Property Taxes
// //                     </label>
// //                     <div className="font-semibold">$350</div>
// //                   </div>
// //                   <div>
// //                     <label className="block text-xs text-gray-500 mb-1">
// //                       Home Insurance
// //                     </label>
// //                     <div className="font-semibold">$120</div>
// //                   </div>
// //                   <div>
// //                     <label className="block text-xs text-gray-500 mb-1">
// //                       HOA Fees
// //                     </label>
// //                     <div className="font-semibold">${post.hoaFees || 0}</div>
// //                   </div>
// //                   <div>
// //                     <label className="block text-xs text-gray-500 mb-1">
// //                       PMI
// //                     </label>
// //                     <div className="font-semibold">$0</div>
// //                   </div>
// //                   <div>
// //                     <label className="block text-xs text-gray-500 mb-1">
// //                       Total Est. Payment
// //                     </label>
// //                     <div className="font-bold text-[#1677ff]">$2,970</div>
// //                   </div>
// //                 </div>
// //                 <div className="text-xs text-gray-400 mt-3">
// //                   Adjustable calculator coming soon.
// //                 </div>
// //               </div>

// //               {/* Description */}
// //               <div className="p-6 border-b border-gray-100">
// //                 <h2 className="text-xl font-semibold text-[#416577] mb-4">
// //                   Description
// //                 </h2>
// //                 <div
// //                   className="prose max-w-none text-gray-700"
// //                   dangerouslySetInnerHTML={{
// //                     __html: DOMPurify.sanitize(
// //                       post.description || "No description available"
// //                     ),
// //                   }}
// //                 />
// //               </div>

// //               {/* Location & Neighborhood */}
// //               <div className="p-6 border-b border-gray-100">
// //                 <h2 className="text-xl font-semibold text-[#416577] mb-4">
// //                   Location & Neighborhood
// //                 </h2>
// //                 <div
// //                   id="map"
// //                   className="h-64 lg:h-80 rounded-lg overflow-hidden mb-4 bg-gray-200 z-0 relative"
// //                 >
// //                   <Map items={[post]} />
// //                 </div>
// //                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// //                   <div className="bg-gray-50 rounded-lg p-4">
// //                     <div className="font-semibold text-gray-700 mb-1">
// //                       Nearby Listings
// //                     </div>
// //                     <div className="text-xs text-gray-400">Coming soon</div>
// //                   </div>
// //                   <div className="bg-gray-50 rounded-lg p-4">
// //                     <div className="font-semibold text-gray-700 mb-1">
// //                       Commute Times
// //                     </div>
// //                     <div className="text-xs text-gray-400">Coming soon</div>
// //                   </div>
// //                   <div className="bg-gray-50 rounded-lg p-4">
// //                     <div className="font-semibold text-gray-700 mb-1">
// //                       Crime Data
// //                     </div>
// //                     <div className="text-xs text-gray-400">Coming soon</div>
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Schools */}
// //               <div className="p-6 border-b border-gray-100">
// //                 <h2 className="text-xl font-semibold text-[#416577] mb-4">
// //                   Schools
// //                 </h2>
// //                 <div className="text-sm text-gray-700">
// //                   {post.post?.school || "School information coming soon."}
// //                 </div>
// //               </div>

// //               {/* Comparable Homes */}
// //               <div className="p-6 border-b border-gray-100">
// //                 <h2 className="text-xl font-semibold text-[#416577] mb-4">
// //                   Comparable Homes
// //                 </h2>
// //                 <div className="text-xs text-gray-400">
// //                   Auto-generated comps coming soon.
// //                 </div>
// //               </div>

// //               {/* Market Trends */}
// //               <div className="p-6">
// //                 <h2 className="text-xl font-semibold text-[#416577] mb-4">
// //                   Market Trends
// //                 </h2>
// //                 <div className="text-xs text-gray-400">
// //                   Area market trends coming soon.
// //                 </div>
// //               </div>
// //             </div>
// //             <div className="bg-white rounded-xl shadow-sm overflow-hidden mt-8 p-6">
// //               <h1 className="text-2xl lg:text-3xl font-bold text-[#416577] mb-2">
// //                 Relevant Properties
// //               </h1>

// //               {Array.isArray(relevantPost) && relevantPost.length > 0 ? (
// //                 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
// //                   {relevantPost.map((property) => (
// //                     <Link
// //                       key={property.id}
// //                       to={`/property/${property.slug}`}
// //                       className="group transform hover:-translate-y-1 transition-transform duration-300"
// //                     >
// //                       <PropertyCard property={property} />
// //                     </Link>
// //                   ))}
// //                 </div>
// //               ) : (
// //                 <div className="text-gray-500 text-base mt-4">
// //                   No relevant properties available.
// //                 </div>
// //               )}
// //             </div>
// //           </div>

// //           {/* Right Column - Sidebar */}
// //           <div className="lg:w-1/3">
// //             <div className="sticky top-28 space-y-6">
// //               {/* Action Buttons */}
// //               <div className="flex flex-col gap-3">
// //                 <button
// //                   onClick={handleSave}
// //                   disabled={bookmarkLoading}
// //                   className={`w-full flex items-center justify-center py-3 px-4 border border-[#E1C521] rounded-md shadow-sm text-sm font-medium transition-colors ${
// //                     isSaved
// //                       ? "bg-[#E1C521] text-white"
// //                       : "bg-white text-[#E1C521]"
// //                   } hover:bg-[#E1C521]/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#E1C521] disabled:opacity-50`}
// //                 >
// //                   <svg
// //                     xmlns="http://www.w3.org/2000/svg"
// //                     className="h-5 w-5 mr-2"
// //                     fill={isSaved ? "currentColor" : "none"}
// //                     viewBox="0 0 24 24"
// //                     stroke="currentColor"
// //                   >
// //                     <path
// //                       strokeLinecap="round"
// //                       strokeLinejoin="round"
// //                       strokeWidth={2}
// //                       d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
// //                     />
// //                   </svg>
// //                   {bookmarkLoading
// //                     ? "Loading..."
// //                     : isSaved
// //                     ? "Saved"
// //                     : "Save Property"}
// //                 </button>
// //                 <button
// //                   className="w-full flex items-center justify-center py-3 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
// //                   onClick={() => window.print()}
// //                 >
// //                   <svg
// //                     xmlns="http://www.w3.org/2000/svg"
// //                     className="h-5 w-5 mr-2"
// //                     fill="none"
// //                     viewBox="0 0 24 24"
// //                     stroke="currentColor"
// //                   >
// //                     <path
// //                       strokeLinecap="round"
// //                       strokeLinejoin="round"
// //                       strokeWidth={2}
// //                       d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2m-6 0v4m0 0h4m-4 0H8"
// //                     />
// //                   </svg>
// //                   Print Listing
// //                 </button>
// //               </div>

// //               {/* Contact Agent - Only for buy type */}
// //               {post.type === "buy" && (
// //                 <div className="bg-white rounded-xl shadow-sm overflow-hidden">
// //                   <div className="p-6">
// //                     <h2 className="text-xl font-semibold text-[#416577] mb-4">
// //                       Contact Agent
// //                     </h2>
// //                     <div className="flex items-center mb-4">
// //                       {post?.userAvatar ? (
// //                         <img
// //                           src={
// //                             post.userAvatar || "https://via.placeholder.com/40"
// //                           }
// //                           alt={post.userName}
// //                           className="h-10 w-10 rounded-full object-cover border-2 border-[#1677ff]"
// //                         />
// //                       ) : (
// //                         <UserCircleIcon className="h-10 w-10 text-[#1e498c]" />
// //                       )}
// //                       <div className="ml-3">
// //                         <div className="font-medium text-gray-700">
// //                           {post.userName}
// //                         </div>
// //                         <div className="text-xs text-gray-500">
// //                           {config?.name} Agent
// //                         </div>
// //                       </div>
// //                     </div>
// //                     <form onSubmit={handleContactSubmit} className="space-y-3">
// //                       <input
// //                         type="text"
// //                         name="name"
// //                         placeholder="Your Name"
// //                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1677ff] focus:border-transparent"
// //                         required
// //                       />
// //                       <input
// //                         type="tel"
// //                         name="phone"
// //                         placeholder="Your Phone"
// //                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1677ff] focus:border-transparent"
// //                       />
// //                       <textarea
// //                         name="message"
// //                         placeholder="Message"
// //                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1677ff] focus:border-transparent"
// //                         rows={3}
// //                         required
// //                         defaultValue={`I'm interested in ${post.title} at ${post.address}`}
// //                       />
// //                       <button
// //                         type="submit"
// //                         className="w-full bg-[#1677ff] text-white py-2 rounded-md font-semibold hover:bg-[#3d7a3e] transition-colors"
// //                       >
// //                         Request Info
// //                       </button>
// //                     </form>
// //                   </div>
// //                 </div>
// //               )}

// //               {/* Tour Request Info - Only for rent type */}
// //               {post.type === "rent" && (
// //                 <div className="bg-white rounded-xl shadow-sm overflow-hidden">
// //                   <div className="p-6">
// //                     <h2 className="text-xl font-semibold text-[#416577] mb-4">
// //                       Schedule a Tour
// //                     </h2>
// //                     <div className="flex items-center mb-4">
// //                       <img
// //                         src={
// //                           post.userAvatar || "https://via.placeholder.com/40"
// //                         }
// //                         alt={post.userName}
// //                         className="h-10 w-10 rounded-full object-cover border-2 border-[#1677ff]"
// //                       />
// //                       <div className="ml-3">
// //                         <div className="font-medium text-gray-700">
// //                           {post.userName}
// //                         </div>
// //                         <div className="text-xs text-gray-500">
// //                           Property Manager
// //                         </div>
// //                       </div>
// //                     </div>
// //                     <button
// //                       onClick={() => setIsTourModalOpen(true)}
// //                       className="w-full bg-[#1677ff] text-white py-2 rounded-md font-semibold hover:bg-[#3d7a3e] transition-colors"
// //                     >
// //                       Request a Tour
// //                     </button>
// //                     <p className="text-xs text-gray-500 mt-2 text-center">
// //                       Schedule a viewing at your convenience
// //                     </p>
// //                   </div>
// //                 </div>
// //               )}

// //               {/* Property Details */}
// //               <div className="bg-white rounded-xl shadow-sm overflow-hidden">
// //                 <div className="p-6">
// //                   <h2 className="text-xl font-semibold text-[#416577] mb-4">
// //                     Property Details
// //                   </h2>
// //                   <div className="space-y-4">
// //                     <div className="flex items-start">
// //                       <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-md bg-[#1677ff]/10 text-[#1677ff]">
// //                         <svg
// //                           xmlns="http://www.w3.org/2000/svg"
// //                           className="h-5 w-5"
// //                           fill="none"
// //                           viewBox="0 0 24 24"
// //                           stroke="currentColor"
// //                         >
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth={2}
// //                             d="M13 10V3L4 14h7v7l9-11h-7z"
// //                           />
// //                         </svg>
// //                       </div>
// //                       <div className="ml-4">
// //                         <p className="text-sm font-medium text-gray-900">
// //                           Utilities
// //                         </p>
// //                         <p className="text-sm text-gray-500">
// //                           {post.utilities || "Not specified"}
// //                         </p>
// //                       </div>
// //                     </div>
// //                     <div className="flex items-start">
// //                       <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-md bg-[#1677ff]/10 text-[#1677ff]">
// //                         <svg
// //                           xmlns="http://www.w3.org/2000/svg"
// //                           className="h-5 w-5"
// //                           fill="none"
// //                           viewBox="0 0 24 24"
// //                           stroke="currentColor"
// //                         >
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth={2}
// //                             d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z"
// //                           />
// //                         </svg>
// //                       </div>
// //                       <div className="ml-4">
// //                         <p className="text-sm font-medium text-gray-900">
// //                           Pet Policy
// //                         </p>
// //                         <p className="text-sm text-gray-500">
// //                           {post.pet || "Not specified"}
// //                         </p>
// //                       </div>
// //                     </div>
// //                     <div className="flex items-start">
// //                       <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-md bg-[#1677ff]/10 text-[#1677ff]">
// //                         <svg
// //                           xmlns="http://www.w3.org/2000/svg"
// //                           className="h-5 w-5"
// //                           fill="none"
// //                           viewBox="0 0 24 24"
// //                           stroke="currentColor"
// //                         >
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth={2}
// //                             d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
// //                           />
// //                         </svg>
// //                       </div>
// //                       <div className="ml-4">
// //                         <p className="text-sm font-medium text-gray-900">
// //                           Income Policy
// //                         </p>
// //                         <p className="text-sm text-gray-500">
// //                           {post.income || "Not specified"}
// //                         </p>
// //                       </div>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Nearby Places */}
// //               <div className="bg-white rounded-xl shadow-sm overflow-hidden">
// //                 <div className="p-6">
// //                   <h2 className="text-xl font-semibold text-[#416577] mb-4">
// //                     Nearby Places
// //                   </h2>
// //                   <div className="space-y-4">
// //                     <div className="flex items-start">
// //                       <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-md bg-[#1677ff]/10 text-[#1677ff]">
// //                         <svg
// //                           xmlns="http://www.w3.org/2000/svg"
// //                           className="h-5 w-5"
// //                           fill="none"
// //                           viewBox="0 0 24 24"
// //                           stroke="currentColor"
// //                         >
// //                           <path d="M12 14l9-5-9-5-9 5 9 5z" />
// //                           <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth={2}
// //                             d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
// //                           />
// //                         </svg>
// //                       </div>
// //                       <div className="ml-4">
// //                         <p className="text-sm font-medium text-gray-900">
// //                           School
// //                         </p>
// //                         <p className="text-sm text-gray-500">
// //                           {post.post?.school || "Information not available"}
// //                         </p>
// //                       </div>
// //                     </div>
// //                     <div className="flex items-start">
// //                       <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-md bg-[#1677ff]/10 text-[#1677ff]">
// //                         <svg
// //                           xmlns="http://www.w3.org/2000/svg"
// //                           className="h-5 w-5"
// //                           fill="none"
// //                           viewBox="0 0 24 24"
// //                           stroke="currentColor"
// //                         >
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth={2}
// //                             d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M8 7H6a2 2 0 00-2 2v.93a2 2 0 00.93 1.93l1.07.8"
// //                           />
// //                         </svg>
// //                       </div>
// //                       <div className="ml-4">
// //                         <p className="text-sm font-medium text-gray-900">
// //                           Bus Stop
// //                         </p>
// //                         <p className="text-sm text-gray-500">
// //                           {post.post?.bus || "Information not available"}
// //                         </p>
// //                       </div>
// //                     </div>
// //                     <div className="flex items-start">
// //                       <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-md bg-[#1677ff]/10 text-[#1677ff]">
// //                         <svg
// //                           xmlns="http://www.w3.org/2000/svg"
// //                           className="h-5 w-5"
// //                           fill="none"
// //                           viewBox="0 0 24 24"
// //                           stroke="currentColor"
// //                         >
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth={2}
// //                             d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
// //                           />
// //                         </svg>
// //                       </div>
// //                       <div className="ml-4">
// //                         <p className="text-sm font-medium text-gray-900">
// //                           Restaurant
// //                         </p>
// //                         <p className="text-sm text-gray-500">
// //                           {post.post?.restaurant || "Information not available"}
// //                         </p>
// //                       </div>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Tour Modal */}
// //       <Modal
// //         title={tourStep === 1 ? "Request a tour" : "Confirm your tour"}
// //         open={isTourModalOpen}
// //         onCancel={() => {
// //           setIsTourModalOpen(false);
// //           setTourStep(1);
// //         }}
// //         footer={null}
// //         width={500}
// //         className="rounded-xl"
// //         style={{ maxHeight: "90vh" }}
// //         bodyStyle={{ maxHeight: "70vh", overflowY: "auto", padding: "20px" }}
// //       >
// //         <div className="space-y-4">
// //           {/* Property Info */}
// //           <div className="flex gap-3 p-3 bg-gray-50 rounded-lg">
// //             <img
// //               src={propertyImages[0] || "https://via.placeholder.com/80x60"}
// //               alt="Property"
// //               className="w-20 h-16 object-cover rounded"
// //             />
// //             <div className="flex-1 min-w-0">
// //               <div className="text-sm font-medium truncate">
// //                 {post.address}, {post.city}, {post.state} {post.zip}
// //               </div>
// //               <div className="text-xs text-gray-500">
// //                 {post.bedrooms} bd | {post.bathrooms} ba | {post.size} sqft
// //               </div>
// //             </div>
// //           </div>

// //           {tourStep === 1 ? (
// //             <div>
// //               <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg mb-4">
// //                 <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
// //                   <svg
// //                     className="w-3 h-3 text-white"
// //                     fill="currentColor"
// //                     viewBox="0 0 20 20"
// //                   >
// //                     <path
// //                       fillRule="evenodd"
// //                       d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
// //                       clipRule="evenodd"
// //                     />
// //                   </svg>
// //                 </div>
// //                 <div>
// //                   <p className="text-sm text-blue-800 font-medium">
// //                     Tip: Selecting multiple times helps schedule your tour
// //                     faster
// //                   </p>
// //                 </div>
// //               </div>

// //               <div className="space-y-4">
// //                 <h3 className="font-medium text-gray-900">
// //                   Select up to 3 times
// //                 </h3>

// //                 {tourForm.selectedTimes
// //                   .map((timeSlot, index) => ({ timeSlot, index }))
// //                   .filter(
// //                     ({ timeSlot, index }) =>
// //                       index === 0 ||
// //                       timeSlot.date ||
// //                       timeSlot.time ||
// //                       // Show if previous slot has both date and time
// //                       (index > 0 &&
// //                         tourForm.selectedTimes[index - 1].date &&
// //                         tourForm.selectedTimes[index - 1].time)
// //                   )
// //                   .map(({ timeSlot, index: actualIndex }) => {
// //                     return (
// //                       <div
// //                         key={actualIndex}
// //                         className="space-y-3 p-4 border border-gray-200 rounded-lg"
// //                       >
// //                         {actualIndex > 0 && (
// //                           <div className="flex items-center justify-between">
// //                             <span className="text-sm font-medium text-gray-700">
// //                               Alternative time
// //                             </span>
// //                             <Button
// //                               type="text"
// //                               size="small"
// //                               icon={
// //                                 <svg
// //                                   className="w-4 h-4"
// //                                   fill="none"
// //                                   stroke="currentColor"
// //                                   viewBox="0 0 24 24"
// //                                 >
// //                                   <path
// //                                     strokeLinecap="round"
// //                                     strokeLinejoin="round"
// //                                     strokeWidth={2}
// //                                     d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1-1H8a1 1 0 00-1 1v3M4 7h16"
// //                                   />
// //                                 </svg>
// //                               }
// //                               onClick={() => {
// //                                 setTourForm((prev) => ({
// //                                   ...prev,
// //                                   selectedTimes: prev.selectedTimes.map(
// //                                     (time, i) =>
// //                                       i === actualIndex
// //                                         ? { date: "", time: "" }
// //                                         : time
// //                                   ),
// //                                 }));
// //                               }}
// //                               className="text-red-500 hover:text-red-700"
// //                             />
// //                           </div>
// //                         )}

// //                         {/* Date Picker */}
// //                         <div>
// //                           <label className="block text-sm font-medium text-gray-700 mb-2">
// //                             Date
// //                           </label>
// //                           <div className="flex gap-2 overflow-x-auto pb-2">
// //                             {availableDays.map((day) => (
// //                               <Button
// //                                 key={day.date}
// //                                 size="small"
// //                                 type={
// //                                   tourForm.selectedTimes[actualIndex]?.date ===
// //                                   day.date
// //                                     ? "primary"
// //                                     : "default"
// //                                 }
// //                                 onClick={() =>
// //                                   updateTourTime(actualIndex, "date", day.date)
// //                                 }
// //                                 className="flex-shrink-0 min-w-[70px] h-auto py-2"
// //                               >
// //                                 <div className="text-center">
// //                                   <div className="text-xs font-medium">
// //                                     {day.dayName}
// //                                   </div>
// //                                   <div className="text-xs">
// //                                     {day.monthName} {day.dayNumber}
// //                                   </div>
// //                                 </div>
// //                               </Button>
// //                             ))}
// //                           </div>
// //                         </div>

// //                         {/* Time Picker */}
// //                         <div>
// //                           <label className="block text-sm font-medium text-gray-700 mb-2">
// //                             Time
// //                           </label>
// //                           <select
// //                             value={
// //                               tourForm.selectedTimes[actualIndex]?.time || ""
// //                             }
// //                             onChange={(e) =>
// //                               updateTourTime(
// //                                 actualIndex,
// //                                 "time",
// //                                 e.target.value
// //                               )
// //                             }
// //                             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
// //                             disabled={
// //                               !tourForm.selectedTimes[actualIndex]?.date
// //                             }
// //                           >
// //                             <option value="">Select time</option>
// //                             {allowedTimes
// //                               .filter((time) => {
// //                                 // Get all selected times from other slots (excluding current slot)
// //                                 const selectedTimes = tourForm.selectedTimes
// //                                   .filter(
// //                                     (slot, index) =>
// //                                       index !== actualIndex && slot.time
// //                                   )
// //                                   .map((slot) => slot.time);

// //                                 // Allow current time or times not selected in any other slot
// //                                 return (
// //                                   time ===
// //                                     tourForm.selectedTimes[actualIndex]?.time ||
// //                                   !selectedTimes.includes(time)
// //                                 );
// //                               })
// //                               .map((time) => (
// //                                 <option key={time} value={time}>
// //                                   {time.toLowerCase()}
// //                                 </option>
// //                               ))}
// //                           </select>
// //                         </div>
// //                       </div>
// //                     );
// //                   })}

// //                 {/* Add Time Button */}
// //                 {tourForm.selectedTimes.filter((time) => time.date && time.time)
// //                   .length < 3 && (
// //                   <Button
// //                     type="dashed"
// //                     icon={
// //                       <svg
// //                         className="w-4 h-4"
// //                         fill="none"
// //                         stroke="currentColor"
// //                         viewBox="0 0 24 24"
// //                       >
// //                         <path
// //                           strokeLinecap="round"
// //                           strokeLinejoin="round"
// //                           strokeWidth={2}
// //                           d="M12 4v16m8-8H4"
// //                         />
// //                       </svg>
// //                     }
// //                     onClick={() => {
// //                       // Find the next empty slot and mark it as "active" by setting a placeholder
// //                       const nextEmptyIndex = tourForm.selectedTimes.findIndex(
// //                         (time) => !time.date && !time.time
// //                       );
// //                       if (nextEmptyIndex !== -1) {
// //                         setTourForm((prev) => ({
// //                           ...prev,
// //                           selectedTimes: prev.selectedTimes.map((time, i) =>
// //                             i === nextEmptyIndex
// //                               ? { date: "placeholder", time: "" }
// //                               : time
// //                           ),
// //                         }));
// //                         // Immediately clear the placeholder to trigger re-render
// //                         setTimeout(() => {
// //                           setTourForm((prev) => ({
// //                             ...prev,
// //                             selectedTimes: prev.selectedTimes.map((time, i) =>
// //                               i === nextEmptyIndex
// //                                 ? { date: "", time: "" }
// //                                 : time
// //                             ),
// //                           }));
// //                         }, 0);
// //                       }
// //                     }}
// //                     className="w-full"
// //                   >
// //                     Add a time
// //                   </Button>
// //                 )}
// //               </div>

// //               <div className="flex gap-2 pt-4">
// //                 <Button
// //                   type="primary"
// //                   onClick={handleTourSubmit}
// //                   className="flex-1"
// //                   style={{ backgroundColor: "#1976d2", borderColor: "#1976d2" }}
// //                   disabled={
// //                     !tourForm.selectedTimes.some(
// //                       (time) => time.date && time.time
// //                     )
// //                   }
// //                 >
// //                   Next
// //                 </Button>
// //               </div>
// //             </div>
// //           ) : (
// //             <div>
// //               <p className="text-sm text-gray-600 mb-4">
// //                 How can we reach out to confirm the tour?
// //               </p>
// //               <div className="space-y-4">
// //                 <div>
// //                   <label className="block text-sm font-medium text-gray-700 mb-1">
// //                     Name *
// //                   </label>
// //                   <Input
// //                     value={tourForm.name}
// //                     onChange={(e) =>
// //                       setTourForm((prev) => ({ ...prev, name: e.target.value }))
// //                     }
// //                     placeholder="Your full name"
// //                   />
// //                 </div>
// //                 <div>
// //                   <label className="block text-sm font-medium text-gray-700 mb-1">
// //                     Phone *
// //                   </label>
// //                   <Input
// //                     value={tourForm.phone}
// //                     onChange={(e) =>
// //                       setTourForm((prev) => ({
// //                         ...prev,
// //                         phone: e.target.value,
// //                       }))
// //                     }
// //                     placeholder="Your phone number"
// //                   />
// //                 </div>
// //                 <div>
// //                   <label className="block text-sm font-medium text-gray-700 mb-1">
// //                     Message
// //                   </label>
// //                   <TextArea
// //                     value={tourForm.message}
// //                     onChange={(e) =>
// //                       setTourForm((prev) => ({
// //                         ...prev,
// //                         message: e.target.value,
// //                       }))
// //                     }
// //                     placeholder="Additional message"
// //                     rows={3}
// //                   />
// //                 </div>
// //               </div>
// //               <div className="flex gap-2 pt-4">
// //                 <Button onClick={() => setTourStep(1)} className="flex-1">
// //                   Back
// //                 </Button>
// //                 <Button
// //                   type="primary"
// //                   onClick={handleTourSubmit}
// //                   className="flex-1"
// //                 >
// //                   Request Tour
// //                 </Button>
// //               </div>
// //             </div>
// //           )}
// //         </div>
// //       </Modal>

// //       {/* Contact Modal */}
// //       <Modal
// //         title="Contact agent"
// //         open={isContactModalOpen}
// //         onCancel={() => setIsContactModalOpen(false)}
// //         footer={null}
// //         width={500}
// //         className="rounded-xl"
// //         style={{ maxHeight: "90vh" }}
// //         bodyStyle={{ maxHeight: "70vh", overflowY: "auto", padding: "20px" }}
// //       >
// //         <div className="space-y-4">
// //           {/* Property Info */}
// //           <div className="flex gap-3 p-3 bg-gray-50 rounded-lg">
// //             <img
// //               src={propertyImages[0] || "https://via.placeholder.com/80x60"}
// //               alt="Property"
// //               className="w-20 h-16 object-cover rounded"
// //             />
// //             <div className="flex-1 min-w-0">
// //               <div className="text-sm font-medium truncate">
// //                 {post.address}, {post.city}, {post.state} {post.zip}
// //               </div>
// //               <div className="text-xs text-gray-500">
// //                 {post.bedrooms} bd | {post.bathrooms} ba | {post.size} sqft
// //               </div>
// //             </div>
// //           </div>

// //           <div className="space-y-4">
// //             <div>
// //               <label className="block text-sm font-medium text-gray-700 mb-1">
// //                 Name *
// //               </label>
// //               <Input
// //                 value={contactForm.name}
// //                 onChange={(e) =>
// //                   setContactForm((prev) => ({ ...prev, name: e.target.value }))
// //                 }
// //                 placeholder="Your full name"
// //               />
// //             </div>
// //             <div>
// //               <label className="block text-sm font-medium text-gray-700 mb-1">
// //                 Phone *
// //               </label>
// //               <Input
// //                 value={contactForm.phone}
// //                 onChange={(e) =>
// //                   setContactForm((prev) => ({ ...prev, phone: e.target.value }))
// //                 }
// //                 placeholder="Your phone number"
// //               />
// //             </div>
// //             <div>
// //               <label className="block text-sm font-medium text-gray-700 mb-1">
// //                 Message
// //               </label>
// //               <TextArea
// //                 value={contactForm.message}
// //                 onChange={(e) =>
// //                   setContactForm((prev) => ({
// //                     ...prev,
// //                     message: e.target.value,
// //                   }))
// //                 }
// //                 placeholder="Your message"
// //                 rows={4}
// //               />
// //             </div>
// //           </div>
// //           <div className="pt-4">
// //             <Button
// //               type="primary"
// //               onClick={handleModalContactSubmit}
// //               className="w-full"
// //             >
// //               Contact Agent
// //             </Button>
// //           </div>
// //         </div>
// //       </Modal>
// //     </div>
// //   );
// // }

// // export default SinglePageDetails;
// import { useState, useContext, useEffect } from "react";
// import { Link, useNavigate, useParams } from "react-router-dom";
// import DOMPurify from "dompurify";
// import { AuthContext } from "../../context/AuthContext";
// import { apiRequest } from "../../lib/apiRequest";

// import Map from "../../components/map/Map";
// import { toast } from "react-hot-toast";
// import {
//   Button,
//   Modal,
//   Form,
//   Input,
//   Select,
//   Card,
//   Typography,
//   Space,
//   List,
//   Avatar,
//   Row,
//   Col,
//   Statistic,
//   Tag,
// } from "antd";
// import { Box, Camera, UserCircleIcon } from "lucide-react";
// import {
//   HeartOutlined,
//   HeartFilled,
//   ShareAltOutlined,
//   EnvironmentOutlined,
//   HomeOutlined,
//   DeleteOutlined,
//   PlusOutlined,
// } from "@ant-design/icons";
// import PropertyCard from "../../components/PropertyCard";
// import useSiteConfiguration from "../../shared/hooks/useSiteConfiguration";
// import useSocialNetwork from "../../shared/hooks/useSocialNetwork";
// import Slider from "./Slider";

// const { Text, Title, Paragraph } = Typography;
// const { TextArea } = Input;

// function SinglePageDetails() {
//   const { slug } = useParams();
//   const [post, setPost] = useState(null);
//   const [relevantPost, setRelevantPost] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [isSaved, setIsSaved] = useState(false);
//   const [bookmarkLoading, setBookmarkLoading] = useState(false);
//   const { currentUser } = useContext(AuthContext);
//   const navigate = useNavigate();
//   const { config } = useSiteConfiguration();
//   const { socialLinks } = useSocialNetwork();

//   // Modal states
//   const [isTourModalOpen, setIsTourModalOpen] = useState(false);
//   const [isContactModalOpen, setIsContactModalOpen] = useState(false);
//   const [tourStep, setTourStep] = useState(1);
//   const [form] = Form.useForm();

//   // Form states
//   const [tourForm, setTourForm] = useState({
//     name: "",
//     phone: "",
//     message: "tour this property",
//     selectedTimes: [{ date: "", time: "" }],
//   });

//   const [contactForm, setContactForm] = useState({
//     name: "",
//     phone: "",
//     message: "I am interested in this property",
//   });
//   const formatLabel = (str) =>
//     str.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

//   useEffect(() => {
//     const trackPropertyView = async () => {
//       if (!post?.id || !currentUser?.id) return;
//       try {
//         await apiRequest.post("/property/track-view", {
//           propertyId: post?.id,
//           userId: currentUser?.id,
//         });
//       } catch (error) {
//         console.error("Failed to track property view:", error.message);
//       }
//     };
//     trackPropertyView();
//   }, [post?.id, currentUser?.id]);

//   useEffect(() => {
//     const fetchProperty = async () => {
//       if (!slug) {
//         setError("Invalid property ID");
//         setLoading(false);
//         return;
//       }

//       try {
//         setLoading(true);
//         console.log("Fetching property with slug:", slug);
//         const response = await apiRequest.get(`/property-details/${slug}`);
//         console.log("API Response - property:", response.data?.data?.property);
//         console.log(
//           "API Response - images:",
//           response.data?.data?.property?.images
//         );

//         if (response.data?.success && response.data.data?.property) {
//           const propertyData = response.data.data.property;
//           if (propertyData.slug === slug) {
//             setPost({
//               ...propertyData,
//               user: {
//                 username: propertyData.user.username || "Property Agent",
//                 avatar: propertyData.user?.avatar,
//                 email: propertyData.userEmail || "",
//               },
//               post: {
//                 utilities: propertyData.utilities || "Not specified",
//                 pet: propertyData.pet || "Not specified",
//                 income: propertyData.income || "Not specified",
//                 school: propertyData.school || "Information not available",
//                 bus: propertyData.bus || "Information not available",
//                 restaurant:
//                   propertyData.restaurant || "Information not available",
//               },
//               isSaved: false,
//             });
//             setRelevantPost(response.data.data.relevantProperties || []);
//             const bookmarks = JSON.parse(
//               localStorage.getItem("bookmarks") || "[]"
//             );
//             setIsSaved(bookmarks.includes(propertyData.id));
//           } else {
//             setError("Property not found in response data");
//           }
//         } else {
//           setError("Invalid API response structure");
//         }
//       } catch (err) {
//         console.error(
//           "Error fetching property:",
//           err.response?.data || err.message
//         );
//         setError("Failed to load property details");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProperty();

//     return () => {
//       setPost(null);
//       setRelevantPost([]);
//       setError(null);
//     };
//   }, [slug]);

//   const handleSave = async (e) => {
//     e.preventDefault();
//     if (!currentUser?.id) {
//       toast.error("Please login or sign up");
//       return;
//     }
//     if (!post?.id) {
//       toast.error("Invalid property");
//       return;
//     }
//     setBookmarkLoading(true);
//     try {
//       const payload = { userId: currentUser.id, propertyId: post.id };
//       let response;
//       const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");
//       if (!isSaved) {
//         response = await apiRequest.post("/property/bookmark", payload);
//         if (response.data.success) {
//           localStorage.setItem(
//             "bookmarks",
//             JSON.stringify([...bookmarks, post.id])
//           );
//           setIsSaved(true);
//           toast.success("Property saved!");
//         } else {
//           throw new Error("Failed to add bookmark");
//         }
//       } else {
//         response = await apiRequest.put("/property/bookmark", payload);
//         if (response.data.success) {
//           localStorage.setItem(
//             "bookmarks",
//             JSON.stringify(
//               bookmarks.filter((bookmarkId) => bookmarkId !== post.id)
//             )
//           );
//           setIsSaved(false);
//           toast.success("Property removed from saved!");
//         } else {
//           throw new Error("Failed to remove bookmark");
//         }
//       }
//     } catch (err) {
//       console.error("Error handling bookmark:", err.message);
//       toast.error(`Failed to ${isSaved ? "remove" : "add"} bookmark`);
//     } finally {
//       setBookmarkLoading(false);
//     }
//   };

//   const handleContactSubmit = async (values) => {
//     if (!currentUser) {
//       navigate("/login");
//       return;
//     }
//     try {
//       const payload = {
//         name: values.name,
//         phone: values.phone,
//         message: values.message,
//         propertyId: post.id,
//       };
//       await apiRequest.post("/property/contact-user", payload, {
//         headers: { "Content-Type": "application/json" },
//       });
//       toast.success("Message sent successfully!");
//       form.resetFields();
//     } catch (err) {
//       console.error("Error sending message:", err.message);
//       toast.error("Failed to send message");
//     }
//   };

//   const handleTourSubmit = async () => {
//     if (tourStep === 1) {
//       const validTimes = tourForm.selectedTimes.filter(
//         (time) => time.date && time.time
//       );
//       if (validTimes.length === 0) {
//         toast.error("Please select at least one tour time");
//         return;
//       }
//       setTourStep(2);
//       return;
//     }
//     if (!tourForm.name || !tourForm.phone) {
//       toast.error("Please fill in all required fields");
//       return;
//     }
//     try {
//       const validTimes = tourForm.selectedTimes.filter(
//         (time) => time.date && time.time
//       );
//       const payload = {
//         name: tourForm.name.trim(),
//         phone: tourForm.phone.trim(),
//         message: tourForm.message.trim(),
//         tourTimes: validTimes,
//         propertyId: post.id,
//       };
//       await apiRequest.post("/property/tour-request", payload, {
//         headers: { "Content-Type": "application/json" },
//       });
//       toast.success("Tour request submitted successfully!");
//       setIsTourModalOpen(false);
//       setTourStep(1);
//       setTourForm({
//         name: "",
//         phone: "",
//         message: "tour this property",
//         selectedTimes: [{ date: "", time: "" }],
//       });
//     } catch (err) {
//       toast.error(err.response.data.message || "Failed to submit tour request");
//     }
//   };

//   const handleModalContactSubmit = async () => {
//     if (!contactForm.name || !contactForm.phone) {
//       toast.error("Please fill in all required fields");
//       return;
//     }
//     try {
//       const payload = {
//         name: contactForm.name,
//         phone: contactForm.phone,
//         message: contactForm.message,
//         propertyId: post.id,
//       };
//       await apiRequest.post("/property/contact-user", payload);
//       toast.success("Message sent successfully!");
//       setIsContactModalOpen(false);
//       setContactForm({
//         name: "",
//         phone: "",
//         message: "I am interested in this property",
//       });
//     } catch (err) {
//       console.error("Error sending message:", err.message);
//       toast.error("Failed to send message");
//     }
//   };

//   const getNextDays = (count = 7) => {
//     const days = [];
//     const today = new Date();
//     for (let i = 0; i < count; i++) {
//       const date = new Date(today);
//       date.setDate(today.getDate() + i);
//       days.push({
//         date: date.toISOString().split("T")[0],
//         dayName: date
//           .toLocaleDateString("en-US", { weekday: "short" })
//           .toUpperCase(),
//         dayNumber: date.getDate(),
//         monthName: date.toLocaleDateString("en-US", { month: "short" }),
//       });
//     }
//     return days;
//   };

//   const availableDays = getNextDays(7);

//   const updateTourTime = (index, field, value) => {
//     setTourForm((prev) => ({
//       ...prev,
//       selectedTimes: prev.selectedTimes.map((time, i) =>
//         i === index ? { ...time, [field]: value } : time
//       ),
//     }));
//   };

//   const allowedTimes = [
//     "09:00 AM",
//     "09:30 AM",
//     "10:00 AM",
//     "10:30 AM",
//     "11:00 AM",
//     "11:30 AM",
//     "12:00 PM",
//     "12:30 PM",
//     "01:00 PM",
//     "01:30 PM",
//     "02:00 PM",
//     "02:30 PM",
//     "03:00 PM",
//     "03:30 PM",
//     "04:00 PM",
//     "04:30 PM",
//     "05:00 PM",
//     "05:30 PM",
//     "06:00 PM",
//     "06:30 PM",
//     "07:00 PM",
//   ];

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
//       </div>
//     );
//   }

//   if (error || !post) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <Card>
//           <Title level={2}>Oops!</Title>
//           <Paragraph>{error || "Property not found"}</Paragraph>
//           <Button type="primary" onClick={() => navigate(-1)}>
//             Go Back
//           </Button>
//         </Card>
//       </div>
//     );
//   }

//   const propertyImages =
//     Array.isArray(post.images) && post.images.length > 0
//       ? post.images.map(
//           (img) =>
//             img.url || "https://via.placeholder.com/800x500?text=Invalid+Image"
//         )
//       : ["https://via.placeholder.com/800x500?text=No+Image+Available"];

//   return (
//     <div className="min-h-screen bg-gray-100">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Image Slider with Share Buttons */}
//         <div className="relative ">
//           <Slider images={propertyImages} />
//           <div className="absolute top-4 left-4 flex gap-2 z-10">
//             {/* <Button
//               shape="circle"
//               icon={<ShareAltOutlined />}
//               onClick={() =>
//                 navigator.clipboard.writeText(window.location.href)
//               }
//               title="Copy Link"
//             />
//             <Button
//               shape="circle"
//               icon={<ShareAltOutlined />}
//               href={`mailto:?subject=Check out this property&body=${window.location.href}`}
//               title="Share by Email"
//             />
//             <Button
//               shape="circle"
//               icon={<ShareAltOutlined />}
//               href={socialLinks?.facebookLink || "#"}
//               target="_blank"
//               rel="noopener noreferrer"
//               title="Share on Facebook"
//             /> */}
//             <Button
//               shape="circle"
//               icon={<Box size={16} />}
//               title="3D Tour (Coming Soon)"
//             />
//             <Button
//               shape="circle"
//               icon={<Camera size={16} />}
//               title="Video Tour (Coming Soon)"
//             />
//             <Button
//               shape="circle"
//               icon={<EnvironmentOutlined />}
//               onClick={() => {
//                 const mapSection = document.getElementById("map");
//                 if (mapSection) {
//                   mapSection.scrollIntoView({ behavior: "smooth" });
//                 }
//               }}
//               title="View Map"
//             />
//           </div>
//         </div>

//         {/* Main Content */}
//         <Row gutter={[24, 24]}>
//           {/* Left Column - Property Details */}
//           <Col xs={24} lg={16}>
//             <Card className="rounded-xl shadow-sm">
//               {/* Property Header */}
//               <div className="p-6 border-b">
//                 <Row justify="space-between" align="middle">
//                   <Col>
//                     <Title level={3}>{post.title}</Title>
//                     <Space>
//                       <EnvironmentOutlined />
//                       <Text>
//                         {post.address}, {post.city}, {post.state} {post.zip}
//                       </Text>
//                     </Space>
//                     <Space className="mt-2">
//                       <Text>{post.bedrooms} beds</Text>
//                       <Text>• {post.bathrooms} baths</Text>
//                       <Text>• {post.size} sqft</Text>
//                       {post.lotSize && <Text>• Lot: {post.lotSize} sqft</Text>}
//                       {post.yearBuilt && <Text>• Built: {post.yearBuilt}</Text>}
//                     </Space>
//                   </Col>
//                   <Col>
//                     <Statistic
//                       title={post.type === "rent" ? "Monthly Rent" : "Price"}
//                       value={post.price}
//                       prefix="$"
//                       valueStyle={{ color: "#1677ff" }}
//                     />
//                     <Space className="mt-4">
//                       <Button
//                         type="primary"
//                         icon={<HomeOutlined />}
//                         onClick={() => setIsTourModalOpen(true)}
//                       >
//                         {post.type === "rent"
//                           ? "Request a Tour"
//                           : "Schedule Tour"}
//                       </Button>
//                       {post.type === "buy" && (
//                         <Button
//                           type="default"
//                           onClick={() => setIsContactModalOpen(true)}
//                         >
//                           Contact Agent
//                         </Button>
//                       )}
//                     </Space>
//                   </Col>
//                 </Row>
//               </div>

//               {/* Property Features */}
//               <div className="p-6 border-b">
//                 <Title level={4}>Property Features</Title>
//                 <Row gutter={[16, 16]}>
//                   {post.amenities && post.amenities.length > 0 && (
//                     <Col xs={24} sm={12}>
//                       <Text strong>Amenities:</Text>
//                       <Space wrap>
//                         {post.amenities.map((amenity, index) => (
//                           <Tag key={index} color="blue">
//                             {amenity}
//                           </Tag>
//                         ))}
//                       </Space>
//                     </Col>
//                   )}
//                   <Col xs={24} sm={12}>
//                     <Text strong>Additional Features:</Text>
//                     <Row gutter={16}>
//                       <Col span={12}>
//                         <Space direction="vertical">
//                           <Text>Garage: {post.garage ? "Yes" : "No"}</Text>
//                           <Text>Basement: {post.basement ? "Yes" : "No"}</Text>
//                           <Text>
//                             Fireplace: {post.fireplace ? "Yes" : "No"}
//                           </Text>
//                         </Space>
//                       </Col>
//                       <Col span={12}>
//                         <Space direction="vertical">
//                           <Text>Pool: {post.pool ? "Yes" : "No"}</Text>
//                           <Text>
//                             Furnished: {post.furnished ? "Yes" : "No"}
//                           </Text>
//                         </Space>
//                       </Col>
//                     </Row>
//                   </Col>
//                 </Row>
//               </div>

//               {/* Price History */}
//               <div className="p-6 border-b">
//                 <Title level={4}>Price History & Estimate</Title>
//                 <Row gutter={[16, 16]}>
//                   <Col xs={24} sm={8}>
//                     <Statistic
//                       title={`${config?.name || "AksumBase"} Estimate`}
//                       value={post.price}
//                       prefix="$"
//                       valueStyle={{ color: "#c99133" }}
//                     />
//                     <Text type="secondary">Confidence: High</Text>
//                   </Col>
//                   <Col xs={24} sm={8}>
//                     <Text strong>Price History</Text>
//                     <List
//                       dataSource={[
//                         `Listed for $${
//                           post.price?.toLocaleString() || "N/A"
//                         } on ${new Date(post.createdAt).toLocaleDateString()}`,
//                         post.isSold &&
//                           `Sold for $${
//                             post.soldPrice?.toLocaleString() || "N/A"
//                           } on ${new Date(post.soldAt).toLocaleDateString()}`,
//                       ].filter(Boolean)}
//                       renderItem={(item) => <List.Item>{item}</List.Item>}
//                     />
//                   </Col>
//                   {/* <Col xs={24} sm={8}>
//                     <Text strong>Nearby Comps</Text>
//                     <List
//                       dataSource={[
//                         "123 Oak St: $1,020,000",
//                         "456 Pine Ave: $1,080,000",
//                       ]}
//                       renderItem={(item) => <List.Item>{item}</List.Item>}
//                     />
//                   </Col> */}
//                 </Row>
//               </div>

//               {/* Monthly Cost Breakdown */}
//               {/* {post.type === "buy" && (
//                 <div className="p-6 border-b">
//                   <Title level={4}>Monthly Cost Breakdown</Title>
//                   <Row gutter={[16, 16]}>
//                     <Col xs={12} sm={8}>
//                       <Statistic
//                         title="Principal & Interest"
//                         value={2500}
//                         prefix="$"
//                       />
//                     </Col>
//                     <Col xs={12} sm={8}>
//                       <Statistic
//                         title="Property Taxes"
//                         value={350}
//                         prefix="$"
//                       />
//                     </Col>
//                     <Col xs={12} sm={8}>
//                       <Statistic
//                         title="Home Insurance"
//                         value={120}
//                         prefix="$"
//                       />
//                     </Col>
//                     <Col xs={12} sm={8}>
//                       <Statistic
//                         title="HOA Fees"
//                         value={post.hoaFees || 0}
//                         prefix="$"
//                       />
//                     </Col>
//                     <Col xs={12} sm={8}>
//                       <Statistic title="PMI" value={0} prefix="$" />
//                     </Col>
//                     <Col xs={12} sm={8}>
//                       <Statistic
//                         title="Total Est. Payment"
//                         value={2970}
//                         prefix="$"
//                         valueStyle={{ color: "#1677ff" }}
//                       />
//                     </Col>
//                   </Row>
//                   <Text type="secondary">
//                     Adjustable calculator coming soon.
//                   </Text>
//                 </div>
//               )} */}

//               {/* Description */}
//               <div className="p-6 border-b">
//                 <Title level={4}>Description</Title>
//                 <div
//                   dangerouslySetInnerHTML={{
//                     __html: DOMPurify.sanitize(
//                       post.description || "No description available"
//                     ),
//                   }}
//                 />
//               </div>

//               {/* Location & Neighborhood */}
//               <div className="p-6 border-b " id="map">
//                 <Title level={4}>Location & Neighborhood</Title>
//                 <div className="h-64 lg:h-80 rounded-lg overflow-hidden mb-4 bg-gray-200 z-0 relative">
//                   <Map items={[post]} />
//                 </div>
//                 {/* <Row gutter={[16, 16]}>
//                   <Col xs={24} sm={8}>
//                     <Card title="Nearby Listings">
//                       <Text type="secondary">Coming soon</Text>
//                     </Card>
//                   </Col>
//                   <Col xs={24} sm={8}>
//                     <Card title="Commute Times">
//                       <Text type="secondary">Coming soon</Text>
//                     </Card>
//                   </Col>
//                   <Col xs={24} sm={8}>
//                     <Card title="Crime Data">
//                       <Text type="secondary">Coming soon</Text>
//                     </Card>
//                   </Col>
//                 </Row> */}
//               </div>

//               {/* Schools */}
//               <div className="p-6 border-b">
//                 <Title level={4}>Schools</Title>
//                 <Text>
//                   {post.post?.school || "School information coming soon."}
//                 </Text>
//               </div>

//               {/* Comparable Homes */}
//               {/* <div className="p-6 border-b">
//                 <Title level={4}>Comparable Homes</Title>
//                 <Text type="secondary">Auto-generated comps coming soon.</Text>
//               </div> */}

//               {/* Market Trends */}
//               {/* <div className="p-6">
//                 <Title level={4}>Market Trends</Title>
//                 <Text type="secondary">Area market trends coming soon.</Text>
//               </div> */}

//               {/* Relevant Properties */}
//               <div className="p-6">
//                 <Title level={4}>Relevant Properties</Title>
//                 {Array.isArray(relevantPost) && relevantPost.length > 0 ? (
//                   <Row gutter={[16, 16]}>
//                     {relevantPost.map((property) => (
//                       <Col xs={24} sm={12} md={8} key={property.id}>
//                         <Link to={`/property/${property.slug}`}>
//                           <PropertyCard property={property} />
//                         </Link>
//                       </Col>
//                     ))}
//                   </Row>
//                 ) : (
//                   <Text>No relevant properties available.</Text>
//                 )}
//               </div>
//             </Card>
//           </Col>

//           {/* Right Column - Sidebar */}
//           <Col xs={24} lg={8}>
//             <div className="sticky top-28 space-y-6">
//               {/* Action Buttons */}
//               <Space direction="vertical" style={{ width: "100%" }}>
//                 <Button
//                   type="primary"
//                   icon={isSaved ? <HeartFilled /> : <HeartOutlined />}
//                   loading={bookmarkLoading}
//                   onClick={handleSave}
//                   block
//                 >
//                   {bookmarkLoading
//                     ? "Loading..."
//                     : isSaved
//                     ? "Saved"
//                     : "Save Property"}
//                 </Button>
//                 <Button
//                   type="default"
//                   icon={<ShareAltOutlined />}
//                   onClick={() => window.print()}
//                   block
//                 >
//                   Print Listing
//                 </Button>
//               </Space>

//               {/* Contact Agent / Schedule Tour */}
//               <Card className="rounded-xl shadow-sm">
//                 <Title level={4}>
//                   {post.type === "buy" ? "Contact Agent" : "Schedule a Tour"}
//                 </Title>
//                 <Space className="mb-4">
//                   {post.user?.avatar ? (
//                     <Avatar src={post.user.avatar} size={40} />
//                   ) : (
//                     <UserCircleIcon className="w-10 h-10 text-[#1e498c]" />
//                   )}
//                   <div>
//                     <Text strong>
//                       {post.user?.username || "Property Agent"}
//                     </Text>
//                     <br />

//                     <Text type="secondary">
//                       {formatLabel(post.listingType)}
//                     </Text>
//                   </div>
//                 </Space>
//                 {post.type === "buy" ? (
//                   <Form
//                     form={form}
//                     onFinish={handleContactSubmit}
//                     layout="vertical"
//                   >
//                     <Form.Item
//                       name="name"
//                       label="Name"
//                       rules={[
//                         { required: true, message: "Please enter your name" },
//                       ]}
//                     >
//                       <Input placeholder="Your Name" />
//                     </Form.Item>
//                     <Form.Item
//                       name="phone"
//                       label="Phone"
//                       rules={[
//                         {
//                           required: true,
//                           message: "Please enter your phone number",
//                         },
//                       ]}
//                     >
//                       <Input placeholder="Your Phone" />
//                     </Form.Item>
//                     <Form.Item
//                       name="message"
//                       label="Message"
//                       rules={[
//                         { required: true, message: "Please enter a message" },
//                       ]}
//                     >
//                       <TextArea
//                         placeholder="Message"
//                         rows={3}
//                         defaultValue={`I'm interested in ${post.title} at ${post.address}`}
//                       />
//                     </Form.Item>
//                     <Form.Item>
//                       <Button type="primary" htmlType="submit" block>
//                         Request Info
//                       </Button>
//                     </Form.Item>
//                   </Form>
//                 ) : (
//                   <>
//                     <Button
//                       type="primary"
//                       onClick={() => setIsTourModalOpen(true)}
//                       block
//                     >
//                       Request a Tour
//                     </Button>
//                     <Text type="secondary" className="block text-center mt-2">
//                       Schedule a viewing at your convenience
//                     </Text>
//                   </>
//                 )}
//               </Card>

//               {/* Property Details */}
//               <Card className="rounded-xl shadow-sm">
//                 <Title level={4}>Property Details</Title>
//                 <List
//                   dataSource={[
//                     {
//                       title: "Utilities",
//                       value: post.post?.utilities || "Not specified",
//                     },
//                     {
//                       title: "Pet Policy",
//                       value: post.post?.pet || "Not specified",
//                     },
//                     {
//                       title: "Income Policy",
//                       value: post.post?.income || "Not specified",
//                     },
//                   ]}
//                   renderItem={(item) => (
//                     <List.Item>
//                       <List.Item.Meta
//                         avatar={<HomeOutlined />}
//                         title={item.title}
//                         description={item.value}
//                       />
//                     </List.Item>
//                   )}
//                 />
//               </Card>

//               {/* Nearby Places */}
//               <Card className="rounded-xl shadow-sm">
//                 <Title level={4}>Nearby Places</Title>
//                 <List
//                   dataSource={[
//                     {
//                       title: "School",
//                       value: post.post?.school || "Information not available",
//                     },
//                     {
//                       title: "Bus Stop",
//                       value: post.post?.bus || "Information not available",
//                     },
//                     {
//                       title: "Restaurant",
//                       value:
//                         post.post?.restaurant || "Information not available",
//                     },
//                   ]}
//                   renderItem={(item) => (
//                     <List.Item>
//                       <List.Item.Meta
//                         avatar={<EnvironmentOutlined />}
//                         title={item.title}
//                         description={item.value}
//                       />
//                     </List.Item>
//                   )}
//                 />
//               </Card>
//             </div>
//           </Col>
//         </Row>

//         {/* Tour Modal */}
//         <Modal
//           title={tourStep === 1 ? "Request a Tour" : "Confirm Your Tour"}
//           open={isTourModalOpen}
//           onCancel={() => {
//             setIsTourModalOpen(false);
//             setTourStep(1);
//           }}
//           footer={null}
//           width={600}
//           className="rounded-xl"
//         >
//           <div className="space-y-4">
//             <Card className="bg-gray-50">
//               <Space>
//                 <img
//                   src={propertyImages[0] || "https://via.placeholder.com/80x60"}
//                   alt="Property"
//                   className="w-20 h-16 object-cover rounded"
//                 />
//                 <div>
//                   <Text strong>
//                     {post.address}, {post.city}, {post.state} {post.zip}
//                   </Text>
//                   <br />
//                   <Text type="secondary">
//                     {post.bedrooms} bd | {post.bathrooms} ba | {post.size} sqft
//                   </Text>
//                 </div>
//               </Space>
//             </Card>

//             {tourStep === 1 ? (
//               <div>
//                 <Card className="bg-blue-50 mb-4">
//                   <Space>
//                     <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
//                       <svg
//                         className="w-3 h-3 text-white"
//                         fill="currentColor"
//                         viewBox="0 0 20 20"
//                       >
//                         <path
//                           fillRule="evenodd"
//                           d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
//                           clipRule="evenodd"
//                         />
//                       </svg>
//                     </div>
//                     <Text type="secondary">
//                       Tip: Selecting multiple times helps schedule your tour
//                       faster
//                     </Text>
//                   </Space>
//                 </Card>

//                 <Title level={5}>Select up to 3 times</Title>
//                 {tourForm.selectedTimes.map((timeSlot, index) => (
//                   <Card key={index} className="mb-4">
//                     {index > 0 && (
//                       <Space className="mb-2">
//                         <Text>Alternative time</Text>
//                         <Button
//                           type="text"
//                           icon={<DeleteOutlined />}
//                           onClick={() =>
//                             setTourForm((prev) => ({
//                               ...prev,
//                               selectedTimes: prev.selectedTimes.filter(
//                                 (_, i) => i !== index
//                               ),
//                             }))
//                           }
//                           danger
//                         />
//                       </Space>
//                     )}
//                     <Row gutter={[16, 16]}>
//                       <Col xs={24}>
//                         <Text strong>Date</Text>
//                         <div className="flex gap-2 overflow-x-auto py-2">
//                           {availableDays.map((day) => (
//                             <Button
//                               className="!py-6"
//                               key={day.date}
//                               type={
//                                 timeSlot.date === day.date
//                                   ? "primary"
//                                   : "default"
//                               }
//                               onClick={() =>
//                                 updateTourTime(index, "date", day.date)
//                               }
//                             >
//                               <div className="text-center">
//                                 <div>{day.dayName}</div>
//                                 <div>
//                                   {day.monthName} {day.dayNumber}
//                                 </div>
//                               </div>
//                             </Button>
//                           ))}
//                         </div>
//                       </Col>
//                       <Col xs={24}>
//                         <Text strong>Time</Text>
//                         <Select
//                           value={timeSlot.time}
//                           onChange={(value) =>
//                             updateTourTime(index, "time", value)
//                           }
//                           className="w-full"
//                           placeholder="Select time"
//                           disabled={!timeSlot.date}
//                         >
//                           {allowedTimes
//                             .filter(
//                               (time) =>
//                                 time === timeSlot.time ||
//                                 !tourForm.selectedTimes
//                                   .filter((_, i) => i !== index)
//                                   .some((slot) => slot.time === time)
//                             )
//                             .map((time) => (
//                               <Select.Option key={time} value={time}>
//                                 {time.toLowerCase()}
//                               </Select.Option>
//                             ))}
//                         </Select>
//                       </Col>
//                     </Row>
//                   </Card>
//                 ))}
//                 {tourForm.selectedTimes.length < 3 && (
//                   <Button
//                     type="dashed"
//                     icon={<PlusOutlined />}
//                     onClick={() =>
//                       setTourForm((prev) => ({
//                         ...prev,
//                         selectedTimes: [
//                           ...prev.selectedTimes,
//                           { date: "", time: "" },
//                         ],
//                       }))
//                     }
//                     block
//                   >
//                     Add a time
//                   </Button>
//                 )}
//                 <Button
//                   type="primary"
//                   onClick={handleTourSubmit}
//                   disabled={
//                     !tourForm.selectedTimes.some(
//                       (time) => time.date && time.time
//                     )
//                   }
//                   block
//                 >
//                   Next
//                 </Button>
//               </div>
//             ) : (
//               <div>
//                 <Text type="secondary" className="mb-4 block">
//                   How can we reach out to confirm the tour?
//                 </Text>
//                 <Form layout="vertical">
//                   <Form.Item label="Name" required>
//                     <Input
//                       value={tourForm.name}
//                       onChange={(e) =>
//                         setTourForm((prev) => ({
//                           ...prev,
//                           name: e.target.value,
//                         }))
//                       }
//                       placeholder="Your full name"
//                     />
//                   </Form.Item>
//                   <Form.Item label="Phone" required>
//                     <Input
//                       value={tourForm.phone}
//                       onChange={(e) =>
//                         setTourForm((prev) => ({
//                           ...prev,
//                           phone: e.target.value,
//                         }))
//                       }
//                       placeholder="Your phone number"
//                     />
//                   </Form.Item>
//                   <Form.Item label="Message">
//                     <TextArea
//                       value={tourForm.message}
//                       onChange={(e) =>
//                         setTourForm((prev) => ({
//                           ...prev,
//                           message: e.target.value,
//                         }))
//                       }
//                       placeholder="Additional message"
//                       rows={3}
//                     />
//                   </Form.Item>
//                   <Space>
//                     <Button onClick={() => setTourStep(1)}>Back</Button>
//                     <Button type="primary" onClick={handleTourSubmit}>
//                       Request Tour
//                     </Button>
//                   </Space>
//                 </Form>
//               </div>
//             )}
//           </div>
//         </Modal>

//         {/* Contact Modal */}
//         <Modal
//           title="Contact Agent"
//           open={isContactModalOpen}
//           onCancel={() => setIsContactModalOpen(false)}
//           footer={null}
//           width={600}
//           className="rounded-xl"
//         >
//           <div className="space-y-4">
//             <Card className="bg-gray-50">
//               <Space>
//                 <img
//                   src={propertyImages[0] || "https://via.placeholder.com/80x60"}
//                   alt="Property"
//                   className="w-20 h-16 object-cover rounded"
//                 />
//                 <div>
//                   <Text strong>
//                     {post.address}, {post.city}, {post.state} {post.zip}
//                   </Text>
//                   <br />
//                   <Text type="secondary">
//                     {post.bedrooms} bd | {post.bathrooms} ba | {post.size} sqft
//                   </Text>
//                 </div>
//               </Space>
//             </Card>
//             <Form layout="vertical" onFinish={handleModalContactSubmit}>
//               <Form.Item label="Name" required>
//                 <Input
//                   value={contactForm.name}
//                   onChange={(e) =>
//                     setContactForm((prev) => ({
//                       ...prev,
//                       name: e.target.value,
//                     }))
//                   }
//                   placeholder="Your full name"
//                 />
//               </Form.Item>
//               <Form.Item label="Phone" required>
//                 <Input
//                   value={contactForm.phone}
//                   onChange={(e) =>
//                     setContactForm((prev) => ({
//                       ...prev,
//                       phone: e.target.value,
//                     }))
//                   }
//                   placeholder="Your phone number"
//                 />
//               </Form.Item>
//               <Form.Item label="Message">
//                 <TextArea
//                   value={contactForm.message}
//                   onChange={(e) =>
//                     setContactForm((prev) => ({
//                       ...prev,
//                       message: e.target.value,
//                     }))
//                   }
//                   placeholder="Your message"
//                   rows={4}
//                 />
//               </Form.Item>
//               <Button type="primary" htmlType="submit" block>
//                 Contact Agent
//               </Button>
//             </Form>
//           </div>
//         </Modal>
//       </div>
//     </div>
//   );
// }

// export default SinglePageDetails;
import { useState, useContext, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import DOMPurify from "dompurify";
import ReCAPTCHA from "react-google-recaptcha";
import { AuthContext } from "../../context/AuthContext";
import { apiRequest } from "../../lib/apiRequest";
import Map from "../../components/map/Map";
import { toast } from "react-hot-toast";
import {
  Button,
  Modal,
  Form,
  Input,
  Select,
  Card,
  Typography,
  Space,
  List,
  Avatar,
  Row,
  Col,
  Statistic,
  Tag,
} from "antd";
import { Box, Camera, UserCircleIcon } from "lucide-react";
import {
  HeartOutlined,
  HeartFilled,
  ShareAltOutlined,
  EnvironmentOutlined,
  HomeOutlined,
  DeleteOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import PropertyCard from "../../components/PropertyCard";
import useSiteConfiguration from "../../shared/hooks/useSiteConfiguration";
import useSocialNetwork from "../../shared/hooks/useSocialNetwork";
import Slider from "./Slider";

const { Text, Title, Paragraph } = Typography;
const { TextArea } = Input;

function SinglePageDetails() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [relevantPost, setRelevantPost] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSaved, setIsSaved] = useState(false);
  const [bookmarkLoading, setBookmarkLoading] = useState(false);
  const { currentUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const { config } = useSiteConfiguration();
  const { socialLinks } = useSocialNetwork();

  // Modal states
  const [isTourModalOpen, setIsTourModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [tourStep, setTourStep] = useState(1);
  const [form] = Form.useForm();

  // reCAPTCHA states
  const [sidebarRecaptchaValue, setSidebarRecaptchaValue] = useState(null);
  const [modalRecaptchaValue, setModalRecaptchaValue] = useState(null);
  const [tourRecaptchaValue, setTourRecaptchaValue] = useState(null);
  const [sidebarRecaptchaRef, setSidebarRecaptchaRef] = useState(null);
  const [modalRecaptchaRef, setModalRecaptchaRef] = useState(null);
  const [tourRecaptchaRef, setTourRecaptchaRef] = useState(null);

  // Form states
  const [tourForm, setTourForm] = useState({
    name: "",
    phone: "",
    message: "tour this property",
    selectedTimes: [{ date: "", time: "" }],
  });

  const [contactForm, setContactForm] = useState({
    name: "",
    phone: "",
    message: "I am interested in this property",
  });

  // Replace with your actual reCAPTCHA site key
  const RECAPTCHA_SITE_KEY =
    import.meta.env.VITE_REACT_APP_RECAPTCHA_SITE_KEY ||
    "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"; // Test key

  const formatLabel = (str) =>
    str.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  // Reset reCAPTCHA when modals close
  useEffect(() => {
    if (!isContactModalOpen && modalRecaptchaRef) {
      modalRecaptchaRef.reset();
      setModalRecaptchaValue(null);
    }
    if (!isTourModalOpen && tourRecaptchaRef) {
      tourRecaptchaRef.reset();
      setTourRecaptchaValue(null);
    }
  }, [isContactModalOpen, isTourModalOpen]);

  useEffect(() => {
    const trackPropertyView = async () => {
      if (!post?.id || !currentUser?.id) return;
      try {
        await apiRequest.post("/property/track-view", {
          propertyId: post?.id,
          userId: currentUser?.id,
        });
      } catch (error) {
        console.error("Failed to track property view:", error.message);
      }
    };
    trackPropertyView();
  }, [post?.id, currentUser?.id]);

  useEffect(() => {
    const fetchProperty = async () => {
      if (!slug) {
        setError("Invalid property ID");
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        console.log("Fetching property with slug:", slug);
        const response = await apiRequest.get(`/property-details/${slug}`);
        console.log("API Response - property:", response.data?.data?.property);
        console.log(
          "API Response - images:",
          response.data?.data?.property?.images
        );
        if (response.data?.success && response.data.data?.property) {
          const propertyData = response.data.data.property;
          if (propertyData.slug === slug) {
            setPost({
              ...propertyData,
              user: {
                username: propertyData.user.username || "Property Agent",
                avatar: propertyData.user?.avatar,
                email: propertyData.userEmail || "",
              },
              post: {
                utilities: propertyData.utilities || "Not specified",
                pet: propertyData.pet || "Not specified",
                income: propertyData.income || "Not specified",
                school: propertyData.school || "Information not available",
                bus: propertyData.bus || "Information not available",
                restaurant:
                  propertyData.restaurant || "Information not available",
              },
              isSaved: false,
            });
            setRelevantPost(response.data.data.relevantProperties || []);
            const bookmarks = JSON.parse(
              localStorage.getItem("bookmarks") || "[]"
            );
            setIsSaved(bookmarks.includes(propertyData.id));
          } else {
            setError("Property not found in response data");
          }
        } else {
          setError("Invalid API response structure");
        }
      } catch (err) {
        console.error(
          "Error fetching property:",
          err.response?.data || err.message
        );
        setError("Failed to load property details");
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
    return () => {
      setPost(null);
      setRelevantPost([]);
      setError(null);
    };
  }, [slug]);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!currentUser?.id) {
      toast.error("Please login or sign up");
      return;
    }
    if (!post?.id) {
      toast.error("Invalid property");
      return;
    }
    setBookmarkLoading(true);
    try {
      const payload = { userId: currentUser.id, propertyId: post.id };
      let response;
      const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");
      if (!isSaved) {
        response = await apiRequest.post("/property/bookmark", payload);
        if (response.data.success) {
          localStorage.setItem(
            "bookmarks",
            JSON.stringify([...bookmarks, post.id])
          );
          setIsSaved(true);
          toast.success("Property saved!");
        } else {
          throw new Error("Failed to add bookmark");
        }
      } else {
        response = await apiRequest.put("/property/bookmark", payload);
        if (response.data.success) {
          localStorage.setItem(
            "bookmarks",
            JSON.stringify(
              bookmarks.filter((bookmarkId) => bookmarkId !== post.id)
            )
          );
          setIsSaved(false);
          toast.success("Property removed from saved!");
        } else {
          throw new Error("Failed to remove bookmark");
        }
      }
    } catch (err) {
      console.error("Error handling bookmark:", err.message);
      toast.error(`Failed to ${isSaved ? "remove" : "add"} bookmark`);
    } finally {
      setBookmarkLoading(false);
    }
  };

  const handleContactSubmit = async (values) => {
    if (!currentUser) {
      navigate("/login");
      return;
    }
    if (!sidebarRecaptchaValue) {
      toast.error("Please complete the reCAPTCHA verification");
      return;
    }
    try {
      const payload = {
        name: values.name,
        phone: values.phone,
        message: values.message,
        propertyId: post.id,
        recaptchaToken: sidebarRecaptchaValue,
      };
      const response = await apiRequest.post(
        "/property/contact-user",
        payload,
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      if (response.data.success) {
        toast.success("Message sent successfully!");
        form.resetFields();
        setSidebarRecaptchaValue(null);
        if (sidebarRecaptchaRef) {
          sidebarRecaptchaRef.reset();
        }
      } else {
        throw new Error(response.data.message || "Failed to send message");
      }
    } catch (err) {
      console.error("Error sending message:", err.message);
      toast.error(err.response?.data?.message || "Failed to send message");
    }
  };

  const handleModalContactSubmit = async () => {
    if (!currentUser) {
      navigate("/login");
      return;
    }
    if (!modalRecaptchaValue) {
      toast.error("Please complete the reCAPTCHA verification");
      return;
    }
    if (!contactForm.name || !contactForm.phone) {
      toast.error("Please fill in all required fields");
      return;
    }
    try {
      const payload = {
        name: contactForm.name,
        phone: contactForm.phone,
        message: contactForm.message,
        propertyId: post.id,
        recaptchaToken: modalRecaptchaValue,
      };
      const response = await apiRequest.post(
        "/property/contact-user",
        payload,
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      if (response.data.success) {
        toast.success("Message sent successfully!");
        setIsContactModalOpen(false);
        setContactForm({
          name: "",
          phone: "",
          message: "I am interested in this property",
        });
        setModalRecaptchaValue(null);
        if (modalRecaptchaRef) {
          modalRecaptchaRef.reset();
        }
      } else {
        throw new Error(response.data.message || "Failed to send message");
      }
    } catch (err) {
      console.error("Error sending message:", err.message);
      toast.error(err.response?.data?.message || "Failed to send message");
    }
  };

  const handleTourSubmit = async () => {
    if (tourStep === 1) {
      const validTimes = tourForm.selectedTimes.filter(
        (time) => time.date && time.time
      );
      if (validTimes.length === 0) {
        toast.error("Please select at least one tour time");
        return;
      }
      setTourStep(2);
      return;
    }
    if (!currentUser) {
      navigate("/login");
      return;
    }
    if (!tourRecaptchaValue) {
      toast.error("Please complete the reCAPTCHA verification");
      return;
    }
    if (!tourForm.name || !tourForm.phone) {
      toast.error("Please fill in all required fields");
      return;
    }
    try {
      const validTimes = tourForm.selectedTimes.filter(
        (time) => time.date && time.time
      );
      const payload = {
        name: tourForm.name.trim(),
        phone: tourForm.phone.trim(),
        message: tourForm.message.trim(),
        tourTimes: validTimes,
        propertyId: post.id,
        recaptchaToken: tourRecaptchaValue,
      };
      const response = await apiRequest.post(
        "/property/tour-request",
        payload,
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      if (response.data.success) {
        toast.success("Tour request submitted successfully!");
        setIsTourModalOpen(false);
        setTourStep(1);
        setTourForm({
          name: "",
          phone: "",
          message: "tour this property",
          selectedTimes: [{ date: "", time: "" }],
        });
        setTourRecaptchaValue(null);
        if (tourRecaptchaRef) {
          tourRecaptchaRef.reset();
        }
      } else {
        throw new Error(
          response.data.message || "Failed to submit tour request"
        );
      }
    } catch (err) {
      console.error("Error submitting tour request:", err.message);
      toast.error(
        err.response?.data?.message || "Failed to submit tour request"
      );
    }
  };

  const getNextDays = (count = 7) => {
    const days = [];
    const today = new Date();
    for (let i = 0; i < count; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      days.push({
        date: date.toISOString().split("T")[0],
        dayName: date
          .toLocaleDateString("en-US", { weekday: "short" })
          .toUpperCase(),
        dayNumber: date.getDate(),
        monthName: date.toLocaleDateString("en-US", { month: "short" }),
      });
    }
    return days;
  };

  const availableDays = getNextDays(7);

  const updateTourTime = (index, field, value) => {
    setTourForm((prev) => ({
      ...prev,
      selectedTimes: prev.selectedTimes.map((time, i) =>
        i === index ? { ...time, [field]: value } : time
      ),
    }));
  };

  const allowedTimes = [
    "09:00 AM",
    "09:30 AM",
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "12:30 PM",
    "01:00 PM",
    "01:30 PM",
    "02:00 PM",
    "02:30 PM",
    "03:00 PM",
    "03:30 PM",
    "04:00 PM",
    "04:30 PM",
    "05:00 PM",
    "05:30 PM",
    "06:00 PM",
    "06:30 PM",
    "07:00 PM",
  ];

  const handleSidebarRecaptchaChange = (value) => {
    setSidebarRecaptchaValue(value);
  };

  const handleModalRecaptchaChange = (value) => {
    setModalRecaptchaValue(value);
  };

  const handleTourRecaptchaChange = (value) => {
    setTourRecaptchaValue(value);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card>
          <Title level={2}>Oops!</Title>
          <Paragraph>{error || "Property not found"}</Paragraph>
          <Button type="primary" onClick={() => navigate(-1)}>
            Go Back
          </Button>
        </Card>
      </div>
    );
  }

  const propertyImages =
    Array.isArray(post.images) && post.images.length > 0
      ? post.images.map(
          (img) =>
            img.url || "https://via.placeholder.com/800x500?text=Invalid+Image"
        )
      : ["https://via.placeholder.com/800x500?text=No+Image+Available"];

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Image Slider with Share Buttons */}
        <div className="relative">
          <Slider images={propertyImages} />
          <div className="absolute top-4 left-4 flex gap-2 z-10">
            <Button
              shape="circle"
              icon={<ShareAltOutlined />}
              onClick={() =>
                navigator.clipboard.writeText(window.location.href)
              }
              title="Copy Link"
            />
            <Button
              shape="circle"
              icon={<ShareAltOutlined />}
              href={`mailto:?subject=Check out this property&body=${window.location.href}`}
              title="Share by Email"
            />
            <Button
              shape="circle"
              icon={<ShareAltOutlined />}
              href={socialLinks?.facebookLink || "#"}
              target="_blank"
              rel="noopener noreferrer"
              title="Share on Facebook"
            />
            <Button
              shape="circle"
              icon={<Box size={16} />}
              title="3D Tour (Coming Soon)"
            />
            <Button
              shape="circle"
              icon={<Camera size={16} />}
              title="Video Tour (Coming Soon)"
            />
            <Button
              shape="circle"
              icon={<EnvironmentOutlined />}
              onClick={() => {
                const mapSection = document.getElementById("map");
                if (mapSection) {
                  mapSection.scrollIntoView({ behavior: "smooth" });
                }
              }}
              title="View Map"
            />
          </div>
        </div>

        {/* Main Content */}
        <Row gutter={[24, 24]}>
          {/* Left Column - Property Details */}
          <Col xs={24} lg={16}>
            <Card className="rounded-xl shadow-sm">
              {/* Property Header */}
              <div className="p-6 border-b">
                <Row justify="space-between" align="middle">
                  <Col>
                    <Title level={3}>{post.title}</Title>
                    <Space>
                      <EnvironmentOutlined />
                      <Text>
                        {post.address}, {post.city}, {post.state} {post.zip}
                      </Text>
                    </Space>
                    <Space className="mt-2">
                      <Text>{post.bedrooms} beds</Text>
                      <Text>• {post.bathrooms} baths</Text>
                      <Text>• {post.size} sqft</Text>
                      {post.lotSize && <Text>• Lot: {post.lotSize} sqft</Text>}
                      {post.yearBuilt && <Text>• Built: {post.yearBuilt}</Text>}
                    </Space>
                  </Col>
                  <Col>
                    <Statistic
                      title={post.type === "rent" ? "Monthly Rent" : "Price"}
                      value={post.price}
                      prefix="$"
                      valueStyle={{ color: "#1677ff" }}
                    />
                    <Space className="mt-4">
                      <Button
                        type="primary"
                        icon={<HomeOutlined />}
                        onClick={() => setIsTourModalOpen(true)}
                      >
                        {post.type === "rent"
                          ? "Request a Tour"
                          : "Schedule Tour"}
                      </Button>
                      {post.type === "buy" && (
                        <Button
                          type="default"
                          onClick={() => setIsContactModalOpen(true)}
                        >
                          Contact Agent
                        </Button>
                      )}
                    </Space>
                  </Col>
                </Row>
              </div>

              {/* Property Features */}
              <div className="p-6 border-b">
                <Title level={4}>Property Features</Title>
                <Row gutter={[16, 16]}>
                  {post.amenities && post.amenities.length > 0 && (
                    <Col xs={24} sm={12}>
                      <Text strong>Amenities:</Text>
                      <Space wrap>
                        {post.amenities.map((amenity, index) => (
                          <Tag key={index} color="blue">
                            {amenity}
                          </Tag>
                        ))}
                      </Space>
                    </Col>
                  )}
                  <Col xs={24} sm={12}>
                    <Text strong>Additional Features:</Text>
                    <Row gutter={16}>
                      <Col span={12}>
                        <Space direction="vertical">
                          <Text>Garage: {post.garage ? "Yes" : "No"}</Text>
                          <Text>Basement: {post.basement ? "Yes" : "No"}</Text>
                          <Text>
                            Fireplace: {post.fireplace ? "Yes" : "No"}
                          </Text>
                        </Space>
                      </Col>
                      <Col span={12}>
                        <Space direction="vertical">
                          <Text>Pool: {post.pool ? "Yes" : "No"}</Text>
                          <Text>
                            Furnished: {post.furnished ? "Yes" : "No"}
                          </Text>
                        </Space>
                      </Col>
                    </Row>
                  </Col>
                </Row>
              </div>

              {/* Price History */}
              <div className="p-6 border-b">
                <Title level={4}>Price History & Estimate</Title>
                <Row gutter={[16, 16]}>
                  <Col xs={24} sm={8}>
                    <Statistic
                      title={`${config?.name || "AksumBase"} Estimate`}
                      value={post.price}
                      prefix="$"
                      valueStyle={{ color: "#c99133" }}
                    />
                    <Text type="secondary">Confidence: High</Text>
                  </Col>
                  <Col xs={24} sm={8}>
                    <Text strong>Price History</Text>
                    <List
                      dataSource={[
                        `Listed for $${
                          post.price?.toLocaleString() || "N/A"
                        } on ${new Date(post.createdAt).toLocaleDateString()}`,
                        post.isSold &&
                          `Sold for $${
                            post.soldPrice?.toLocaleString() || "N/A"
                          } on ${new Date(post.soldAt).toLocaleDateString()}`,
                      ].filter(Boolean)}
                      renderItem={(item) => <List.Item>{item}</List.Item>}
                    />
                  </Col>
                </Row>
              </div>

              {/* Description */}
              <div className="p-6 border-b">
                <Title level={4}>Description</Title>
                <div
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(
                      post.description || "No description available"
                    ),
                  }}
                />
              </div>

              {/* Location & Neighborhood */}
              <div className="p-6 border-b" id="map">
                <Title level={4}>Location & Neighborhood</Title>
                <div className="h-64 lg:h-80 rounded-lg overflow-hidden mb-4 bg-gray-200 z-0 relative">
                  <Map items={[post]} />
                </div>
              </div>

              {/* Schools */}
              <div className="p-6 border-b">
                <Title level={4}>Schools</Title>
                <Text>
                  {post.post?.school || "School information coming soon."}
                </Text>
              </div>

              {/* Relevant Properties */}
              <div className="p-6">
                <Title level={4}>Relevant Properties</Title>
                {Array.isArray(relevantPost) && relevantPost.length > 0 ? (
                  <Row gutter={[16, 16]}>
                    {relevantPost.map((property) => (
                      <Col xs={24} sm={12} md={8} key={property.id}>
                        <Link to={`/property/${property.slug}`}>
                          <PropertyCard property={property} />
                        </Link>
                      </Col>
                    ))}
                  </Row>
                ) : (
                  <Text>No relevant properties available.</Text>
                )}
              </div>
            </Card>
          </Col>

          {/* Right Column - Sidebar */}
          <Col xs={24} lg={8}>
            <div className="sticky top-28 space-y-6">
              {/* Action Buttons */}
              <Space direction="vertical" style={{ width: "100%" }}>
                <Button
                  type="primary"
                  icon={isSaved ? <HeartFilled /> : <HeartOutlined />}
                  loading={bookmarkLoading}
                  onClick={handleSave}
                  block
                >
                  {bookmarkLoading
                    ? "Loading..."
                    : isSaved
                    ? "Saved"
                    : "Save Property"}
                </Button>
                <Button
                  type="default"
                  icon={<ShareAltOutlined />}
                  onClick={() => window.print()}
                  block
                >
                  Print Listing
                </Button>
              </Space>

              {/* Contact Agent / Schedule Tour */}
              <Card className="rounded-xl shadow-sm">
                <Title level={4}>
                  {post.type === "buy" ? "Contact Agent" : "Schedule a Tour"}
                </Title>
                <Space className="mb-4">
                  {post.user?.avatar ? (
                    <Avatar src={post.user.avatar} size={40} />
                  ) : (
                    <UserCircleIcon className="w-10 h-10 text-[#1e498c]" />
                  )}
                  <div>
                    <Text strong>
                      {post.user?.username || "Property Agent"}
                    </Text>
                    <br />
                    <Text type="secondary">
                      {formatLabel(post.listingType)}
                    </Text>
                  </div>
                </Space>
                {post.type === "buy" ? (
                  <Form
                    form={form}
                    onFinish={handleContactSubmit}
                    layout="vertical"
                  >
                    <Form.Item
                      name="name"
                      label="Name"
                      rules={[
                        { required: true, message: "Please enter your name" },
                      ]}
                    >
                      <Input placeholder="Your Name" />
                    </Form.Item>
                    <Form.Item
                      name="phone"
                      label="Phone"
                      rules={[
                        {
                          required: true,
                          message: "Please enter your phone number",
                        },
                      ]}
                    >
                      <Input placeholder="Your Phone" />
                    </Form.Item>
                    <Form.Item
                      name="message"
                      label="Message"
                      rules={[
                        { required: true, message: "Please enter a message" },
                      ]}
                    >
                      <TextArea
                        placeholder="Message"
                        rows={3}
                        defaultValue={`I'm interested in ${post.title} at ${post.address}`}
                      />
                    </Form.Item>
                    <Form.Item>
                      <ReCAPTCHA
                        ref={(ref) => setSidebarRecaptchaRef(ref)}
                        sitekey={RECAPTCHA_SITE_KEY}
                        onChange={handleSidebarRecaptchaChange}
                      />
                    </Form.Item>
                    <Form.Item>
                      <Button
                        type="primary"
                        htmlType="submit"
                        block
                        disabled={!sidebarRecaptchaValue}
                      >
                        Request Info
                      </Button>
                    </Form.Item>
                  </Form>
                ) : (
                  <>
                    <Button
                      type="primary"
                      onClick={() => setIsTourModalOpen(true)}
                      block
                    >
                      Request a Tour
                    </Button>
                    <Text type="secondary" className="block text-center mt-2">
                      Schedule a viewing at your convenience
                    </Text>
                  </>
                )}
              </Card>

              {/* Property Details */}
              <Card className="rounded-xl shadow-sm">
                <Title level={4}>Property Details</Title>
                <List
                  dataSource={[
                    {
                      title: "Utilities",
                      value: post.post?.utilities || "Not specified",
                    },
                    {
                      title: "Pet Policy",
                      value: post.post?.pet || "Not specified",
                    },
                    {
                      title: "Income Policy",
                      value: post.post?.income || "Not specified",
                    },
                  ]}
                  renderItem={(item) => (
                    <List.Item>
                      <List.Item.Meta
                        avatar={<HomeOutlined />}
                        title={item.title}
                        description={item.value}
                      />
                    </List.Item>
                  )}
                />
              </Card>

              {/* Nearby Places */}
              <Card className="rounded-xl shadow-sm">
                <Title level={4}>Nearby Places</Title>
                <List
                  dataSource={[
                    {
                      title: "School",
                      value: post.post?.school || "Information not available",
                    },
                    {
                      title: "Bus Stop",
                      value: post.post?.bus || "Information not available",
                    },
                    {
                      title: "Restaurant",
                      value:
                        post.post?.restaurant || "Information not available",
                    },
                  ]}
                  renderItem={(item) => (
                    <List.Item>
                      <List.Item.Meta
                        avatar={<EnvironmentOutlined />}
                        title={item.title}
                        description={item.value}
                      />
                    </List.Item>
                  )}
                />
              </Card>
            </div>
          </Col>
        </Row>

        {/* Tour Modal */}
        <Modal
          title={tourStep === 1 ? "Request a Tour" : "Confirm Your Tour"}
          open={isTourModalOpen}
          onCancel={() => {
            setIsTourModalOpen(false);
            setTourStep(1);
            setTourRecaptchaValue(null);
            if (tourRecaptchaRef) {
              tourRecaptchaRef.reset();
            }
          }}
          footer={null}
          width={600}
          className="rounded-xl"
        >
          <div className="space-y-4">
            <Card className="bg-gray-50">
              <Space>
                <img
                  src={propertyImages[0] || "https://via.placeholder.com/80x60"}
                  alt="Property"
                  className="w-20 h-16 object-cover rounded"
                />
                <div>
                  <Text strong>
                    {post.address}, {post.city}, {post.state} {post.zip}
                  </Text>
                  <br />
                  <Text type="secondary">
                    {post.bedrooms} bd | {post.bathrooms} ba | {post.size} sqft
                  </Text>
                </div>
              </Space>
            </Card>
            {tourStep === 1 ? (
              <div>
                <Card className="bg-blue-50 mb-4">
                  <Space>
                    <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <Text type="secondary">
                      Tip: Selecting multiple times helps schedule your tour
                      faster
                    </Text>
                  </Space>
                </Card>
                <Title level={5}>Select up to 3 times</Title>
                {tourForm.selectedTimes.map((timeSlot, index) => (
                  <Card key={index} className="mb-4">
                    {index > 0 && (
                      <Space className="mb-2">
                        <Text>Alternative time</Text>
                        <Button
                          type="text"
                          icon={<DeleteOutlined />}
                          onClick={() =>
                            setTourForm((prev) => ({
                              ...prev,
                              selectedTimes: prev.selectedTimes.filter(
                                (_, i) => i !== index
                              ),
                            }))
                          }
                          danger
                        />
                      </Space>
                    )}
                    <Row gutter={[16, 16]}>
                      <Col xs={24}>
                        <Text strong>Date</Text>
                        <div className="flex gap-2 overflow-x-auto py-2">
                          {availableDays.map((day) => (
                            <Button
                              className="!py-6"
                              key={day.date}
                              type={
                                timeSlot.date === day.date
                                  ? "primary"
                                  : "default"
                              }
                              onClick={() =>
                                updateTourTime(index, "date", day.date)
                              }
                            >
                              <div className="text-center">
                                <div>{day.dayName}</div>
                                <div>
                                  {day.monthName} {day.dayNumber}
                                </div>
                              </div>
                            </Button>
                          ))}
                        </div>
                      </Col>
                      <Col xs={24}>
                        <Text strong>Time</Text>
                        <Select
                          value={timeSlot.time}
                          onChange={(value) =>
                            updateTourTime(index, "time", value)
                          }
                          className="w-full"
                          placeholder="Select time"
                          disabled={!timeSlot.date}
                        >
                          {allowedTimes
                            .filter(
                              (time) =>
                                time === timeSlot.time ||
                                !tourForm.selectedTimes
                                  .filter((_, i) => i !== index)
                                  .some((slot) => slot.time === time)
                            )
                            .map((time) => (
                              <Select.Option key={time} value={time}>
                                {time.toLowerCase()}
                              </Select.Option>
                            ))}
                        </Select>
                      </Col>
                    </Row>
                  </Card>
                ))}
                {tourForm.selectedTimes.length < 3 && (
                  <Button
                    type="dashed"
                    icon={<PlusOutlined />}
                    onClick={() =>
                      setTourForm((prev) => ({
                        ...prev,
                        selectedTimes: [
                          ...prev.selectedTimes,
                          { date: "", time: "" },
                        ],
                      }))
                    }
                    block
                  >
                    Add a time
                  </Button>
                )}
                <Button
                  type="primary"
                  onClick={handleTourSubmit}
                  disabled={
                    !tourForm.selectedTimes.some(
                      (time) => time.date && time.time
                    )
                  }
                  block
                >
                  Next
                </Button>
              </div>
            ) : (
              <div>
                <Text type="secondary" className="mb-4 block">
                  How can we reach out to confirm the tour?
                </Text>
                <Form layout="vertical" onFinish={handleTourSubmit}>
                  <Form.Item label="Name" required>
                    <Input
                      value={tourForm.name}
                      onChange={(e) =>
                        setTourForm((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      placeholder="Your full name"
                    />
                  </Form.Item>
                  <Form.Item label="Phone" required>
                    <Input
                      value={tourForm.phone}
                      onChange={(e) =>
                        setTourForm((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }))
                      }
                      placeholder="Your phone number"
                    />
                  </Form.Item>
                  <Form.Item label="Message">
                    <TextArea
                      value={tourForm.message}
                      onChange={(e) =>
                        setTourForm((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      placeholder="Additional message"
                      rows={3}
                    />
                  </Form.Item>
                  <Form.Item>
                    <ReCAPTCHA
                      ref={(ref) => setTourRecaptchaRef(ref)}
                      sitekey={RECAPTCHA_SITE_KEY}
                      onChange={handleTourRecaptchaChange}
                    />
                  </Form.Item>
                  <Space>
                    <Button onClick={() => setTourStep(1)}>Back</Button>
                    <Button
                      type="primary"
                      htmlType="submit"
                      disabled={!tourRecaptchaValue}
                    >
                      Request Tour
                    </Button>
                  </Space>
                </Form>
              </div>
            )}
          </div>
        </Modal>

        {/* Contact Modal */}
        <Modal
          title="Contact Agent"
          open={isContactModalOpen}
          onCancel={() => {
            setIsContactModalOpen(false);
            setModalRecaptchaValue(null);
            if (modalRecaptchaRef) {
              modalRecaptchaRef.reset();
            }
          }}
          footer={null}
          width={600}
          className="rounded-xl"
        >
          <div className="space-y-4">
            <Card className="bg-gray-50">
              <Space>
                <img
                  src={propertyImages[0] || "https://via.placeholder.com/80x60"}
                  alt="Property"
                  className="w-20 h-16 object-cover rounded"
                />
                <div>
                  <Text strong>
                    {post.address}, {post.city}, {post.state} {post.zip}
                  </Text>
                  <br />
                  <Text type="secondary">
                    {post.bedrooms} bd | {post.bathrooms} ba | {post.size} sqft
                  </Text>
                </div>
              </Space>
            </Card>
            <Form layout="vertical" onFinish={handleModalContactSubmit}>
              <Form.Item label="Name" required>
                <Input
                  value={contactForm.name}
                  onChange={(e) =>
                    setContactForm((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                  placeholder="Your full name"
                />
              </Form.Item>
              <Form.Item label="Phone" required>
                <Input
                  value={contactForm.phone}
                  onChange={(e) =>
                    setContactForm((prev) => ({
                      ...prev,
                      phone: e.target.value,
                    }))
                  }
                  placeholder="Your phone number"
                />
              </Form.Item>
              <Form.Item label="Message">
                <TextArea
                  value={contactForm.message}
                  onChange={(e) =>
                    setContactForm((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                  placeholder="Your message"
                  rows={4}
                />
              </Form.Item>
              <Form.Item className="flex justify-center pb-4 mx-auto">
                <ReCAPTCHA
                  ref={(ref) => setModalRecaptchaRef(ref)}
                  sitekey={RECAPTCHA_SITE_KEY}
                  onChange={handleModalRecaptchaChange}
                />
              </Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                block
                disabled={!modalRecaptchaValue}
              >
                Contact Agent
              </Button>
            </Form>
          </div>
        </Modal>
      </div>
    </div>
  );
}

export default SinglePageDetails;
