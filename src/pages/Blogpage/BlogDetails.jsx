// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import apiRequest from "../../lib/apiRequest";
// import { toast } from "react-hot-toast";
// import dayjs from "dayjs";
// import parse from "html-react-parser";

// const BlogDetails = () => {
//   const { slug } = useParams();
//   const navigate = useNavigate();
//   const [post, setPost] = useState(null);
//   const [relatedBlogs, setRelatedBlogs] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [isBookmarked, setIsBookmarked] = useState(
//     () => JSON.parse(localStorage.getItem("bookmarks"))?.[slug] || false
//   );

//   const formatDate = (date) => dayjs(date).format("MMMM D, YYYY");

//   useEffect(() => {
//     if (!slug) return;

//     const fetchBlog = async () => {
//       try {
//         const res = await apiRequest.get(`/blog-details/${slug}`);
//         if (res.data.success && res.data.data) {
//           setPost(res.data.data);
//           setRelatedBlogs(res.data.relatedBlogs || []);
//         } else {
//           toast.error("Blog not found.");
//         }
//       } catch {
//         toast.error("Error loading blog post.");
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchBlog();
//   }, [slug]);

//   useEffect(() => {
//     const bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || {};
//     bookmarks[slug] = isBookmarked;
//     localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
//   }, [isBookmarked, slug]);

//   const toggleBookmark = () => {
//     setIsBookmarked((prev) => {
//       toast.success(prev ? "Removed from bookmarks" : "Added to bookmarks");
//       return !prev;
//     });
//   };

//   // const copyToClipboard = () => {
//   //   const url = `${window.location.origin}/blog/${slug}`;
//   //   navigator.clipboard.writeText(url).then(() => {
//   //     toast.success("Link copied to clipboard!");
//   //   }).catch(() => {
//   //     toast.error("Failed to copy link.");
//   //   });
//   // };

//   const SkeletonBlock = () => (
//     <div className="animate-pulse space-y-3 bg-white p-4 rounded-xl border border-gray-200">
//       <div className="h-6 bg-gray-200 rounded w-3/4" />
//       <div className="flex items-center gap-3">
//         <div className="w-8 h-8 rounded-full bg-gray-200" />
//         <div className="h-4 bg-gray-100 rounded w-1/4" />
//       </div>
//       <div className="h-96 bg-gray-200 rounded-lg" />
//       <div className="space-y-2">
//         <div className="h-4 bg-gray-100 rounded w-full" />
//         <div className="h-4 bg-gray-100 rounded w-4/5" />
//       </div>
//     </div>
//   );

//   return (
//     <div className="max-w-6xl mx-auto px-4 py-8  min-h-screen">
//       <div className="grid lg:grid-cols-4 gap-4">
//         <div className="lg:col-span-3">
//           {isLoading ? (
//             <SkeletonBlock />
//           ) : post ? (
//             <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
//               <div className="flex justify-between items-center mb-3">
//                 <h1 className="text-2xl font-bold text-gray-900 leading-tight">
//                   {post.title}
//                 </h1>
//                 <div className="flex gap-2">
//                   <button
//                     onClick={toggleBookmark}
//                     className="p-1 bg-white rounded-full shadow-sm hover:bg-gray-100"
//                   >
//                     <svg
//                       className={`w-5 h-5 ${
//                         isBookmarked
//                           ? "text-yellow-400 fill-current"
//                           : "text-gray-500"
//                       }`}
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       xmlns="http://www.w3.org/2000/svg"
//                     >
//                       <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
//                     </svg>
//                   </button>
//                   {/* <button
//                     onClick={copyToClipboard}
//                     className="p-1 bg-white rounded-full shadow-sm hover:bg-gray-100"
//                   >
//                     <svg
//                       className="w-5 h-5 text-gray-500"
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       xmlns="http://www.w3.org/2000/svg"
//                     >
//                       <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h7m2-18h7a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-7m-2 0h2a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2" />
//                     </svg>
//                   </button> */}
//                 </div>
//               </div>
//               <div className="flex items-center gap-3 text-xs text-gray-600 mb-3">
//                 {post.authorImage && (
//                   <img
//                     src={post.authorImage}
//                     alt={post.authorName}
//                     className="w-8 h-8 rounded-full object-cover shadow-sm"
//                   />
//                 )}
//                 <div>
//                   <span className="font-medium text-blue-600">
//                     {post.authorName}
//                   </span>
//                   <p className="text-xs text-gray-400">
//                     {formatDate(post.createdAt)}
//                   </p>
//                 </div>
//               </div>

