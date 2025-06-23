// // // import {
// // //   ArchiveBoxIcon,
// // //   CheckIcon,
// // //   ClipboardDocumentListIcon,
// // //   ClockIcon,
// // //   ExclamationCircleIcon,
// // //   ExclamationTriangleIcon,
// // //   FlagIcon,
// // //   PencilIcon,
// // //   PlusIcon,
// // //   StarIcon,
// // //   TrashIcon,
// // //   XMarkIcon,
// // // } from "@heroicons/react/24/outline";
// // // import { useEffect, useState } from "react";
// // // import { toast } from "react-hot-toast";
// // // import { Link } from "react-router-dom";
// // // import Swal from "sweetalert2";
// // // import { apiRequest } from "../../../lib/apiRequest";

// // // const Moderation = () => {
// // //   const [activeTab, setActiveTab] = useState("listings");
// // //   const [posts, setPosts] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState(null);
// // //   const [selectedPosts, setSelectedPosts] = useState([]);
// // //   const [isEditing, setIsEditing] = useState(false);
// // //   const [currentPost, setCurrentPost] = useState(null);
// // //   const [postToDelete, setPostToDelete] = useState(null);
// // //   const [showCreateModal, setShowCreateModal] = useState(false);
// // //   const [formData, setFormData] = useState({
// // //     title: "",
// // //     price: "",
// // //     address: "",
// // //     city: "",
// // //     zip: "",
// // //     state: "",
// // //     type: "buy",
// // //     property: "single",
// // //     bedrooms: 1,
// // //     bathrooms: 1,
// // //     size: 0,
// // //     latitude: "",
// // //     longitude: "",
// // //   });

// // //   // Moderation filters
// // //   const [filters, setFilters] = useState({
// // //     region: "",
// // //     agentId: "",
// // //     postType: "",
// // //     flagged: "",
// // //     status: "all",
// // //   });

// // //   const filterOptions = {
// // //     type: ["buy", "rent"],
// // //     property: ["All Properties", "single", "apartment", "condo"],
// // //     city: ["All Cities", "Zurich", "Geneva", "Basel"],
// // //   };

// // //   const [reviews, setReviews] = useState([]);
// // //   const [logs, setLogs] = useState([]);
// // //   const [logsLoading, setLogsLoading] = useState(false);

// // //   // Add new states for Edit Review feature
// // //   const [isEditingReview, setIsEditingReview] = useState(false);
// // //   const [editingReview, setEditingReview] = useState(null);
// // //   const [reviewForm, setReviewForm] = useState({ content: "", rating: 1 });

// // //   // Add at the top, after other useState hooks:
// // //   const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
// // //   const [page, setPage] = useState(1);
// // //   const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);

// // //   // Add these state variables after your existing useState declarations
// // //   const [flaggedItems, setFlaggedItems] = useState([]);
// // //   const [flagFilters, setFlagFilters] = useState({
// // //     type: "all", // 'all', 'user-reported', 'ai-flagged'
// // //     status: "all", // 'all', 'pending', 'resolved'
// // //   });

// // //   // Add a placeholder for currentUser if not already present
// // //   // Replace with your actual user context/auth logic
// // //   const currentUser = { id: "user-123", username: "Moderator" };

// // //   // Add these state variables
// // //   const [reviewFilters, setReviewFilters] = useState({
// // //     status: "all",
// // //     reported: "all",
// // //   });

// // //   // In your useEffect for fetching data, reset page on tab/filter change:
// // //   useEffect(() => {
// // //     setPage(1); // Reset page on tab/filter change
// // //     if (activeTab === "flagged") {
// // //       fetchFlaggedItems();
// // //     } else if (activeTab === "reviews") {
// // //       fetchReviews();
// // //     } else if (activeTab === "logs") {
// // //       fetchLogs();
// // //     } else {
// // //       fetchPosts();
// // //     }
// // //   }, [filters, activeTab, flagFilters, reviewFilters]);

// // //   // Update fetchPosts to use SweetAlert2
// // //   const fetchPosts = async () => {
// // //     try {
// // //       setLoading(true);
// // //       const params = new URLSearchParams();
// // //       if (filters.region) params.append("region", filters.region);
// // //       if (filters.agentId) params.append("agentId", filters.agentId);
// // //       if (filters.postType) params.append("type", filters.postType);
// // //       if (filters.flagged) params.append("flagged", filters.flagged);
// // //       if (filters.status && filters.status !== "all")
// // //         params.append("status", filters.status);
// // //       const response = await apiRequest.get(`/property?${params.toString()}`);
// // //       setPosts(Array.isArray(response.data.data) ? response.data.data : []);
// // //       setLoading(false);
// // //     } catch (err) {
// // //       console.error("Error fetching posts:", err);
// // //       setError("Failed to load posts");
// // //       setLoading(false);
// // //       toast.error("Failed to load posts");
// // //       Swal.fire({
// // //         icon: "error",
// // //         title: "Error!",
// // //         text: "Failed to load posts",
// // //       });
// // //     }
// // //   };

// // //   // Fetch reviews
// // //   const fetchReviews = async () => {
// // //     try {
// // //       setLoading(true);
// // //       const params = new URLSearchParams();
// // //       if (reviewFilters.status !== "all")
// // //         params.append("status", reviewFilters.status);
// // //       if (reviewFilters.reported === "reported")
// // //         params.append("reported", "true");

// // //       const response = await apiRequest.get(`/reviews?${params.toString()}`);
// // //       if (response.data.success) {
// // //         setReviews(response.data.data);
// // //       } else {
// // //         toast.error("Failed to load reviews");
// // //       }
// // //     } catch (error) {
// // //       console.error("Error fetching reviews:", error);
// // //       toast.error("Failed to load reviews");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const fetchLogs = async () => {
// // //     setLogsLoading(true);
// // //     try {
// // //       const res = await apiRequest.get("/auditlog/");
// // //       console.log("Audit logs response:", res.data);
// // //       setLogs(res.data.data || []);
// // //     } catch (err) {
// // //       toast.error("Failed to load audit logs");
// // //       setLogs([]);
// // //     }
// // //     setLogsLoading(false);
// // //   };

// // //   // Handle form input changes
// // //   const handleInputChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setFormData({
// // //       ...formData,
// // //       [name]:
// // //         name === "price" ||
// // //         name === "bedrooms" ||
// // //         name === "bathrooms" ||
// // //         name === "size" ||
// // //         name === "zip" ||
// // //         name === "state"
// // //           ? Number(value)
// // //           : value,
// // //     });
// // //   };

// // //   // Update handleUpdatePost
// // //   const handleUpdatePost = async (e) => {
// // //     e.preventDefault();
// // //     try {
// // //       setLoading(true);
// // //       await apiRequest.put(`/property/${currentPost.id}`, formData);
// // //       setPosts(
// // //         posts.map((post) =>
// // //           post.id === currentPost.id ? { ...post, ...formData } : post
// // //         )
// // //       );
// // //       setIsEditing(false);
// // //       setCurrentPost(null);
// // //       toast.success("Property updated successfully");
// // //       Swal.fire({
// // //         icon: "success",
// // //         title: "Success!",
// // //         text: "Property updated successfully",
// // //         timer: 1500,
// // //         showConfirmButton: false,
// // //       });
// // //       fetchPosts(); // Remove unnecessary refresh
// // //     } catch (err) {
// // //       console.error("Error updating post:", err);
// // //       toast.error("Failed to update property");
// // //       Swal.fire({
// // //         icon: "error",
// // //         title: "Error!",
// // //         text: "Failed to update property",
// // //       });
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   // Delete post
// // //   const handleDeletePost = async (postId) => {
// // //     const result = await Swal.fire({
// // //       title: "Are you sure?",
// // //       text: "You want to delete this property?",
// // //       icon: "warning",
// // //       showCancelButton: true,
// // //       confirmButtonColor: "#3085d6",
// // //       cancelButtonColor: "#d33",
// // //       confirmButtonText: "Yes, delete it!",
// // //     });

// // //     if (result.isConfirmed) {
// // //       try {
// // //         setLoading(true);
// // //         await apiRequest.delete(`/property/${postId}`);
// // //         // Remove the post from the array immediately
// // //         setPosts(posts.filter((post) => post.id !== postId));
// // //         fetchPosts();
// // //         setSelectedPosts([]);
// // //         setPostToDelete(null);
// // //         toast.success("Property deleted successfully");
// // //         Swal.fire({
// // //           icon: "success",
// // //           title: "Deleted!",
// // //           text: "Property has been deleted.",
// // //           timer: 1500,
// // //           showConfirmButton: false,
// // //         });
// // //       } catch (err) {
// // //         console.error("Error deleting post:", err);
// // //         toast.error("Failed to delete property");
// // //         Swal.fire({
// // //           icon: "error",
// // //           title: "Error!",
// // //           text: "Failed to delete property",
// // //         });
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     }
// // //   };

// // //   // Edit post
// // //   const handleEdit = (post) => {
// // //     setCurrentPost(post);
// // //     setFormData({
// // //       title: post.title || "",
// // //       price: post.price || "",
// // //       address: post.address || "",
// // //       city: post.city || "",
// // //       zip: post.zip || "",
// // //       state: post.state || "",
// // //       type: post.type || "buy",
// // //       property: post.property || "single",
// // //       bedrooms: post.bedrooms || 1,
// // //       bathrooms: post.bathrooms || 1,
// // //       size: post.size || 0,
// // //       latitude: post.latitude || "",
// // //       longitude: post.longitude || "",
// // //     });
// // //     setIsEditing(true);
// // //   };

// // //   // Approve post
// // //   const handleApprovePost = async (postId) => {
// // //     const result = await Swal.fire({
// // //       title: "Are you sure?",
// // //       text: "You want to approve this property?",
// // //       icon: "warning",
// // //       showCancelButton: true,
// // //       confirmButtonColor: "#3085d6",
// // //     });
// // //     if (result.isConfirmed) {
// // //       try {
// // //         setLoading(true);
// // //         await apiRequest.put(`/property/${postId}/approve`);
// // //         // Update the posts array immediately
// // //         setPosts(
// // //           posts.map((post) =>
// // //             post.id === postId ? { ...post, status: "approved" } : post
// // //           )
// // //         );
// // //         toast.success("Property approved successfully");
// // //         Swal.fire({
// // //           icon: "success",
// // //           title: "Success!",
// // //           text: "Property approved successfully",
// // //           timer: 1500,
// // //           showConfirmButton: false,
// // //         });
// // //       } catch (err) {
// // //         console.error("Error approving post:", err);
// // //         toast.error("Failed to approve property");
// // //         Swal.fire({
// // //           icon: "error",
// // //           title: "Error!",
// // //           text: "Failed to approve property",
// // //         });
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     }
// // //   };

// // //   // Suspend post
// // //   const handleSuspendPost = async (postId) => {
// // //     const result = await Swal.fire({
// // //       title: "Are you sure?",
// // //       text: "You want to suspend this property?",
// // //       icon: "warning",
// // //       showCancelButton: true,
// // //       confirmButtonColor: "#3085d6",
// // //     });
// // //     if (result.isConfirmed) {
// // //       try {
// // //         setLoading(true);
// // //         await apiRequest.put(`/property/${postId}/suspend`);
// // //         // Update the posts array immediately
// // //         setPosts(
// // //           posts.map((post) =>
// // //             post.id === postId ? { ...post, status: "suspended" } : post
// // //           )
// // //         );
// // //         toast.success("Property suspended successfully");
// // //         Swal.fire({
// // //           icon: "success",
// // //           title: "Success!",
// // //           text: "Property suspended successfully",
// // //           timer: 1500,
// // //           showConfirmButton: false,
// // //         });
// // //       } catch (err) {
// // //         console.error("Error suspending post:", err);
// // //         toast.error("Failed to suspend property");
// // //         Swal.fire({
// // //           icon: "error",
// // //           title: "Error!",
// // //           text: "Failed to suspend property",
// // //         });
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     }
// // //   };

// // //   // Archive post
// // //   const handleArchivePost = async (postId) => {
// // //     const result = await Swal.fire({
// // //       title: "Are you sure?",
// // //       text: "You want to archive this property?",
// // //       icon: "warning",
// // //       showCancelButton: true,
// // //       confirmButtonColor: "#3085d6",
// // //     });
// // //     if (result.isConfirmed) {
// // //       try {
// // //         setLoading(true);
// // //         await apiRequest.put(`/property/${postId}/archive`);
// // //         // Update the posts array immediately
// // //         setPosts(
// // //           posts.map((post) =>
// // //             post.id === postId ? { ...post, status: "archived" } : post
// // //           )
// // //         );
// // //         toast.success("Property archived successfully");
// // //         Swal.fire({
// // //           icon: "success",
// // //           title: "Success!",
// // //           text: "Property archived successfully",
// // //           timer: 1500,
// // //           showConfirmButton: false,
// // //         });
// // //       } catch (err) {
// // //         console.error("Error archiving post:", err);
// // //         toast.error("Failed to archive property");
// // //         Swal.fire({
// // //           icon: "error",
// // //           title: "Error!",
// // //           text: "Failed to archive property",
// // //         });
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     }
// // //   };

// // //   // Handle bulk selection
// // //   const handleSelectPost = (postId) => {
// // //     if (selectedPosts.includes(postId)) {
// // //       setSelectedPosts(selectedPosts.filter((id) => id !== postId));
// // //     } else {
// // //       setSelectedPosts([...selectedPosts, postId]);
// // //     }
// // //   };

// // //   // Bulk actions
// // //   const handleBulkApprove = async () => {
// // //     const result = await Swal.fire({
// // //       title: "Are you sure?",
// // //       text: "You want to approve these properties?",
// // //       icon: "warning",
// // //       showCancelButton: true,
// // //       confirmButtonColor: "#3085d6",
// // //     });
// // //     if (result.isConfirmed) {
// // //       if (selectedPosts.length === 0) {
// // //         toast.error("Please select at least one property");
// // //         Swal.fire({
// // //           icon: "warning",
// // //           title: "Warning!",
// // //           text: "Please select at least one property",
// // //         });
// // //         return;
// // //       }

// // //       try {
// // //         setLoading(true);
// // //         await Promise.all(
// // //           selectedPosts.map((postId) =>
// // //             apiRequest.put(`/propery/${postId}/approve`)
// // //           )
// // //         );
// // //         // Update the posts array immediately
// // //         setPosts(
// // //           posts.map((post) =>
// // //             selectedPosts.includes(post.id)
// // //               ? { ...post, status: "approved" }
// // //               : post
// // //           )
// // //         );
// // //         setSelectedPosts([]);
// // //         toast.success("Selected properties approved successfully");
// // //         Swal.fire({
// // //           icon: "success",
// // //           title: "Success!",
// // //           text: "Selected properties approved successfully",
// // //           timer: 1500,
// // //           showConfirmButton: false,
// // //         });
// // //       } catch (err) {
// // //         console.error("Error approving posts:", err);
// // //         toast.error("Failed to approve selected properties");
// // //         Swal.fire({
// // //           icon: "error",
// // //           title: "Error!",
// // //           text: "Failed to approve selected properties",
// // //         });
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     }
// // //   };

// // //   // Suspend posts
// // //   const handleBulkSuspend = async () => {
// // //     const result = await Swal.fire({
// // //       title: "Are you sure?",
// // //       text: "You want to suspend these properties?",
// // //       icon: "warning",
// // //       showCancelButton: true,
// // //       confirmButtonColor: "#3085d6",
// // //     });
// // //     if (result.isConfirmed) {
// // //       try {
// // //         setLoading(true);
// // //         await Promise.all(
// // //           selectedPosts.map((postId) =>
// // //             apiRequest.put(`/property/${postId}/suspend`)
// // //           )
// // //         );

// // //         // Update the posts array with the suspended posts
// // //         setPosts(
// // //           posts.map((post) =>
// // //             selectedPosts.includes(post.id)
// // //               ? { ...post, status: "suspended" }
// // //               : post
// // //           )
// // //         );

// // //         setSelectedPosts([]);
// // //         toast.success("Selected properties suspended");
// // //         Swal.fire({
// // //           icon: "success",
// // //           title: "Success!",
// // //           text: "Selected properties suspended successfully",
// // //           timer: 1500,
// // //           showConfirmButton: false,
// // //         });
// // //       } catch (err) {
// // //         console.error("Error suspending posts:", err);
// // //         toast.error("Failed to suspend selected properties");
// // //         Swal.fire({
// // //           icon: "error",
// // //           title: "Error!",
// // //           text: "Failed to suspend selected properties",
// // //         });
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     }
// // //   };

// // //   // Archive posts
// // //   const handleBulkArchive = async () => {
// // //     const result = await Swal.fire({
// // //       title: "Are you sure?",
// // //       text: "You want to archive these properties?",
// // //       icon: "warning",
// // //       showCancelButton: true,
// // //       confirmButtonColor: "#3085d6",
// // //     });
// // //     if (result.isConfirmed) {
// // //       try {
// // //         setLoading(true);
// // //         await Promise.all(
// // //           selectedPosts.map((postId) =>
// // //             apiRequest.put(`/property/${postId}/archive`)
// // //           )
// // //         );

// // //         // Update the posts array with the archived posts
// // //         setPosts(
// // //           posts.map((post) =>
// // //             selectedPosts.includes(post.id)
// // //               ? { ...post, status: "archived" }
// // //               : post
// // //           )
// // //         );

// // //         setSelectedPosts([]);
// // //         toast.success("Selected properties archived");
// // //         Swal.fire({
// // //           icon: "success",
// // //           title: "Success!",
// // //           text: "Selected properties archived successfully",
// // //           timer: 1500,
// // //           showConfirmButton: false,
// // //         });
// // //       } catch (err) {
// // //         console.error("Error archiving posts:", err);
// // //         toast.error("Failed to archive selected properties");
// // //         Swal.fire({
// // //           icon: "error",
// // //           title: "Error!",
// // //           text: "Failed to archive selected properties",
// // //         });
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     }
// // //   };

// // //   // Delete posts
// // //   const handleBulkDelete = async () => {
// // //     const result = await Swal.fire({
// // //       title: "Are you sure?",
// // //       text: "You want to delete these properties?",
// // //       icon: "warning",
// // //       showCancelButton: true,
// // //       confirmButtonColor: "#3085d6",
// // //     });
// // //     if (result.isConfirmed) {
// // //       try {
// // //         setLoading(true);
// // //         await Promise.all(
// // //           selectedPosts.map((postId) =>
// // //             apiRequest.delete(`/property/${postId}`)
// // //           )
// // //         );
// // //         setPosts(posts.filter((post) => !selectedPosts.includes(post.id)));
// // //         setSelectedPosts([]);
// // //         toast.success("Selected properties deleted");
// // //         Swal.fire({
// // //           icon: "success",
// // //           title: "Success!",
// // //           text: "Selected properties deleted successfully",
// // //           timer: 1500,
// // //           showConfirmButton: false,
// // //         });
// // //       } catch (err) {
// // //         console.error("Error deleting posts:", err);
// // //         toast.error("Failed to delete selected properties");
// // //         Swal.fire({
// // //           icon: "error",
// // //           title: "Error!",
// // //           text: "Failed to delete selected properties",
// // //         });
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     }
// // //   };

// // //   // Select all posts
// // //   const handleSelectAll = (e) => {
// // //     if (e.target.checked) {
// // //       setSelectedPosts(posts.map((post) => post.id));
// // //       Swal.fire({
// // //         icon: "success",
// // //         title: "Success!",
// // //         text: "All properties selected",
// // //         timer: 1500,
// // //         showConfirmButton: false,
// // //       });
// // //     } else {
// // //       setSelectedPosts([]);
// // //       Swal.fire({
// // //         icon: "success",
// // //         title: "Success!",
// // //         text: "All properties deselected",
// // //         timer: 1500,
// // //         showConfirmButton: false,
// // //       });
// // //     }
// // //   };
// // //   const tabs = [
// // //     { id: "listings", name: "Listings Audit", icon: ClipboardDocumentListIcon },
// // //     { id: "flagged", name: "Flagged Content", icon: FlagIcon },
// // //     { id: "reviews", name: "Review Moderation", icon: StarIcon },
// // //     { id: "logs", name: "Audit Logs", icon: ClockIcon },
// // //   ];

