// import { useEffect, useState } from "react";
// import { toast } from "react-hot-toast";
// import { apiRequest } from "../../../lib/apiRequest";
// import {
//   ClipboardList,
//   Flag,
//   Check,
//   Pencil,
//   Trash2,
//   Plus,
//   AlertCircle,
//   AlertTriangle,
//   MoreVertical,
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
//   Input,
//   notification,
//   Drawer,
//   Menu,
//   Dropdown,
// } from "antd";
// import AddProperty from "../../settings/pages/AddProperty";
// import EditProperty from "../../settings/pages/EditProperty";

// const { TabPane } = Tabs;
// const { Option } = Select;
// const { confirm } = Modal;

// const Moderation = () => {
//   const [activeTab, setActiveTab] = useState("listings");
//   const [posts, setPosts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [selectedPosts, setSelectedPosts] = useState([]);

//   const [filters, setFilters] = useState({
//     region: "",
//     agentId: "",
//     postType: "",
//     flagged: "",
//     status: "all",
//   });
//   const [reviews, setReviews] = useState([]);
//   const [logs, setLogs] = useState([]);
//   const [addDrawerVisible, setAddDrawerVisible] = useState(false);
//   const [editDrawerVisible, setEditDrawerVisible] = useState(false);
//   const [selectedPropertySlug, setSelectedPropertySlug] = useState(null);
//   const showAddDrawer = () => {
//     setAddDrawerVisible(true);
//   };

//   const closeAddDrawer = () => {
//     setAddDrawerVisible(false);
//   };

//   const closeEditDrawer = () => {
//     setEditDrawerVisible(false);
//     setSelectedPropertySlug(null);
//   };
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

//   // Notification helpers
//   const showSuccessNotification = (message, description) => {
//     notification.success({
//       message,
//       description,
//       placement: "topRight",
//       duration: 3,
//     });
//   };

//   const showErrorNotification = (message, description) => {
//     notification.error({
//       message,
//       description,
//       placement: "topRight",
//       duration: 4,
//     });
//   };

//   const showWarningNotification = (message, description) => {
//     notification.warning({
//       message,
//       description,
//       placement: "topRight",
//       duration: 4,
//     });
//   };

//   // Confirmation dialog helper
//   const showConfirmDialog = (title, content, onConfirm, type = "warning") => {
//     confirm({
//       title,
//       content,
//       okText: "Yes",
//       cancelText: "No",
//       okType: type === "danger" ? "danger" : "primary",
//       onOk: onConfirm,
//       centered: true,
//     });
//   };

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
//       message.error("Failed to load posts");
//       showErrorNotification("Error", "Failed to load posts");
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
//         message.error("Failed to load reviews");
//       }
//       setLoading(false);
//     } catch (error) {
//       console.error("Error fetching reviews:", error);
//       message.error("Failed to load reviews");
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
//         message.error("Failed to load audit logs");
//       }
//     } catch (err) {
//       console.error("Error fetching logs:", err);
//       message.error("Failed to load audit logs");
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
//         message.error("Failed to load flagged items");
//       }
//       setLoading(false);
//     } catch (err) {
//       console.error("Error fetching flagged items:", err);
//       message.error("Failed to load flagged items");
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

//   const handleDeletePost = async (postId) => {
//     showConfirmDialog(
//       "Are you sure?",
//       "You want to delete this property?",
//       async () => {
//         try {
//           setLoading(true);
//           await apiRequest.delete(`/property/${postId}`);
//           setPosts(posts.filter((post) => post.id !== postId));
//           setSelectedPosts([]);
//           message.success("Property deleted successfully");
//           showSuccessNotification("Deleted", "Property has been deleted");
//         } catch (err) {
//           console.error("Error deleting post:", err);
//           message.error("Failed to delete property");
//           showErrorNotification("Error", "Failed to delete property");
//         } finally {
//           setLoading(false);
//         }
//       },
//       "danger"
//     );
//   };