//               {post.image && (
//                 <img
//                   src={post.image}
//                   alt={post.title}
//                   className="w-full h-96 rounded-lg mb-3 object-cover"
//                 />
//               )}

//               <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-3">
//                 <span className="flex items-center gap-1">
//                   <svg
//                     className="w-4 h-4 text-blue-600"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                     xmlns="http://www.w3.org/2000/svg"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
//                     />
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
//                     />
//                   </svg>
//                   {post.location}
//                 </span>
//                 <span className="flex items-center gap-1">
//                   <svg
//                     className="w-4 h-4 text-blue-600"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                     xmlns="http://www.w3.org/2000/svg"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="M7 7h10M7 10h10m-7 3h7"
//                     />
//                   </svg>
//                   {post.category}
//                 </span>
//                 <span className="flex items-center gap-1">
//                   <svg
//                     className="w-4 h-4 text-blue-600"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                     xmlns="http://www.w3.org/2000/svg"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
//                     />
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
//                     />
//                   </svg>
//                   {post.views}
//                 </span>
//               </div>

//               <div className="prose prose-sm max-w-none text-gray-800 leading-relaxed">
//                 {parse(post.longDescription)}
//               </div>
//             </div>
//           ) : (
//             <p className="text-gray-600 text-center text-base py-8">
//               Post not found.
//             </p>
//           )}
//         </div>

//         <div className="lg:col-span-1 sticky top-4">
//           <h3 className="text-xl font-bold text-gray-900 mb-4">
//             Related Blogs
//           </h3>
//           {isLoading ? (
//             Array(3)
//               .fill(0)
//               .map((_, i) => (
//                 <div
//                   key={i}
//                   className="flex gap-3 mb-4 animate-pulse bg-white p-3 rounded-xl border border-gray-200"
//                 >
//                   <div className="w-16 h-16 rounded-md bg-gray-200" />
//                   <div className="flex-1 space-y-2">
//                     <div className="h-4 bg-gray-100 w-3/4 rounded" />
//                     <div className="h-3 bg-gray-100 w-1/2 rounded" />
//                   </div>
//                 </div>
//               ))
//           ) : relatedBlogs.length > 0 ? (
//             relatedBlogs.map((blog) => (
//               <div
//                 key={blog.slug}
//                 className="mb-4 p-3 bg-white rounded-xl border border-gray-200 hover:shadow-sm transition-all cursor-pointer"
//                 onClick={() => navigate(`/blog/${blog.slug}`)}
//               >
//                 <div className="flex gap-3 items-start">
//                   <img
//                     src={blog.image}
//                     alt={blog.title}
//                     className="w-16 h-16 rounded-md object-cover"
//                   />
//                   <div className="flex-1">
//                     <h4 className="text-sm font-semibold text-gray-900 hover:text-blue-600 line-clamp-2">
//                       {blog.title}
//                     </h4>
//                     <p className="text-xs text-gray-500 mt-1 line-clamp-2">
//                       {blog.shortDescription}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <p className="text-xs text-gray-500 bg-white p-3 rounded-xl border border-gray-200">
//               No related Blogs found.
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BlogDetails;
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import apiRequest from "../../lib/apiRequest";
import { toast } from "react-hot-toast";
import dayjs from "dayjs";
import parse from "html-react-parser";
import {
  BookmarkIcon,
  ShareIcon,
  MapPinIcon,
  TagIcon,
  EyeIcon,
} from "@heroicons/react/24/outline";

const BlogDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isBookmarked, setIsBookmarked] = useState(
    () => JSON.parse(localStorage.getItem("bookmarks"))?.[slug] || false
  );

  const formatDate = (date) => dayjs(date).format("MMMM D, YYYY");

  useEffect(() => {
    if (!slug) return;

    const fetchBlog = async () => {
      try {
        const res = await apiRequest.get(`/blog-details/${slug}`);
        if (res.data.success && res.data.data) {
          setPost(res.data.data);
          setRelatedBlogs(res.data.relatedBlogs || []);
        } else {
          toast.error("Blog not found.");
        }
      } catch {
        toast.error("Error loading blog post.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  useEffect(() => {
    const bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || {};
    bookmarks[slug] = isBookmarked;
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  }, [isBookmarked, slug]);

  const toggleBookmark = () => {
    setIsBookmarked((prev) => {
      toast.success(prev ? "Removed from bookmarks" : "Added to bookmarks");
      return !prev;
    });
  };

  const copyToClipboard = () => {
    const url = `${window.location.origin}/blog/${slug}`;
    navigator.clipboard
      .writeText(url)
      .then(() => {
        toast.success("Link copied to clipboard!");
      })
      .catch(() => {
        toast.error("Failed to copy link.");
      });
  };

  const SkeletonBlock = () => (
    <div className="animate-pulse space-y-3 bg-white p-4 rounded-xl shadow-md">
      <div className="h-6 bg-[#2e261d]/10 rounded w-3/4" />
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-[#2e261d]/10" />
        <div className="h-4 bg-[#2e261d]/10 rounded w-1/4" />
      </div>
      <div className="h-96 bg-[#2e261d]/10 rounded-lg" />
      <div className="space-y-2">
        <div className="h-4 bg-[#2e261d]/10 rounded w-full" />
        <div className="h-4 bg-[#2e261d]/10 rounded w-4/5" />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#2e261d]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            {isLoading ? (
              <SkeletonBlock />
            ) : post ? (
              <div className="bg-white p-4 rounded-xl shadow-md">
                <div className="flex justify-between items-center mb-3">
                  <h1 className="text-2xl font-bold text-[#1e498c] leading-tight">
                    {post.title}
                  </h1>
                  <div className="flex gap-2">
                    <button
                      onClick={toggleBookmark}
                      className="p-2 bg-white rounded-full shadow-sm hover:bg-[#c99133]/20"
                    >
                      <BookmarkIcon
                        className={`h-5 w-5 ${
                          isBookmarked
                            ? "text-[#c99133] fill-current"
                            : "text-[#2e261d]/60"
                        }`}
                      />
                    </button>
                    <button
                      onClick={copyToClipboard}
                      className="p-2 bg-white rounded-full shadow-sm hover:bg-[#c99133]/20"
                    >
                      <ShareIcon className="h-5 w-5 text-[#2e261d]/60" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs text-[#2e261d]/80 mb-3">
                  {post.authorImage && (
                    <img
                      src={post.authorImage}
                      alt={post.authorName}
                      className="w-8 h-8 rounded-full object-cover shadow-sm"
                    />
                  )}
                  <div>
                    <span className="font-medium text-[#1e498c]">
                      {post.authorName}
                    </span>
                    <p className="text-xs text-[#2e261d]/60">
                      {formatDate(post.createdAt)}
                    </p>
                  </div>
                </div>

                {post.image && (
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-96 rounded-lg mb-3 object-cover"
                  />
                )}

                <div className="flex flex-wrap gap-3 text-xs text-[#2e261d]/80 mb-3">
                  <span className="flex items-center gap-1">
                    <MapPinIcon className="h-4 w-4 text-[#1e498c]" />
                    {post.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <TagIcon className="h-4 w-4 text-[#1e498c]" />
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <EyeIcon className="h-4 w-4 text-[#1e498c]" />
                    {post.views}
                  </span>
                </div>

                <div className="prose prose-sm max-w-none text-[#2e261d] leading-relaxed">
                  {parse(post.longDescription)}
                </div>
              </div>
            ) : (
              <p className="text-[#2e261d]/80 text-center text-base py-8">
                Blog not found.
              </p>
            )}
          </div>

          <div className="lg:col-span-1 sticky top-4">
            <h3 className="text-xl font-bold text-[#1e498c] mb-4">
              Related Blogs
            </h3>
            {isLoading ? (
              Array(3)
                .fill(0)
                .map((_, i) => (
                  <div
                    key={i}
                    className="flex gap-3 mb-4 animate-pulse bg-white p-4 rounded-xl shadow-md"
                  >
                    <div className="w-16 h-16 rounded-md bg-[#2e261d]/10" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-[#2e261d]/10 w-3/4 rounded" />
                      <div className="h-3 bg-[#2e261d]/10 w-1/2 rounded" />
                    </div>
                  </div>
                ))
            ) : relatedBlogs.length > 0 ? (
              relatedBlogs.map((blog) => (
                <div
                  key={blog.slug}
                  className="mb-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => navigate(`/blog/${blog.slug}`)}
                >
                  <div className="flex gap-3 items-start">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-16 h-16 rounded-md object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-[#2e261d] hover:text-[#1e498c] line-clamp-2">
                        {blog.title}
                      </h4>
                      <p className="text-xs text-[#2e261d]/80 mt-1 line-clamp-2">
                        {blog.shortDescription}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-[#2e261d]/80 bg-white p-4 rounded-xl shadow-md">
                No related Blogs found.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
