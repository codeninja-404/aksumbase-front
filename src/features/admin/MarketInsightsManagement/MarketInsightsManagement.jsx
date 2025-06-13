import { useState, useEffect } from "react";
import { apiRequest } from "../../../lib/apiRequest";
import { toast } from "react-hot-toast";
import Swal from "sweetalert2";
import { LightBulbIcon, CheckIcon } from "@heroicons/react/24/outline";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const MarketInsightsManagement = () => {
  const [insight, setInsight] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [content, setContent] = useState("");

  useEffect(() => {
    const fetchInsight = async () => {
      setIsLoading(true);
      try {
        const res = await apiRequest.get("/market-insights");
        if (res.data.success && res.data.data) {
          const data = res.data.data;
          setInsight({
            id: data.id,
            content: data.content || "",
            createdAt: data.createdAt || new Date().toISOString(),
            updatedAt: data.updatedAt || new Date().toISOString(),
          });
          setContent(data.content || "");
        } else {
          setInsight(null);
          setContent("");
        }
      } catch (error) {
        console.error("Error fetching market insights:", error);
        toast.error("Failed to load market insights content.");
        setInsight(null);
        setContent("");
      } finally {
        setIsLoading(false);
      }
    };

    fetchInsight();
  }, []);

  const handleSave = async () => {
    if (!content.trim()) {
      toast.error("Content is required");
      return;
    }
    if (!insight?.id) {
      toast.error("No market insights content to update");
      return;
    }

    const confirm = await Swal.fire({
      title: "Update market insights?",
      text: "Do you want to save the changes?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, save",
    });

    if (confirm.isConfirmed) {
      try {
        await apiRequest.put("/market-insights", {
          id: insight.id,
          content,
        });
        toast.success("Market insights updated successfully");
        setInsight((prev) => ({
          ...prev,
          content,
          updatedAt: new Date().toISOString(),
        }));
      } catch (error) {
        toast.error("Failed to update market insights");
      }
    }
  };

  const SkeletonBlock = ({ className }) => (
    <div className={`animate-pulse bg-gray-200 rounded-md ${className}`} />
  );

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

  return (
    <div className="p-4 sm:p-6 bg-gray-100 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-md shadow-lg p-4 sm:p-8">
          <div className="sticky top-0 bg-white z-10 pb-4 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <LightBulbIcon className="h-7 w-7 text-teal-600" />
                <h2 className="text-3xl font-semibold text-teal-600">
                  Market Insights Management
                </h2>
              </div>
              {insight && !isLoading && (
                <button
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
            {isLoading ? (
              <SkeletonLoader />
            ) : !insight ? (
              <div className="text-center py-12 text-gray-600 text-lg">
                No market insights content found.
              </div>
            ) : (
              <div className="space-y-6">
                <div className="border border-gray-200 rounded-md shadow-sm">
                  <ReactQuill
                    value={content}
                    onChange={setContent}
                    className="min-h-[500px] rounded-md"
                    theme="snow"
                  />
                </div>
                <div className="flex flex-col sm:flex-row justify-between text-sm text-gray-600">
                  <p>Created: {new Date(insight.createdAt).toLocaleString()}</p>
                  <p>Updated: {new Date(insight.updatedAt).toLocaleString()}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketInsightsManagement;
