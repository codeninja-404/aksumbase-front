// import { useState, useEffect } from "react";
// import { apiRequest } from "../../../lib/apiRequest";
// import { toast } from "react-hot-toast";
// import Swal from "sweetalert2";
// import {
//   DocumentTextIcon,
//   PencilIcon,
//   TrashIcon,
//   CheckIcon,
//   PlusIcon,
//   MagnifyingGlassIcon,
//   ArrowLeftIcon,
// } from "@heroicons/react/24/outline";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css";

// const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

// const BlogManagement = () => {
//   const [posts, setPosts] = useState([]);
//   const [selectedPosts, setSelectedPosts] = useState([]);
//   const [isDataLoading, setIsDataLoading] = useState(true);
//   const [showModal, setShowModal] = useState(false);
//   const [showDetailsModal, setShowDetailsModal] = useState(false);
//   const [currentPost, setCurrentPost] = useState({
//     id: null,
//     title: "",
//     slug: "",
//     shortDescription: "",
//     longDescription: "",
//     image: "",
//     category: "",
//     location: "",
//     isFeatured: false,
//     authorName: "",
//     authorImage: "",
//   });
//   const [selectedPost, setSelectedPost] = useState(null);
//   const [pagination, setPagination] = useState({
//     total: 0,
//     page: 1,
//     limit: PAGE_SIZE_OPTIONS[0],
//   });
//   const [search, setSearch] = useState("");

//   // Fetch posts
//   useEffect(() => {
//     const fetchData = async () => {
//       setIsDataLoading(true);
//       try {
//         const query = `/blog?page=${pagination.page}&limit=${pagination.limit}${
//           search ? `&search=${encodeURIComponent(search)}` : ""
//         }`;
//         const [blogResponse] = await Promise.all([apiRequest.get(query)]);

//         if (blogResponse.data.success && blogResponse.data.data) {
//           setPosts(blogResponse.data.data);
//           setPagination(blogResponse.data.pagination);
//         } else {
//           setPosts([]);
//           setPagination({ total: 0, page: 1, limit: pagination.limit });
//         }
//       } catch (error) {
//         console.error("Error fetching data:", error);
//         toast.error("Failed to load blog posts. Please try again later.");
//         setPosts([]);
//       } finally {
//         setIsDataLoading(false);
//       }
//     };

//     fetchData();
//   }, [pagination.page, pagination.limit, search]);

//   // Fetch post details
//   const fetchPostDetails = async (slug) => {
//     try {
//       const response = await apiRequest.get(`/blog-details/${slug}`);
//       if (response.data.success && response.data.data) {
//         setSelectedPost(response.data.data);
//         setShowDetailsModal(true);
//       } else {
//         toast.error("Failed to load blog post details.");
//       }
//     } catch (error) {
//       console.error("Error fetching post details:", error);
//       toast.error("Failed to load blog post details.");
//     }
//   };

//   // Handle modal open/close
//   const openModal = (
//     post = {
//       id: null,
//       title: "",
//       slug: "",
//       shortDescription: "",
//       longDescription: "",
//       image: "",
//       category: "",
//       location: "",
//       isFeatured: false,
//       authorName: "",
//       authorImage: "",
//     }
//   ) => {
//     setCurrentPost(post);
//     setShowModal(true);
//   };

//   const closeModal = () => {
//     setShowModal(false);
//     setCurrentPost({
//       id: null,
//       title: "",
//       slug: "",
//       shortDescription: "",
//       longDescription: "",
//       image: "",
//       category: "",
//       location: "",
//       isFeatured: false,
//       authorName: "",
//       authorImage: "",
//     });
//   };

//   const closeDetailsModal = () => {
//     setShowDetailsModal(false);
//     setSelectedPost(null);
//   };

//   // Handle title change to auto-generate slug
//   const handleTitleChange = (title) => {
//     const slug = title
//       .toLowerCase()
//       .replace(/\s+/g, "-")
//       .replace(/[^a-z0-9-]/g, "");
//     setCurrentPost({ ...currentPost, title, slug });
//   };

//   // Handle save
//   const handleSave = async () => {
//     if (
//       !currentPost.title.trim() ||
//       !currentPost.longDescription.trim() ||
//       !currentPost.image.trim() ||
//       !currentPost.authorImage.trim()
//     ) {
//       toast.error(
//         "Title, long description, image, and author image are required"
//       );
//       return;
//     }
//     const confirm = await Swal.fire({
//       title: currentPost.id ? "Update blog post?" : "Create blog post?",
//       text: "Are you sure you want to save these changes?",
//       icon: "question",
//       showCancelButton: true,
//       confirmButtonText: "Yes, save",
//     });
//     if (confirm.isConfirmed) {
//       try {
//         const payload = {
//           title: currentPost.title,
//           slug: currentPost.slug,
//           shortDescription: currentPost.shortDescription,
//           longDescription: currentPost.longDescription,
//           image: currentPost.image,
//           category: currentPost.category,
//           location: currentPost.location,
//           isFeatured: currentPost.isFeatured,
//           authorName: currentPost.authorName,
//           authorImage: currentPost.authorImage,
//         };
//         if (currentPost.id) {
//           await apiRequest.put("/blog", { id: currentPost.id, ...payload });
//           toast.success("Blog post updated");
//         } else {
//           await apiRequest.post("/blog", payload);
//           toast.success("Blog post created");
//         }
//         closeModal();
//         // Refresh posts
//         const query = `/blog?page=${pagination.page}&limit=${pagination.limit}${
//           search ? `&search=${encodeURIComponent(search)}` : ""
//         }`;
//         const [blogResponse] = await Promise.all([apiRequest.get(query)]);
//         if (blogResponse.data.success) {
//           setPosts(blogResponse.data.data);
//           setPagination(blogResponse.data.pagination);
//         }
//       } catch (error) {
//         toast.error(
//           `Failed to ${currentPost.id ? "update" : "create"} blog post`
//         );
//       }
//     }
//   };