// // //   // Moderation filter UI
// // //   const renderFilters = () => (
// // //     <div className="bg-white shadow rounded-lg p-4 mb-4">
// // //       <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
// // //         {/* Region Filter */}
// // //         <div>
// // //           <label
// // //             htmlFor="region"
// // //             className="block text-sm font-medium text-[#416577]"
// // //           >
// // //             Region
// // //           </label>
// // //           <select
// // //             name="region"
// // //             id="region"
// // //             value={filters.region}
// // //             onChange={(e) => setFilters({ ...filters, region: e.target.value })}
// // //             className="mt-1 block w-full rounded-md border-[#416577]/20 py-2 px-3 text-base focus:border-[#4C924D] focus:outline-none focus:ring-[#4C924D] sm:text-sm"
// // //           >
// // //             <option value="">All Regions</option>
// // //             {filterOptions.city.map((city) => (
// // //               <option key={city} value={city}>
// // //                 {city}
// // //               </option>
// // //             ))}
// // //           </select>
// // //         </div>
// // //         {/* Agent ID Filter */}
// // //         <div>
// // //           <label
// // //             htmlFor="agentId"
// // //             className="block text-sm font-medium text-[#416577]"
// // //           >
// // //             Agent ID
// // //           </label>
// // //           <input
// // //             type="text"
// // //             name="agentId"
// // //             id="agentId"
// // //             value={filters.agentId}
// // //             onChange={(e) =>
// // //               setFilters({ ...filters, agentId: e.target.value })
// // //             }
// // //             placeholder="Agent/User ID"
// // //             className="mt-1 block w-full rounded-md border-[#416577]/20 py-2 px-3 text-base focus:border-[#4C924D] focus:outline-none focus:ring-[#4C924D] sm:text-sm"
// // //           />
// // //         </div>
// // //         {/* Post Type Filter */}
// // //         <div>
// // //           <label
// // //             htmlFor="postType"
// // //             className="block text-sm font-medium text-[#416577]"
// // //           >
// // //             Post Type
// // //           </label>
// // //           <select
// // //             name="postType"
// // //             id="postType"
// // //             value={filters.postType}
// // //             onChange={(e) =>
// // //               setFilters({ ...filters, postType: e.target.value })
// // //             }
// // //             className="mt-1 block w-full rounded-md border-[#416577]/20 py-2 px-3 text-base focus:border-[#4C924D] focus:outline-none focus:ring-[#4C924D] sm:text-sm"
// // //           >
// // //             <option value="">All Types</option>
// // //             {filterOptions.type.map((type) => (
// // //               <option key={type} value={type}>
// // //                 {type}
// // //               </option>
// // //             ))}
// // //           </select>
// // //         </div>
// // //         {/* Flagged Filter */}
// // //         <div>
// // //           <label
// // //             htmlFor="flagged"
// // //             className="block text-sm font-medium text-[#416577]"
// // //           >
// // //             Flagged
// // //           </label>
// // //           <select
// // //             name="flagged"
// // //             id="flagged"
// // //             value={filters.flagged}
// // //             onChange={(e) =>
// // //               setFilters({ ...filters, flagged: e.target.value })
// // //             }
// // //             className="mt-1 block w-full rounded-md border-[#416577]/20 py-2 px-3 text-base focus:border-[#4C924D] focus:outline-none focus:ring-[#4C924D] sm:text-sm"
// // //           >
// // //             <option value="">All</option>
// // //             <option value="true">Flagged</option>
// // //             <option value="false">Not Flagged</option>
// // //           </select>
// // //         </div>
// // //       </div>
// // //       <div className="flex justify-end mt-4">
// // //         <button
// // //           className="px-3 py-1 bg-gray-200 text-[#416577] rounded"
// // //           onClick={() =>
// // //             setFilters({ region: "", agentId: "", postType: "", flagged: "" })
// // //           }
// // //           type="button"
// // //         >
// // //           Reset Filters
// // //         </button>
// // //       </div>
// // //     </div>
// // //   );

// // //   // Add handlers for flag/report/AI-flag
// // //   const handleFlagPost = async (id) => {
// // //     const result = await Swal.fire({
// // //       title: "Are you sure?",
// // //       text: "You want to flag this property?",
// // //       icon: "warning",
// // //       showCancelButton: true,
// // //       confirmButtonColor: "#3085d6",
// // //     });
// // //     if (result.isConfirmed) {
// // //       const reason = prompt("Enter flag reason:");
// // //       if (!reason) return;
// // //       await apiRequest.put(`/posts/${id}/flag`, { flagReason: reason });
// // //       Swal.fire({
// // //         icon: "success",
// // //         title: "Success!",
// // //         text: "Property flagged successfully",
// // //         timer: 1500,
// // //         showConfirmButton: false,
// // //       });
// // //       fetchFlaggedItems();
// // //     }
// // //   };

// // //   const handleReportPost = async (id) => {
// // //     try {
// // //       const result = await Swal.fire({
// // //         title: "Report Property",
// // //         input: "textarea",
// // //         inputLabel: "Reason for reporting",
// // //         inputPlaceholder: "Enter your reason...",
// // //         showCancelButton: true,
// // //         confirmButtonColor: "#4C924D",
// // //         cancelButtonColor: "#d33",
// // //         confirmButtonText: "Submit Report",
// // //       });

// // //       if (result.isConfirmed && result.value) {
// // //         await apiRequest.put(`/posts/${id}/report`, {
// // //           userId: currentUser.id,
// // //           reportReason: result.value,
// // //         });
// // //         toast.success("Property reported successfully");
// // //         fetchFlaggedItems();
// // //       }
// // //     } catch (err) {
// // //       console.error("Error reporting post:", err);
// // //       toast.error("Failed to report property");
// // //     }
// // //   };

// // //   // Add this function after your existing fetch functions
// // //   const fetchFlaggedItems = async () => {
// // //     try {
// // //       setLoading(true);
// // //       const params = new URLSearchParams();
// // //       if (flagFilters.type !== "all") params.append("type", flagFilters.type);
// // //       if (flagFilters.status !== "all")
// // //         params.append("status", flagFilters.status);

// // //       const response = await apiRequest.get(
// // //         `/posts/flagged?${params.toString()}`
// // //       );
// // //       // Only show items with flagStatus === 'pending' OR reportedBy is a non-empty array
// // //       const filtered = (response.data.data || []).filter(
// // //         (item) =>
// // //           item.flagStatus === "pending" ||
// // //           (Array.isArray(item.reportedBy) && item.reportedBy.length > 0)
// // //       );
// // //       setFlaggedItems(filtered);
// // //       setLoading(false);
// // //     } catch (err) {
// // //       console.error("Error fetching flagged items:", err);
// // //       toast.error("Failed to load flagged items");
// // //       setLoading(false);
// // //     }
// // //   };

// // //   // Approve a flagged item
// // //   const handleApprove = async (postId) => {
// // //     try {
// // //       const result = await Swal.fire({
// // //         title: "Are you sure?",
// // //         text: "You want to approve this property?",
// // //         icon: "warning",
// // //         showCancelButton: true,
// // //         confirmButtonColor: "#3085d6",
// // //       });
// // //       if (result.isConfirmed) {
// // //         const response = await apiRequest.put(`/posts/${postId}/flag/approve`);

// // //         if (response.data.success) {
// // //           // Update the local state to remove the approved post
// // //           setFlaggedItems((prevItems) =>
// // //             prevItems.filter((item) => item.id !== postId)
// // //           );
// // //           Swal.fire({
// // //             icon: "success",
// // //             title: "Success!",
// // //             text: "Property approved successfully",
// // //             timer: 1500,
// // //             showConfirmButton: false,
// // //           });

// // //           // Refresh the flagged items list
// // //           fetchFlaggedItems();
// // //         }
// // //       }
// // //     } catch (err) {
// // //       console.error("Error approving flagged item:", err);
// // //       toast.error("Failed to approve flagged item");
// // //     }
// // //   };

// // //   // Edit flagged item (open modal or inline edit as needed)
// // //   const handleEditFlagged = (item) => {
// // //     setIsEditing(true);
// // //     setCurrentPost(item);
// // //     setFormData({
// // //       title: item.title,
// // //       price: item.price,
// // //       address: item.address,
// // //       city: item.city,
// // //       type: item.type,
// // //       property: item.property,
// // //       bedrooms: item.bedrooms,
// // //       bathrooms: item.bathrooms,
// // //       size: item.size,
// // //       latitude: item.latitude,
// // //       longitude: item.longitude,
// // //     });
// // //   };

// // //   // review Moderation component

// // //   const handleApproveReview = async (reviewId) => {
// // //     try {
// // //       const result = await Swal.fire({
// // //         title: "Approve Review",
// // //         text: "Are you sure you want to approve this review?",
// // //         icon: "warning",
// // //         showCancelButton: true,
// // //         confirmButtonColor: "#3085d6",
// // //       });

// // //       if (result.isConfirmed) {
// // //         await apiRequest.put(`/reviews/${reviewId}/approve`);
// // //         Swal.fire({
// // //           icon: "success",
// // //           title: "Success!",
// // //           text: "Review approved successfully",
// // //           timer: 1500,
// // //           showConfirmButton: false,
// // //         });
// // //         fetchReviews();
// // //       }
// // //     } catch (error) {
// // //       console.error("Error approving review:", error);
// // //       toast.error("Failed to approve review");
// // //     }
// // //   };

// // //   const handleEditReview = async (review) => {
// // //     try {
// // //       const result = await Swal.fire({
// // //         title: "Edit Review",
// // //         html: `
// // //         <div class="mb-4">
// // //           <label class="block text-sm font-medium text-gray-700">Rating</label>
// // //           <input type="number" id="rating" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
// // //                  min="1" max="5" value="${review.rating}">
// // //         </div>
// // //         <div>
// // //           <label class="block text-sm font-medium text-gray-700">Comment</label>
// // //           <textarea id="comment" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
// // //                     rows="3">${review.comment}</textarea>
// // //         </div>
// // //       `,
// // //         showCancelButton: true,
// // //         confirmButtonColor: "#3085d6",
// // //         preConfirm: () => {
// // //           return {
// // //             rating: document.getElementById("rating").value,
// // //             comment: document.getElementById("comment").value,
// // //           };
// // //         },
// // //       });

// // //       if (result.isConfirmed) {
// // //         await apiRequest.put(`/reviews/${review.id}/edit`, result.value);
// // //         Swal.fire({
// // //           icon: "success",
// // //           title: "Success!",
// // //           text: "Review updated successfully",
// // //           timer: 1500,
// // //           showConfirmButton: false,
// // //         });
// // //         fetchReviews();
// // //       }
// // //     } catch (error) {
// // //       console.error("Error editing review:", error);
// // //       toast.error("Failed to edit review");
// // //     }
// // //   };

// // //   const handleDeleteReview = async (reviewId) => {
// // //     try {
// // //       const result = await Swal.fire({
// // //         title: "Delete Review",
// // //         text: "Are you sure you want to delete this review?",
// // //         icon: "warning",
// // //         showCancelButton: true,
// // //         confirmButtonColor: "#d33",
// // //       });

