// import React from 'react';

// const Blog = () => (
//   <div className="max-w-3xl mx-auto py-12 px-4">
//     <h1 className="text-3xl font-bold mb-4 text-[#416577]">Real Estate Blog</h1>
//     <p className="mb-6 text-gray-700">
//       Welcome to the AksumBase Real Estate Blog! Here you'll find the latest news, tips, and insights about buying, selling, and renting property across Europe.
//     </p>

//     <div className="space-y-8">
//       <article>
//         <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">How to Prepare Your Home for Sale</h2>
//         <p className="text-gray-700 mb-2">
//           Selling your home? Discover essential steps to maximize your property's value and attract more buyers. From decluttering to staging, our experts share their top tips for a successful sale.
//         </p>
//         <a href="#" className="text-[#c99133] underline">Read more</a>
//       </article>

//       <article>
//         <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">2024 Market Trends in European Real Estate</h2>
//         <p className="text-gray-700 mb-2">
//           Stay ahead of the curve with our analysis of the latest trends in the European property market. Learn which cities are booming and what buyers and renters are looking for this year.
//         </p>
//         <a href="#" className="text-[#c99133] underline">Read more</a>
//       </article>

//       <article>
//         <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">First-Time Buyer's Guide</h2>
//         <p className="text-gray-700 mb-2">
//           New to real estate? Our comprehensive guide walks you through the process of buying your first home, from securing a mortgage to closing the deal.
//         </p>
//         <a href="#" className="text-[#c99133] underline">Read more</a>
//       </article>
//     </div>

//     <p className="mt-10 text-gray-700">
//       Want more tips? Check back regularly for new articles, or <a href="mailto:info@aksumbase.com" className="text-[#1e498c] underline">contact us</a> with your questions!
//     </p>
//   </div>
// );

// export default Blog;

import React, { useState, useEffect } from "react";
import { apiRequest } from "../lib/apiRequest";
import { toast } from "react-hot-toast";
import parse from "html-react-parser";
import dayjs from "dayjs";

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [selectedSlug, setSelectedSlug] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDetailLoading, setIsDetailLoading] = useState(false);
  useEffect(() => {
    if (selectedPost) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [selectedPost]);

  useEffect(() => {
    const fetchBlogs = async () => {
      setIsLoading(true);
      try {
        const response = await apiRequest.get("/get-blog");
        if (response.data.success && response.data.data) {
          setPosts(response.data.data);
          setSelectedSlug(response.data.data[0]?.slug);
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
    const fetchBlogDetails = async () => {
      if (!selectedSlug) return;
      setIsDetailLoading(true);
      try {
        const response = await apiRequest.get(`/blog-details/${selectedSlug}`);
        if (response.data.success && response.data.data) {
          setSelectedPost(response.data.data);
        } else {
          toast.error("Blog details not found.");
        }
      } catch {
        toast.error("Failed to load blog details.");
      } finally {
        setIsDetailLoading(false);
      }
    };
    fetchBlogDetails();
  }, [selectedSlug]);

  const formatDate = (date) => dayjs(date).format("MMMM D, YYYY");

  return (
    <div className="min-h-screen max-w-7xl mx-auto py-12 px-4">
      {/* Header */}
      <div className="mb-12 text-center md:text-left">
        <h1 className="text-3xl font-bold mb-4 text-[#416577]">
          Real Estate Blog
        </h1>
        <p className="text-gray-700 max-w-2xl">
          Welcome to the AksumBase Real Estate Blog! Here you'll find the latest
          news, tips, and insights about buying, selling, and renting property
          across Europe.
        </p>
      </div>

      {/* Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Blog Detail */}
        <div className="md:col-span-2">
          {isLoading || isDetailLoading ? (
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-gray-200 w-2/3 rounded" />
              <div className="h-5 bg-gray-200 w-1/4 rounded" />
              <div className="h-96 bg-gray-200 rounded" />
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 w-full rounded" />
                <div className="h-4 bg-gray-200 w-5/6 rounded" />
                <div className="h-4 bg-gray-200 w-3/4 rounded" />
              </div>
            </div>
          ) : selectedPost ? (
            <div className="transition-all duration-300 ease-in-out">
              <h2 className="text-4xl font-bold text-[#416577] mb-4">
                {selectedPost.title}
              </h2>

              <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
                {selectedPost.authorImage && (
                  <img
                    src={selectedPost.authorImage}
                    alt={selectedPost.authorName}
                    className="w-10 h-10 rounded-full object-cover shadow-sm"
                  />
                )}
                <div className="flex flex-col">
                  <span className="font-medium text-[#1e498c]">
                    {selectedPost.authorName}
                  </span>
                  <span className="text-xs text-gray-500">
                    {formatDate(selectedPost.createdAt)}
                  </span>
                </div>
              </div>

              {selectedPost.image && (
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  className="w-full h-auto rounded-xl mb-6 shadow-md"
                />
              )}

              <div className="text-sm text-gray-500 mb-8 flex flex-wrap gap-6">
                <span>
                  <strong>Location:</strong> {selectedPost.location}
                </span>
                <span>
                  <strong>Category:</strong> {selectedPost.category}
                </span>
                <span>
                  <strong>Views:</strong> {selectedPost.views}
                </span>
              </div>

              <div className="prose prose-lg max-w-none text-gray-800">
                {parse(selectedPost.longDescription)}
              </div>
            </div>
          ) : (
            <p className="text-gray-700 text-center">No blog selected.</p>
          )}
        </div>

        {/* Blog List */}
        <div className="md:col-span-1 space-y-6 sticky top-24 self-start">
          <h2 className="text-xl font-semibold text-[#1e498c] mb-2">
            More Articles
          </h2>
          {posts.map((post) => (
            <div
              key={post.slug}
              onClick={() => setSelectedSlug(post.slug)}
              className={`p-3 rounded-xl transition hover:scale-[1.02] hover:bg-gray-50 cursor-pointer ${
                selectedSlug === post.slug ? "bg-gray-50" : ""
              }`}
            >
              <div className="flex items-start gap-4">
                {post.image && (
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0 shadow-sm"
                  />
                )}
                <div className="flex-1">
                  <h3 className="text-md font-semibold text-[#1e498c] leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                    {post.shortDescription}
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    By {post.authorName}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
