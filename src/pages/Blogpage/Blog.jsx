// import React, { useEffect, useState } from "react";
// import { apiRequest } from "../../lib/apiRequest";
// import { toast } from "react-hot-toast";
// import { useNavigate } from "react-router-dom";

// const Blog = () => {
//   const [posts, setPosts] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [bookmarks, setBookmarks] = useState(
//     () => JSON.parse(localStorage.getItem("bookmarks")) || {}
//   );
//   const [readPosts, setReadPosts] = useState(
//     () => JSON.parse(localStorage.getItem("readPosts")) || {}
//   );
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchBlogs = async () => {
//       try {
//         const response = await apiRequest.get("/get-blog");
//         if (response.data.success && response.data.data) {
//           setPosts(response.data.data);
//         } else {
//           toast.error("No blog posts found.");
//         }
//       } catch {
//         toast.error("Failed to load blog posts.");
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     fetchBlogs();
//   }, []);

//   useEffect(() => {
//     localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
//   }, [bookmarks]);

//   useEffect(() => {
//     localStorage.setItem("readPosts", JSON.stringify(readPosts));
//   }, [readPosts]);

//   const toggleBookmark = (slug) => {
//     setBookmarks((prev) => {
//       const newBookmarks = { ...prev };
//       if (newBookmarks[slug]) {
//         delete newBookmarks[slug];
//         toast.success("Removed from bookmarks");
//       } else {
//         newBookmarks[slug] = true;
//         toast.success("Added to bookmarks");
//       }
//       return newBookmarks;
//     });
//   };

//   const markAsRead = (slug) => {
//     setReadPosts((prev) => ({ ...prev, [slug]: true }));
//   };

//   const SkeletonCard = () => (
//     <div className="p-4 border border-gray-200 rounded-xl shadow-sm animate-pulse bg-white">
//       <div className="bg-gray-200 h-36 rounded-lg w-full mb-3" />
//       <div className="h-5 bg-gray-200 rounded w-3/4" />
//     </div>
//   );

//   return (
//     <div className="max-w-6xl mx-auto px-4 py-8  min-h-screen">
//       <div className="mb-8 text-center">
//         <h1 className="text-4xl font-bold text-gray-900">Latest Blogs</h1>
//         <p className="text-base text-gray-600 max-w-xl mx-auto">
//           Explore real estate trends and tips.
//         </p>
//       </div>

//       <div className="grid lg:grid-cols-4 gap-4">
//         <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//           {isLoading ? (
//             Array(6)
//               .fill(0)
//               .map((_, idx) => <SkeletonCard key={idx} />)
//           ) : posts.length > 0 ? (
//             posts.map((post) => (
//               <div
//                 key={post.slug}
//                 onClick={() => {
//                   markAsRead(post.slug);
//                   navigate(`/blog/${post.slug}`);
//                 }}
//                 className={`group relative p-4 bg-white border border-gray-200 rounded-xl hover:shadow-md transition-all cursor-pointer ${
//                   readPosts[post.slug] ? "opacity-90" : ""
//                 }`}
//               >
//                 <div className="relative">
//                   <img
//                     src={post.image}
//                     alt={post.title}
//                     className="w-full h-36 object-cover rounded-lg mb-3 group-hover:scale-[1.01] transition-transform"
//                   />
//                   <button
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       toggleBookmark(post.slug);
//                     }}
//                     className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-sm hover:bg-gray-100"
//                   >
//                     <svg
//                       className={`w-5 h-5 ${
//                         bookmarks[post.slug]
//                           ? "text-yellow-400 fill-current"
//                           : "text-gray-500"
//                       }`}
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                     >
//                       <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
//                     </svg>
//                   </button>
//                   {readPosts[post.slug] && (
//                     <span className="absolute bottom-2 right-2 text-xs text-green-600 font-medium">
//                       Read
//                     </span>
//                   )}
//                 </div>
//                 <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 line-clamp-2">
//                   {post.title}
//                 </h3>
//                 <p className="text-xs text-gray-600 mt-1 line-clamp-2">
//                   {post.shortDescription}
//                 </p>
//                 <p className="text-xs text-gray-400 mt-2">
//                   By {post.authorName}
//                 </p>
//               </div>
//             ))
//           ) : (
//             <div className="col-span-full text-center py-8 text-gray-500 text-base">
//               No blog posts available.
//             </div>
//           )}
//         </div>

//         <div className="lg:col-span-1">
//           <h3 className="text-xl font-bold text-gray-900 mb-4">
//             Bookmarked Blogs
//           </h3>
//           {Object.keys(bookmarks).length > 0 ? (
//             posts
//               .filter((post) => bookmarks[post.slug])
//               .map((post) => (
//                 <div
//                   key={post.slug}
//                   className="mb-4 p-3 bg-white rounded-xl border border-gray-200 hover:shadow-sm transition-all cursor-pointer"
//                 >
//                   <div className="flex gap-3 items-start">
//                     <img
//                       src={post.image}
//                       alt={post.title}
//                       className="w-16 h-16 rounded-md object-cover"
//                       onClick={() => {
//                         markAsRead(post.slug);
//                         navigate(`/blog/${post.slug}`);
//                       }}
//                     />
//                     <div className="flex-1">
//                       <div className="flex justify-between items-start">
//                         <h4
//                           className="text-sm font-semibold text-gray-900 hover:text-blue-600 line-clamp-2"
//                           onClick={() => {
//                             markAsRead(post.slug);
//                             navigate(`/blog/${post.slug}`);
//                           }}
//                         >
//                           {post.title}
//                         </h4>
//                         <button
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             toggleBookmark(post.slug);
//                           }}
//                           className="p-1 bg-white rounded-full shadow-sm hover:bg-gray-100"
//                         >
//                           <svg
//                             className="w-4 h-4 text-yellow-400 fill-current"
//                             viewBox="0 0 24 24"
//                             fill="none"
//                             stroke="currentColor"
//                             strokeWidth="2"
//                           >
//                             <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
//                           </svg>
//                         </button>
//                       </div>
//                       <p className="text-xs text-gray-500 mt-1 line-clamp-2">
//                         {post.shortDescription}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               ))
//           ) : (
//             <p className="text-xs text-gray-500 bg-white p-3 rounded-xl border border-gray-200">
//               No bookmarked Blogs.
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Blog;
import React, { useEffect, useState } from "react";
import { apiRequest } from "../../lib/apiRequest";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { BookmarkIcon, CheckCircleIcon } from "@heroicons/react/24/outline";

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [bookmarks, setBookmarks] = useState(
    () => JSON.parse(localStorage.getItem("bookmarks")) || {}
  );
  const [readPosts, setReadPosts] = useState(
    () => JSON.parse(localStorage.getItem("readPosts")) || {}
  );
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await apiRequest.get("/get-blog");
        if (response.data.success && response.data.data) {
          setPosts(response.data.data);
        } else {
          toast.error("No blog posts found.");
        }
      } catch {
        toast.error("Failed to load blog posts.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  useEffect(() => {
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem("readPosts", JSON.stringify(readPosts));
  }, [readPosts]);

  const toggleBookmark = (slug) => {
    setBookmarks((prev) => {
      const newBookmarks = { ...prev };
      if (newBookmarks[slug]) {
        delete newBookmarks[slug];
        toast.success("Removed from bookmarks");
      } else {
        newBookmarks[slug] = true;
        toast.success("Added to bookmarks");
      }
      return newBookmarks;
    });
  };

  const markAsRead = (slug) => {
    setReadPosts((prev) => ({ ...prev, [slug]: true }));
  };

  const SkeletonCard = () => (
    <div className="p-4 bg-white rounded-xl shadow-md animate-pulse">
      <div className="bg-[#2e261d]/10 h-36 rounded-lg w-full mb-3" />
      <div className="h-5 bg-[#2e261d]/10 rounded w-3/4" />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#2e261d]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-[#1e498c] mb-4">
            Latest Blogs
          </h1>
          <p className="text-base text-[#2e261d]/80 max-w-xl mx-auto">
            Explore real estate trends and tips.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading ? (
              Array(6)
                .fill(0)
                .map((_, idx) => <SkeletonCard key={idx} />)
            ) : posts.length > 0 ? (
              posts.map((post) => (
                <div
                  key={post.slug}
                  onClick={() => {
                    markAsRead(post.slug);
                    navigate(`/blog/${post.slug}`);
                  }}
                  className={`group relative p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow cursor-pointer ${
                    readPosts[post.slug] ? "opacity-90" : ""
                  }`}
                >
                  <div className="relative">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-36 object-cover rounded-lg mb-3 group-hover:scale-[1.01] transition-transform"
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleBookmark(post.slug);
                      }}
                      className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-sm hover:bg-[#c99133]/20"
                    >
                      <BookmarkIcon
                        className={`h-5 w-5 ${
                          bookmarks[post.slug]
                            ? "text-[#c99133] fill-current"
                            : "text-[#2e261d]/60"
                        }`}
                      />
                    </button>
                    {readPosts[post.slug] && (
                      <span className="absolute bottom-2 right-2 text-xs text-[#4C924D] font-medium flex items-center gap-1">
                        <CheckCircleIcon className="h-4 w-4" />
                        Read
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-[#2e261d] group-hover:text-[#1e498c] line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-[#2e261d]/80 mt-1 line-clamp-2">
                    {post.shortDescription}
                  </p>
                  <p className="text-xs text-[#2e261d]/60 mt-2">
                    By {post.authorName}
                  </p>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-8 text-[#2e261d]/80 text-base">
                No blog posts available.
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold text-[#1e498c] mb-4">
              Bookmarked Blogs
            </h3>
            {Object.keys(bookmarks).length > 0 ? (
              posts
                .filter((post) => bookmarks[post.slug])
                .map((post) => (
                  <div
                    key={post.slug}
                    className="mb-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                  >
                    <div className="flex gap-3 items-start">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-16 h-16 rounded-md object-cover"
                        onClick={() => {
                          markAsRead(post.slug);
                          navigate(`/blog/${post.slug}`);
                        }}
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <h4
                            className="text-sm font-semibold text-[#2e261d] hover:text-[#1e498c] line-clamp-2"
                            onClick={() => {
                              markAsRead(post.slug);
                              navigate(`/blog/${post.slug}`);
                            }}
                          >
                            {post.title}
                          </h4>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleBookmark(post.slug);
                            }}
                            className="p-2 bg-white rounded-full shadow-sm hover:bg-[#c99133]/20"
                          >
                            <BookmarkIcon className="h-4 w-4 text-[#c99133] fill-current" />
                          </button>
                        </div>
                        <p className="text-xs text-[#2e261d]/80 mt-1 line-clamp-2">
                          {post.shortDescription}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
            ) : (
              <p className="text-sm text-[#2e261d]/80 bg-white p-4 rounded-xl shadow-md">
                No bookmarked Blogs.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