// // //       if (result.isConfirmed) {
// // //         await apiRequest.delete(`/reviews/${reviewId}`);
// // //         Swal.fire({
// // //           icon: "success",
// // //           title: "Success!",
// // //           text: "Review deleted successfully",
// // //           timer: 1500,
// // //           showConfirmButton: false,
// // //         });
// // //         fetchReviews();
// // //       }
// // //     } catch (error) {
// // //       console.error("Error deleting review:", error);
// // //       toast.error("Failed to delete review");
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     if (showCreateModal) {
// // //       document.body.style.overflow = "hidden";
// // //     } else {
// // //       document.body.style.overflow = "";
// // //     }
// // //     return () => {
// // //       document.body.style.overflow = "";
// // //     };
// // //   }, [showCreateModal]);

// // //   useEffect(() => {
// // //     if (activeTab === "reviews") fetchReviews();
// // //   }, [activeTab]);

// // //   useEffect(() => {
// // //     if (activeTab === "logs") fetchLogs();
// // //   }, [activeTab]);

// // //   // Add this helper and pagination logic after your fetch functions:
// // //   let currentData;
// // //   if (activeTab === "listings") currentData = Array.isArray(posts) ? posts : [];
// // //   else if (activeTab === "reviews")
// // //     currentData = Array.isArray(reviews) ? reviews : [];
// // //   else if (activeTab === "logs") currentData = Array.isArray(logs) ? logs : [];
// // //   else if (activeTab === "flagged")
// // //     currentData = Array.isArray(flaggedItems) ? flaggedItems : [];
// // //   else currentData = [];

// // //   const totalPages = Math.ceil(currentData.length / pageSize);
// // //   const paginatedData = currentData.slice(
// // //     (page - 1) * pageSize,
// // //     page * pageSize
// // //   );

// // //   if (loading && posts.length === 0) {
// // //     return (
// // //       <div className="flex items-center justify-center h-screen">
// // //         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4C924D]"></div>
// // //       </div>
// // //     );
// // //   }

// // //   if (error && posts.length === 0) {
// // //     return <div className="text-center text-[#E91D24] p-4">{error}</div>;
// // //   }

// // //   return (
// // //     <div className="space-y-6">
// // //       {renderFilters()}
// // //       {/* Tabs */}
// // //       <div className="border-b border-[#416577]/20">
// // //         <nav className="-mb-px flex space-x-8">
// // //           {tabs.map((tab) => (
// // //             <button
// // //               key={tab.id}
// // //               onClick={() => setActiveTab(tab.id)}
// // //               className={`${
// // //                 activeTab === tab.id
// // //                   ? "border-[#4C924D] text-[#4C924D]"
// // //                   : "border-transparent text-[#416577]/60 hover:text-[#416577] hover:border-[#416577]/30"
// // //               } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
// // //             >
// // //               <tab.icon className="h-5 w-5 mr-2" />
// // //               {tab.name}
// // //             </button>
// // //           ))}
// // //         </nav>
// // //       </div>

// // //       {/* Create New Property Button */}
// // //       <div className="flex justify-end">
// // //         <Link to="/list-property">
// // //           <button
// // //             onClick={() => setShowCreateModal(true)}
// // //             className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-[#4C924D] hover:bg-[#4C924D]/90"
// // //           >
// // //             <PlusIcon className="h-5 w-5 mr-2" />
// // //             Add New Property
// // //           </button>
// // //         </Link>
// // //       </div>

// // //       {/* Bulk Actions */}
// // //       <div className="flex gap-2 mb-2">
// // //         <button
// // //           className="flex items-center px-3 py-1 bg-green-600 text-white rounded disabled:opacity-50"
// // //           disabled={selectedPosts.length === 0}
// // //           onClick={handleBulkApprove}
// // //         >
// // //           <CheckIcon className="h-5 w-5 mr-2" />
// // //           Approve Selected
// // //         </button>
// // //         <button
// // //           className="flex items-center px-3 py-1 bg-red-600 text-white rounded disabled:opacity-50"
// // //           disabled={selectedPosts.length === 0}
// // //           onClick={handleBulkArchive}
// // //         >
// // //           <ArchiveBoxIcon className="h-5 w-5 mr-2" />
// // //           Archive Selected
// // //         </button>
// // //         <button
// // //           className="flex items-center px-3 py-1 bg-red-600 text-white rounded disabled:opacity-50"
// // //           disabled={selectedPosts.length === 0}
// // //           onClick={handleBulkSuspend}
// // //         >
// // //           <XMarkIcon className="h-5 w-5 mr-2" />
// // //           Suspend Selected
// // //         </button>
// // //         <button
// // //           className="flex items-center px-3 py-1 bg-red-700 text-white rounded disabled:opacity-50"
// // //           disabled={selectedPosts.length === 0}
// // //           onClick={handleBulkDelete}
// // //         >
// // //           <TrashIcon className="h-5 w-5 mr-2" />
// // //           Delete Selected
// // //         </button>
// // //       </div>

// // //       {/* Content Area */}
// // //       {activeTab === "listings" && (
// // //         <div className="bg-white rounded-lg shadow">
// // //           <div className="px-4 py-5 sm:px-6">
// // //             <h3 className="text-lg leading-6 font-medium text-[#416577]">
// // //               Property Listings
// // //             </h3>
// // //           </div>
// // //           <div className="border-t border-[#416577]/20">
// // //             <div className="overflow-x-auto">
// // //               <table className="min-w-full divide-y divide-[#416577]/20">
// // //                 <thead className="bg-[#416577]/5">
// // //                   <tr>
// // //                     <th className="px-4 py-2 text-center">
// // //                       <input
// // //                         type="checkbox"
// // //                         checked={
// // //                           selectedPosts.length === posts.length &&
// // //                           posts.length > 0
// // //                         }
// // //                         onChange={handleSelectAll}
// // //                       />
// // //                     </th>
// // //                     <th
// // //                       scope="col"
// // //                       className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                     >
// // //                       Listing
// // //                     </th>
// // //                     <th
// // //                       scope="col"
// // //                       className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                     >
// // //                       Type
// // //                     </th>
// // //                     <th
// // //                       scope="col"
// // //                       className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                     >
// // //                       City
// // //                     </th>
// // //                     <th
// // //                       scope="col"
// // //                       className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                     >
// // //                       Price
// // //                     </th>
// // //                     <th
// // //                       scope="col"
// // //                       className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                     >
// // //                       Status
// // //                     </th>
// // //                     <th
// // //                       scope="col"
// // //                       className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                     >
// // //                       Flag/Report
// // //                     </th>
// // //                     <th
// // //                       scope="col"
// // //                       className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                     >
// // //                       Date
// // //                     </th>
// // //                     <th
// // //                       scope="col"
// // //                       className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                     >
// // //                       Actions
// // //                     </th>
// // //                   </tr>
// // //                 </thead>
// // //                 <tbody className="bg-white divide-y divide-[#416577]/20">
// // //                   {loading ? (
// // //                     <tr>
// // //                       <td colSpan={8} className="text-center py-8">
// // //                         Loading...
// // //                       </td>
// // //                     </tr>
// // //                   ) : paginatedData.length === 0 ? (
// // //                     <tr>
// // //                       <td colSpan={8} className="text-center py-8">
// // //                         No listings found.
// // //                       </td>
// // //                     </tr>
// // //                   ) : (
// // //                     paginatedData.map((post) => (
// // //                       <tr key={post.id}>
// // //                         <td className="px-4 py-2 text-center">
// // //                           <input
// // //                             type="checkbox"
// // //                             checked={selectedPosts.includes(post.id)}
// // //                             onChange={() => handleSelectPost(post.id)}
// // //                           />
// // //                         </td>
// // //                         <td className="px-6 py-4 whitespace-nowrap">
// // //                           <div className="text-sm font-medium text-[#416577]">
// // //                             {post.title}
// // //                           </div>
// // //                         </td>
// // //                         <td className="px-6 py-4 whitespace-nowrap">
// // //                           <span
// // //                             className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
// // //                               post.type === "buy"
// // //                                 ? "bg-[#4C924D]/10 text-[#4C924D]"
// // //                                 : "bg-[#E1C521]/10 text-black "
// // //                             }`}
// // //                           >
// // //                             {post.type}
// // //                           </span>
// // //                         </td>
// // //                         <td className="px-6 py-4 whitespace-nowrap text-sm text-[#416577]/60">
// // //                           {post.city}
// // //                         </td>
// // //                         <td className="px-6 py-4 whitespace-nowrap text-sm text-[#416577]/60">
// // //                           ${post.price?.toLocaleString()}
// // //                         </td>
// // //                         <td className="px-6 py-4 whitespace-nowrap">
// // //                           <span
// // //                             className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
// // //                               post.status === "approved"
// // //                                 ? "bg-[#4C924D]/10 text-[#4C924D]"
// // //                                 : post.status === "suspended"
// // //                                 ? "bg-[#E91D56]/10 text-[#E91D24]"
// // //                                 : post.status === "archived"
// // //                                 ? "bg-[#E1C521]/10 text-[#416577]"
// // //                                 : "bg-[#E1C521]/10 text-[#E1C521]"
// // //                             }`}
// // //                           >
// // //                             {post.status || "Active"}
// // //                           </span>
// // //                         </td>
// // //                         <td className="px-6 py-4 whitespace-nowrap text-sm text-[#416577]/60">
// // //                           {post.aiFlagged
// // //                             ? "Flagged"
// // //                             : post.reportedBy?.length > 0
// // //                             ? "Reported"
// // //                             : "None"}
// // //                         </td>
// // //                         <td className="px-6 py-4 whitespace-nowrap text-sm text-[#416577]/60">
// // //                           {new Date(post.createdAt).toLocaleDateString()}
// // //                         </td>
// // //                         <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
// // //                           <div className="flex space-x-2">
// // //                             <button
// // //                               className="text-[#4C924D] hover:text-[#4C924D]/80"
// // //                               onClick={() => handleApprovePost(post.id)}
// // //                               title="Approve"
// // //                             >
// // //                               <CheckIcon className="h-5 w-5" />
// // //                             </button>
// // //                             <button
// // //                               className="text-[#E91D24] hover:text-[#E91D24]/80"
// // //                               onClick={() => handleSuspendPost(post.id)}
// // //                               title="Suspend"
// // //                             >
// // //                               <XMarkIcon className="h-5 w-5" />
// // //                             </button>
// // //                             <button
// // //                               className="text-[#416577] hover:text-[#416577]/80"
// // //                               onClick={() => handleArchivePost(post.id)}
// // //                               title="Archive"
// // //                             >
// // //                               <ArchiveBoxIcon className="h-5 w-5" />
// // //                             </button>
// // //                             <button
// // //                               className="text-[#E1C521] hover:text-[#E1C521]/80"
// // //                               onClick={() => handleEdit(post)}
// // //                               title="Edit"
// // //                             >
// // //                               <PencilIcon className="h-5 w-5" />
// // //                             </button>
// // //                             <button
// // //                               className="text-[#E91D24] hover:text-[#E91D24]/80"
// // //                               onClick={() => {
// // //                                 setPostToDelete(post);
// // //                               }}
// // //                               title="Delete"
// // //                             >
// // //                               <TrashIcon className="h-5 w-5" />
// // //                             </button>
// // //                             <button
// // //                               className="text-blue-500 hover:text-blue-700"
// // //                               onClick={() => handleFlagPost(post.id)}
// // //                               title="Flag (System)"
// // //                             >
// // //                               <ExclamationCircleIcon className="h-5 w-5" />
// // //                             </button>
// // //                             <button
// // //                               onClick={() => handleReportPost(post.id)}
// // //                               className="text-red-600 hover:text-red-800"
// // //                               title="Report"
// // //                             >
// // //                               <FlagIcon className="h-5 w-5" />
// // //                             </button>
// // //                           </div>
// // //                         </td>
// // //                       </tr>
// // //                     ))
// // //                   )}
// // //                 </tbody>
// // //               </table>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       )}

// // //       {activeTab === "flagged" && (
// // //         <div className="bg-white rounded-lg shadow">
// // //           <div className="p-4">
// // //             <div className="flex justify-between items-center mb-4">
// // //               <h2 className="text-lg font-semibold">Flagged Content</h2>
// // //               <div className="flex gap-4">
// // //                 <select
// // //                   value={flagFilters.type}
// // //                   onChange={(e) =>
// // //                     setFlagFilters((f) => ({ ...f, type: e.target.value }))
// // //                   }
// // //                   className="border rounded px-2 py-1"
// // //                 >
// // //                   <option value="all">All Types</option>
// // //                   <option value="user-reported">User Reported</option>
// // //                   <option value="ai-flagged">AI Flagged</option>
// // //                 </select>
// // //                 <select
// // //                   value={flagFilters.status}
// // //                   onChange={(e) =>
// // //                     setFlagFilters((f) => ({ ...f, status: e.target.value }))
// // //                   }
// // //                   className="border rounded px-2 py-1"
// // //                 >
// // //                   <option value="all">All Status</option>
// // //                   <option value="pending">Pending</option>
// // //                   <option value="resolved">Resolved</option>
// // //                 </select>
// // //               </div>
// // //             </div>
// // //             <table className="min-w-full">
// // //               <thead className="bg-[#416577]/5">
// // //                 <tr>
// // //                   <th
// // //                     scope="col"
// // //                     className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                   >
// // //                     Type
// // //                   </th>
// // //                   <th
// // //                     scope="col"
// // //                     className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                   >
// // //                     Content
// // //                   </th>
// // //                   <th
// // //                     scope="col"
// // //                     className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                   >
// // //                     Reason
// // //                   </th>
// // //                   <th
// // //                     scope="col"
// // //                     className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                   >
// // //                     Flagged By
// // //                   </th>
// // //                   <th
// // //                     scope="col"
// // //                     className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                   >
// // //                     Status
// // //                   </th>
// // //                   <th
// // //                     scope="col"
// // //                     className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                   >
// // //                     Actions
// // //                   </th>
// // //                   <th
// // //                     scope="col"
// // //                     className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                   >
// // //                     Report
// // //                   </th>
// // //                 </tr>
// // //               </thead>
// // //               <tbody>
// // //                 {loading ? (
// // //                   <tr>
// // //                     <td colSpan={7} className="text-center py-8">
// // //                       Loading...
// // //                     </td>
// // //                   </tr>
// // //                 ) : flaggedItems.length === 0 ? (
// // //                   <tr>
// // //                     <td colSpan={7} className="text-center py-8">
// // //                       No flagged items found.
// // //                     </td>
// // //                   </tr>
// // //                 ) : (
// // //                   flaggedItems.map((item) => (
// // //                     <tr key={item.id} className="border-t">
// // //                       <td className="px-4 py-2">
// // //                         <span
// // //                           className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
// // //                             item.aiFlagged
// // //                               ? "bg-purple-100 text-purple-800"
// // //                               : "bg-red-100 text-red-800"
// // //                           }`}
// // //                         >
// // //                           {item.aiFlagged ? (
// // //                             <ExclamationTriangleIcon className="h-4 w-4 mr-1" />
// // //                           ) : (
// // //                             <FlagIcon className="h-4 w-4 mr-1" />
// // //                           )}
// // //                           {item.aiFlagged ? "AI Flagged" : "User Reported"}
// // //                         </span>
// // //                       </td>
// // //                       <td className="px-4 py-2">
// // //                         <div className="max-w-md truncate text-sm text-[#416577]">
// // //                           {item.title}
// // //                         </div>
// // //                       </td>
// // //                       <td className="px-4 py-2">
// // //                         <div className="max-w-md truncate text-sm text-[#416577]">
// // //                           {item.flagReason || item.reportReason}
// // //                         </div>
// // //                       </td>
// // //                       <td className="px-4 py-2 text-sm text-[#416577]">
// // //                         {item.reportedBy?.length > 0
// // //                           ? `${item.reportedBy.length} users`
// // //                           : "System"}
// // //                       </td>
// // //                       <td className="px-4 py-2">
// // //                         <span
// // //                           className={`px-2 py-1 rounded-full text-xs ${
// // //                             item.flagStatus === "pending"
// // //                               ? "bg-yellow-100 text-yellow-800"
// // //                               : item.flagStatus === "approved"
// // //                               ? "bg-green-100 text-green-800"
// // //                               : "bg-red-100 text-red-800"
// // //                           }`}
// // //                         >
// // //                           {item.flagStatus || "pending"}
// // //                         </span>
// // //                       </td>
// // //                       <td className="px-4 py-2">
// // //                         <div className="flex space-x-2">
// // //                           {(!item.flagStatus ||
// // //                             item.flagStatus === "pending") && (
// // //                             <>
// // //                               <button
// // //                                 onClick={() => handleApprove(item.id)}
// // //                                 className="text-green-600 hover:text-green-800"
// // //                                 title="Approve"
// // //                               >
// // //                                 <CheckIcon className="h-5 w-5" />
// // //                               </button>
// // //                             </>
// // //                           )}
// // //                           <button
// // //                             onClick={() => handleEditFlagged(item)}
// // //                             className="text-blue-600 hover:text-blue-800"
// // //                             title="Edit"
// // //                           >
// // //                             <PencilIcon className="h-5 w-5" />
// // //                           </button>
// // //                           <button
// // //                             onClick={() => handleDeletePost(item.id)}
// // //                             className="text-red-600 hover:text-red-800"
// // //                             title="Delete"
// // //                           >
// // //                             <TrashIcon className="h-5 w-5" />
// // //                           </button>
// // //                         </div>
// // //                       </td>
// // //                       <td className="px-4 py-2">
// // //                         <button
// // //                           onClick={() => handleReportPost(item.id)}
// // //                           className="text-red-600 hover:text-red-800"
// // //                           title="Report"
// // //                         >
// // //                           <FlagIcon className="h-5 w-5" />
// // //                         </button>
// // //                       </td>
// // //                     </tr>
// // //                   ))
// // //                 )}
// // //               </tbody>
// // //             </table>
// // //           </div>
// // //         </div>
// // //       )}

// // //       {/* Create Modal */}
// // //       {showCreateModal && (
// // //         <div
// // //           className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40"
// // //           style={{ overflowY: "auto" }}
// // //           onClick={() => setShowCreateModal(false)}
// // //           tabIndex={-1}
// // //           aria-modal="true"
// // //           role="dialog"
// // //         >
// // //           <div
// // //             className="relative bg-white rounded-lg shadow-xl max-w-7xl w-full mx-4 my-8 flex flex-col max-h-[90vh] overflow-y-auto"
// // //             onClick={(e) => e.stopPropagation()}
// // //           >
// // //             <div className="flex justify-between items-center px-6 py-4 border-b sticky top-0 bg-white z-10">
// // //               <h2 className="text-xl font-semibold text-[#416577]">
// // //                 Add New Property
// // //               </h2>
// // //               <button
// // //                 onClick={() => setShowCreateModal(false)}
// // //                 className="text-gray-400 hover:text-gray-500"
// // //                 aria-label="Close modal"
// // //               >
// // //                 <XMarkIcon className="h-6 w-6" />
// // //               </button>
// // //             </div>
// // //             <div className="flex-1 overflow-y-auto px-2 py-2">
// // //               <NewPostPage />
// // //             </div>
// // //           </div>
// // //         </div>
// // //       )}

// // //       {/* Edit Modal */}
// // //       {isEditing && (
// // //         <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
// // //           <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full p-6">
// // //             <div className="flex justify-between items-center mb-6">
// // //               <h2 className="text-2xl font-semibold text-[#416577]">
// // //                 Edit Property
// // //               </h2>
// // //               <button
// // //                 onClick={() => {
// // //                   setIsEditing(false);
// // //                   setCurrentPost(null);
// // //                 }}
// // //                 className="text-gray-400 hover:text-gray-500"
// // //               >
// // //                 <XMarkIcon className="h-6 w-6" />
// // //               </button>
// // //             </div>
// // //             <form onSubmit={handleUpdatePost} className="space-y-6">
// // //               <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
// // //                 <div>
// // //                   <label
// // //                     htmlFor="title"
// // //                     className="block text-sm font-medium text-gray-700"
// // //                   >
// // //                     Title
// // //                   </label>
// // //                   <input
// // //                     type="text"
// // //                     name="title"
// // //                     id="title"
// // //                     value={formData.title}
// // //                     onChange={handleInputChange}
// // //                     required
// // //                     className="mt-1 block w-full rounded-md border-[#416577]/20 py-2 px-3 text-base focus:border-[#4C924D] focus:outline-none focus:ring-[#4C924D] sm:text-sm"
// // //                   />
// // //                 </div>
// // //                 <div>
// // //                   <label
// // //                     htmlFor="price"
// // //                     className="block text-sm font-medium text-gray-700"
// // //                   >
// // //                     Price
// // //                   </label>
// // //                   <input
// // //                     type="number"
// // //                     name="price"
// // //                     id="price"
// // //                     value={formData.price}
// // //                     onChange={handleInputChange}
// // //                     required
// // //                     className="mt-1 block w-full rounded-md border-[#416577]/20 py-2 px-3 text-base focus:border-[#4C924D] focus:outline-none focus:ring-[#4C924D] sm:text-sm"
// // //                   />
// // //                 </div>
// // //                 <div>
// // //                   <label
// // //                     htmlFor="address"
// // //                     className="block text-sm font-medium text-[#416577]"
// // //                   >
// // //                     Address
// // //                   </label>
// // //                   <input
// // //                     type="text"
// // //                     name="address"
// // //                     id="address"
// // //                     value={formData.address}
// // //                     onChange={handleInputChange}
// // //                     required
// // //                     className="mt-1 block w-full rounded-md border-[#416577]/20 py-2 px-3 text-base focus:border-[#4C924D] focus:outline-none focus:ring-[#4C924D] sm:text-sm"
// // //                   />
// // //                 </div>
// // //                 <div>
// // //                   <label
// // //                     htmlFor="city"
// // //                     className="block text-sm font-medium text-[#416577]"
// // //                   >
// // //                     City
// // //                   </label>
// // //                   <input
// // //                     type="text"
// // //                     name="city"
// // //                     id="city"
// // //                     value={formData.city}
// // //                     onChange={handleInputChange}
// // //                     required
// // //                     className="mt-1 block w-full rounded-md border-[#416577]/20 py-2 px-3 text-base focus:border-[#4C924D] focus:outline-none focus:ring-[#4C924D] sm:text-sm"
// // //                   />
// // //                 </div>
// // //                 <div>
// // //                   <label
// // //                     htmlFor="zip"
// // //                     className="block text-sm font-medium text-[#416577]"
// // //                   >
// // //                     Zip
// // //                   </label>
// // //                   <input
// // //                     type="text"
// // //                     name="zip"
// // //                     id="zip"
// // //                     value={formData.zip}
// // //                     onChange={handleInputChange}
// // //                     required
// // //                     className="mt-1 block w-full rounded-md border-[#416577]/20 py-2 px-3 text-base focus:border-[#4C924D] focus:outline-none focus:ring-[#4C924D] sm:text-sm"
// // //                   />
// // //                 </div>

// // //                 <div>
// // //                   <label
// // //                     htmlFor="state"
// // //                     className="block text-sm font-medium text-[#416577]"
// // //                   >
// // //                     State
// // //                   </label>
// // //                   <input
// // //                     type="text"
// // //                     name="state"
// // //                     id="state"
// // //                     value={formData.state}
// // //                     onChange={handleInputChange}
// // //                     required
// // //                     className="mt-1 block w-full rounded-md border-[#416577]/20 py-2 px-3 text-base focus:border-[#4C924D] focus:outline-none focus:ring-[#4C924D] sm:text-sm"
// // //                   />
// // //                 </div>
// // //                 <div>
// // //                   <label
// // //                     htmlFor="type"
// // //                     className="block text-sm font-medium text-[#416577]"
// // //                   >
// // //                     Type
// // //                   </label>
// // //                   <select
// // //                     name="type"
// // //                     id="type"
// // //                     value={formData.type}
// // //                     onChange={handleInputChange}
// // //                     required
// // //                     className="mt-1 block w-full rounded-md border-[#416577]/20 py-2 px-3 text-base focus:border-[#4C924D] focus:outline-none focus:ring-[#4C924D] sm:text-sm"
// // //                   >
// // //                     <option value="buy">Buy</option>
// // //                     <option value="rent">Rent</option>
// // //                   </select>
// // //                 </div>
// // //                 <div>
// // //                   <label
// // //                     htmlFor="property"
// // //                     className="block text-sm font-medium text-[#416577]"
// // //                   >
// // //                     Property Type
// // //                   </label>
// // //                   <select
// // //                     name="property"
// // //                     id="property"
// // //                     value={formData.property}
// // //                     onChange={handleInputChange}
// // //                     required
// // //                     className="mt-1 block w-full rounded-md border-[#416577]/20 py-2 px-3 text-base focus:border-[#4C924D] focus:outline-none focus:ring-[#4C924D] sm:text-sm"
// // //                   >
// // //                     <option value="single">Single Family</option>
// // //                     <option value="apartment">Apartment</option>
// // //                     <option value="condo">Condo</option>
// // //                   </select>
// // //                 </div>
// // //                 <div>
// // //                   <label
// // //                     htmlFor="bedrooms"
// // //                     className="block text-sm font-medium text-[#416577]"
// // //                   >
// // //                     Bedrooms
// // //                   </label>
// // //                   <input
// // //                     type="number"
// // //                     name="bedrooms"
// // //                     id="bedrooms"
// // //                     value={formData.bedrooms}
// // //                     onChange={handleInputChange}
// // //                     required
// // //                     className="mt-1 block w-full rounded-md border-[#416577]/20 py-2 px-3 text-base focus:border-[#4C924D] focus:outline-none focus:ring-[#4C924D] sm:text-sm"
// // //                   />
// // //                 </div>
// // //                 <div>
// // //                   <label
// // //                     htmlFor="bathrooms"
// // //                     className="block text-sm font-medium text-[#416577]"
// // //                   >
// // //                     Bathrooms
// // //                   </label>
// // //                   <input
// // //                     type="number"
// // //                     name="bathrooms"
// // //                     id="bathrooms"
// // //                     value={formData.bathrooms}
// // //                     onChange={handleInputChange}
// // //                     required
// // //                     className="mt-1 block w-full rounded-md border-[#416577]/20 py-2 px-3 text-base focus:border-[#4C924D] focus:outline-none focus:ring-[#4C924D] sm:text-sm"
// // //                   />
// // //                 </div>
// // //                 <div>
// // //                   <label
// // //                     htmlFor="size"
// // //                     className="block text-sm font-medium text-[#416577]"
// // //                   >
// // //                     Size (sqft)
// // //                   </label>
// // //                   <input
// // //                     type="number"
// // //                     name="size"
// // //                     id="size"
// // //                     value={formData.size}
// // //                     onChange={handleInputChange}
// // //                     required
// // //                     className="mt-1 block w-full rounded-md border-[#416577]/20 py-2 px-3 text-base focus:border-[#4C924D] focus:outline-none focus:ring-[#4C924D] sm:text-sm"
// // //                   />
// // //                 </div>
// // //                 <div>
// // //                   <label
// // //                     htmlFor="latitude"
// // //                     className="block text-sm font-medium text-[#416577]"
// // //                   >
// // //                     Latitude
// // //                   </label>
// // //                   <input
// // //                     type="text"
// // //                     name="latitude"
// // //                     id="latitude"
// // //                     value={formData.latitude}
// // //                     onChange={handleInputChange}
// // //                     required
// // //                     className="mt-1 block w-full rounded-md border-[#416577]/20 py-2 px-3 text-base focus:border-[#4C924D] focus:outline-none focus:ring-[#4C924D] sm:text-sm"
// // //                   />
// // //                 </div>
// // //                 <div>
// // //                   <label
// // //                     htmlFor="longitude"
// // //                     className="block text-sm font-medium text-[#416577]"
// // //                   >
// // //                     Longitude
// // //                   </label>
// // //                   <input
// // //                     type="text"
// // //                     name="longitude"
// // //                     id="longitude"
// // //                     value={formData.longitude}
// // //                     onChange={handleInputChange}
// // //                     required
// // //                     className="mt-1 block w-full rounded-md border-[#416577]/20 py-2 px-3 text-base focus:border-[#4C924D] focus:outline-none focus:ring-[#4C924D] sm:text-sm"
// // //                   />
// // //                 </div>
// // //               </div>
// // //               <div className="mt-6 flex justify-end space-x-3">
// // //                 <button
// // //                   type="button"
// // //                   onClick={() => {
// // //                     setIsEditing(false);
// // //                     setCurrentPost(null);
// // //                   }}
// // //                   className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4C924D]"
// // //                 >
// // //                   Cancel
// // //                 </button>
// // //                 <button
// // //                   type="submit"
// // //                   disabled={loading}
// // //                   className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-[#4C924D] hover:bg-[#4C924D]/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4C924D] disabled:opacity-50"
// // //                 >
// // //                   {loading ? "Saving..." : "Save Changes"}
// // //                 </button>
// // //               </div>
// // //             </form>
// // //           </div>
// // //         </div>
// // //       )}

// // //       {/* Edit Review Modal */}
// // //       {isEditingReview && (
// // //         <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
// // //           <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
// // //             <h2 className="text-xl font-semibold mb-4">Edit Review</h2>
// // //             <form
// // //               onSubmit={async (e) => {
// // //                 e.preventDefault();
// // //                 await apiRequest.put(
// // //                   `/review/${editingReview.id}/edit`,
// // //                   reviewForm
// // //                 );
// // //                 setIsEditingReview(false);
// // //                 setEditingReview(null);
// // //                 fetchReviews();
// // //               }}
// // //             >
// // //               <div className="mb-2">
// // //                 <label className="block text-sm font-medium">Content</label>
// // //                 <textarea
// // //                   className="w-full border rounded p-2"
// // //                   value={reviewForm.content}
// // //                   onChange={(e) =>
// // //                     setReviewForm((f) => ({ ...f, content: e.target.value }))
// // //                   }
// // //                   required
// // //                 />
// // //               </div>
// // //               <div className="mb-4">
// // //                 <label className="block text-sm font-medium">Rating</label>
// // //                 <input
// // //                   type="number"
// // //                   min={1}
// // //                   max={5}
// // //                   className="w-full border rounded p-2"
// // //                   value={reviewForm.rating}
// // //                   onChange={(e) =>
// // //                     setReviewForm((f) => ({
// // //                       ...f,
// // //                       rating: Number(e.target.value),
// // //                     }))
// // //                   }
// // //                   required
// // //                 />
// // //               </div>
// // //               <div className="flex justify-end space-x-2">
// // //                 <button
// // //                   type="button"
// // //                   onClick={() => setIsEditingReview(false)}
// // //                   className="px-3 py-1 bg-gray-200 rounded"
// // //                 >
// // //                   Cancel
// // //                 </button>
// // //                 <button
// // //                   type="submit"
// // //                   className="px-3 py-1 bg-[#4C924D] text-white rounded"
// // //                 >
// // //                   Save
// // //                 </button>
// // //               </div>
// // //             </form>
// // //           </div>
// // //         </div>
// // //       )}

// // //       {/* Audit Logs Tab */}
// // //       {activeTab === "logs" && (
// // //         <div className="bg-white rounded-lg shadow">
// // //           <div className="p-4">
// // //             <h2 className="text-lg font-semibold mb-4">Audit Logs</h2>
// // //             <table className="min-w-full">
// // //               <thead className="bg-[#416577]/5">
// // //                 <tr>
// // //                   <th
// // //                     scope="col"
// // //                     className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                   >
// // //                     Time
// // //                   </th>
// // //                   <th
// // //                     scope="col"
// // //                     className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                   >
// // //                     User
// // //                   </th>
// // //                   <th
// // //                     scope="col"
// // //                     className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                   >
// // //                     Action
// // //                   </th>
// // //                   <th
// // //                     scope="col"
// // //                     className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                   >
// // //                     Reason
// // //                   </th>
// // //                 </tr>
// // //               </thead>
// // //               <tbody>
// // //                 {logsLoading ? (
// // //                   <tr>
// // //                     <td colSpan={4} className="text-center py-8">
// // //                       Loading...
// // //                     </td>
// // //                   </tr>
// // //                 ) : logs.length === 0 ? (
// // //                   <tr>
// // //                     <td colSpan={4} className="text-center py-8">
// // //                       No audit logs found.
// // //                     </td>
// // //                   </tr>
// // //                 ) : (
// // //                   logs.map((log) => (
// // //                     <tr key={log.id} className="border-t">
// // //                       <td className="px-4 py-2 text-sm text-gray-600">
// // //                         {log.createdAt
// // //                           ? new Date(log.createdAt).toLocaleString()
// // //                           : ""}
// // //                       </td>
// // //                       <td className="px-4 py-2 text-sm">
// // //                         {log.user?.username ||
// // //                           log.user?.email ||
// // //                           log.userId ||
// // //                           "System"}
// // //                       </td>
// // //                       <td className="px-4 py-2 text-sm">{log.action}</td>
// // //                       <td className="px-4 py-2 text-sm text-gray-500">
// // //                         {log.reason || "-"}
// // //                       </td>
// // //                     </tr>
// // //                   ))
// // //                 )}
// // //               </tbody>
// // //             </table>
// // //           </div>
// // //         </div>
// // //       )}

// // //       {/* Review Moderation Tab */}
// // //       {activeTab === "reviews" && (
// // //         <div className="bg-white rounded-lg shadow">
// // //           <div className="p-4">
// // //             <h2 className="text-lg font-semibold mb-4">Review Moderation</h2>

// // //             {/* Add filter controls */}
// // //             <div className="mb-4 flex gap-4">
// // //               <select
// // //                 value={reviewFilters.status || "all"}
// // //                 onChange={(e) =>
// // //                   setReviewFilters((prev) => ({
// // //                     ...prev,
// // //                     status: e.target.value,
// // //                   }))
// // //                 }
// // //                 className="border border-gray-300 rounded px-3 py-1 text-sm"
// // //               >
// // //                 <option value="all">All Status</option>
// // //                 <option value="pending">Pending</option>
// // //                 <option value="approved">Approved</option>
// // //                 <option value="rejected">Rejected</option>
// // //               </select>

// // //               <select
// // //                 value={reviewFilters.reported || "all"}
// // //                 onChange={(e) =>
// // //                   setReviewFilters((prev) => ({
// // //                     ...prev,
// // //                     reported: e.target.value,
// // //                   }))
// // //                 }
// // //                 className="border border-gray-300 rounded px-3 py-1 text-sm"
// // //               >
// // //                 <option value="all">All Reviews</option>
// // //                 <option value="reported">Reported</option>
// // //               </select>
// // //             </div>

// // //             <table className="min-w-full">
// // //               <thead className="bg-[#416577]/5">
// // //                 <tr>
// // //                   <th
// // //                     scope="col"
// // //                     className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                   >
// // //                     Reviewer
// // //                   </th>
// // //                   <th
// // //                     scope="col"
// // //                     className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                   >
// // //                     Property
// // //                   </th>
// // //                   <th
// // //                     scope="col"
// // //                     className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                   >
// // //                     Rating
// // //                   </th>
// // //                   <th
// // //                     scope="col"
// // //                     className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                   >
// // //                     Content
// // //                   </th>
// // //                   <th
// // //                     scope="col"
// // //                     className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                   >
// // //                     Status
// // //                   </th>
// // //                   <th
// // //                     scope="col"
// // //                     className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                   >
// // //                     Date
// // //                   </th>
// // //                   <th
// // //                     scope="col"
// // //                     className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
// // //                   >
// // //                     Actions
// // //                   </th>
// // //                 </tr>
// // //               </thead>
// // //               <tbody>
// // //                 {reviews.length === 0 ? (
// // //                   <tr>
// // //                     <td colSpan={7} className="text-center py-8">
// // //                       No reviews found.
// // //                     </td>
// // //                   </tr>
// // //                 ) : (
// // //                   reviews.map((review) => (
// // //                     <tr key={review.id} className="border-t">
// // //                       <td className="px-4 py-2 text-sm">
// // //                         <div className="flex items-center">
// // //                           {review.user?.avatar && (
// // //                             <img
// // //                               src={review.user.avatar}
// // //                               alt=""
// // //                               className="h-8 w-8 rounded-full mr-2"
// // //                             />
// // //                           )}
// // //                           <span>{review.user?.username || "Unknown"}</span>
// // //                         </div>
// // //                       </td>
// // //                       <td className="px-4 py-2 text-sm">
// // //                         {review.post?.title || "Deleted Property"}
// // //                       </td>
// // //                       <td className="px-4 py-2 text-sm">
// // //                         <span className="inline-block bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs">
// // //                           {review.rating || "N/A"} ★
// // //                         </span>
// // //                       </td>
// // //                       <td className="px-4 py-2 text-sm text-gray-600">
// // //                         {review.comment || "No comment"}
// // //                       </td>
// // //                       <td className="px-4 py-2 text-sm">
// // //                         <span
// // //                           className={`inline-block px-2 py-1 rounded-full text-xs ${
// // //                             review.status === "approved"
// // //                               ? "bg-green-100 text-green-800"
// // //                               : review.status === "rejected"
// // //                               ? "bg-red-100 text-red-800"
// // //                               : "bg-yellow-100 text-yellow-800"
// // //                           }`}
// // //                         >
// // //                           {review.status || "Pending"}
// // //                         </span>
// // //                       </td>
// // //                       <td className="px-4 py-2 text-sm text-gray-500">
// // //                         {new Date(review.createdAt).toLocaleDateString()}
// // //                       </td>
// // //                       <td className="px-4 py-2 text-sm">
// // //                         <div className="flex items-center space-x-2">
// // //                           {review.status === "pending" && (
// // //                             <button
// // //                               onClick={() => handleApproveReview(review.id)}
// // //                               className="text-green-600 hover:text-green-800"
// // //                               title="Approve"
// // //                             >
// // //                               <CheckIcon className="h-5 w-5" />
// // //                             </button>
// // //                           )}
// // //                           <button
// // //                             onClick={() => handleEditReview(review)}
// // //                             className="text-blue-600 hover:text-blue-800"
// // //                             title="Edit"
// // //                           >
// // //                             <PencilIcon className="h-5 w-5" />
// // //                           </button>
// // //                           <button
// // //                             onClick={() => handleDeleteReview(review.id)}
// // //                             className="text-red-600 hover:text-red-800"
// // //                             title="Delete"
// // //                           >
// // //                             <TrashIcon className="h-5 w-5" />
// // //                           </button>
// // //                         </div>
// // //                       </td>
// // //                     </tr>
// // //                   ))
// // //                 )}
// // //               </tbody>
// // //             </table>
// // //           </div>
// // //         </div>
// // //       )}

// // //       {/* Pagination Controls */}
// // //       <div className="flex items-center justify-between px-4 py-2 border-t bg-gray-50">
// // //         <span className="text-sm text-gray-600">
// // //           Page {page} of {totalPages}
// // //         </span>
// // //         <div className="flex items-center gap-2">
// // //           <span className="text-sm text-gray-600">Rows per page:</span>
// // //           <select
// // //             value={pageSize}
// // //             onChange={(e) => setPageSize(Number(e.target.value))}
// // //             className="border border-gray-300 rounded px-2 py-1 text-sm"
// // //           >
// // //             {PAGE_SIZE_OPTIONS.map((size) => (
// // //               <option key={size} value={size}>
// // //                 {size}
// // //               </option>
// // //             ))}
// // //           </select>
// // //           <button
// // //             className="px-2 py-1 rounded border text-sm"
// // //             disabled={page === 1}
// // //             onClick={() => setPage(1)}
// // //           >
// // //             First
// // //           </button>
// // //           <button
// // //             className="px-2 py-1 rounded border text-sm"
// // //             disabled={page === 1}
// // //             onClick={() => setPage(page - 1)}
// // //           >
// // //             Prev
// // //           </button>
// // //           <button
// // //             className="px-2 py-1 rounded border text-sm"
// // //             disabled={page === totalPages}
// // //             onClick={() => setPage(page + 1)}
// // //           >
// // //             Next
// // //           </button>
// // //           <button
// // //             className="px-2 py-1 rounded border text-sm"
// // //             disabled={page === totalPages}
// // //             onClick={() => setPage(totalPages)}
// // //           >
// // //             Last
// // //           </button>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Moderation;
// import React from "react";
// import { useEffect, useState } from "react";
// import { toast } from "react-hot-toast";
// import { Link } from "react-router-dom";
// import Swal from "sweetalert2";
// import { apiRequest } from "../../../lib/apiRequest";
// import {
//   ClipboardList,
//   Flag,
//   Check,
//   Archive,
//   Pencil,
//   Trash2,
//   Plus,
//   X,
//   AlertCircle,
//   AlertTriangle,
// } from "lucide-react";
// import {
//   Table,
//   Tabs,
//   Select,
//   Button,
//   Pagination,
//   Alert,
//   Card,
//   Space,
//   Modal,
//   Form,
//   Input,
//   InputNumber,
// } from "antd";

// const { TabPane } = Tabs;
// const { Option } = Select;

// const Moderation = () => {
//   const [activeTab, setActiveTab] = useState("listings");
//   const [posts, setPosts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [selectedPosts, setSelectedPosts] = useState([]);
//   const [isEditing, setIsEditing] = useState(false);
//   const [currentPost, setCurrentPost] = useState(null);
//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [formData, setFormData] = useState({
//     title: "",
//     price: "",
//     address: "",
//     city: "",
//     zip: "",
//     state: "",
//     type: "buy",
//     property: "single",
//     bedrooms: 1,
//     bathrooms: 1,
//     size: 0,
//     latitude: "",
//     longitude: "",
//   });
//   const [filters, setFilters] = useState({
//     region: "",
//     agentId: "",
//     postType: "",
//     flagged: "",
//     status: "all",
//   });
//   const [reviews, setReviews] = useState([]);
//   const [logs, setLogs] = useState([]);
//   const [logsLoading, setLogsLoading] = useState(false);
//   const [isEditingReview, setIsEditingReview] = useState(false);
//   const [editingReview, setEditingReview] = useState(null);
//   const [reviewForm, setReviewForm] = useState({ content: "", rating: 1 });
//   const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
//   const [pagination, setPagination] = useState({
//     page: 1,
//     limit: PAGE_SIZE_OPTIONS[0],
//     total: 0,
//   });
//   const [flaggedItems, setFlaggedItems] = useState([]);
//   const [flagFilters, setFlagFilters] = useState({
//     type: "all",
//     status: "all",
//   });
//   const [reviewFilters, setReviewFilters] = useState({
//     status: "all",
//     reported: "all",
//   });
//   const currentUser = { id: "user-123", username: "Moderator" };

//   const filterOptions = {
//     type: ["buy", "rent"],
//     property: ["All Properties", "single", "apartment", "condo"],
//     city: ["All Cities", "Zurich", "Geneva", "Basel"],
//   };

//   const tabs = [
//     { id: "listings", name: "Listings Audit", icon: ClipboardList },
//     { id: "flagged", name: "Flagged Content", icon: Flag },
//     // { id: "reviews", name: "Review Moderation", icon: Star },
//     // { id: "logs", name: "Audit Logs", icon: Clock },
//   ];

//   useEffect(() => {
//     setPagination((prev) => ({ ...prev, page: 1 }));
//     if (activeTab === "flagged") {
//       fetchFlaggedItems();
//     } else if (activeTab === "reviews") {
//       fetchReviews();
//     } else if (activeTab === "logs") {
//       fetchLogs();
//     } else {
//       fetchPosts();
//     }
//   }, [filters, activeTab, flagFilters, reviewFilters, pagination.limit]);

//   useEffect(() => {
//     if (showCreateModal) {
//       document.body.style.overflow = "hidden";
//     } else {
//       document.body.style.overflow = "";
//     }
//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [showCreateModal]);

//   const fetchPosts = async () => {
//     try {
//       setLoading(true);
//       const params = new URLSearchParams();
//       if (filters.region) params.append("region", filters.region);
//       if (filters.agentId) params.append("agentId", filters.agentId);
//       if (filters.postType) params.append("type", filters.postType);
//       if (filters.flagged) params.append("flagged", filters.flagged);
//       if (filters.status && filters.status !== "all")
//         params.append("status", filters.status);
//       params.append("page", pagination.page);
//       params.append("limit", pagination.limit);
//       const response = await apiRequest.get(
//         `/admin/all-property?${params.toString()}`
//       );
//       if (response.data.success) {
//         setPosts(Array.isArray(response.data.data) ? response.data.data : []);
//         setPagination((prev) => ({
//           ...prev,
//           total: response.data.pagination?.total || 0,
//         }));
//       }
//       setLoading(false);
//     } catch (err) {
//       console.error("Error fetching posts:", err);
//       setError("Failed to load posts");
//       setLoading(false);
//       toast.error("Failed to load posts");
//       Swal.fire({
//         icon: "error",
//         title: "Error!",
//         text: "Failed to load posts",
//       });
//     }
//   };

//   const fetchReviews = async () => {
//     try {
//       setLoading(true);
//       const params = new URLSearchParams();
//       if (reviewFilters.status !== "all")
//         params.append("status", reviewFilters.status);
//       if (reviewFilters.reported === "reported")
//         params.append("reported", "true");
//       params.append("page", pagination.page);
//       params.append("limit", pagination.limit);
//       const response = await apiRequest.get(`/reviews?${params.toString()}`);
//       if (response.data.success) {
//         setReviews(Array.isArray(response.data.data) ? response.data.data : []);
//         setPagination((prev) => ({
//           ...prev,
//           total: response.data.pagination?.total || 0,
//         }));
//       } else {
//         toast.error("Failed to load reviews");
//       }
//       setLoading(false);
//     } catch (error) {
//       console.error("Error fetching reviews:", error);
//       toast.error("Failed to load reviews");
//       setLoading(false);
//     }
//   };

//   const fetchLogs = async () => {
//     setLogsLoading(true);
//     try {
//       const params = new URLSearchParams();
//       params.append("page", pagination.page);
//       params.append("limit", pagination.limit);
//       const response = await apiRequest.get(`/auditlog?${params.toString()}`);
//       if (response.data.success) {
//         setLogs(Array.isArray(response.data.data) ? response.data.data : []);
//         setPagination((prev) => ({
//           ...prev,
//           total: response.data.pagination?.total || 0,
//         }));
//       } else {
//         toast.error("Failed to load audit logs");
//       }
//     } catch (err) {
//       console.error("Error fetching logs:", err);
//       toast.error("Failed to load audit logs");
//       setLogs([]);
//     } finally {
//       setLogsLoading(false);
//     }
//   };

//   const fetchFlaggedItems = async () => {
//     try {
//       setLoading(true);
//       const params = new URLSearchParams();
//       if (flagFilters.type !== "all") params.append("type", flagFilters.type);
//       if (flagFilters.status !== "all")
//         params.append("status", flagFilters.status);
//       params.append("page", pagination.page);
//       params.append("limit", pagination.limit);
//       const response = await apiRequest.get(
//         `/posts/flagged?${params.toString()}`
//       );
//       if (response.data.success) {
//         const filtered = (response.data.data || []).filter(
//           (item) =>
//             item.flagStatus === "pending" ||
//             (Array.isArray(item.reportedBy) && item.reportedBy.length > 0)
//         );
//         setFlaggedItems(filtered);
//         setPagination((prev) => ({
//           ...prev,
//           total: response.data.pagination?.total || 0,
//         }));
//       } else {
//         toast.error("Failed to load flagged items");
//       }
//       setLoading(false);
//     } catch (err) {
//       console.error("Error fetching flagged items:", err);
//       toast.error("Failed to load flagged items");
//       setLoading(false);
//     }
//   };

//   const handleInputChange = (name, value) => {
//     setFormData((prev) => ({
//       ...prev,
//       [name]: [
//         "price",
//         "bedrooms",
//         "bathrooms",
//         "size",
//         "zip",
//         "state",
//       ].includes(name)
//         ? Number(value)
//         : value,
//     }));
//   };

//   const handleUpdatePost = async () => {
//     try {
//       setLoading(true);
//       await apiRequest.put(`/property/${currentPost.id}`, formData);
//       setPosts(
//         posts.map((post) =>
//           post.id === currentPost.id ? { ...post, ...formData } : post
//         )
//       );
//       setIsEditing(false);
//       setCurrentPost(null);
//       toast.success("Property updated successfully");
//       Swal.fire({
//         icon: "success",
//         title: "Success!",
//         text: "Property updated successfully",
//         timer: 1500,
//         showConfirmButton: false,
//       });
//       fetchPosts();
//     } catch (err) {
//       console.error("Error updating post:", err);
//       toast.error("Failed to update property");
//       Swal.fire({
//         icon: "error",
//         title: "Error!",
//         text: "Failed to update property",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDeletePost = async (postId) => {
//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "You want to delete this property?",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#3085d6",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, delete it!",
//     });

//     if (result.isConfirmed) {
//       try {
//         setLoading(true);
//         await apiRequest.delete(`/property/${postId}`);
//         setPosts(posts.filter((post) => post.id !== postId));
//         setSelectedPosts([]);
//         toast.success("Property deleted successfully");
//         Swal.fire({
//           icon: "success",
//           title: "Deleted!",
//           text: "Property has been deleted.",
//           timer: 1500,
//           showConfirmButton: false,
//         });
//       } catch (err) {
//         console.error("Error deleting post:", err);
//         toast.error("Failed to delete property");
//         Swal.fire({
//           icon: "error",
//           title: "Error!",
//           text: "Failed to delete property",
//         });
//       } finally {
//         setLoading(false);
//       }
//     }
//   };

//   const handleEdit = (post) => {
//     setCurrentPost(post);
//     setFormData({
//       title: post.title || "",
//       price: post.price || "",
//       address: post.address || "",
//       city: post.city || "",
//       zip: post.zip || "",
//       state: post.state || "",
//       type: post.type || "buy",
//       property: post.property || "single",
//       bedrooms: post.bedrooms || 1,
//       bathrooms: post.bathrooms || 1,
//       size: post.size || 0,
//       latitude: post.latitude || "",
//       longitude: post.longitude || "",
//     });
//     setIsEditing(true);
//   };

//   const handleApprovePost = async (postId) => {
//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "You want to approve this property?",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#3085d6",
//     });
//     if (result.isConfirmed) {
//       try {
//         setLoading(true);
//         const response = await apiRequest.put(`/admin/property/update-status`, {
//           ids: [postId],
//           status: "approved",
//         });
//         if (response.data.success) {
//           setPosts(
//             posts.map((post) =>
//               post.id === postId ? { ...post, status: "approved" } : post
//             )
//           );
//           toast.success("Property approved successfully");
//           Swal.fire({
//             icon: "success",
//             title: "Success!",
//             text: "Property approved successfully",
//             timer: 1500,
//             showConfirmButton: false,
//           });
//         } else {
//           throw new Error("Failed to approve property");
//         }
//       } catch (err) {
//         console.error("Error approving post:", err);
//         toast.error("Failed to approve property");
//         Swal.fire({
//           icon: "error",
//           title: "Error!",
//           text: "Failed to approve property",
//         });
//       } finally {
//         setLoading(false);
//       }
//     }
//   };

//   const handleSuspendPost = async (postId) => {
//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "You want to suspend this property?",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#3085d6",
//     });
//     if (result.isConfirmed) {
//       try {
//         setLoading(true);
//         await apiRequest.put(`/property/${postId}/suspend`);
//         setPosts(
//           posts.map((post) =>
//             post.id === postId ? { ...post, status: "suspended" } : post
//           )
//         );
//         toast.success("Property suspended successfully");
//         Swal.fire({
//           icon: "success",
//           title: "Success!",
//           text: "Property suspended successfully",
//           timer: 1500,
//           showConfirmButton: false,
//         });
//       } catch (err) {
//         console.error("Error suspending post:", err);
//         toast.error("Failed to suspend property");
//         Swal.fire({
//           icon: "error",
//           title: "Error!",
//           text: "Failed to suspend property",
//         });
//       } finally {
//         setLoading(false);
//       }
//     }
//   };

//   const handleArchivePost = async (postId) => {
//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "You want to archive this property?",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#3085d6",
//     });
//     if (result.isConfirmed) {
//       try {
//         setLoading(true);
//         await apiRequest.put(`/property/${postId}/archive`);
//         setPosts(
//           posts.map((post) =>
//             post.id === postId ? { ...post, status: "archived" } : post
//           )
//         );
//         toast.success("Property archived successfully");
//         Swal.fire({
//           icon: "success",
//           title: "Success!",
//           text: "Property archived successfully",
//           timer: 1500,
//           showConfirmButton: false,
//         });
//       } catch (err) {
//         console.error("Error archiving post:", err);
//         toast.error("Failed to archive property");
//         Swal.fire({
//           icon: "error",
//           title: "Error!",
//           text: "Failed to archive property",
//         });
//       } finally {
//         setLoading(false);
//       }
//     }
//   };

//   const handleBulkApprove = async () => {
//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "You want to approve these properties?",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#3085d6",
//     });
//     if (result.isConfirmed) {
//       if (selectedPosts.length === 0) {
//         toast.error("Please select at least one property");
//         Swal.fire({
//           icon: "warning",
//           title: "Warning!",
//           text: "Please select at least one property",
//         });
//         return;
//       }
//       try {
//         setLoading(true);
//         const response = await apiRequest.put(`/admin/property/update-status`, {
//           ids: selectedPosts,
//           status: "approved",
//         });
//         if (response.data.success) {
//           setPosts(
//             posts.map((post) =>
//               selectedPosts.includes(post.id)
//                 ? { ...post, status: "approved" }
//                 : post
//             )
//           );
//           setSelectedPosts([]);
//           toast.success("Selected properties approved successfully");
//           Swal.fire({
//             icon: "success",
//             title: "Success!",
//             text: "Selected properties approved successfully",
//             timer: 1500,
//             showConfirmButton: false,
//           });
//         } else {
//           throw new Error("Failed to approve selected properties");
//         }
//       } catch (err) {
//         console.error("Error approving posts:", err);
//         toast.error("Failed to approve selected properties");
//         Swal.fire({
//           icon: "error",
//           title: "Error!",
//           text: "Failed to approve selected properties",
//         });
//       } finally {
//         setLoading(false);
//       }
//     }
//   };

//   const handleBulkSuspend = async () => {
//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "You want to suspend these properties?",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#3085d6",
//     });
//     if (result.isConfirmed) {
//       try {
//         setLoading(true);
//         await Promise.all(
//           selectedPosts.map((postId) =>
//             apiRequest.put(`/property/${postId}/suspend`)
//           )
//         );
//         setPosts(
//           posts.map((post) =>
//             selectedPosts.includes(post.id)
//               ? { ...post, status: "suspended" }
//               : post
//           )
//         );
//         setSelectedPosts([]);
//         toast.success("Selected properties suspended");
//         Swal.fire({
//           icon: "success",
//           title: "Success!",
//           text: "Selected properties suspended successfully",
//           timer: 1500,
//           showConfirmButton: false,
//         });
//       } catch (err) {
//         console.error("Error suspending posts:", err);
//         toast.error("Failed to suspend selected properties");
//         Swal.fire({
//           icon: "error",
//           title: "Error!",
//           text: "Failed to suspend selected properties",
//         });
//       } finally {
//         setLoading(false);
//       }
//     }
//   };

//   const handleBulkArchive = async () => {
//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "You want to archive these properties?",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#3085d6",
//     });
//     if (result.isConfirmed) {
//       try {
//         setLoading(true);
//         await Promise.all(
//           selectedPosts.map((postId) =>
//             apiRequest.put(`/property/${postId}/archive`)
//           )
//         );
//         setPosts(
//           posts.map((post) =>
//             selectedPosts.includes(post.id)
//               ? { ...post, status: "archived" }
//               : post
//           )
//         );
//         setSelectedPosts([]);
//         toast.success("Selected properties archived");
//         Swal.fire({
//           icon: "success",
//           title: "Success!",
//           text: "Selected properties archived successfully",
//           timer: 1500,
//           showConfirmButton: false,
//         });
//       } catch (err) {
//         console.error("Error archiving posts:", err);
//         toast.error("Failed to archive selected properties");
//         Swal.fire({
//           icon: "error",
//           title: "Error!",
//           text: "Failed to archive selected properties",
//         });
//       } finally {
//         setLoading(false);
//       }
//     }
//   };

//   const handleBulkDelete = async () => {
//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "You want to delete these properties?",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#3085d6",
//     });
//     if (result.isConfirmed) {
//       try {
//         setLoading(true);
//         await Promise.all(
//           selectedPosts.map((postId) =>
//             apiRequest.delete(`/property/${postId}`)
//           )
//         );
//         setPosts(posts.filter((post) => !selectedPosts.includes(post.id)));
//         setSelectedPosts([]);
//         toast.success("Selected properties deleted");
//         Swal.fire({
//           icon: "success",
//           title: "Success!",
//           text: "Selected properties deleted successfully",
//           timer: 1500,
//           showConfirmButton: false,
//         });
//       } catch (err) {
//         console.error("Error deleting posts:", err);
//         toast.error("Failed to delete selected properties");
//         Swal.fire({
//           icon: "error",
//           title: "Error!",
//           text: "Failed to delete selected properties",
//         });
//       } finally {
//         setLoading(false);
//       }
//     }
//   };

//   const handleFlagPost = async (id) => {
//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "You want to flag this property?",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#3085d6",
//     });
//     if (result.isConfirmed) {
//       const reason = prompt("Enter flag reason:");
//       if (!reason) return;
//       await apiRequest.put(`/posts/${id}/flag`, { flagReason: reason });
//       Swal.fire({
//         icon: "success",
//         title: "Success!",
//         text: "Property flagged successfully",
//         timer: 1500,
//         showConfirmButton: false,
//       });
//       fetchFlaggedItems();
//     }
//   };

//   const handleReportPost = async (id) => {
//     try {
//       const result = await Swal.fire({
//         title: "Report Property",
//         input: "textarea",
//         inputLabel: "Reason for reporting",
//         inputPlaceholder: "Enter your reason...",
//         showCancelButton: true,
//         confirmButtonColor: "#4C924D",
//         cancelButtonColor: "#d33",
//         confirmButtonText: "Submit Report",
//       });

//       if (result.isConfirmed && result.value) {
//         await apiRequest.put(`/posts/${id}/report`, {
//           userId: currentUser.id,
//           reportReason: result.value,
//         });
//         toast.success("Property reported successfully");
//         fetchFlaggedItems();
//       }
//     } catch (err) {
//       console.error("Error reporting post:", err);
//       toast.error("Failed to report property");
//     }
//   };

//   const handleApprove = async (postId) => {
//     try {
//       const result = await Swal.fire({
//         title: "Are you sure?",
//         text: "You want to approve this property?",
//         icon: "warning",
//         showCancelButton: true,
//         confirmButtonColor: "#3085d6",
//       });
//       if (result.isConfirmed) {
//         const response = await apiRequest.put(`/posts/${postId}/flag/approve`);
//         if (response.data.success) {
//           setFlaggedItems((prevItems) =>
//             prevItems.filter((item) => item.id !== postId)
//           );
//           Swal.fire({
//             icon: "success",
//             title: "Success!",
//             text: "Property approved successfully",
//             timer: 1500,
//             showConfirmButton: false,
//           });
//           fetchFlaggedItems();
//         }
//       }
//     } catch (err) {
//       console.error("Error approving flagged item:", err);
//       toast.error("Failed to approve flagged item");
//     }
//   };

//   const handleEditFlagged = (item) => {
//     setIsEditing(true);
//     setCurrentPost(item);
//     setFormData({
//       title: item.title,
//       price: item.price,
//       address: item.address,
//       city: item.city,
//       type: item.type,
//       property: item.property,
//       bedrooms: item.bedrooms,
//       bathrooms: item.bathrooms,
//       size: item.size,
//       latitude: item.latitude,
//       longitude: item.longitude,
//     });
//   };

//   const handleApproveReview = async (reviewId) => {
//     try {
//       const result = await Swal.fire({
//         title: "Approve Review",
//         text: "Are you sure you want to approve this review?",
//         icon: "warning",
//         showCancelButton: true,
//         confirmButtonColor: "#3085d6",
//       });

//       if (result.isConfirmed) {
//         await apiRequest.put(`/reviews/${reviewId}/approve`);
//         Swal.fire({
//           icon: "success",
//           title: "Success!",
//           text: "Review approved successfully",
//           timer: 1500,
//           showConfirmButton: false,
//         });
//         fetchReviews();
//       }
//     } catch (err) {
//       console.error("Error approving review:", err);
//       toast.error("Failed to approve review");
//     }
//   };

//   const handleEditReview = (review) => {
//     setEditingReview(review);
//     setReviewForm({
//       content: review.comment || "",
//       rating: review.rating || 1,
//     });
//     setIsEditingReview(true);
//   };

//   const handleDeleteReview = async (reviewId) => {
//     try {
//       const result = await Swal.fire({
//         title: "Delete Review",
//         text: "Are you sure you want to delete this review?",
//         icon: "warning",
//         showCancelButton: true,
//         confirmButtonColor: "#d33",
//       });

//       if (result.isConfirmed) {
//         await apiRequest.delete(`/reviews/${reviewId}`);
//         Swal.fire({
//           icon: "success",
//           title: "Success!",
//           text: "Review deleted successfully",
//           timer: 1500,
//           showConfirmButton: false,
//         });
//         fetchReviews();
//       }
//     } catch (err) {
//       console.error("Error deleting review:", err);
//       toast.error("Failed to delete review");
//     }
//   };

//   const renderFilters = () => (
//     <Card className="shadow-sm">
//       <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
//         <div>
//           <label className="block text-sm font-medium text-[#416577] mb-1">
//             Region
//           </label>
//           <Select
//             placeholder="All Regions"
//             size="small"
//             className="w-full"
//             value={filters.region}
//             onChange={(value) => setFilters({ ...filters, region: value })}
//             style={{ borderColor: "#41657733" }}
//           >
//             <Option value="">All Regions</Option>
//             {filterOptions.city.map((city) => (
//               <Option key={city} value={city}>
//                 {city}
//               </Option>
//             ))}
//           </Select>
//         </div>
//         <div>
//           <label className="block text-sm font-medium text-[#416577] mb-1">
//             Agent ID
//           </label>
//           <Input
//             placeholder="Agent/User ID"
//             size="small"
//             value={filters.agentId}
//             onChange={(e) =>
//               setFilters({ ...filters, agentId: e.target.value })
//             }
//             style={{ borderColor: "#41657733" }}
//           />
//         </div>
//         <div>
//           <label className="block text-sm font-medium text-[#416577] mb-1">
//             Post Type
//           </label>
//           <Select
//             placeholder="All Types"
//             size="small"
//             className="w-full"
//             value={filters.postType}
//             onChange={(value) => setFilters({ ...filters, postType: value })}
//             style={{ borderColor: "#41657733" }}
//           >
//             <Option value="">All Types</Option>
//             {filterOptions.type.map((type) => (
//               <Option key={type} value={type}>
//                 {type}
//               </Option>
//             ))}
//           </Select>
//         </div>
//         <div>
//           <label className="block text-sm font-medium text-[#416577] mb-1">
//             Flagged
//           </label>
//           <Select
//             placeholder="All"
//             size="small"
//             className="w-full"
//             value={filters.flagged}
//             onChange={(value) => setFilters({ ...filters, flagged: value })}
//             style={{ borderColor: "#41657733" }}
//           >
//             <Option value="">All</Option>
//             <Option value="true">Flagged</Option>
//             <Option value="false">Not Flagged</Option>
//           </Select>
//         </div>
//       </div>
//       <div className="flex justify-end mt-3">
//         <Button
//           size="small"
//           onClick={() =>
//             setFilters({ region: "", agentId: "", postType: "", flagged: "" })
//           }
//           style={{ backgroundColor: "#f5f5f5", color: "#416577" }}
//         >
//           Reset Filters
//         </Button>
//       </div>
//     </Card>
//   );

//   const listingsColumns = [
//     {
//       title: "Listing",
//       dataIndex: "title",
//       key: "title",
//       render: (title) => (
//         <span className="text-sm font-medium text-[#416577]">{title}</span>
//       ),
//     },
//     {
//       title: "Type",
//       dataIndex: "type",
//       key: "type",
//       render: (type) => (
//         <span
//           className={`px-2 py-1 text-xs font-semibold rounded-full ${
//             type === "buy"
//               ? "bg-[#4C924D]/10 text-[#4C924D]"
//               : "bg-[#E1C521]/10 text-black"
//           }`}
//         >
//           {type}
//         </span>
//       ),
//     },
//     {
//       title: "City",
//       dataIndex: "city",
//       key: "city",
//       render: (city) => (
//         <span className="text-sm text-[#416577]/60">{city}</span>
//       ),
//     },
//     {
//       title: "Price",
//       dataIndex: "price",
//       key: "price",
//       render: (price) => (
//         <span className="text-sm text-[#416577]/60">
//           ${price?.toLocaleString()}
//         </span>
//       ),
//     },
//     {
//       title: "Status",
//       dataIndex: "status",
//       key: "status",
//       render: (status) => (
//         <span
//           className={`px-2 py-1 text-xs font-semibold rounded-full ${
//             status === "approved"
//               ? "bg-[#4C924D]/10 text-[#4C924D]"
//               : status === "suspended"
//               ? "bg-[#E91D56]/10 text-[#E91D24]"
//               : status === "archived"
//               ? "bg-[#E1C521]/10 text-[#416577]"
//               : "bg-[#E1C521]/10 text-[#E1C521]"
//           }`}
//         >
//           {status || "Active"}
//         </span>
//       ),
//     },
//     {
//       title: "Flag/Report",
//       dataIndex: "aiFlagged",
//       key: "flag",
//       render: (_, record) => (
//         <span className="text-sm text-[#416577]/60">
//           {record.aiFlagged
//             ? "Flagged"
//             : record.reportedBy?.length > 0
//             ? "Reported"
//             : "None"}
//         </span>
//       ),
//     },
//     {
//       title: "Date",
//       dataIndex: "createdAt",
//       key: "createdAt",
//       render: (date) => (
//         <span className="text-sm text-[#416577]/60">
//           {new Date(date).toLocaleDateString()}
//         </span>
//       ),
//     },
//     {
//       title: "Actions",
//       key: "actions",
//       render: (_, record) => (
//         <Space size="small">
//           <Button
//             type="text"
//             icon={<Check size={16} className="text-[#4C924D]" />}
//             onClick={() => handleApprovePost(record.id)}
//             title="Approve"
//             className="hover:text-[#4C924D]/80"
//           />
//           <Button
//             type="text"
//             icon={<X size={16} className="text-[#E91D24]" />}
//             onClick={() => handleSuspendPost(record.id)}
//             title="Suspend"
//             className="hover:text-[#E91D24]/80"
//           />
//           <Button
//             type="text"
//             icon={<Archive size={16} className="text-[#416577]" />}
//             onClick={() => handleArchivePost(record.id)}
//             title="Archive"
//             className="hover:text-[#416577]/80"
//           />
//           <Button
//             type="text"
//             icon={<Pencil size={16} className="text-[#E1C521]" />}
//             onClick={() => handleEdit(record)}
//             title="Edit"
//             className="hover:text-[#E1C521]/80"
//           />
//           <Button
//             type="text"
//             icon={<Trash2 size={16} className="text-[#E91D24]" />}
//             onClick={() => handleDeletePost(record.id)}
//             title="Delete"
//             className="hover:text-[#E91D24]/80"
//           />
//           <Button
//             type="text"
//             icon={<AlertCircle size={16} className="text-blue-500" />}
//             onClick={() => handleFlagPost(record.id)}
//             title="Flag (System)"
//             className="hover:text-blue-700"
//           />
//           <Button
//             type="text"
//             icon={<Flag size={16} className="text-red-600" />}
//             onClick={() => handleReportPost(record.id)}
//             title="Report"
//             className="hover:text-red-800"
//           />
//         </Space>
//       ),
//     },
//   ];

//   const flaggedColumns = [
//     {
//       title: "Type",
//       key: "type",
//       render: (_, record) => (
//         <span
//           className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
//             record.aiFlagged
//               ? "bg-purple-100 text-purple-800"
//               : "bg-red-100 text-red-800"
//           }`}
//         >
//           {record.aiFlagged ? (
//             <AlertTriangle size={14} className="mr-1" />
//           ) : (
//             <Flag size={14} className="mr-1" />
//           )}
//           {record.aiFlagged ? "AI Flagged" : "User Reported"}
//         </span>
//       ),
//     },
//     {
//       title: "Content",
//       dataIndex: "title",
//       key: "title",
//       render: (title) => (
//         <div className="max-w-md truncate text-sm text-[#416577]">{title}</div>
//       ),
//     },
//     {
//       title: "Reason",
//       key: "reason",
//       render: (_, record) => (
//         <div className="max-w-md truncate text-sm text-[#416577]">
//           {record.flagReason || record.reportReason}
//         </div>
//       ),
//     },
//     {
//       title: "Flagged By",
//       key: "flaggedBy",
//       render: (_, record) => (
//         <span className="text-sm text-[#416577]">
//           {record.reportedBy?.length > 0
//             ? `${record.reportedBy.length} users`
//             : "System"}
//         </span>
//       ),
//     },
//     {
//       title: "Status",
//       dataIndex: "flagStatus",
//       key: "status",
//       render: (status) => (
//         <span
//           className={`px-2 py-1 rounded-full text-xs ${
//             status === "pending"
//               ? "bg-yellow-100 text-yellow-800"
//               : status === "approved"
//               ? "bg-green-100 text-green-800"
//               : "bg-red-100 text-red-800"
//           }`}
//         >
//           {status || "pending"}
//         </span>
//       ),
//     },
//     {
//       title: "Actions",
//       key: "actions",
//       render: (_, record) => (
//         <Space size="small">
//           {(!record.flagStatus || record.flagStatus === "pending") && (
//             <Button
//               type="text"
//               icon={<Check size={16} className="text-green-600" />}
//               onClick={() => handleApprove(record.id)}
//               title="Approve"
//               className="hover:text-green-800"
//             />
//           )}
//           <Button
//             type="text"
//             icon={<Pencil size={16} className="text-blue-600" />}
//             onClick={() => handleEditFlagged(record)}
//             title="Edit"
//             className="hover:text-blue-800"
//           />
//           <Button
//             type="text"
//             icon={<Trash2 size={16} className="text-red-600" />}
//             onClick={() => handleDeletePost(record.id)}
//             title="Delete"
//             className="hover:text-red-800"
//           />
//         </Space>
//       ),
//     },
//     {
//       title: "Report",
//       key: "report",
//       render: (_, record) => (
//         <Button
//           type="text"
//           icon={<Flag size={16} className="text-red-600" />}
//           onClick={() => handleReportPost(record.id)}
//           title="Report"
//           className="hover:text-red-800"
//         />
//       ),
//     },
//   ];

//   const reviewsColumns = [
//     {
//       title: "Reviewer",
//       key: "reviewer",
//       render: (_, record) => (
//         <div className="flex items-center">
//           {record.user?.avatar && (
//             <img
//               src={record.user.avatar}
//               alt=""
//               className="h-8 w-8 rounded-full mr-2"
//             />
//           )}
//           <span className="text-sm">{record.user?.username || "Unknown"}</span>
//         </div>
//       ),
//     },
//     {
//       title: "Property",
//       key: "property",
//       render: (_, record) => (
//         <span className="text-sm">
//           {record.post?.title || "Deleted Property"}
//         </span>
//       ),
//     },
//     {
//       title: "Rating",
//       dataIndex: "rating",
//       key: "rating",
//       render: (rating) => (
//         <span className="inline-block bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs">
//           {rating || "N/A"} ★
//         </span>
//       ),
//     },
//     {
//       title: "Content",
//       dataIndex: "comment",
//       key: "comment",
//       render: (comment) => (
//         <span className="text-sm text-[#416577]/60">
//           {comment || "No comment"}
//         </span>
//       ),
//     },
//     {
//       title: "Status",
//       dataIndex: "status",
//       key: "status",
//       render: (status) => (
//         <span
//           className={`inline-block px-2 py-1 rounded-full text-xs ${
//             status === "approved"
//               ? "bg-green-100 text-green-800"
//               : status === "rejected"
//               ? "bg-red-100 text-red-800"
//               : "bg-yellow-100 text-yellow-800"
//           }`}
//         >
//           {status || "Pending"}
//         </span>
//       ),
//     },
//     {
//       title: "Date",
//       dataIndex: "createdAt",
//       key: "createdAt",
//       render: (date) => (
//         <span className="text-sm text-[#416577]/60">
//           {new Date(date).toLocaleDateString()}
//         </span>
//       ),
//     },
//     {
//       title: "Actions",
//       key: "actions",
//       render: (_, record) => (
//         <Space size="small">
//           {record.status === "pending" && (
//             <Button
//               type="text"
//               icon={<Check size={16} className="text-green-600" />}
//               onClick={() => handleApproveReview(record.id)}
//               title="Approve"
//               className="hover:text-green-800"
//             />
//           )}
//           <Button
//             type="text"
//             icon={<Pencil size={16} className="text-blue-600" />}
//             onClick={() => handleEditReview(record)}
//             title="Edit"
//             className="hover:text-blue-800"
//           />
//           <Button
//             type="text"
//             icon={<Trash2 size={16} className="text-red-600" />}
//             onClick={() => handleDeleteReview(record.id)}
//             title="Delete"
//             className="hover:text-red-800"
//           />
//         </Space>
//       ),
//     },
//   ];

//   const logsColumns = [
//     {
//       title: "Time",
//       dataIndex: "createdAt",
//       key: "createdAt",
//       render: (date) => (
//         <span className="text-sm text-[#416577]/60">
//           {date ? new Date(date).toLocaleString() : ""}
//         </span>
//       ),
//     },
//     {
//       title: "User",
//       key: "user",
//       render: (_, record) => (
//         <span className="text-sm text-red-500">
//           {record.user?.username ||
//             record.user?.email ||
//             record.userId ||
//             "System"}
//         </span>
//       ),
//     },
//     {
//       title: "Action",
//       dataIndex: "action",
//       key: "action",
//       render: (action) => <span className="text-sm">{action}</span>,
//     },
//     {
//       title: "Reason",
//       dataIndex: "reason",
//       key: "reason",
//       render: (reason) => (
//         <span className="text-sm text-[#416577]/60">{reason || "-"}</span>
//       ),
//     },
//   ];

//   if (
//     loading &&
//     !posts.length &&
//     !reviews.length &&
//     !flaggedItems.length &&
//     !logs.length
//   ) {
//     return (
//       <div className="flex justify-center items-center h-screen">
//         <span className="flex-center items-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4C924D]"></div>
//         </span>
//       </div>
//     );
//   }

//   if (error && posts.length) {
//     return <Alert message={error} type="error" showIcon className="m-4" />;
//   }

//   return (
//     <div className="p-3 space-y-3">
//       {renderFilters()}
//       <Card
//         className="shadow-sm"
//         style={{ borderBottom: "2px solid #41657733" }}
//       >
//         <Tabs
//           activeKey={activeTab}
//           onChange={setActiveTab}
//           tabBarStyle={{
//             marginBottom: "-2px",
//             borderBottom: "none",
//           }}
//         >
//           {tabs.map((tab) => (
//             <TabPane
//               key={tab.id}
//               tab={
//                 <span className="flex items-center text-sm">
//                   <tab.icon size={16} className="mr-1" />
//                   {tab.name}
//                 </span>
//               }
//             />
//           ))}
//         </Tabs>
//       </Card>

//       <Card className="shadow-sm">
//         <div className="flex justify-end mb-3">
//           <Link to="/list-property">
//             <Button
//               size="small"
//               style={{ backgroundColor: "#4C924D", color: "white" }}
//               icon={<Plus size={16} className="mr-1" />}
//               onClick={() => setShowCreateModal(true)}
//             >
//               Add New Property
//             </Button>
//           </Link>
//         </div>
//       </Card>

//       {activeTab === "listings" && (
//         <Card className="shadow-sm">
//           <div className="px-3 py-3">
//             <h3 className="text-base font-medium text-[#416577]">
//               Property Listings
//             </h3>
//           </div>
//           <div className="flex justify-between items-center mt-3 pb-2">
//             <Space>
//               <Button
//                 size="small"
//                 style={{ backgroundColor: "#4C924D", color: "white" }}
//                 icon={<Check size={16} className="mr-1" />}
//                 disabled={selectedPosts.length === 0 || loading}
//                 onClick={handleBulkApprove}
//               >
//                 Approve Selected
//               </Button>
//               {/* <Button
//                 size="small"
//                 style={{ backgroundColor: "#E91D24", color: "white" }}
//                 icon={<Archive size={16} className="mr-1" />}
//                 disabled={selectedPosts.length === 0 || loading}
//                 onClick={handleBulkArchive}
//               >
//                 Archive Selected
//               </Button>
//               <Button
//                 size="small"
//                 style={{ backgroundColor: "#E91D24", color: "white" }}
//                 icon={<X size={16} className="mr-1" />}
//                 disabled={selectedPosts.length === 0 || loading}
//                 onClick={handleBulkSuspend}
//               >
//                 Suspend Selected
//               </Button> */}
//               <Button
//                 size="small"
//                 style={{ backgroundColor: "#B91C1C", color: "white" }}
//                 icon={<Trash2 size={16} className="mr-1" />}
//                 disabled={selectedPosts.length === 0 || loading}
//                 onClick={handleBulkDelete}
//               >
//                 Delete Selected
//               </Button>
//             </Space>
//           </div>
//           <Table
//             columns={listingsColumns}
//             dataSource={posts}
//             rowKey="id"
//             pagination={false}
//             size="small"
//             bordered
//             className="border-[#416577]/20"
//             rowSelection={{
//               selectedRowKeys: selectedPosts,
//               onChange: (selectedRowKeys) => setSelectedPosts(selectedRowKeys),
//               columnWidth: 50,
//               getCheckboxProps: () => ({ disabled: loading }),
//             }}
//           />
//         </Card>
//       )}

//       {activeTab === "flagged" && (
//         <Card className="shadow-sm">
//           <div className="px-3 py-3 flex justify-between items-center">
//             <h3 className="text-base font-medium text-[#416577]">
//               Flagged Content
//             </h3>
//             <Space>
//               <Select
//                 value={flagFilters.type}
//                 onChange={(value) =>
//                   setFlagFilters((prev) => ({ ...prev, type: value }))
//                 }
//                 size="small"
//                 style={{ width: 120 }}
//               >
//                 <Option value="all">All Types</Option>
//                 <Option value="user-reported">User Reported</Option>
//                 <Option value="ai-flagged">AI Flagged</Option>
//               </Select>
//               <Select
//                 value={flagFilters.status}
//                 onChange={(value) =>
//                   setFlagFilters((prev) => ({ ...prev, status: value }))
//                 }
//                 size="small"
//                 style={{ width: 120 }}
//               >
//                 <Option value="all">All Status</Option>
//                 <Option value="pending">Pending</Option>
//                 <Option value="resolved">Resolved</Option>
//               </Select>
//             </Space>
//           </div>
//           <Table
//             columns={flaggedColumns}
//             dataSource={flaggedItems}
//             rowKey="id"
//             pagination={false}
//             size="small"
//             bordered
//             className="border-[#416577]/20"
//             loading={loading}
//           />
//         </Card>
//       )}

//       {activeTab === "reviews" && (
//         <Card className="shadow-sm">
//           <div className="px-3 py-3 flex justify-between items-center">
//             <h3 className="text-base font-medium text-[#416577]">
//               Review Moderation
//             </h3>
//             <Space>
//               <Select
//                 value={reviewFilters.status}
//                 onChange={(value) =>
//                   setReviewFilters((prev) => ({ ...prev, status: value }))
//                 }
//                 size="small"
//                 style={{ width: 120 }}
//               >
//                 <Option value="all">All Status</Option>
//                 <Option value="pending">Pending</Option>
//                 <Option value="approved">Approved</Option>
//                 <Option value="rejected">Rejected</Option>
//               </Select>
//               <Select
//                 value={reviewFilters.reported}
//                 onChange={(value) =>
//                   setReviewFilters((prev) => ({ ...prev, reported: value }))
//                 }
//                 size="small"
//                 style={{ width: 120 }}
//               >
//                 <Option value="all">All Reviews</Option>
//                 <Option value="reported">Reported</Option>
//               </Select>
//             </Space>
//           </div>
//           <Table
//             columns={reviewsColumns}
//             dataSource={reviews}
//             rowKey="id"
//             pagination={false}
//             size="small"
//             bordered
//             className="border-[#416577]/20"
//           />
//         </Card>
//       )}

//       {/* {activeTab === "logs" && (
//         <Card className="shadow-sm">
//           <div className="px-3 py-3">
//             <h3 className="text-base font-medium text-[#416577]">Audit Logs</h3>
//           </div>
//           <Table
//             columns={logsColumns}
//             dataSource={logs}
//             rowKey="id"
//             pagination={false}
//             size="small"
//             bordered
//             className="border-[#416577]/20"
//             loading={logsLoading}
//           />
//         </Card>
//       )} */}

//       <Card className="shadow-sm">
//         <div className="flex justify-between items-center">
//           <Space>
//             <span className="text-sm text-[#416577]/60">Show</span>
//             <Select
//               value={pagination.limit}
//               onChange={(value) =>
//                 setPagination((prev) => ({ ...prev, page: 1, limit: value }))
//               }
//               size="small"
//               style={{ width: 80 }}
//             >
//               {PAGE_SIZE_OPTIONS.map((size) => (
//                 <Option key={size} value={size}>
//                   {size}
//                 </Option>
//               ))}
//             </Select>
//             <span className="text-sm text-[#416577]/60">entries</span>
//           </Space>
//           <Pagination
//             current={pagination.page}
//             pageSize={pagination.limit}
//             total={pagination.total}
//             onChange={(page, pageSize) =>
//               setPagination((prev) => ({ ...prev, page, limit: pageSize }))
//             }
//             showSizeChanger={false}
//             size="small"
//             showTotal={(total, range) =>
//               `Page ${range[0]}-${range[1]} of ${total}`
//             }
//             style={{ color: "#416577" }}
//           />
//         </div>
//       </Card>

//       <Modal
//         title="Add New Property"
//         open={showCreateModal}
//         onCancel={() => setShowCreateModal(false)}
//         footer={null}
//         width="90%"
//         style={{ maxWidth: "1200px", top: 20 }}
//         bodyStyle={{ maxHeight: "80vh", overflowY: "auto" }}
//       >
//         <div className="px-2 py-2">
//           <div className="text-[#416577]">New Post Form Placeholder</div>
//         </div>
//       </Modal>

//       <Modal
//         title="Edit Property"
//         open={isEditing}
//         onCancel={() => {
//           setIsEditing(false);
//           setCurrentPost(null);
//         }}
//         footer={null}
//         width="80%"
//         style={{ maxWidth: "800px" }}
//       >
//         <Form onFinish={handleUpdatePost} layout="vertical">
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//             <Form.Item
//               label="Title"
//               name="title"
//               initialValue={formData.title}
//               rules={[{ required: true }]}
//             >
//               <Input
//                 size="small"
//                 onChange={(e) => handleInputChange("title", e.target.value)}
//                 style={{ borderColor: "#41657733" }}
//               />
//             </Form.Item>
//             <Form.Item
//               label="Price"
//               name="price"
//               initialValue={formData.price}
//               rules={[{ required: true }]}
//             >
//               <InputNumber
//                 size="small"
//                 min={0}
//                 onChange={(value) => handleInputChange("price", value)}
//                 style={{ width: "100%", borderColor: "#41657733" }}
//               />
//             </Form.Item>
//             <Form.Item
//               label="Address"
//               name="address"
//               initialValue={formData.address}
//               rules={[{ required: true }]}
//             >
//               <Input
//                 size="small"
//                 onChange={(e) => handleInputChange("address", e.target.value)}
//                 style={{ borderColor: "#41657733" }}
//               />
//             </Form.Item>
//             <Form.Item
//               label="City"
//               name="city"
//               initialValue={formData.city}
//               rules={[{ required: true }]}
//             >
//               <Input
//                 size="small"
//                 onChange={(e) => handleInputChange("city", e.target.value)}
//                 style={{ borderColor: "#41657733" }}
//               />
//             </Form.Item>
//             <Form.Item
//               label="Zip"
//               name="zip"
//               initialValue={formData.zip}
//               rules={[{ required: true }]}
//             >
//               <InputNumber
//                 size="small"
//                 min={0}
//                 onChange={(value) => handleInputChange("zip", value)}
//                 style={{ width: "100%", borderColor: "#41657733" }}
//               />
//             </Form.Item>
//             <Form.Item
//               label="State"
//               name="state"
//               initialValue={formData.state}
//               rules={[{ required: true }]}
//             >
//               <InputNumber
//                 size="small"
//                 min={0}
//                 onChange={(value) => handleInputChange("state", value)}
//                 style={{ width: "100%", borderColor: "#41657733" }}
//               />
//             </Form.Item>
//             <Form.Item
//               label="Type"
//               name="type"
//               initialValue={formData.type}
//               rules={[{ required: true }]}
//             >
//               <Select
//                 size="small"
//                 onChange={(value) => handleInputChange("type", value)}
//                 style={{ borderColor: "#41657733" }}
//               >
//                 <Option value="buy">Buy</Option>
//                 <Option value="rent">Rent</Option>
//               </Select>
//             </Form.Item>
//             <Form.Item
//               label="Property Type"
//               name="property"
//               initialValue={formData.property}
//               rules={[{ required: true }]}
//             >
//               <Select
//                 size="small"
//                 onChange={(value) => handleInputChange("property", value)}
//                 style={{ borderColor: "#41657733" }}
//               >
//                 <Option value="single">Single Family</Option>
//                 <Option value="apartment">Apartment</Option>
//                 <Option value="condo">Condo</Option>
//               </Select>
//             </Form.Item>
//             <Form.Item
//               label="Bedrooms"
//               name="bedrooms"
//               initialValue={formData.bedrooms}
//               rules={[{ required: true }]}
//             >
//               <InputNumber
//                 size="small"
//                 min={1}
//                 onChange={(value) => handleInputChange("bedrooms", value)}
//                 style={{ width: "100%", borderColor: "#41657733" }}
//               />
//             </Form.Item>
//             <Form.Item
//               label="Bathrooms"
//               name="bathrooms"
//               initialValue={formData.bathrooms}
//               rules={[{ required: true }]}
//             >
//               <InputNumber
//                 size="small"
//                 min={1}
//                 onChange={(value) => handleInputChange("bathrooms", value)}
//                 style={{ width: "100%", borderColor: "#41657733" }}
//               />
//             </Form.Item>
//             <Form.Item
//               label="Size (sqft)"
//               name="size"
//               initialValue={formData.size}
//               rules={[{ required: true }]}
//             >
//               <InputNumber
//                 size="small"
//                 min={0}
//                 onChange={(value) => handleInputChange("size", value)}
//                 style={{ width: "100%", borderColor: "#41657733" }}
//               />
//             </Form.Item>
//             <Form.Item
//               label="Latitude"
//               name="latitude"
//               initialValue={formData.latitude}
//               rules={[{ required: true }]}
//             >
//               <Input
//                 size="small"
//                 onChange={(e) => handleInputChange("latitude", e.target.value)}
//                 style={{ borderColor: "#41657733" }}
//               />
//             </Form.Item>
//             <Form.Item
//               label="Longitude"
//               name="longitude"
//               initialValue={formData.longitude}
//               rules={[{ required: true }]}
//             >
//               <Input
//                 size="small"
//                 onChange={(e) => handleInputChange("longitude", e.target.value)}
//                 style={{ borderColor: "#41657733" }}
//               />
//             </Form.Item>
//           </div>
//           <div className="flex justify-end space-x-3 mt-4">
//             <Button
//               size="small"
//               onClick={() => {
//                 setIsEditing(false);
//                 setCurrentPost(null);
//               }}
//             >
//               Cancel
//             </Button>
//             <Button
//               size="small"
//               type="primary"
//               htmlType="submit"
//               loading={loading}
//               style={{ backgroundColor: "#4C924D" }}
//             >
//               {loading ? "Saving..." : "Save Changes"}
//             </Button>
//           </div>
//         </Form>
//       </Modal>

//       <Modal
//         title="Edit Review"
//         open={isEditingReview}
//         onCancel={() => {
//           setIsEditingReview(false);
//           setEditingReview(null);
//         }}
//         footer={null}
//         width="500px"
//       >
//         <Form
//           onFinish={async () => {
//             await apiRequest.put(
//               `/reviews/${editingReview.id}/edit`,
//               reviewForm
//             );
//             setIsEditingReview(false);
//             setEditingReview(null);
//             fetchReviews();
//             Swal.fire({
//               icon: "success",
//               title: "Success!",
//               text: "Review updated successfully",
//               timer: 1500,
//               showConfirmButton: false,
//             });
//           }}
//           layout="vertical"
//         >
//           <Form.Item
//             label="Content"
//             name="content"
//             initialValue={reviewForm.content}
//             rules={[{ required: true }]}
//           >
//             <Input.TextArea
//               size="small"
//               onChange={(e) =>
//                 setReviewForm((prev) => ({ ...prev, content: e.target.value }))
//               }
//               style={{ borderColor: "#41657733" }}
//             />
//           </Form.Item>
//           <Form.Item
//             label="Rating"
//             name="rating"
//             initialValue={reviewForm.rating}
//             rules={[{ required: true }]}
//           >
//             <InputNumber
//               size="small"
//               min={1}
//               max={5}
//               onChange={(value) =>
//                 setReviewForm((prev) => ({ ...prev, rating: Number(value) }))
//               }
//               style={{ width: "100%", borderColor: "#41657733" }}
//             />
//           </Form.Item>
//           <div className="flex justify-end space-x-2">
//             <Button size="small" onClick={() => setIsEditingReview(false)}>
//               Cancel
//             </Button>
//             <Button
//               size="small"
//               type="primary"
//               htmlType="submit"
//               style={{ backgroundColor: "#4C924D" }}
//             >
//               Save
//             </Button>
//           </div>
//         </Form>
//       </Modal>
//     </div>
//   );
// };

// export default Moderation;
import React from "react";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { apiRequest } from "../../../lib/apiRequest";
import {
  ClipboardList,
  Flag,
  Check,
  Archive,
  Pencil,
  Trash2,
  Plus,
  X,
  AlertCircle,
  AlertTriangle,
} from "lucide-react";
import {
  Table,
  Tabs,
  Select,
  Button,
  Pagination,
  Alert,
  Card,
  Space,
  Modal,
  Form,
  Input,
  InputNumber,
} from "antd";

const { TabPane } = Tabs;
const { Option } = Select;

const Moderation = () => {
  const [activeTab, setActiveTab] = useState("listings");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPosts, setSelectedPosts] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPost, setCurrentPost] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    address: "",
    city: "",
    zip: "",
    state: "",
    type: "buy",
    property: "single",
    bedrooms: 1,
    bathrooms: 1,
    size: 0,
    latitude: "",
    longitude: "",
  });
  const [filters, setFilters] = useState({
    region: "",
    agentId: "",
    postType: "",
    flagged: "",
    status: "all",
  });
  const [reviews, setReviews] = useState([]);
  const [logs, setLogs] = useState([]);
  const [logsLoading, setLogsLoading] = useState(false);
  const [isEditingReview, setIsEditingReview] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [reviewForm, setReviewForm] = useState({ content: "", rating: 1 });
  const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
  const [pagination, setPagination] = useState({
    page: 1,
    limit: PAGE_SIZE_OPTIONS[0],
    total: 0,
  });
  const [flaggedItems, setFlaggedItems] = useState([]);
  const [flagFilters, setFlagFilters] = useState({
    type: "all",
    status: "all",
  });
  const [reviewFilters, setReviewFilters] = useState({
    status: "all",
    reported: "all",
  });
  const currentUser = { id: "user-123", username: "Moderator" };

  const filterOptions = {
    type: ["buy", "rent"],
    property: ["All Properties", "single", "apartment", "condo"],
    city: ["All Cities", "Zurich", "Geneva", "Basel"],
  };

  const tabs = [
    { id: "listings", name: "Listings Audit", icon: ClipboardList },
    { id: "flagged", name: "Flagged Content", icon: Flag },
    // { id: "reviews", name: "Review Moderation", icon: Star },
    // { id: "logs", name: "Audit Logs", icon: Clock },
  ];

  useEffect(() => {
    setPagination((prev) => ({ ...prev, page: 1 }));
    if (activeTab === "flagged") {
      fetchFlaggedItems();
    } else if (activeTab === "reviews") {
      fetchReviews();
    } else if (activeTab === "logs") {
      fetchLogs();
    } else {
      fetchPosts();
    }
  }, [filters, activeTab, flagFilters, reviewFilters, pagination.limit]);

  useEffect(() => {
    if (showCreateModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [showCreateModal]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filters.region) params.append("region", filters.region);
      if (filters.agentId) params.append("agentId", filters.agentId);
      if (filters.postType) params.append("type", filters.postType);
      if (filters.flagged) params.append("flagged", filters.flagged);
      if (filters.status && filters.status !== "all")
        params.append("status", filters.status);
      params.append("page", pagination.page);
      params.append("limit", pagination.limit);
      const response = await apiRequest.get(
        `/admin/all-property?${params.toString()}`
      );
      if (response.data.success) {
        setPosts(Array.isArray(response.data.data) ? response.data.data : []);
        setPagination((prev) => ({
          ...prev,
          total: response.data.pagination?.total || 0,
        }));
      }
      setLoading(false);
    } catch (err) {
      console.error("Error fetching posts:", err);
      setError("Failed to load posts");
      setLoading(false);
      toast.error("Failed to load posts");
      Swal.fire({
        icon: "error",
        title: "Error!",
        text: "Failed to load posts",
      });
    }
  };

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (reviewFilters.status !== "all")
        params.append("status", reviewFilters.status);
      if (reviewFilters.reported === "reported")
        params.append("reported", "true");
      params.append("page", pagination.page);
      params.append("limit", pagination.limit);
      const response = await apiRequest.get(`/reviews?${params.toString()}`);
      if (response.data.success) {
        setReviews(Array.isArray(response.data.data) ? response.data.data : []);
        setPagination((prev) => ({
          ...prev,
          total: response.data.pagination?.total || 0,
        }));
      } else {
        toast.error("Failed to load reviews");
      }
      setLoading(false);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      toast.error("Failed to load reviews");
      setLoading(false);
    }
  };

  const fetchLogs = async () => {
    setLogsLoading(true);
    try {
      const params = new URLSearchParams();
      params.append("page", pagination.page);
      params.append("limit", pagination.limit);
      const response = await apiRequest.get(`/auditlog?${params.toString()}`);
      if (response.data.success) {
        setLogs(Array.isArray(response.data.data) ? response.data.data : []);
        setPagination((prev) => ({
          ...prev,
          total: response.data.pagination?.total || 0,
        }));
      } else {
        toast.error("Failed to load audit logs");
      }
    } catch (err) {
      console.error("Error fetching logs:", err);
      toast.error("Failed to load audit logs");
      setLogs([]);
    } finally {
      setLogsLoading(false);
    }
  };

  const fetchFlaggedItems = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (flagFilters.type !== "all") params.append("type", flagFilters.type);
      if (flagFilters.status !== "all")
        params.append("status", flagFilters.status);
      params.append("page", pagination.page);
      params.append("limit", pagination.limit);
      const response = await apiRequest.get(
        `/posts/flagged?${params.toString()}`
      );
      if (response.data.success) {
        const filtered = (response.data.data || []).filter(
          (item) =>
            item.flagStatus === "pending" ||
            (Array.isArray(item.reportedBy) && item.reportedBy.length > 0)
        );
        setFlaggedItems(filtered);
        setPagination((prev) => ({
          ...prev,
          total: response.data.pagination?.total || 0,
        }));
      } else {
        toast.error("Failed to load flagged items");
      }
      setLoading(false);
    } catch (err) {
      console.error("Error fetching flagged items:", err);
      toast.error("Failed to load flagged items");
      setLoading(false);
    }
  };

  const handleInputChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: [
        "price",
        "bedrooms",
        "bathrooms",
        "size",
        "zip",
        "state",
      ].includes(name)
        ? Number(value)
        : value,
    }));
  };

  const handleUpdatePost = async () => {
    try {
      setLoading(true);
      await apiRequest.put(`/property/${currentPost.id}`, formData);
      setPosts(
        posts.map((post) =>
          post.id === currentPost.id ? { ...post, ...formData } : post
        )
      );
      setIsEditing(false);
      setCurrentPost(null);
      toast.success("Property updated successfully");
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Property updated successfully",
        timer: 150,
        showConfirmButton: false,
      });
      fetchPosts();
    } catch (err) {
      console.error("Error updating post:", err);
      toast.error("Failed to update property");
      Swal.fire({
        icon: "error",
        title: "Error!",
        text: "Failed to update property",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePost = async (postId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this property?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        setLoading(true);
        await apiRequest.delete(`/property/${postId}`);
        setPosts(posts.filter((post) => post.id !== postId));
        setSelectedPosts([]);
        toast.success("Property deleted successfully");
        Swal.fire({
          icon: "success",
          title: "Deleted!",
          text: "Property has been deleted.",
          timer: 1500,
          showConfirmButton: false,
        });
      } catch (err) {
        console.error("Error deleting post:", err);
        toast.error("Failed to delete property");
        Swal.fire({
          icon: "error",
          title: "Error!",
          text: "Failed to delete property",
        });
      } finally {
        setLoading(false);
      }
    }
  };

  const handleEdit = (post) => {
    setCurrentPost(post);
    setFormData({
      title: post.title || "",
      price: post.price || "",
      address: post.address || "",
      city: post.city || "",
      zip: post.zip || "",
      state: post.state || "",
      type: post.type || "buy",
      property: post.property || "single",
      bedrooms: post.bedrooms || 1,
      bathrooms: post.bathrooms || 1,
      size: post.size || 0,
      latitude: post.latitude || "",
      longitude: post.longitude || "",
    });
    setIsEditing(true);
  };

  const handleApprovePost = async (postId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You want to approve this property?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
    });
    if (result.isConfirmed) {
      try {
        setLoading(true);
        const response = await apiRequest.put(`/admin/property/update-status`, {
          ids: [postId],
          status: "approved",
        });
        if (response.data.success) {
          setPosts(
            posts.map((post) =>
              post.id === postId ? { ...post, status: "approved" } : post
            )
          );
          toast.success("Property approved successfully");
          Swal.fire({
            icon: "success",
            title: "Success!",
            text: "Property approved successfully",
            timer: 1500,
            showConfirmButton: false,
          });
        } else {
          throw new Error("Failed to approve property");
        }
      } catch (err) {
        console.error("Error approving post:", err);
        toast.error("Failed to approve property");
        Swal.fire({
          icon: "error",
          title: "Error!",
          text: "Failed to approve property",
        });
      } finally {
        setLoading(false);
      }
    }
  };

  const handleSuspendPost = async (postId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You want to suspend this property?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
    });
    if (result.isConfirmed) {
      try {
        setLoading(true);
        await apiRequest.put(`/property/${postId}/suspend`);
        setPosts(
          posts.map((post) =>
            post.id === postId ? { ...post, status: "suspended" } : post
          )
        );
        toast.success("Property suspended successfully");
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Property suspended successfully",
          timer: 1500,
          showConfirmButton: false,
        });
      } catch (err) {
        console.error("Error suspending post:", err);
        toast.error("Failed to suspend property");
        Swal.fire({
          icon: "error",
          title: "Error!",
          text: "Failed to suspend property",
        });
      } finally {
        setLoading(false);
      }
    }
  };

  const handleArchivePost = async (postId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You want to archive this property?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
    });
    if (result.isConfirmed) {
      try {
        setLoading(true);
        await apiRequest.put(`/property/${postId}/archive`);
        setPosts(
          posts.map((post) =>
            post.id === postId ? { ...post, status: "archived" } : post
          )
        );
        toast.success("Property archived successfully");
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Property archived successfully",
          timer: 1500,
          showConfirmButton: false,
        });
      } catch (err) {
        console.error("Error archiving post:", err);
        toast.error("Failed to archive property");
        Swal.fire({
          icon: "error",
          title: "Error!",
          text: "Failed to archive property",
        });
      } finally {
        setLoading(false);
      }
    }
  };

  const handleBulkApprove = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You want to approve these properties?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
    });
    if (result.isConfirmed) {
      if (selectedPosts.length === 0) {
        toast.error("Please select at least one property");
        Swal.fire({
          icon: "warning",
          title: "Warning!",
          text: "Please select at least one property",
        });
        return;
      }
      try {
        setLoading(true);
        const response = await apiRequest.put(`/admin/property/update-status`, {
          ids: selectedPosts,
          status: "approved",
        });
        if (response.data.success) {
          setPosts(
            posts.map((post) =>
              selectedPosts.includes(post.id)
                ? { ...post, status: "approved" }
                : post
            )
          );
          setSelectedPosts([]);
          toast.success("Selected properties approved successfully");
          Swal.fire({
            icon: "success",
            title: "Success!",
            text: "Selected properties approved successfully",
            timer: 1500,
            showConfirmButton: false,
          });
        } else {
          throw new Error("Failed to approve selected properties");
        }
      } catch (err) {
        console.error("Error approving posts:", err);
        toast.error("Failed to approve selected properties");
        Swal.fire({
          icon: "error",
          title: "Error!",
          text: "Failed to approve selected properties",
        });
      } finally {
        setLoading(false);
      }
    }
  };

  const handleBulkSuspend = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You want to suspend these properties?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
    });
    if (result.isConfirmed) {
      try {
        setLoading(true);
        await Promise.all(
          selectedPosts.map((postId) =>
            apiRequest.put(`/property/${postId}/suspend`)
          )
        );
        setPosts(
          posts.map((post) =>
            selectedPosts.includes(post.id)
              ? { ...post, status: "suspended" }
              : post
          )
        );
        setSelectedPosts([]);
        toast.success("Selected properties suspended");
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Selected properties suspended successfully",
          timer: 1500,
          showConfirmButton: false,
        });
      } catch (err) {
        console.error("Error suspending posts:", err);
        toast.error("Failed to suspend selected properties");
        Swal.fire({
          icon: "error",
          title: "Error!",
          text: "Failed to suspend selected properties",
        });
      } finally {
        setLoading(false);
      }
    }
  };

  const handleBulkArchive = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You want to archive these properties?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
    });
    if (result.isConfirmed) {
      try {
        setLoading(true);
        await Promise.all(
          selectedPosts.map((postId) =>
            apiRequest.put(`/property/${postId}/archive`)
          )
        );
        setPosts(
          posts.map((post) =>
            selectedPosts.includes(post.id)
              ? { ...post, status: "archived" }
              : post
          )
        );
        setSelectedPosts([]);
        toast.success("Selected properties archived");
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Selected properties archived successfully",
          timer: 1500,
          showConfirmButton: false,
        });
      } catch (err) {
        console.error("Error archiving posts:", err);
        toast.error("Failed to archive selected properties");
        Swal.fire({
          icon: "error",
          title: "Error!",
          text: "Failed to archive selected properties",
        });
      } finally {
        setLoading(false);
      }
    }
  };

  const handleBulkDelete = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You want to delete these properties?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
    });
    if (result.isConfirmed) {
      try {
        setLoading(true);
        await Promise.all(
          selectedPosts.map((postId) =>
            apiRequest.delete(`/property/${postId}`)
          )
        );
        setPosts(posts.filter((post) => !selectedPosts.includes(post.id)));
        setSelectedPosts([]);
        toast.success("Selected properties deleted");
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Selected properties deleted successfully",
          timer: 1500,
          showConfirmButton: false,
        });
      } catch (err) {
        console.error("Error deleting posts:", err);
        toast.error("Failed to delete selected properties");
        Swal.fire({
          icon: "error",
          title: "Error!",
          text: "Failed to delete selected properties",
        });
      } finally {
        setLoading(false);
      }
    }
  };

  const handleFlagPost = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You want to flag this property?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
    });
    if (result.isConfirmed) {
      const reason = prompt("Enter flag reason:");
      if (!reason) return;
      await apiRequest.put(`/posts/${id}/flag`, { flagReason: reason });
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Property flagged successfully",
        timer: 1500,
        showConfirmButton: false,
      });
      fetchFlaggedItems();
    }
  };

  const handleReportPost = async (id) => {
    try {
      const result = await Swal.fire({
        title: "Report Property",
        input: "textarea",
        inputLabel: "Reason for reporting",
        inputPlaceholder: "Enter your reason...",
        showCancelButton: true,
        confirmButtonColor: "#4C924D",
        cancelButtonColor: "#d33",
        confirmButtonText: "Submit Report",
      });

      if (result.isConfirmed && result.value) {
        await apiRequest.put(`/posts/${id}/report`, {
          userId: currentUser.id,
          reportReason: result.value,
        });
        toast.success("Property reported successfully");
        fetchFlaggedItems();
      }
    } catch (err) {
      console.error("Error reporting post:", err);
      toast.error("Failed to report property");
    }
  };

  const handleApprove = async (postId) => {
    try {
      const result = await Swal.fire({
        title: "Are you sure?",
        text: "You want to approve this property?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
      });
      if (result.isConfirmed) {
        const response = await apiRequest.put(`/posts/${postId}/flag/approve`);
        if (response.data.success) {
          setFlaggedItems((prevItems) =>
            prevItems.filter((item) => item.id !== postId)
          );
          Swal.fire({
            icon: "success",
            title: "Success!",
            text: "Property approved successfully",
            timer: 1500,
            showConfirmButton: false,
          });
          fetchFlaggedItems();
        }
      }
    } catch (err) {
      console.error("Error approving flagged item:", err);
      toast.error("Failed to approve flagged item");
    }
  };

  const handleEditFlagged = (item) => {
    setIsEditing(true);
    setCurrentPost(item);
    setFormData({
      title: item.title,
      price: item.price,
      address: item.address,
      city: item.city,
      type: item.type,
      property: item.property,
      bedrooms: item.bedrooms,
      bathrooms: item.bathrooms,
      size: item.size,
      latitude: item.latitude,
      longitude: item.longitude,
    });
  };

  const handleApproveReview = async (reviewId) => {
    try {
      const result = await Swal.fire({
        title: "Approve Review",
        text: "Are you sure you want to approve this review?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
      });

      if (result.isConfirmed) {
        await apiRequest.put(`/reviews/${reviewId}/approve`);
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Review approved successfully",
          timer: 1500,
          showConfirmButton: false,
        });
        fetchReviews();
      }
    } catch (err) {
      console.error("Error approving review:", err);
      toast.error("Failed to approve review");
    }
  };

  const handleEditReview = (review) => {
    setEditingReview(review);
    setReviewForm({
      content: review.comment || "",
      rating: review.rating || 1,
    });
    setIsEditingReview(true);
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      const result = await Swal.fire({
        title: "Delete Review",
        text: "Are you sure you want to delete this review?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
      });

      if (result.isConfirmed) {
        await apiRequest.delete(`/reviews/${reviewId}`);
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Review deleted successfully",
          timer: 1500,
          showConfirmButton: false,
        });
        fetchReviews();
      }
    } catch (err) {
      console.error("Error deleting review:", err);
      toast.error("Failed to delete review");
    }
  };

  const renderFilters = () => (
    <Card className="shadow-sm">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-[#416577] mb-1">
            Region
          </label>
          <Select
            placeholder="All Regions"
            size="small"
            className="w-full"
            value={filters.region}
            onChange={(value) => setFilters({ ...filters, region: value })}
            style={{ borderColor: "#41657733" }}
          >
            <Option value="">All Regions</Option>
            {filterOptions.city.map((city) => (
              <Option key={city} value={city}>
                {city}
              </Option>
            ))}
          </Select>
        </div>
        <div>
          <label className="block text-sm font-medium text-[#416577] mb-1">
            Agent ID
          </label>
          <Input
            placeholder="Agent/User ID"
            size="small"
            value={filters.agentId}
            onChange={(e) =>
              setFilters({ ...filters, agentId: e.target.value })
            }
            style={{ borderColor: "#41657733" }}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#416577] mb-1">
            Post Type
          </label>
          <Select
            placeholder="All Types"
            size="small"
            className="w-full"
            value={filters.postType}
            onChange={(value) => setFilters({ ...filters, postType: value })}
            style={{ borderColor: "#41657733" }}
          >
            <Option value="">All Types</Option>
            {filterOptions.type.map((type) => (
              <Option key={type} value={type}>
                {type}
              </Option>
            ))}
          </Select>
        </div>
        <div>
          <label className="block text-sm font-medium text-[#416577] mb-1">
            Flagged
          </label>
          <Select
            placeholder="All"
            size="small"
            className="w-full"
            value={filters.flagged}
            onChange={(value) => setFilters({ ...filters, flagged: value })}
            style={{ borderColor: "#41657733" }}
          >
            <Option value="">All</Option>
            <Option value="true">Flagged</Option>
            <Option value="false">Not Flagged</Option>
          </Select>
        </div>
      </div>
      <div className="flex justify-end mt-4">
        <Button
          size="small"
          onClick={() =>
            setFilters({ region: "", agentId: "", postType: "", flagged: "" })
          }
          style={{ backgroundColor: "#f5f5f5", color: "#416577" }}
        >
          Reset Filters
        </Button>
      </div>
    </Card>
  );

  const listingsColumns = [
    {
      title: "Listing",
      dataIndex: "title",
      key: "title",
      render: (title) => (
        <span className="text-sm font-medium text-[#416577] truncate">
          {title}
        </span>
      ),
    },
    {
      title: "Type",
      dataIndex: "type",
      key: "type",
      render: (type) => (
        <span
          className={`px-2 py-1 text-xs font-semibold rounded-full ${
            type === "buy"
              ? "bg-[#4C924D]/10 text-[#4C924D]"
              : "bg-[#E1C521]/10 text-black"
          }`}
        >
          {type}
        </span>
      ),
    },
    {
      title: "City",
      dataIndex: "city",
      key: "city",
      render: (city) => (
        <span className="text-sm text-[#416577]/60 truncate">{city}</span>
      ),
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price) => (
        <span className="text-sm text-[#416577]/60">
          ${price?.toLocaleString()}
        </span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <span
          className={`px-2 py-1 text-xs font-semibold rounded-full ${
            status === "approved"
              ? "bg-[#4C924D]/10 text-[#4C924D]"
              : status === "suspended"
              ? "bg-[#E91D56]/10 text-[#E91D24]"
              : status === "archived"
              ? "bg-[#E1C521]/10 text-[#416577]"
              : "bg-[#E1C521]/10 text-[#E1C521]"
          }`}
        >
          {status || "Active"}
        </span>
      ),
    },
    {
      title: "Flag/Report",
      dataIndex: "aiFlagged",
      key: "flag",
      render: (_, record) => (
        <span className="text-sm text-[#416577]/60">
          {record.aiFlagged
            ? "Flagged"
            : record.reportedBy?.length > 0
            ? "Reported"
            : "None"}
        </span>
      ),
    },
    {
      title: "Date",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => (
        <span className="text-sm text-[#416577]/60">
          {new Date(date).toLocaleDateString()}
        </span>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space size="small" className="flex flex-wrap gap-2">
          <Button
            type="text"
            icon={<Check size={16} className="text-[#4C924D]" />}
            onClick={() => handleApprovePost(record.id)}
            title="Approve"
            className="hover:text-[#4C924D]/80"
          />
          <Button
            type="text"
            icon={<X size={16} className="text-[#E91D24]" />}
            onClick={() => handleSuspendPost(record.id)}
            title="Suspend"
            className="hover:text-[#E91D24]/80"
          />
          <Button
            type="text"
            icon={<Archive size={16} className="text-[#416577]" />}
            onClick={() => handleArchivePost(record.id)}
            title="Archive"
            className="hover:text-[#416577]/80"
          />
          <Button
            type="text"
            icon={<Pencil size={16} className="text-[#E1C521]" />}
            onClick={() => handleEdit(record)}
            title="Edit"
            className="hover:text-[#E1C521]/80"
          />
          <Button
            type="text"
            icon={<Trash2 size={16} className="text-[#E91D24]" />}
            onClick={() => handleDeletePost(record.id)}
            title="Delete"
            className="hover:text-[#E91D24]/80"
          />
          <Button
            type="text"
            icon={<AlertCircle size={16} className="text-blue-500" />}
            onClick={() => handleFlagPost(record.id)}
            title="Flag (System)"
            className="hover:text-blue-700"
          />
          <Button
            type="text"
            icon={<Flag size={16} className="text-red-600" />}
            onClick={() => handleReportPost(record.id)}
            title="Report"
            className="hover:text-red-800"
          />
        </Space>
      ),
    },
  ];

  const flaggedColumns = [
    {
      title: "Type",
      key: "type",
      render: (_, record) => (
        <span
          className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
            record.aiFlagged
              ? "bg-purple-100 text-purple-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {record.aiFlagged ? (
            <AlertTriangle size={14} className="mr-1" />
          ) : (
            <Flag size={14} className="mr-1" />
          )}
          {record.aiFlagged ? "AI Flagged" : "User Reported"}
        </span>
      ),
    },
    {
      title: "Content",
      dataIndex: "title",
      key: "title",
      render: (title) => (
        <div className="max-w-xs truncate text-sm text-[#416577]">{title}</div>
      ),
    },
    {
      title: "Reason",
      key: "reason",
      render: (_, record) => (
        <div className="max-w-xs truncate text-sm text-[#416577]">
          {record.flagReason || record.reportReason}
        </div>
      ),
    },
    {
      title: "Flagged By",
      key: "flaggedBy",
      render: (_, record) => (
        <span className="text-sm text-[#416577]">
          {record.reportedBy?.length > 0
            ? `${record.reportedBy.length} users`
            : "System"}
        </span>
      ),
    },
    {
      title: "Status",
      dataIndex: "flagStatus",
      key: "status",
      render: (status) => (
        <span
          className={`px-2 py-1 rounded-full text-xs ${
            status === "pending"
              ? "bg-yellow-100 text-yellow-800"
              : status === "approved"
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {status || "pending"}
        </span>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space size="small" className="flex flex-wrap gap-2">
          {(!record.flagStatus || record.flagStatus === "pending") && (
            <Button
              type="text"
              icon={<Check size={16} className="text-green-600" />}
              onClick={() => handleApprove(record.id)}
              title="Approve"
              className="hover:text-green-800"
            />
          )}
          <Button
            type="text"
            icon={<Pencil size={16} className="text-blue-600" />}
            onClick={() => handleEditFlagged(record)}
            title="Edit"
            className="hover:text-blue-800"
          />
          <Button
            type="text"
            icon={<Trash2 size={16} className="text-red-600" />}
            onClick={() => handleDeletePost(record.id)}
            title="Delete"
            className="hover:text-red-800"
          />
        </Space>
      ),
    },
    {
      title: "Report",
      key: "report",
      render: (_, record) => (
        <Button
          type="text"
          icon={<Flag size={16} className="text-red-600" />}
          onClick={() => handleReportPost(record.id)}
          title="Report"
          className="hover:text-red-800"
        />
      ),
    },
  ];

  const reviewsColumns = [
    {
      title: "Reviewer",
      key: "reviewer",
      render: (_, record) => (
        <div className="flex items-center">
          {record.user?.avatar && (
            <img
              src={record.user.avatar}
              alt=""
              className="h-8 w-8 rounded-full mr-2"
            />
          )}
          <span className="text-sm truncate">
            {record.user?.username || "Unknown"}
          </span>
        </div>
      ),
    },
    {
      title: "Property",
      key: "property",
      render: (_, record) => (
        <span className="text-sm truncate">
          {record.post?.title || "Deleted Property"}
        </span>
      ),
    },
    {
      title: "Rating",
      dataIndex: "rating",
      key: "rating",
      render: (rating) => (
        <span className="inline-block bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs">
          {rating || "N/A"} ★
        </span>
      ),
    },
    {
      title: "Content",
      dataIndex: "comment",
      key: "comment",
      render: (comment) => (
        <span className="text-sm text-[#416577]/60 truncate">
          {comment || "No comment"}
        </span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <span
          className={`inline-block px-2 py-1 rounded-full text-xs ${
            status === "approved"
              ? "bg-green-100 text-green-800"
              : status === "rejected"
              ? "bg-red-100 text-red-800"
              : "bg-yellow-100 text-yellow-800"
          }`}
        >
          {status || "Pending"}
        </span>
      ),
    },
    {
      title: "Date",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => (
        <span className="text-sm text-[#416577]/60">
          {new Date(date).toLocaleDateString()}
        </span>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space size="small" className="flex flex-wrap gap-2">
          {record.status === "pending" && (
            <Button
              type="text"
              icon={<Check size={16} className="text-green-600" />}
              onClick={() => handleApproveReview(record.id)}
              title="Approve"
              className="hover:text-green-800"
            />
          )}
          <Button
            type="text"
            icon={<Pencil size={16} className="text-blue-600" />}
            onClick={() => handleEditReview(record)}
            title="Edit"
            className="hover:text-blue-800"
          />
          <Button
            type="text"
            icon={<Trash2 size={16} className="text-red-600" />}
            onClick={() => handleDeleteReview(record.id)}
            title="Delete"
            className="hover:text-red-800"
          />
        </Space>
      ),
    },
  ];

  const logsColumns = [
    {
      title: "Time",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => (
        <span className="text-sm text-[#416577]/60">
          {date ? new Date(date).toLocaleString() : ""}
        </span>
      ),
    },
    {
      title: "User",
      key: "user",
      render: (_, record) => (
        <span className="text-sm text-red-500 truncate">
          {record.user?.username ||
            record.user?.email ||
            record.userId ||
            "System"}
        </span>
      ),
    },
    {
      title: "Action",
      dataIndex: "action",
      key: "action",
      render: (action) => <span className="text-sm truncate">{action}</span>,
    },
    {
      title: "Reason",
      dataIndex: "reason",
      key: "reason",
      render: (reason) => (
        <span className="text-sm text-[#416577]/60 truncate">
          {reason || "-"}
        </span>
      ),
    },
  ];

  if (
    loading &&
    !posts.length &&
    !reviews.length &&
    !flaggedItems.length &&
    !logs.length
  ) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-4rem)]">
        <span className="flex items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4C924D]"></div>
        </span>
      </div>
    );
  }

  if (error && posts.length) {
    return <Alert message={error} type="error" showIcon className="m-4" />;
  }

  return (
    <div className="p-4 space-y-4">
      {renderFilters()}
      <Card
        className="shadow-sm"
        style={{ borderBottom: "2px solid #41657733" }}
      >
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          tabBarStyle={{
            marginBottom: "-2px",
            borderBottom: "none",
          }}
          className="overflow-x-auto"
        >
          {tabs.map((tab) => (
            <TabPane
              key={tab.id}
              tab={
                <span className="flex items-center text-sm whitespace-nowrap">
                  <tab.icon size={16} className="mr-1" />
                  {tab.name}
                </span>
              }
            />
          ))}
        </Tabs>
      </Card>

      <Card className="shadow-sm">
        <div className="flex justify-end mb-4">
          <Link to="/list-property">
            <Button
              size="small"
              style={{ backgroundColor: "#4C924D", color: "white" }}
              icon={<Plus size={16} className="mr-1" />}
              onClick={() => setShowCreateModal(true)}
            >
              Add New Property
            </Button>
          </Link>
        </div>
      </Card>

      {activeTab === "listings" && (
        <Card className="shadow-sm">
          <div className="px-4 py-3">
            <h3 className="text-base font-medium text-[#416577]">
              Property Listings
            </h3>
          </div>
          <div className="flex flex-wrap gap-2 justify-between items-center mt-3 pb-2 px-4">
            <Space size="small" wrap>
              <Button
                size="small"
                style={{ backgroundColor: "#4C924D", color: "white" }}
                icon={<Check size={16} className="mr-1" />}
                disabled={selectedPosts.length === 0 || loading}
                onClick={handleBulkApprove}
              >
                Approve Selected
              </Button>
              {/* <Button
                size="small"
                style={{ backgroundColor: "#E91D24", color: "white" }}
                icon={<Archive size={16} className="mr-1" />}
                disabled={selectedPosts.length === 0 || loading}
                onClick={handleBulkArchive}
              >
                Archive Selected
              </Button>
              <Button
                size="small"
                style={{ backgroundColor: "#E91D24", color: "white" }}
                icon={<X size={16} className="mr-1" />}
                disabled={selectedPosts.length === 0 || loading}
                onClick={handleBulkSuspend}
              >
                Suspend Selected
              </Button> */}
              <Button
                size="small"
                style={{ backgroundColor: "#B91C1C", color: "white" }}
                icon={<Trash2 size={16} className="mr-1" />}
                disabled={selectedPosts.length === 0 || loading}
                onClick={handleBulkDelete}
              >
                Delete Selected
              </Button>
            </Space>
          </div>
          <div className="overflow-x-auto">
            <Table
              columns={listingsColumns}
              dataSource={posts}
              rowKey="id"
              pagination={false}
              size="small"
              bordered
              className="border-[#416577]/20 min-w-[800px]"
              rowSelection={{
                selectedRowKeys: selectedPosts,
                onChange: (selectedRowKeys) =>
                  setSelectedPosts(selectedRowKeys),
                columnWidth: 50,
                getCheckboxProps: () => ({ disabled: loading }),
              }}
            />
          </div>
        </Card>
      )}

      {activeTab === "flagged" && (
        <Card className="shadow-sm">
          <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
            <h3 className="text-base font-medium text-[#416577]">
              Flagged Content
            </h3>
            <Space size="small" wrap>
              <Select
                value={flagFilters.type}
                onChange={(value) =>
                  setFlagFilters((prev) => ({ ...prev, type: value }))
                }
                size="small"
                style={{ width: 120 }}
                className="w-full sm:w-auto"
              >
                <Option value="all">All Types</Option>
                <Option value="user-reported">User Reported</Option>
                <Option value="ai-flagged">AI Flagged</Option>
              </Select>
              <Select
                value={flagFilters.status}
                onChange={(value) =>
                  setFlagFilters((prev) => ({ ...prev, status: value }))
                }
                size="small"
                style={{ width: 120 }}
                className="w-full sm:w-auto"
              >
                <Option value="all">All Status</Option>
                <Option value="pending">Pending</Option>
                <Option value="resolved">Resolved</Option>
              </Select>
            </Space>
          </div>
          <div className="overflow-x-auto">
            <Table
              columns={flaggedColumns}
              dataSource={flaggedItems}
              rowKey="id"
              pagination={false}
              size="small"
              bordered
              className="border-[#416577]/20 min-w-[800px]"
              loading={loading}
            />
          </div>
        </Card>
      )}

      {activeTab === "reviews" && (
        <Card className="shadow-sm">
          <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
            <h3 className="text-base font-medium text-[#416577]">
              Review Moderation
            </h3>
            <Space size="small" wrap>
              <Select
                value={reviewFilters.status}
                onChange={(value) =>
                  setReviewFilters((prev) => ({ ...prev, status: value }))
                }
                size="small"
                style={{ width: 120 }}
                className="w-full sm:w-auto"
              >
                <Option value="all">All Status</Option>
                <Option value="pending">Pending</Option>
                <Option value="approved">Approved</Option>
                <Option value="rejected">Rejected</Option>
              </Select>
              <Select
                value={reviewFilters.reported}
                onChange={(value) =>
                  setReviewFilters((prev) => ({ ...prev, reported: value }))
                }
                size="small"
                style={{ width: 120 }}
                className="w-full sm:w-auto"
              >
                <Option value="all">All Reviews</Option>
                <Option value="reported">Reported</Option>
              </Select>
            </Space>
          </div>
          <div className="overflow-x-auto">
            <Table
              columns={reviewsColumns}
              dataSource={reviews}
              rowKey="id"
              pagination={false}
              size="small"
              bordered
              className="border-[#416577]/20 min-w-[800px]"
            />
          </div>
        </Card>
      )}

      {/* {activeTab === "logs" && (
        <Card className="shadow-sm">
          <div className="px-3 py-3">
            <h3 className="text-base font-medium text-[#416577]">Audit Logs</h3>
          </div>
          <div className="overflow-x-auto">
            <Table
              columns={logsColumns}
              dataSource={logs}
              rowKey="id"
              pagination={false}
              size="small"
              bordered
              className="border-[#416577]/20 min-w-[800px]"
              loading={logsLoading}
            />
          </div>
        </Card>
      )} */}

      <Card className="shadow-sm">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <Space size="small" wrap>
            <span className="text-sm text-[#416577]/60">Show</span>
            <Select
              value={pagination.limit}
              onChange={(value) =>
                setPagination((prev) => ({ ...prev, page: 1, limit: value }))
              }
              size="small"
              style={{ width: 80 }}
              className="w-full sm:w-auto"
            >
              {PAGE_SIZE_OPTIONS.map((size) => (
                <Option key={size} value={size}>
                  {size}
                </Option>
              ))}
            </Select>
            <span className="text-sm text-[#416577]/60">entries</span>
          </Space>
          <Pagination
            current={pagination.page}
            pageSize={pagination.limit}
            total={pagination.total}
            onChange={(page, pageSize) =>
              setPagination((prev) => ({ ...prev, page, limit: pageSize }))
            }
            showSizeChanger={false}
            size="small"
            showTotal={(total, range) =>
              `Page ${range[0]}-${range[1]} of ${total}`
            }
            style={{ color: "#416577" }}
            className="text-center sm:text-right"
          />
        </div>
      </Card>

      <Modal
        title="Add New Property"
        open={showCreateModal}
        onCancel={() => setShowCreateModal(false)}
        footer={null}
        width="100%"
        style={{ maxWidth: "1200px", top: 20 }}
        className="max-w-[90vw] sm:max-w-[80vw] lg:max-w-[1200px]"
        bodyStyle={{ maxHeight: "70vh", overflowY: "auto" }}
      >
        <div className="px-4 py-4">
          <div className="text-[#416577]">New Post Form Placeholder</div>
        </div>
      </Modal>

      <Modal
        title="Edit Property"
        open={isEditing}
        onCancel={() => {
          setIsEditing(false);
          setCurrentPost(null);
        }}
        footer={null}
        width="100%"
        style={{ maxWidth: "800px", top: 20 }}
        className="max-w-[90vw] sm:max-w-[80vw] lg:max-w-[800px]"
        bodyStyle={{ maxHeight: "70vh", overflowY: "auto" }}
      >
        <Form onFinish={handleUpdatePost} layout="vertical">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Form.Item
              label="Title"
              name="title"
              initialValue={formData.title}
              rules={[{ required: true }]}
            >
              <Input
                size="small"
                onChange={(e) => handleInputChange("title", e.target.value)}
                style={{ borderColor: "#41657733" }}
              />
            </Form.Item>
            <Form.Item
              label="Price"
              name="price"
              initialValue={formData.price}
              rules={[{ required: true }]}
            >
              <InputNumber
                size="small"
                min={0}
                onChange={(value) => handleInputChange("price", value)}
                style={{ width: "100%", borderColor: "#41657733" }}
              />
            </Form.Item>
            <Form.Item
              label="Address"
              name="address"
              initialValue={formData.address}
              rules={[{ required: true }]}
            >
              <Input
                size="small"
                onChange={(e) => handleInputChange("address", e.target.value)}
                style={{ borderColor: "#41657733" }}
              />
            </Form.Item>
            <Form.Item
              label="City"
              name="city"
              initialValue={formData.city}
              rules={[{ required: true }]}
            >
              <Input
                size="small"
                onChange={(e) => handleInputChange("city", e.target.value)}
                style={{ borderColor: "#41657733" }}
              />
            </Form.Item>
            <Form.Item
              label="Zip"
              name="zip"
              initialValue={formData.zip}
              rules={[{ required: true }]}
            >
              <InputNumber
                size="small"
                min={0}
                onChange={(value) => handleInputChange("zip", value)}
                style={{ width: "100%", borderColor: "#41657733" }}
              />
            </Form.Item>
            <Form.Item
              label="State"
              name="state"
              initialValue={formData.state}
              rules={[{ required: true }]}
            >
              <InputNumber
                size="small"
                min={0}
                onChange={(value) => handleInputChange("state", value)}
                style={{ width: "100%", borderColor: "#41657733" }}
              />
            </Form.Item>
            <Form.Item
              label="Type"
              name="type"
              initialValue={formData.type}
              rules={[{ required: true }]}
            >
              <Select
                size="small"
                onChange={(value) => handleInputChange("type", value)}
                style={{ borderColor: "#41657733" }}
              >
                <Option value="buy">Buy</Option>
                <Option value="rent">Rent</Option>
              </Select>
            </Form.Item>
            <Form.Item
              label="Property Type"
              name="property"
              initialValue={formData.property}
              rules={[{ required: true }]}
            >
              <Select
                size="small"
                onChange={(value) => handleInputChange("property", value)}
                style={{ borderColor: "#41657733" }}
              >
                <Option value="single">Single Family</Option>
                <Option value="apartment">Apartment</Option>
                <Option value="condo">Condo</Option>
              </Select>
            </Form.Item>
            <Form.Item
              label="Bedrooms"
              name="bedrooms"
              initialValue={formData.bedrooms}
              rules={[{ required: true }]}
            >
              <InputNumber
                size="small"
                min={1}
                onChange={(value) => handleInputChange("bedrooms", value)}
                style={{ width: "100%", borderColor: "#41657733" }}
              />
            </Form.Item>
            <Form.Item
              label="Bathrooms"
              name="bathrooms"
              initialValue={formData.bathrooms}
              rules={[{ required: true }]}
            >
              <InputNumber
                size="small"
                min={1}
                onChange={(value) => handleInputChange("bathrooms", value)}
                style={{ width: "100%", borderColor: "#41657733" }}
              />
            </Form.Item>
            <Form.Item
              label="Size (sqft)"
              name="size"
              initialValue={formData.size}
              rules={[{ required: true }]}
            >
              <InputNumber
                size="small"
                min={0}
                onChange={(value) => handleInputChange("size", value)}
                style={{ width: "100%", borderColor: "#41657733" }}
              />
            </Form.Item>
            <Form.Item
              label="Latitude"
              name="latitude"
              initialValue={formData.latitude}
              rules={[{ required: true }]}
            >
              <Input
                size="small"
                onChange={(e) => handleInputChange("latitude", e.target.value)}
                style={{ borderColor: "#41657733" }}
              />
            </Form.Item>
            <Form.Item
              label="Longitude"
              name="longitude"
              initialValue={formData.longitude}
              rules={[{ required: true }]}
            >
              <Input
                size="small"
                onChange={(e) => handleInputChange("longitude", e.target.value)}
                style={{ borderColor: "#41657733" }}
              />
            </Form.Item>
          </div>
          <div className="flex justify-end space-x-3 mt-4">
            <Button
              size="small"
              onClick={() => {
                setIsEditing(false);
                setCurrentPost(null);
              }}
            >
              Cancel
            </Button>
            <Button
              size="small"
              type="primary"
              htmlType="submit"
              loading={loading}
              style={{ backgroundColor: "#4C924D" }}
            >
              {loading ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </Form>
      </Modal>

      <Modal
        title="Edit Review"
        open={isEditingReview}
        onCancel={() => {
          setIsEditingReview(false);
          setEditingReview(null);
        }}
        footer={null}
        width="100%"
        style={{ maxWidth: "500px", top: 20 }}
        className="max-w-[90vw] sm:max-w-[500px]"
        bodyStyle={{ maxHeight: "70vh", overflowY: "auto" }}
      >
        <Form
          onFinish={async () => {
            await apiRequest.put(
              `/reviews/${editingReview.id}/edit`,
              reviewForm
            );
            setIsEditingReview(false);
            setEditingReview(null);
            fetchReviews();
            Swal.fire({
              icon: "success",
              title: "Success!",
              text: "Review updated successfully",
              timer: 1500,
              showConfirmButton: false,
            });
          }}
          layout="vertical"
        >
          <Form.Item
            label="Content"
            name="content"
            initialValue={reviewForm.content}
            rules={[{ required: true }]}
          >
            <Input.TextArea
              size="small"
              onChange={(e) =>
                setReviewForm((prev) => ({ ...prev, content: e.target.value }))
              }
              style={{ borderColor: "#41657733" }}
            />
          </Form.Item>
          <Form.Item
            label="Rating"
            name="rating"
            initialValue={reviewForm.rating}
            rules={[{ required: true }]}
          >
            <InputNumber
              size="small"
              min={1}
              max={5}
              onChange={(value) =>
                setReviewForm((prev) => ({ ...prev, rating: Number(value) }))
              }
              style={{ width: "100%", borderColor: "#41657733" }}
            />
          </Form.Item>
          <div className="flex justify-end space-x-2">
            <Button size="small" onClick={() => setIsEditingReview(false)}>
              Cancel
            </Button>
            <Button
              size="small"
              type="primary"
              htmlType="submit"
              style={{ backgroundColor: "#4C924D" }}
            >
              Save
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default Moderation;