//   const handleApprovePost = async (postId) => {
//     showConfirmDialog(
//       "Are you sure?",
//       "You want to approve this property?",
//       async () => {
//         try {
//           setLoading(true);
//           const response = await apiRequest.put(
//             `/admin/property/update-status`,
//             {
//               ids: [postId],
//               status: "approved",
//             }
//           );
//           if (response.data.success) {
//             setPosts(
//               posts.map((post) =>
//                 post.id === postId ? { ...post, status: "approved" } : post
//               )
//             );
//             message.success("Property approved successfully");
//             showSuccessNotification(
//               "Success",
//               "Property approved successfully"
//             );
//           } else {
//             throw new Error("Failed to approve property");
//           }
//         } catch (err) {
//           console.error("Error approving post:", err);
//           message.error("Failed to approve property");
//           showErrorNotification("Error", "Failed to approve property");
//         } finally {
//           setLoading(false);
//         }
//       }
//     );
//   };

//   const handleBulkApprove = async () => {
//     if (selectedPosts.length === 0) {
//       message.error("Please select at least one property");
//       showWarningNotification("Warning", "Please select at least one property");
//       return;
//     }

//     showConfirmDialog(
//       "Are you sure?",
//       "You want to approve these properties?",
//       async () => {
//         try {
//           setLoading(true);
//           const response = await apiRequest.put(
//             `/admin/property/update-status`,
//             {
//               ids: selectedPosts,
//               status: "approved",
//             }
//           );
//           if (response.data.success) {
//             setPosts(
//               posts.map((post) =>
//                 selectedPosts.includes(post.id)
//                   ? { ...post, status: "approved" }
//                   : post
//               )
//             );
//             setSelectedPosts([]);
//             message.success("Selected properties approved successfully");
//             showSuccessNotification(
//               "Success",
//               "Selected properties approved successfully"
//             );
//           } else {
//             throw new Error("Failed to approve selected properties");
//           }
//         } catch (err) {
//           console.error("Error approving posts:", err);
//           message.error("Failed to approve selected properties");
//           showErrorNotification(
//             "Error",
//             "Failed to approve selected properties"
//           );
//         } finally {
//           setLoading(false);
//         }
//       }
//     );
//   };

//   const handleBulkDelete = async () => {
//     showConfirmDialog(
//       "Are you sure?",
//       "You want to delete these properties?",
//       async () => {
//         try {
//           setLoading(true);
//           await Promise.all(
//             selectedPosts.map((postId) =>
//               apiRequest.delete(`/property/${postId}`)
//             )
//           );
//           setPosts(posts.filter((post) => !selectedPosts.includes(post.id)));
//           setSelectedPosts([]);
//           message.success("Selected properties deleted");
//           showSuccessNotification(
//             "Success",
//             "Selected properties deleted successfully"
//           );
//         } catch (err) {
//           console.error("Error deleting posts:", err);
//           message.error("Failed to delete selected properties");
//           showErrorNotification(
//             "Error",
//             "Failed to delete selected properties"
//           );
//         } finally {
//           setLoading(false);
//         }
//       },
//       "danger"
//     );
//   };

//   const handleFlagPost = async (id) => {
//     showConfirmDialog(
//       "Are you sure?",
//       "You want to flag this property?",
//       async () => {
//         Modal.confirm({
//           title: "Flag Property",
//           content: (
//             <Input.TextArea
//               placeholder="Enter flag reason..."
//               id="flag-reason-input"
//               rows={3}
//             />
//           ),
//           onOk: async () => {
//             const reason = document.getElementById("flag-reason-input")?.value;
//             if (!reason) {
//               showWarningNotification("Warning", "Please enter a flag reason");
//               return;
//             }
//             try {
//               await apiRequest.put(`/posts/${id}/flag`, { flagReason: reason });
//               showSuccessNotification(
//                 "Success",
//                 "Property flagged successfully"
//               );
//               fetchFlaggedItems();
//             } catch (err) {
//               console.error("Error flagging post:", err);
//               showErrorNotification("Error", "Failed to flag property");
//             }
//           },
//         });
//       }
//     );
//   };

//   const handleReportPost = async (id) => {
//     Modal.confirm({
//       title: "Report Property",
//       content: (
//         <div>
//           <p>Reason for reporting:</p>
//           <Input.TextArea
//             placeholder="Enter your reason..."
//             id="report-reason-input"
//             rows={4}
//           />
//         </div>
//       ),
//       okText: "Submit Report",
//       onOk: async () => {
//         const reason = document.getElementById("report-reason-input")?.value;
//         if (!reason) {
//           showWarningNotification("Warning", "Please enter a report reason");
//           return;
//         }
//         try {
//           await apiRequest.put(`/posts/${id}/report`, {
//             userId: currentUser.id,
//             reportReason: reason,
//           });
//           message.success("Property reported successfully");
//           showSuccessNotification("Success", "Property reported successfully");
//           fetchFlaggedItems();
//         } catch (err) {
//           console.error("Error reporting post:", err);
//           message.error("Failed to report property");
//           showErrorNotification("Error", "Failed to report property");
//         }
//       },
//     });
//   };