//   // Handle delete
//   const handleDelete = async (id) => {
//     const confirm = await Swal.fire({
//       title: "Delete blog post?",
//       text: "This action cannot be undone.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonText: "Yes, delete",
//     });
//     if (confirm.isConfirmed) {
//       try {
//         await apiRequest.delete("/blog", { data: { id } });
//         toast.success("Blog post deleted");
//         // Refresh posts
//         const query = `/blog?page=${pagination.page}&limit=${pagination.limit}${
//           search ? "&" + encodeURIComponent(search) : ""
//         }`;
//         const [blogResponse] = await Promise.all([apiRequest.get(query)]);
//         if (blogResponse.data.success) {
//           setPosts(blogResponse.data.data);
//           setPagination(blogResponse.data.pagination);
//         }
//         setSelectedPosts(selectedPosts.filter((postId) => postId !== id));
//       } catch (error) {
//         toast.error("Failed to delete blog post");
//       }
//     }
//   };

//   // Handle bulk delete
//   const handleBulkDelete = async () => {
//     if (!selectedPosts.length) return;
//     const confirm = await Swal.fire({
//       title: `Delete ${selectedPosts.length} blog posts?`,
//       text: "This action cannot be undone.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonText: "Yes, delete",
//     });
//     if (confirm.isConfirmed) {
//       try {
//         await Promise.all(
//           selectedPosts.map((id) =>
//             apiRequest.delete("/blog", { data: { id } })
//           )
//         );
//         toast.success("Blog posts deleted");
//         // Refresh posts
//         const query = `/blog?page=${pagination.page}&limit=${pagination.limit}${
//           search ? `&search=${encodeURIComponent(search)}` : ""
//         }`;
//         const [blogResponse] = await Promise.all([apiRequest.get(query)]);
//         if (blogResponse.data.success) {
//           setPosts(blogResponse.data.data);
//           setPagination(blogResponse.data.pagination);
//         }
//         setSelectedPosts([]);
//       } catch (error) {
//         toast.error("Failed to delete blog posts");
//       }
//     }
//   };

//   // Row selection
//   const handleSelectAll = (checked) => {
//     setSelectedPosts(checked ? posts.map((post) => post.id) : []);
//   };

//   const handleSelectOne = (id, checked) => {
//     setSelectedPosts(
//       checked
//         ? [...selectedPosts, id]
//         : selectedPosts.filter((postId) => postId !== id)
//     );
//   };

//   // Pagination controls
//   const handlePageChange = (newPage) => {
//     setPagination((prev) => ({ ...prev, page: newPage }));
//   };

//   const handlePageSizeChange = (newLimit) => {
//     setPagination((prev) => ({ ...prev, limit: newLimit, page: 1 }));
//   };

//   const totalPages = Math.ceil(pagination.total / pagination.limit);
//   const currentPage = pagination.page;

//   // Handle search
//   const handleSearch = (e) => {
//     setSearch(e.target.value);
//     setPagination((prev) => ({ ...prev, page: 1 }));
//   };

//   // Table row
//   const renderRow = (post) => (
//     <tr key={post.id} className="hover:bg-gray-50">
//       <td className="px-4 py-3 text-center">
//         <input
//           type="checkbox"
//           checked={selectedPosts.includes(post.id)}
//           onChange={(e) => handleSelectOne(post.id, e.target.checked)}
//           className="rounded border-gray-300"
//         />
//       </td>
//       <td className="px-4 py-3 flex items-center gap-2">
//         <img
//           src={post.image || `https://ui-avatars.com/api/?name=${post.title}`}
//           alt=""
//           className="h-8 w-8 rounded-full border"
//         />
//         <button
//           onClick={() => fetchPostDetails(post.slug)}
//           className="font-medium text-teal-600 hover:text-teal-800"
//         >
//           {post.title}
//         </button>
//       </td>
//       <td className="px-4 py-3">{post.category}</td>
//       <td className="px-4 py-3">{post.authorName}</td>
//       <td className="px-4 py-3">
//         <span
//           className={`px-2 py-1 rounded text-xs font-semibold ${
//             post.isFeatured
//               ? "bg-teal-100 text-teal-800"
//               : "bg-gray-100 text-gray-800"
//           }`}
//         >
//           {post.isFeatured ? "Featured" : "Standard"}
//         </span>
//       </td>
//       <td className="px-4 py-3">{post.views}</td>
//       <td className="px-4 py-3">
//         {new Date(post.createdAt).toLocaleDateString()}
//       </td>
//       <td className="px-4 py-3 flex gap-2">
//         <button
//           onClick={() => openModal(post)}
//           className="text-teal-600 hover:text-teal-800"
//           title="Edit"
//         >
//           <PencilIcon className="h-5 w-5" />
//         </button>
//         <button
//           onClick={() => handleDelete(post.id)}
//           className="text-red-600 hover:text-red-800"
//           title="Delete"
//         >
//           <TrashIcon className="h-5 w-5" />
//         </button>
//       </td>
//     </tr>
//   );

