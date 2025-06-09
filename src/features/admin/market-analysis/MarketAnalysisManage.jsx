import { useState, useEffect } from "react";
import { apiRequest } from "../../../lib/apiRequest";
import { toast } from "react-hot-toast";
import Swal from "sweetalert2";
import { ChartBarIcon, CheckIcon } from "@heroicons/react/24/outline";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const MarketAnalysisManage = () => {
  const [article, setArticle] = useState(null);
  const [isDataLoading, setIsDataLoading] = useState(true);
  const [content, setContent] = useState("");

  // Fetch article
  useEffect(() => {
    const fetchData = async () => {
      setIsDataLoading(true);
      try {
        const [analysisResponse] = await Promise.all([
          apiRequest.get("/market-analysis"),
        ]);

        if (analysisResponse.data.success && analysisResponse.data.data) {
          const articleData = analysisResponse.data.data;
          setArticle({
            id: articleData.id,
            content: articleData.content || "",
            createdAt: articleData.createdAt || new Date().toISOString(),
            updatedAt: articleData.updatedAt || new Date().toISOString(),
          });
          setContent(articleData.content || "");
        } else {
          setArticle(null);
          setContent("");
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        toast.error("Failed to load content. Please try again later.");
        setArticle(null);
        setContent("");
      } finally {
        setIsDataLoading(false);
      }
    };

    fetchData();
  }, []);

  // Handle save
  const handleSave = async () => {
    if (!content.trim()) {
      toast.error("Content is required");
      return;
    }
    if (!article?.id) {
      toast.error("No article to update");
      return;
    }
    const confirm = await Swal.fire({
      title: "Update market analysis content?",
      text: "Are you sure you want to save these changes?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, save",
    });
    if (confirm.isConfirmed) {
      try {
        await apiRequest.put("/market-analysis", {
          id: article.id,
          content: content,
        });
        toast.success("Content updated");
        setArticle((prev) => ({
          ...prev,
          content,
          updatedAt: new Date().toISOString(),
        }));
      } catch (error) {
        toast.error("Failed to update content");
      }
    }
  };

  // Skeleton Loader Component
  const SkeletonLoader = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <SkeletonBlock className="h-10 w-1/3" />
        <SkeletonBlock className="h-12 w-32" />
      </div>
      <SkeletonBlock className="h-[500px] w-full" />
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <SkeletonBlock className="h-4 w-1/3" />
        <SkeletonBlock className="h-4 w-1/3" />
      </div>
    </div>
  );

  const SkeletonBlock = ({ className }) => (
    <div className={`animate-pulse bg-gray-200 rounded-md ${className}`}></div>
  );

  return (
    <div className="p-4 sm:p-6 bg-gray-100 min-h-screen">
      <div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto"
      >
        <div className="bg-white rounded-md shadow-lg p-4 sm:p-8">
          <div className="sticky top-0 bg-white z-10 pb-4 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <ChartBarIcon className="h-7 w-7 text-teal-600" />
                <h2 className="text-3xl font-semibold text-teal-600">
                  Market Analysis Management
                </h2>
              </div>
              {article && !isDataLoading && (
                <button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSave}
                  className="flex items-center px-4 py-2 bg-gradient-to-r from-teal-600 to-emerald-500 text-white rounded-md hover:from-teal-700 hover:to-emerald-600 transition-all"
                >
                  <CheckIcon className="h-5 w-5 mr-2" />
                  Save Changes
                </button>
              )}
            </div>
          </div>

          <div className="mt-6">
            {isDataLoading ? (
              <SkeletonLoader />
            ) : !article ? (
              <div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12 text-gray-600 text-lg"
              >
                No market analysis content found.
              </div>
            ) : (
              <div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="space-y-6"
              >
                <div className="border border-gray-200 rounded-md shadow-sm">
                  <ReactQuill
                    value={content}
                    onChange={setContent}
                    className="min-h-[500px] rounded-md"
                    theme="snow"
                  />
                </div>
                <div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="flex flex-col sm:flex-row justify-between text-sm text-gray-600"
                >
                  <p>Created: {new Date(article.createdAt).toLocaleString()}</p>
                  <p>Updated: {new Date(article.updatedAt).toLocaleString()}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketAnalysisManage;