//   const handleApprove = async (postId) => {
//     showConfirmDialog(
//       "Are you sure?",
//       "You want to approve this property?",
//       async () => {
//         try {
//           const response = await apiRequest.put(
//             `/posts/${postId}/flag/approve`
//           );
//           if (response.data.success) {
//             setFlaggedItems((prevItems) =>
//               prevItems.filter((item) => item.id !== postId)
//             );
//             showSuccessNotification(
//               "Success",
//               "Property approved successfully"
//             );
//             fetchFlaggedItems();
//           }
//         } catch (err) {
//           console.error("Error approving flagged item:", err);
//           message.error("Failed to approve flagged item");
//           showErrorNotification("Error", "Failed to approve flagged item");
//         }
//       }
//     );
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
//     showConfirmDialog(
//       "Approve Review",
//       "Are you sure you want to approve this review?",
//       async () => {
//         try {
//           await apiRequest.put(`/reviews/${reviewId}/approve`);
//           showSuccessNotification("Success", "Review approved successfully");
//           fetchReviews();
//         } catch (err) {
//           console.error("Error approving review:", err);
//           message.error("Failed to approve review");
//           showErrorNotification("Error", "Failed to approve review");
//         }
//       }
//     );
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
//     showConfirmDialog(
//       "Delete Review",
//       "Are you sure you want to delete this review?",
//       async () => {
//         try {
//           await apiRequest.delete(`/reviews/${reviewId}`);
//           showSuccessNotification("Success", "Review deleted successfully");
//           fetchReviews();
//         } catch (err) {
//           console.error("Error deleting review:", err);
//           message.error("Failed to delete review");
//           showErrorNotification("Error", "Failed to delete review");
//         }
//       },
//       "danger"
//     );
//   };

//   const renderFilters = () => (
//     <Card className="shadow-sm">
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
//       <div className="flex justify-end mt-4">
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
//         <span className="text-sm font-medium text-[#416577] truncate">
//           {title}
//         </span>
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
//         <span className="text-sm text-[#416577]/60 truncate">{city}</span>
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
//       render: (_, record) => {
//         const menu = (
//           <Menu>
//             <Menu.Item
//               key="approve"
//               onClick={() => handleApprovePost(record.id)}
//               className="flex items-center"
//             >
//               <Button className="w-full" size="small">
//                 <Check size={16} className="text-[#4C924D] mr-2" />
//                 <span className="text-[#4C924D]">Approve</span>
//               </Button>
//             </Menu.Item>
//             <Menu.Item
//               key="edit"
//               onClick={() => {
//                 setSelectedPropertySlug(record.slug);
//                 setEditDrawerVisible(true);
//               }}
//               className="flex items-center"
//             >
//               <Button warning className="w-full" size="small">
//                 {" "}
//                 <Pencil size={16} className="text-[#E1C521] mr-2" />
//                 <span className="text-[#E1C521]">Edit</span>
//               </Button>
//             </Menu.Item>
//             <Menu.Item
//               key="delete"
//               onClick={() => handleDeletePost(record.id)}
//               className="flex items-center"
//             >
//               <Button danger className="w-full" size="small">
//                 <Trash2 size={16} className="text-[#E91D24] mr-2" />
//                 <span className="text-[#E91D24]">Delete</span>
//               </Button>
//             </Menu.Item>
//             <Menu.Item
//               key="flag"
//               onClick={() => handleFlagPost(record.id)}
//               className="flex items-center"
//             >
//               <Button className="w-full" size="small">
//                 <AlertCircle size={16} className="text-blue-500 mr-2" />
//                 <span className="text-blue-500">Flag (System)</span>
//               </Button>
//             </Menu.Item>
//           </Menu>
//         );