//   // Skeleton Loader
//   const SkeletonLoader = () => (
//     <>
//       {[...Array(5)].map((_, index) => (
//         <tr key={index} className="hover:bg-gray-50">
//           <td className="px-4 py-3 text-center">
//             <div className="animate-pulse bg-gray-200 rounded-md h-4 w-4 mx-auto"></div>
//           </td>
//           <td className="px-4 py-3 flex items-center gap-2">
//             <div className="animate-pulse bg-gray-200 rounded-full h-8 w-8"></div>
//             <div className="animate-pulse bg-gray-200 rounded-md h-4 w-1/2"></div>
//           </td>
//           <td className="px-4 py-3">
//             <div className="animate-pulse bg-gray-200 rounded-md h-4 w-1/3"></div>
//           </td>
//           <td className="px-4 py-3">
//             <div className="animate-pulse bg-gray-200 rounded-md h-4 w-1/3"></div>
//           </td>
//           <td className="px-4 py-3">
//             <div className="animate-pulse bg-gray-200 rounded-md h-4 w-1/4"></div>
//           </td>
//           <td className="px-4 py-3">
//             <div className="animate-pulse bg-gray-200 rounded-md h-4 w-1/4"></div>
//           </td>
//           <td className="px-4 py-3">
//             <div className="animate-pulse bg-gray-200 rounded-md h-4 w-1/3"></div>
//           </td>
//           <td className="px-4 py-3 flex gap-2">
//             <div className="animate-pulse bg-gray-200 rounded-md h-5 w-5"></div>
//             <div className="animate-pulse bg-gray-200 rounded-md h-5 w-5"></div>
//           </td>
//         </tr>
//       ))}
//     </>
//   );

//   return (
//     <div className="p-4 sm:p-6 bg-gray-100 min-h-screen">
//       <div className="max-w-7xl mx-auto">
//         <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
//           <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
//             <div className="flex items-center gap-3">
//               <DocumentTextIcon className="h-7 w-7 text-teal-600" />
//               <h2 className="text-3xl font-semibold text-teal-600">
//                 Blog Management
//               </h2>
//             </div>
//             <button
//               onClick={() => openModal()}
//               className="mt-4 sm:mt-0 flex items-center px-4 py-2 bg-gradient-to-r from-teal-600 to-emerald-500 text-white rounded-md hover:from-teal-700 hover:to-emerald-600 transition-all"
//             >
//               <PlusIcon className="h-5 w-5 mr-2" />
//               New Post
//             </button>
//           </div>

//           {/* Search and Bulk Actions */}
//           <div className="flex flex-col sm:flex-row gap-4 mb-4">
//             <div className="relative flex-1">
//               <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
//               <input
//                 type="text"
//                 value={search}
//                 onChange={handleSearch}
//                 placeholder="Search posts..."
//                 className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
//               />
//             </div>
//             {selectedPosts.length > 0 && (
//               <div className="flex-shrink-0">
//                 <button
//                   onClick={handleBulkDelete}
//                   className="flex items-center px-4 py-2 bg-gradient-to-r from-red-600 to-red-500 text-white rounded-md hover:from-red-700 hover:to-red-600 transition-all"
//                 >
//                   <TrashIcon className="h-5 w-5 mr-1" />
//                   Delete Selected ({selectedPosts.length})
//                 </button>
//               </div>
//             )}
//           </div>

//           {/* Table */}
//           <div className="overflow-x-auto">
//             <table className="min-w-full">
//               <thead>
//                 <tr className="bg-gray-100">
//                   <th className="px-4 py-3 text-center">
//                     <input
//                       type="checkbox"
//                       checked={
//                         selectedPosts.length === posts.length &&
//                         posts.length > 0
//                       }
//                       onChange={(e) => handleSelectAll(e.target.checked)}
//                       className="rounded border-gray-300"
//                     />
//                   </th>
//                   <th className="px-4 py-3 text-left">Title</th>
//                   <th className="px-4 py-3 text-left">Category</th>
//                   <th className="px-4 py-3 text-left">Author</th>
//                   <th className="px-4 py-3 text-left">Featured</th>
//                   <th className="px-4 py-3 text-left">Views</th>
//                   <th className="px-4 py-3 text-left">Created</th>
//                   <th className="px-4 py-3 text-left">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {isDataLoading ? (
//                   <SkeletonLoader />
//                 ) : posts.length === 0 ? (
//                   <tr>
//                     <td colSpan={8} className="text-center py-8 text-gray-600">
//                       No blog posts found.
//                     </td>
//                   </tr>
//                 ) : (
//                   posts.map((post) => renderRow(post))
//                 )}
//               </tbody>
//             </table>
//           </div>

