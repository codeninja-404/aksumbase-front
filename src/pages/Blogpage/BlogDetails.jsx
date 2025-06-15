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
    const blog_bookmarks = JSON.parse(localStorage.getItem("blog_bookmarks")) || {};
    blog_bookmarks[slug] = isBookmarked;
    localStorage.setItem("blog_bookmarks", JSON.stringify(blog_bookmarks));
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