//         return (
//           <Dropdown
//             overlay={menu}
//             trigger={["hover", "click"]}
//             placement="bottomRight"
//           >
//             <Button
//               // type="text"
//               icon={<MoreVertical size={16} className="text-[#416577]" />}
//               className="hover:text-[#416577]/80"
//               title="Actions"
//             />
//           </Dropdown>
//         );
//       },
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
//         <div className="max-w-xs truncate text-sm text-[#416577]">{title}</div>
//       ),
//     },
//     {
//       title: "Reason",
//       key: "reason",
//       render: (_, record) => (
//         <div className="max-w-xs truncate text-sm text-[#416577]">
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
//         <Space size="small" className="flex flex-wrap gap-2">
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

//   if (
//     loading &&
//     !posts.length &&
//     !reviews.length &&
//     !flaggedItems.length &&
//     !logs.length
//   ) {
//     return (
//       <div className="flex justify-center items-center min-h-[calc(100vh-4rem)]">
//         <span className="flex items-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4C924D]"></div>
//         </span>
//       </div>
//     );
//   }

//   if (error && posts.length) {
//     return <Alert message={error} type="error" showIcon className="m-4" />;
//   }

//   return (
//     <div className="p-4 space-y-4">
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
//           className="overflow-x-auto"
//         >
//           {tabs.map((tab) => (
//             <TabPane
//               key={tab.id}
//               tab={
//                 <span className="flex items-center text-sm whitespace-nowrap">
//                   <tab.icon size={16} className="mr-1" />
//                   {tab.name}
//                 </span>
//               }
//             />
//           ))}
//         </Tabs>
//       </Card>

//       <Card className="shadow-sm">
//         <div className="flex justify-end mb-4">
//           <Button
//             size="small"
//             style={{ backgroundColor: "#4C924D", color: "white" }}
//             icon={<Plus size={16} className="mr-1" />}
//             onClick={() => showAddDrawer(true)}
//           >
//             Add New Property
//           </Button>
//         </div>
//       </Card>

//       {activeTab === "listings" && (
//         <Card className="shadow-sm">
//           <div className="px-4 py-3">
//             <h3 className="text-base font-medium text-[#416577]">
//               Property Listings
//             </h3>
//           </div>
//           <div className="flex flex-wrap gap-2 justify-between items-center mt-3 pb-2 px-4">
//             <Space size="small" wrap>
//               <Button
//                 size="small"
//                 style={{ backgroundColor: "#4C924D", color: "white" }}
//                 icon={<Check size={16} className="mr-1" />}
//                 disabled={selectedPosts.length === 0 || loading}
//                 onClick={handleBulkApprove}
//               >
//                 Approve Selected
//               </Button>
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
//           <div className="overflow-x-auto">
//             <Table
//               columns={listingsColumns}
//               dataSource={posts}
//               rowKey="id"
//               pagination={false}
//               size="small"
//               bordered
//               className="border-[#416577]/20 min-w-[800px]"
//               rowSelection={{
//                 selectedRowKeys: selectedPosts,
//                 onChange: (selectedRowKeys) =>
//                   setSelectedPosts(selectedRowKeys),
//                 columnWidth: 50,
//                 getCheckboxProps: () => ({ disabled: loading }),
//               }}
//             />
//           </div>
//         </Card>
//       )}

//       {activeTab === "flagged" && (
//         <Card className="shadow-sm">
//           <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
//             <h3 className="text-base font-medium text-[#416577]">
//               Flagged Content
//             </h3>
//             <Space size="small" wrap>
//               <Select
//                 value={flagFilters.type}
//                 onChange={(value) =>
//                   setFlagFilters((prev) => ({ ...prev, type: value }))
//                 }
//                 size="small"
//                 style={{ width: 120 }}
//                 className="w-full sm:w-auto"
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
//                 className="w-full sm:w-auto"
//               >
//                 <Option value="all">All Status</Option>
//                 <Option value="pending">Pending</Option>
//                 <Option value="resolved">Resolved</Option>
//               </Select>
//             </Space>
//           </div>
//           <div className="overflow-x-auto">
//             <Table
//               columns={flaggedColumns}
//               dataSource={flaggedItems}
//               rowKey="id"
//               pagination={false}
//               size="small"
//               bordered
//               className="border-[#416577]/20 min-w-[800px]"
//               loading={loading}
//             />
//           </div>
//         </Card>
//       )}