//           {/* Pagination */}
//           <div className="flex flex-col sm:flex-row items-center justify-between mt-4 border-t pt-4">
//             <div className="text-sm text-gray-600">
//               Showing {posts.length} of {pagination.total} posts
//             </div>
//             <div className="flex items-center gap-4 mt-4 sm:mt-0">
//               <div className="flex items-center gap-2">
//                 <span className="text-sm text-gray-600">Rows per page:</span>
//                 <select
//                   value={pagination.limit}
//                   onChange={(e) => handlePageSizeChange(Number(e.target.value))}
//                   className="border border-gray-300 rounded px-2 py-1 text-sm"
//                 >
//                   {PAGE_SIZE_OPTIONS.map((size) => (
//                     <option key={size} value={size}>
//                       {size}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="flex gap-1">
//                 <button
//                   className="px-3 py-1 rounded border text-sm disabled:opacity-50"
//                   disabled={currentPage === 1}
//                   onClick={() => handlePageChange(1)}
//                 >
//                   First
//                 </button>
//                 <button
//                   className="px-3 py-1 rounded border text-sm disabled:opacity-50"
//                   disabled={currentPage === 1}
//                   onClick={() => handlePageChange(currentPage - 1)}
//                 >
//                   Prev
//                 </button>
//                 <button
//                   className="px-3 py-1 rounded border text-sm disabled:opacity-50"
//                   disabled={currentPage === totalPages}
//                   onClick={() => handlePageChange(currentPage + 1)}
//                 >
//                   Next
//                 </button>
//                 <button
//                   className="px-3 py-1 rounded border text-sm disabled:opacity-50"
//                   disabled={currentPage === totalPages}
//                   onClick={() => handlePageChange(totalPages)}
//                 >
//                   Last
//                 </button>
//               </div>
//               <span className="text-sm text-gray-600">
//                 Page {currentPage} of {totalPages}
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Create/Edit Modal */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white rounded-xl p-6 w-full max-w-3xl max-h-[90vh] overflow-y-auto">
//             <h3 className="text-2xl font-semibold text-teal-600 mb-4">
//               {currentPost.id ? "Edit Blog Post" : "Create Blog Post"}
//             </h3>
//             <div className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">
//                   Title *
//                 </label>
//                 <input
//                   type="text"
//                   value={currentPost.title}
//                   onChange={(e) => handleTitleChange(e.target.value)}
//                   className="mt-1 block w-full border border-gray-300 rounded-md p-2"
//                   placeholder="Blog post title"
//                   required
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">
//                   Slug
//                 </label>
//                 <input
//                   type="text"
//                   value={currentPost.slug}
//                   disabled
//                   className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-gray-100"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">
//                   Short Description
//                 </label>
//                 <textarea
//                   value={currentPost.shortDescription}
//                   onChange={(e) =>
//                     setCurrentPost({
//                       ...currentPost,
//                       shortDescription: e.target.value,
//                     })
//                   }
//                   className="mt-1 block w-full border border-gray-300 rounded-md p-2"
//                   placeholder="Brief summary"
//                   rows={3}
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">
//                   Long Description *
//                 </label>
//                 <ReactQuill
//                   value={currentPost.longDescription}
//                   onChange={(value) =>
//                     setCurrentPost({ ...currentPost, longDescription: value })
//                   }
//                   className="mt-1 min-h-[200px]"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">
//                   Image URL *
//                 </label>
//                 <input
//                   type="text"
//                   value={currentPost.image}
//                   onChange={(e) =>
//                     setCurrentPost({ ...currentPost, image: e.target.value })
//                   }
//                   className="mt-1 block w-full border border-gray-300 rounded-md p-2"
//                   placeholder="https://example.com/image.jpg"
//                   required
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">
//                   Category
//                 </label>
//                 <input
//                   type="text"
//                   value={currentPost.category}
//                   onChange={(e) =>
//                     setCurrentPost({ ...currentPost, category: e.target.value })
//                   }
//                   className="mt-1 block w-full border border-gray-300 rounded-md p-2"
//                   placeholder="Category name"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">
//                   Location
//                 </label>
//                 <input
//                   type="text"
//                   value={currentPost.location}
//                   onChange={(e) =>
//                     setCurrentPost({ ...currentPost, location: e.target.value })
//                   }
//                   className="mt-1 block w-full border border-gray-300 rounded-md p-2"
//                   placeholder="Location"
//                 />
//               </div>
//               <div className="flex items-center gap-2">
//                 <input
//                   type="checkbox"
//                   checked={currentPost.isFeatured}
//                   onChange={(e) =>
//                     setCurrentPost({
//                       ...currentPost,
//                       isFeatured: e.target.checked,
//                     })
//                   }
//                   className="rounded border-gray-300"
//                 />
//                 <label className="text-sm font-medium text-gray-700">
//                   Featured Post
//                 </label>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">
//                   Author Name
//                 </label>
//                 <input
//                   type="text"
//                   value={currentPost.authorName}
//                   onChange={(e) =>
//                     setCurrentPost({
//                       ...currentPost,
//                       authorName: e.target.value,
//                     })
//                   }
//                   className="mt-1 block w-full border border-gray-300 rounded-md p-2"
//                   placeholder="Author name"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">
//                   Author Image URL *
//                 </label>
//                 <input
//                   type="text"
//                   value={currentPost.authorImage}
//                   onChange={(e) =>
//                     setCurrentPost({
//                       ...currentPost,
//                       authorImage: e.target.value,
//                     })
//                   }
//                   className="mt-1 block w-full border border-gray-300 rounded-md p-2"
//                   placeholder="https://example.com/author.jpg"
//                   required
//                 />
//               </div>
//             </div>
//             <div className="mt-6 flex justify-end gap-2">
//               <button
//                 onClick={closeModal}
//                 className="flex items-center px-4 py-2 bg-gradient-to-r from-gray-600 to-gray-500 text-white rounded-md hover:from-gray-700 hover:to-gray-600 transition-all"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSave}
//                 className="flex items-center px-4 py-2 bg-gradient-to-r from-teal-600 to-emerald-500 text-white rounded-md hover:from-teal-700 hover:to-emerald-600 transition-all"
//               >
//                 <CheckIcon className="h-5 w-5 mr-1" />
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Details Modal */}
//       {showDetailsModal && selectedPost && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white rounded-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
//             <div className="flex items-center justify-between mb-4">
//               <h3 className="text-2xl font-semibold text-teal-600">
//                 {selectedPost.title}
//               </h3>
//               <button
//                 onClick={closeDetailsModal}
//                 className="flex items-center px-4 py-2 bg-gradient-to-r from-gray-600 to-gray-500 text-white rounded-md hover:from-gray-700 hover:to-gray-600 transition-all"
//               >
//                 <ArrowLeftIcon className="h-5 w-5 mr-1" />
//                 Back
//               </button>
//             </div>
//             <div className="space-y-4">
//               <img
//                 src={selectedPost.image}
//                 alt={selectedPost.title}
//                 className="w-full h-64 object-cover rounded-md"
//               />
//               <div
//                 className="prose"
//                 dangerouslySetInnerHTML={{
//                   __html: selectedPost.longDescription,
//                 }}
//               />
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-600">
//                 <p>
//                   <strong>Category:</strong> {selectedPost.category}
//                 </p>
//                 <p>
//                   <strong>Location:</strong> {selectedPost.location}
//                 </p>
//                 <p>
//                   <strong>Author:</strong> {selectedPost.authorName}
//                 </p>
//                 <p>
//                   <strong>Featured:</strong>{" "}
//                   {selectedPost.isFeatured ? "Yes" : "No"}
//                 </p>
//                 <p>
//                   <strong>Views:</strong> {selectedPost.views}
//                 </p>
//                 <p>
//                   <strong>Created:</strong>{" "}
//                   {new Date(selectedPost.createdAt).toLocaleString()}
//                 </p>
//                 <p>
//                   <strong>Updated:</strong>{" "}
//                   {new Date(selectedPost.updatedAt).toLocaleString()}
//                 </p>
//               </div>
//               <div className="flex items-center gap-2">
//                 <img
//                   src={selectedPost.authorImage}
//                   alt={selectedPost.authorName}
//                   className="h-10 w-10 rounded-full border"
//                 />
//                 <p className="text-sm text-gray-600">
//                   By {selectedPost.authorName}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default BlogManagement;
import { useState, useEffect } from "react";
import { apiRequest } from "../../../lib/apiRequest";
import { toast } from "react-hot-toast";
import Swal from "sweetalert2";
import {
  DocumentTextIcon,
  PencilIcon,
  TrashIcon,
  CheckIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  ArrowLeftIcon,
} from "@heroicons/react/24/outline";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