//       <Card className="shadow-sm">
//         <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
//           <Space size="small" wrap>
//             <span className="text-sm text-[#416577]/60">Show</span>
//             <Select
//               value={pagination.limit}
//               onChange={(value) =>
//                 setPagination((prev) => ({ ...prev, page: 1, limit: value }))
//               }
//               size="small"
//               style={{ width: 80 }}
//               className="w-full sm:w-auto"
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
//             className="text-center sm:text-right"
//           />
//         </div>
//       </Card>

//       {/* Add Property Drawer */}
//       <Drawer
//         title="Create New Property Listing"
//         placement="right"
//         width={1200}
//         onClose={closeAddDrawer}
//         open={addDrawerVisible}
//         styles={{
//           body: {
//             padding: 0,
//             backgroundColor: "#f5f5f5",
//           },
//         }}
//       >
//         <AddProperty onCloseDrawer={closeAddDrawer} />
//       </Drawer>

//       {/* Edit Property Drawer */}
//       <Drawer
//         title="Edit Property Listing"
//         placement="right"
//         width={1200}
//         onClose={closeEditDrawer}
//         open={editDrawerVisible}
//         styles={{
//           body: {
//             padding: 0,
//             backgroundColor: "#f5f5f5",
//           },
//         }}
//       >
//         {selectedPropertySlug && (
//           <EditProperty
//             slug={selectedPropertySlug}
//             onCloseDrawer={closeEditDrawer}
//           />
//         )}
//       </Drawer>
//     </div>
//   );
// };

// export default Moderation;
import { useEffect, useState } from "react";

import { apiRequest } from "../../../lib/apiRequest";
import {
  ClipboardList,
  Flag,
  Check,
  Pencil,
  Trash2,
  Plus,
  AlertCircle,
  AlertTriangle,
  MoreVertical,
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
  Input,
  notification,
  Drawer,
  Menu,
  Dropdown,
  message,
} from "antd";
import AddProperty from "../../settings/pages/AddProperty";
import EditProperty from "../../settings/pages/EditProperty";

const { TabPane } = Tabs;
const { Option } = Select;
const { confirm } = Modal;

const Moderation = () => {
  const [activeTab, setActiveTab] = useState("listings");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPosts, setSelectedPosts] = useState([]);

  const [filters, setFilters] = useState({
    region: "",
    agentId: "",
    postType: "",
    flagged: "",
    status: "all",
  });
  const [reviews, setReviews] = useState([]);
  const [logs, setLogs] = useState([]);
  const [addDrawerVisible, setAddDrawerVisible] = useState(false);
  const [editDrawerVisible, setEditDrawerVisible] = useState(false);
  const [selectedPropertySlug, setSelectedPropertySlug] = useState(null);
  const showAddDrawer = () => {
    setAddDrawerVisible(true);
  };

  const closeAddDrawer = () => {
    setAddDrawerVisible(false);
  };

  const closeEditDrawer = () => {
    setEditDrawerVisible(false);
    setSelectedPropertySlug(null);
  };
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
  ];

  // Notification helpers
  const showSuccessNotification = (message, description) => {
    notification.success({
      message,
      description,
      placement: "topRight",
      duration: 3,
    });
  };

  const showErrorNotification = (message, description) => {
    notification.error({
      message,
      description,
      placement: "topRight",
      duration: 4,
    });
  };

  const showWarningNotification = (message, description) => {
    notification.warning({
      message,
      description,
      placement: "topRight",
      duration: 4,
    });
  };

  // Confirmation dialog helper
  const showConfirmDialog = (title, content, onConfirm, type = "warning") => {
    confirm({
      title,
      content,
      okText: "Yes",
      cancelText: "No",
      okType: type === "danger" ? "danger" : "primary",
      onOk: onConfirm,
      centered: true,
    });
  };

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
      message.error("Failed to load posts");
      showErrorNotification("Error", "Failed to load posts");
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
        message.error("Failed to load reviews");
      }
      setLoading(false);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      message.error("Failed to load reviews");
      setLoading(false);
    }
  };

  const fetchLogs = async () => {
    setLoading(true);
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
        message.error("Failed to load audit logs");
      }
    } catch (err) {
      console.error("Error fetching logs:", err);
      message.error("Failed to load audit logs");
      setLogs([]);
    } finally {
      setLoading(false);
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
        message.error("Failed to load flagged items");
      }
      setLoading(false);
    } catch (err) {
      console.error("Error fetching flagged items:", err);
      message.error("Failed to load flagged items");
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

  const handleDeletePost = async (postId) => {
    showConfirmDialog(
      "Are you sure?",
      "You want to delete this property?",
      async () => {
        try {
          setLoading(true);
          await apiRequest.delete(`/property/${postId}`);
          setPosts(posts.filter((post) => post.id !== postId));
          setSelectedPosts([]);
          message.success("Property deleted successfully");
          showSuccessNotification("Deleted", "Property has been deleted");
        } catch (err) {
          console.error("Error deleting post:", err);
          message.error("Failed to delete property");
          showErrorNotification("Error", "Failed to delete property");
        } finally {
          setLoading(false);
        }
      },
      "danger"
    );
  };

  const handleApprovePost = async (postId) => {
    showConfirmDialog(
      "Are you sure?",
      "You want to approve this property?",
      async () => {
        try {
          setLoading(true);
          const response = await apiRequest.put(
            `/admin/property/update-status`,
            {
              ids: [postId],
              status: "approved",
            }
          );
          if (response.data.success) {
            setPosts(
              posts.map((post) =>
                post.id === postId ? { ...post, status: "approved" } : post
              )
            );
            message.success("Property approved successfully");
            showSuccessNotification(
              "Success",
              "Property approved successfully"
            );
          } else {
            throw new Error("Failed to approve property");
          }
        } catch (err) {
          console.error("Error approving post:", err);
          message.error("Failed to approve property");
          showErrorNotification("Error", "Failed to approve property");
        } finally {
          setLoading(false);
        }
      }
    );
  };

  const handleBulkApprove = async () => {
    if (selectedPosts.length === 0) {
      message.error("Please select at least one property");
      showWarningNotification("Warning", "Please select at least one property");
      return;
    }

    showConfirmDialog(
      "Are you sure?",
      "You want to approve these properties?",
      async () => {
        try {
          setLoading(true);
          const response = await apiRequest.put(
            `/admin/property/update-status`,
            {
              ids: selectedPosts,
              status: "approved",
            }
          );
          if (response.data.success) {
            setPosts(
              posts.map((post) =>
                selectedPosts.includes(post.id)
                  ? { ...post, status: "approved" }
                  : post
              )
            );
            setSelectedPosts([]);
            message.success("Selected properties approved successfully");
            showSuccessNotification(
              "Success",
              "Selected properties approved successfully"
            );
          } else {
            throw new Error("Failed to approve selected properties");
          }
        } catch (err) {
          console.error("Error approving posts:", err);
          message.error("Failed to approve selected properties");
          showErrorNotification(
            "Error",
            "Failed to approve selected properties"
          );
        } finally {
          setLoading(false);
        }
      }
    );
  };

  const handleBulkDelete = async () => {
    showConfirmDialog(
      "Are you sure?",
      "You want to delete these properties?",
      async () => {
        try {
          setLoading(true);
          await Promise.all(
            selectedPosts.map((postId) =>
              apiRequest.delete(`/property/${postId}`)
            )
          );
          setPosts(posts.filter((post) => !selectedPosts.includes(post.id)));
          setSelectedPosts([]);
          message.success("Selected properties deleted");
          showSuccessNotification(
            "Success",
            "Selected properties deleted successfully"
          );
        } catch (err) {
          console.error("Error deleting posts:", err);
          message.error("Failed to delete selected properties");
          showErrorNotification(
            "Error",
            "Failed to delete selected properties"
          );
        } finally {
          setLoading(false);
        }
      },
      "danger"
    );
  };

  const handleBulkFlag = async () => {
    if (selectedPosts.length === 0) {
      message.error("Please select at least one property");
      showWarningNotification("Warning", "Please select at least one property");
      return;
    }

    showConfirmDialog(
      "Flag Multiple Properties",
      <div>
        <p>Reason for flagging:</p>
        <Input.TextArea
          placeholder="Enter flag reason..."
          id="bulk-flag-reason-input"
          rows={3}
        />
      </div>,
      async () => {
        const reason = document.getElementById("bulk-flag-reason-input")?.value;
        if (!reason) {
          showWarningNotification("Warning", "Please enter a flag reason");
          return;
        }
        try {
          setLoading(true);
          const response = await apiRequest.put(
            `/admin/property/update-flagged`,
            {
              ids: selectedPosts,
              flagged: true,
              reportedBy: [currentUser.username],
              flagReason: reason,
            }
          );
          if (response.data.success) {
            setPosts(
              posts.map((post) =>
                selectedPosts.includes(post.id)
                  ? { ...post, aiFlagged: true, flagReason: reason }
                  : post
              )
            );
            setSelectedPosts([]);
            message.success("Selected properties flagged successfully");
            showSuccessNotification(
              "Success",
              "Selected properties flagged successfully"
            );
            fetchFlaggedItems();
          } else {
            throw new Error("Failed to flag selected properties");
          }
        } catch (err) {
          console.error("Error flagging posts:", err);
          message.error("Failed to flag selected properties");
          showErrorNotification("Error", "Failed to flag selected properties");
        } finally {
          setLoading(false);
        }
      }
    );
  };

  const handleFlagPost = async (id) => {
    showConfirmDialog(
      "Flag Property",
      <div>
        <p>Reason for flagging:</p>
        <Input.TextArea
          placeholder="Enter flag reason..."
          id="flag-reason-input"
          rows={3}
        />
      </div>,
      async () => {
        const reason = document.getElementById("flag-reason-input")?.value;
        if (!reason) {
          showWarningNotification("Warning", "Please enter a flag reason");
          return;
        }
        try {
          setLoading(true);
          const response = await apiRequest.put(
            `/admin/property/update-flagged`,
            {
              ids: [id],
              flagged: true,
              reportedBy: [currentUser.username],
              flagReason: reason,
            }
          );
          if (response.data.success) {
            setPosts(
              posts.map((post) =>
                post.id === id
                  ? { ...post, aiFlagged: true, flagReason: reason }
                  : post
              )
            );
            showSuccessNotification("Success", "Property flagged successfully");
            fetchFlaggedItems();
          } else {
            throw new Error("Failed to flag property");
          }
        } catch (err) {
          console.error("Error flagging post:", err);
          showErrorNotification("Error", "Failed to flag property");
        } finally {
          setLoading(false);
        }
      }
    );
  };

  const handleReportPost = async (id) => {
    Modal.confirm({
      title: "Report Property",
      content: (
        <div>
          <p>Reason for reporting:</p>
          <Input.TextArea
            placeholder="Enter your reason..."
            id="report-reason-input"
            rows={4}
          />
        </div>
      ),
      okText: "Submit Report",
      onOk: async () => {
        const reason = document.getElementById("report-reason-input")?.value;
        if (!reason) {
          showWarningNotification("Warning", "Please enter a report reason");
          return;
        }
        try {
          const response = await apiRequest.put(
            `/admin/property/update-flagged`,
            {
              ids: [id],
              flagged: true,
              reportedBy: [currentUser.username],
              flagReason: reason,
            }
          );
          if (response.data.success) {
            setPosts(
              posts.map((post) =>
                post.id === id
                  ? {
                      ...post,
                      aiFlagged: true,
                      reportedBy: [currentUser.username],
                      flagReason: reason,
                    }
                  : post
              )
            );
            message.success("Property reported successfully");
            showSuccessNotification(
              "Success",
              "Property reported successfully"
            );
            fetchFlaggedItems();
          } else {
            throw new Error("Failed to report property");
          }
        } catch (err) {
          console.error("Error reporting post:", err);
          message.error("Failed to report property");
          showErrorNotification("Error", "Failed to report property");
        }
      },
    });
  };

  const handleApprove = async (postId) => {
    showConfirmDialog(
      "Are you sure?",
      "You want to approve this property?",
      async () => {
        try {
          const response = await apiRequest.put(
            `/posts/${postId}/flag/approve`
          );
          if (response.data.success) {
            setFlaggedItems((prevItems) =>
              prevItems.filter((item) => item.id !== postId)
            );
            showSuccessNotification(
              "Success",
              "Property approved successfully"
            );
            fetchFlaggedItems();
          }
        } catch (err) {
          console.error("Error approving flagged item:", err);
          message.error("Failed to approve flagged item");
          showErrorNotification("Error", "Failed to approve flagged item");
        }
      }
    );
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
    showConfirmDialog(
      "Approve Review",
      "Are you sure you want to approve this review?",
      async () => {
        try {
          await apiRequest.put(`/reviews/${reviewId}/approve`);
          showSuccessNotification("Success", "Review approved successfully");
          fetchReviews();
        } catch (err) {
          console.error("Error approving review:", err);
          message.error("Failed to approve review");
          showErrorNotification("Error", "Failed to approve review");
        }
      }
    );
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
    showConfirmDialog(
      "Delete Review",
      "Are you sure you want to delete this review?",
      async () => {
        try {
          await apiRequest.delete(`/reviews/${reviewId}`);
          showSuccessNotification("Success", "Review deleted successfully");
          fetchReviews();
        } catch (err) {
          console.error("Error deleting review:", err);
          message.error("Failed to delete review");
          showErrorNotification("Error", "Failed to delete review");
        }
      },
      "danger"
    );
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
      render: (_, record) => {
        const menu = (
          <Menu>
            <Menu.Item
              key="approve"
              onClick={() => handleApprovePost(record.id)}
              className="flex items-center"
            >
              <Button className="w-full" size="small">
                <Check size={16} className="text-[#4C924D] mr-2" />
                <span className="text-[#4C924D]">Approve</span>
              </Button>
            </Menu.Item>
            <Menu.Item
              key="edit"
              onClick={() => {
                setSelectedPropertySlug(record.slug);
                setEditDrawerVisible(true);
              }}
              className="flex items-center"
            >
              <Button warning className="w-full" size="small">
                {" "}
                <Pencil size={16} className="text-[#E1C521] mr-2" />
                <span className="text-[#E1C521]">Edit</span>
              </Button>
            </Menu.Item>
            <Menu.Item
              key="delete"
              onClick={() => handleDeletePost(record.id)}
              className="flex items-center"
            >
              <Button danger className="w-full" size="small">
                <Trash2 size={16} className="text-[#E91D24] mr-2" />
                <span className="text-[#E91D24]">Delete</span>
              </Button>
            </Menu.Item>
            <Menu.Item
              key="flag"
              onClick={() => handleFlagPost(record.id)}
              className="flex items-center"
            >
              <Button className="w-full" size="small">
                <AlertCircle size={16} className="text-blue-500 mr-2" />
                <span className="text-blue-500">Flag (System)</span>
              </Button>
            </Menu.Item>
          </Menu>
        );

        return (
          <Dropdown
            overlay={menu}
            trigger={["hover", "click"]}
            placement="bottomRight"
          >
            <Button
              icon={<MoreVertical size={16} className="text-[#416577]" />}
              className="hover:text-[#416577]/80"
              title="Actions"
            />
          </Dropdown>
        );
      },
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
          <Button
            size="small"
            style={{ backgroundColor: "#4C924D", color: "white" }}
            icon={<Plus size={16} className="mr-1" />}
            onClick={() => showAddDrawer(true)}
          >
            Add New Property
          </Button>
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
              <Button
                size="small"
                style={{ backgroundColor: "#B91C1C", color: "white" }}
                icon={<Trash2 size={16} className="mr-1" />}
                disabled={selectedPosts.length === 0 || loading}
                onClick={handleBulkDelete}
              >
                Delete Selected
              </Button>
              <Button
                size="small"
                style={{ backgroundColor: "#416577", color: "white" }}
                icon={<Flag size={16} className="mr-1" />}
                disabled={selectedPosts.length === 0 || loading}
                onClick={handleBulkFlag}
              >
                Flag Selected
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

      {/* Add Property Drawer */}
      <Drawer
        title="Create New Property Listing"
        placement="right"
        width={1200}
        onClose={closeAddDrawer}
        open={addDrawerVisible}
        styles={{
          body: {
            padding: 0,
            backgroundColor: "#f5f5f5",
          },
        }}
      >
        <AddProperty onCloseDrawer={closeAddDrawer} />
      </Drawer>

      {/* Edit Property Drawer */}
      <Drawer
        title="Edit Property Listing"
        placement="right"
        width={1200}
        onClose={closeEditDrawer}
        open={editDrawerVisible}
        styles={{
          body: {
            padding: 0,
            backgroundColor: "#f5f5f5",
          },
        }}
      >
        {selectedPropertySlug && (
          <EditProperty
            slug={selectedPropertySlug}
            onCloseDrawer={closeEditDrawer}
          />
        )}
      </Drawer>
    </div>
  );
};

export default Moderation;