const BlogManagement = () => {
  const [posts, setPosts] = useState([]);
  const [selectedPosts, setSelectedPosts] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [currentPost, setCurrentPost] = useState({
    id: null,
    title: "",
    slug: "",
    shortDescription: "",
    longDescription: "",
    image: "",
    imageFile: null,
    category: "",
    location: "",
    isFeatured: false,
    authorName: "",
    authorImage: "",
    authorImageFile: null,
  });
  const [selectedPost, setSelectedPost] = useState(null);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: PAGE_SIZE_OPTIONS[0],
  });
  const [search, setSearch] = useState("");

  console.log(selectedPosts);

  // Fetch posts
  useEffect(() => {
    const fetchData = async () => {
      setIsDataLoading(true);
      try {
        const query = `/blog?page=${pagination.page}&limit=${pagination.limit}${
          search ? `&search=${encodeURIComponent(search)}` : ""
        }`;
        const [blogResponse] = await Promise.all([apiRequest.get(query)]);

        if (blogResponse.data.success && blogResponse.data.data) {
          setPosts(blogResponse.data.data);
          setPagination(blogResponse.data.pagination);
        } else {
          setPosts([]);
          setPagination({ total: 0, page: 1, limit: pagination.limit });
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        toast.error("Failed to load blog posts. Please try again later.");
        setPosts([]);
      } finally {
        setIsDataLoading(false);
      }
    };

    fetchData();
  }, [pagination.page, pagination.limit, search]);

  // Fetch post details
  const fetchPostDetails = async (slug) => {
    try {
      const response = await apiRequest.get(`/blog-details/${slug}`);
      if (response.data.success && response.data.data) {
        setSelectedPost(response.data.data);
        setShowDetailsModal(true);
      } else {
        toast.error("Failed to load blog post details.");
      }
    } catch (error) {
      console.error("Error fetching post details:", error);
      toast.error("Failed to load blog post details.");
    }
  };

  // Handle modal open/close
  const openModal = (
    post = {
      id: null,
      title: "",
      slug: "",
      shortDescription: "",
      longDescription: "",
      image: "",
      imageFile: null,
      category: "",
      location: "",
      isFeatured: false,
      authorName: "",
      authorImage: "",
      authorImageFile: null,
    }
  ) => {
    setCurrentPost(post);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setCurrentPost({
      id: null,
      title: "",
      slug: "",
      shortDescription: "",
      longDescription: "",
      image: "",
      imageFile: null,
      category: "",
      location: "",
      isFeatured: false,
      authorName: "",
      authorImage: "",
      authorImageFile: null,
    });
  };

  const closeDetailsModal = () => {
    setShowDetailsModal(false);
    setSelectedPost(null);
  };

  // Handle title change to auto-generate slug
  const handleTitleChange = (title) => {
    const slug = title
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");
    setCurrentPost({ ...currentPost, title, slug });
  };

  // Handle image file changes
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCurrentPost({
        ...currentPost,
        imageFile: file,
        image: URL.createObjectURL(file),
      });
    }
  };

  const handleAuthorImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCurrentPost({
        ...currentPost,
        authorImageFile: file,
        authorImage: URL.createObjectURL(file),
      });
    }
  };

  // Handle save
  const handleSave = async () => {
    if (
      !currentPost.title.trim() ||
      !currentPost.longDescription.trim() ||
      (!currentPost.imageFile && !currentPost.image) ||
      (!currentPost.authorImageFile && !currentPost.authorImage)
    ) {
      toast.error(
        "Title, long description, image, and author image are required"
      );
      return;
    }
    const confirm = await Swal.fire({
      title: currentPost.id ? "Update blog post?" : "Create blog post?",
      text: "Are you sure you want to save these changes?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, save",
    });
    if (confirm.isConfirmed) {
      try {
        const formData = new FormData();
        formData.append("title", currentPost.title);
        formData.append("slug", currentPost.slug);
        formData.append("shortDescription", currentPost.shortDescription);
        formData.append("longDescription", currentPost.longDescription);
        if (currentPost.imageFile) {
          formData.append("image", currentPost.imageFile);
        }
        formData.append("category", currentPost.category);
        formData.append("location", currentPost.location);
        formData.append("isFeatured", currentPost.isFeatured);
        formData.append("authorName", currentPost.authorName);
        if (currentPost.authorImageFile) {
          formData.append("authorImage", currentPost.authorImageFile);
        }

        if (currentPost.id) {
          formData.append("id", currentPost.id);
          await apiRequest.put("/blog", formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });
          toast.success("Blog post updated");
        } else {
          await apiRequest.post("/blog", formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });
          toast.success("Blog post created");
        }
        closeModal();
        // Refresh posts
        const query = `/blog?page=${pagination.page}&limit=${pagination.limit}${
          search ? `&search=${encodeURIComponent(search)}` : ""
        }`;
        const [blogResponse] = await Promise.all([apiRequest.get(query)]);
        if (blogResponse.data.success) {
          setPosts(blogResponse.data.data);
          setPagination(blogResponse.data.pagination);
        }
      } catch (error) {
        toast.error(
          `Failed to ${currentPost.id ? "update" : "create"} blog post`
        );
      }
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    let ids = id ? [...selectedPosts, id] : selectedPosts;

    const confirm = await Swal.fire({
      title: "Delete blog post?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete",
    });
    if (confirm.isConfirmed) {
      try {
        await apiRequest.delete("/blog/delete", {
          data: ids,
        });
        toast.success("Blog post deleted");
        // Refresh posts
        const query = `/blog?page=${pagination.page}&limit=${pagination.limit}${
          search ? "&" + encodeURIComponent(search) : ""
        }`;
        const [blogResponse] = await Promise.all([apiRequest.get(query)]);
        if (blogResponse.data.success) {
          setPosts(blogResponse.data.data);
          setPagination(blogResponse.data.pagination);
        }
        setSelectedPosts(selectedPosts.filter((postId) => postId !== id));
      } catch (error) {
        toast.error("Failed to delete blog post");
      }
    }
  };

  // // Handle bulk delete
  // const handleBulkDelete = async () => {
  //   if (!selectedPosts.length) return;
  //   const confirm = await Swal.fire({
  //     title: `Delete ${selectedPosts.length} blog posts?`,
  //     text: "This action cannot be undone.",
  //     icon: "warning",
  //     showCancelButton: true,
  //     confirmButtonText: "Yes, delete",
  //   });
  //   if (confirm.isConfirmed) {
  //     try {
  //       await Promise.all(
  //         selectedPosts.map((id) =>
  //           apiRequest.delete("/blog", { data: { id } })
  //         )
  //       );
  //       toast.success("Blog posts deleted");
  //       // Refresh posts
  //       const query = `/blog?page=${pagination.page}&limit=${pagination.limit}${
  //         search ? `&search=${encodeURIComponent(search)}` : ""
  //       }`;
  //       const [blogResponse] = await Promise.all([apiRequest.get(query)]);
  //       if (blogResponse.data.success) {
  //         setPosts(blogResponse.data.data);
  //         setPagination(blogResponse.data.pagination);
  //       }
  //       setSelectedPosts([]);
  //     } catch (error) {
  //       toast.error("Failed to delete blog posts");
  //     }
  //   }
  // };

  // Row selection
  const handleSelectAll = (checked) => {
    setSelectedPosts(checked ? posts.map((post) => post.id) : []);
  };

  const handleSelectOne = (id, checked) => {
    setSelectedPosts(
      checked
        ? [...selectedPosts, id]
        : selectedPosts.filter((postId) => postId !== id)
    );
  };

  // Pagination controls
  const handlePageChange = (newPage) => {
    setPagination((prev) => ({ ...prev, page: newPage }));
  };

  const handlePageSizeChange = (newLimit) => {
    setPagination((prev) => ({ ...prev, limit: newLimit, page: 1 }));
  };

  const totalPages = Math.ceil(pagination.total / pagination.limit);
  const currentPage = pagination.page;

  // Handle search
  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  // Table row
  const renderRow = (post) => (
    <tr key={post.id} className="hover:bg-gray-50">
      <td className="px-4 py-3 text-center">
        <input
          type="checkbox"
          checked={selectedPosts.includes(post.id)}
          onChange={(e) => handleSelectOne(post.id, e.target.checked)}
          className="rounded border-gray-300"
        />
      </td>
      <td className="px-4 py-3 flex items-center gap-2">
        <img
          src={post.image || `https://ui-avatars.com/api/?name=${post.title}`}
          alt=""
          className="h-8 w-8 rounded-full border"
        />
        <button
          onClick={() => fetchPostDetails(post.slug)}
          className="font-medium text-teal-600 hover:text-teal-800"
        >
          {post.title}
        </button>
      </td>
      <td className="px-4 py-3">{post.category}</td>
      <td className="px-4 py-3">{post.authorName}</td>
      <td className="px-4 py-3">
        <span
          className={`px-2 py-1 rounded text-xs font-semibold ${
            post.isFeatured
              ? "bg-teal-100 text-teal-800"
              : "bg-gray-100 text-gray-800"
          }`}
        >
          {post.isFeatured ? "Featured" : "Standard"}
        </span>
      </td>
      <td className="px-4 py-3">{post.views}</td>
      <td className="px-4 py-3">
        {new Date(post.createdAt).toLocaleDateString()}
      </td>
      <td className="px-4 py-3 flex gap-2">
        <button
          onClick={() => openModal(post)}
          className="text-teal-600 hover:text-teal-800"
          title="Edit"
        >
          <PencilIcon className="h-5 w-5" />
        </button>
        <button
          onClick={() => handleDelete(post.id)}
          className="text-red-600 hover:text-red-800"
          title="Delete"
        >
          <TrashIcon className="h-5 w-5" />
        </button>
      </td>
    </tr>
  );

  // Skeleton Loader
  const SkeletonLoader = () => (
    <>
      {[...Array(5)].map((_, index) => (
        <tr key={index} className="hover:bg-gray-50">
          <td className="px-4 py-3 text-center">
            <div className="animate-pulse bg-gray-200 rounded-md h-4 w-4 mx-auto"></div>
          </td>
          <td className="px-4 py-3 flex items-center gap-2">
            <div className="animate-pulse bg-gray-200 united-full h-8 w-8"></div>
            <div className="animate-pulse bg-gray-200 rounded-md h-4 w-1/2"></div>
          </td>
          <td className="px-4 py-3">
            <div className="animate-pulse bg-gray-200 rounded-md h-4 w-1/3"></div>
          </td>
          <td className="px-4 py-3">
            <div className="animate-pulse bg-gray-200 rounded-md h-4 w-1/3"></div>
          </td>
          <td className="px-4 py-3">
            <div className="animate-pulse bg-gray-200 rounded-md h-4 w-1/4"></div>
          </td>
          <td className="px-4 py-3">
            <div className="animate-pulse bg-gray-200 rounded-md h-4 w-1/4"></div>
          </td>
          <td className="px-4 py-3">
            <div className="animate-pulse bg-gray-200 rounded-md h-4 w-1/3"></div>
          </td>
          <td className="px-4 py-3 flex gap-2">
            <div className="animate-pulse bg-gray-200 rounded-md h-5 w-5"></div>
            <div className="animate-pulse bg-gray-200 rounded-md h-5 w-5"></div>
          </td>
        </tr>
      ))}
    </>
  );

  return (
    <div className="p-4 sm:p-6 bg-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <DocumentTextIcon className="h-7 w-7 text-teal-600" />
              <h2 className="text-3xl font-semibold text-teal-600">
                Blog Management
              </h2>
            </div>
            <button
              onClick={() => openModal()}
              className="mt-4 sm:mt-0 flex items-center px-4 py-2 bg-gradient-to-r from-teal-600 to-emerald-500 text-white rounded-md hover:from-teal-700 hover:to-emerald-600 transition-all"
            >
              <PlusIcon className="h-5 w-5 mr-2" />
              New Post
            </button>
          </div>

          {/* Search and Bulk Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <div className="relative flex-1">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={handleSearch}
                placeholder="Search posts..."
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
              />
            </div>
            {selectedPosts.length > 0 && (
              <div className="flex-shrink-0">
                <button
                  onClick={() => handleDelete()}
                  className="flex items-center px-4 py-2 bg-gradient-to-r from-red-600 to-red-500 text-white rounded-md hover:from-red-700 hover:to-red-600 transition-all"
                >
                  <TrashIcon className="h-5 w-5 mr-1" />
                  Delete Selected ({selectedPosts.length})
                </button>
              </div>
            )}
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gray-100">
                  <th className="px-4 py-3 text-center">
                    <input
                      type="checkbox"
                      checked={
                        selectedPosts.length === posts.length &&
                        posts.length > 0
                      }
                      onChange={(e) => handleSelectAll(e.target.checked)}
                      className="rounded border-gray-300"
                    />
                  </th>
                  <th className="px-4 py-3 text-left">Title</th>
                  <th className="px-4 py-3 text-left">Category</th>
                  <th className="px-4 py-3 text-left">Author</th>
                  <th className="px-4 py-3 text-left">Featured</th>
                  <th className="px-4 py-3 text-left">Views</th>
                  <th className="px-4 py-3 text-left">Created</th>
                  <th className="px-4 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {isDataLoading ? (
                  <SkeletonLoader />
                ) : posts.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center py-8 text-gray-600">
                      No blog posts found.
                    </td>
                  </tr>
                ) : (
                  posts.map((post) => renderRow(post))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col sm:flex-row items-center justify-between mt-4 border-t pt-4">
            <div className="text-sm text-gray-600">
              Showing {posts.length} of {pagination.total} posts
            </div>
            <div className="flex items-center gap-4 mt-4 sm:mt-0">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Rows per page:</span>
                <select
                  value={pagination.limit}
                  onChange={(e) => handlePageSizeChange(Number(e.target.value))}
                  className="border border-gray-300 rounded px-2 py-1 text-sm"
                >
                  {PAGE_SIZE_OPTIONS.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex gap-1">
                <button
                  className="px-3 py-1 rounded border text-sm disabled:opacity-50"
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(1)}
                >
                  First
                </button>
                <button
                  className="px-3 py-1 rounded border text-sm disabled:opacity-50"
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                >
                  Prev
                </button>
                <button
                  className="px-3 py-1 rounded border text-sm disabled:opacity-50"
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  Next
                </button>
                <button
                  className="px-3 py-1 rounded border text-sm disabled:opacity-50"
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(totalPages)}
                >
                  Last
                </button>
              </div>
              <span className="text-sm text-gray-600">
                Page {currentPage} of {totalPages}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-semibold text-teal-600 mb-4">
              {currentPost.id ? "Edit Blog Post" : "Create Blog Post"}
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Title *
                </label>
                <input
                  type="text"
                  value={currentPost.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  placeholder="Blog post title"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Slug
                </label>
                <input
                  type="text"
                  value={currentPost.slug}
                  disabled
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-gray-100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Short Description
                </label>
                <textarea
                  value={currentPost.shortDescription}
                  onChange={(e) =>
                    setCurrentPost({
                      ...currentPost,
                      shortDescription: e.target.value,
                    })
                  }
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  placeholder="Brief summary"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Long Description *
                </label>
                <ReactQuill
                  value={currentPost.longDescription}
                  onChange={(value) =>
                    setCurrentPost({ ...currentPost, longDescription: value })
                  }
                  className="mt-1 min-h-[200px]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Image *
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                />
                {currentPost.image && (
                  <img
                    src={currentPost.image}
                    alt="Preview"
                    className="mt-2 w-full h-48 object-cover rounded-md"
                  />
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Category
                </label>
                <input
                  type="text"
                  value={currentPost.category}
                  onChange={(e) =>
                    setCurrentPost({ ...currentPost, category: e.target.value })
                  }
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  placeholder="Category name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Location
                </label>
                <input
                  type="text"
                  value={currentPost.location}
                  onChange={(e) =>
                    setCurrentPost({ ...currentPost, location: e.target.value })
                  }
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  placeholder="Location"
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={currentPost.isFeatured}
                  onChange={(e) =>
                    setCurrentPost({
                      ...currentPost,
                      isFeatured: e.target.checked,
                    })
                  }
                  className="rounded border-gray-300"
                />
                <label className="text-sm font-medium text-gray-700">
                  Featured Post
                </label>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Author Name
                </label>
                <input
                  type="text"
                  value={currentPost.authorName}
                  onChange={(e) =>
                    setCurrentPost({
                      ...currentPost,
                      authorName: e.target.value,
                    })
                  }
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  placeholder="Author name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Author Image *
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAuthorImageChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                />
                {currentPost.authorImage && (
                  <img
                    src={currentPost.authorImage}
                    alt="Author Preview"
                    className="mt-2 w-24 h-24 object-cover rounded-full"
                  />
                )}
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={closeModal}
                className="flex items-center px-4 py-2 bg-gradient-to-r from-gray-600 to-gray-500 text-white rounded-md hover:from-gray-700 hover:to-gray-600 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex items-center px-4 py-2 bg-gradient-to-r from-teal-600 to-emerald-500 text-white rounded-md hover:from-teal-700 hover:to-emerald-600 transition-all"
              >
                <CheckIcon className="h-5 w-5 mr-1" />
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {showDetailsModal && selectedPost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-semibold text-teal-600">
                {selectedPost.title}
              </h3>
              <button
                onClick={closeDetailsModal}
                className="flex items-center px-4 py-2 bg-gradient-to-r from-gray-600 to-gray-500 text-white rounded-md hover:from-gray-700 hover:to-gray-600 transition-all"
              >
                <ArrowLeftIcon className="h-5 w-5 mr-1" />
                Back
              </button>
            </div>
            <div className="space-y-4">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full h-64 object-cover rounded-md"
              />
              <div
                className="prose"
                dangerouslySetInnerHTML={{
                  __html: selectedPost.longDescription,
                }}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-600">
                <p>
                  <strong>Category:</strong> {selectedPost.category}
                </p>
                <p>
                  <strong>Location:</strong> {selectedPost.location}
                </p>
                <p>
                  <strong>Author:</strong> {selectedPost.authorName}
                </p>
                <p>
                  <strong>Featured:</strong>{" "}
                  {selectedPost.isFeatured ? "Yes" : "No"}
                </p>
                <p>
                  <strong>Views:</strong> {selectedPost.views}
                </p>
                <p>
                  <strong>Created:</strong>{" "}
                  {new Date(selectedPost.createdAt).toLocaleString()}
                </p>
                <p>
                  <strong>Updated:</strong>{" "}
                  {new Date(selectedPost.updatedAt).toLocaleString()}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <img
                  src={selectedPost.authorImage}
                  alt={selectedPost.authorName}
                  className="h-10 w-10 rounded-full border"
                />
                <p className="text-sm text-gray-600">
                  By {selectedPost.authorName}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BlogManagement;
