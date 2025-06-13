import { useState, useEffect } from "react";
import { apiRequest } from "../../../lib/apiRequest";
import { toast } from "react-hot-toast";
import Swal from "sweetalert2";
import { LightBulbIcon, CheckIcon } from "@heroicons/react/24/outline";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const SellTipsManagement = () => {
  const [tips, setTips] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [content, setContent] = useState("");

  useEffect(() => {
    const fetchTips = async () => {
      setIsLoading(true);
      try {
        const res = await apiRequest.get("/selling-tips");
        if (res.data.success && res.data.data) {
          const data = res.data.data;
          setTips({
            id: data.id,
            content: data.content || "",
            createdAt: data.createdAt || new Date().toISOString(),
            updatedAt: data.updatedAt || new Date().toISOString(),
          });
          setContent(data.content || "");
        } else {
          setTips(null);
          setContent("");
        }
      } catch (error) {
        console.error("Error fetching sell tips:", error);
        toast.error("Failed to load sell tips content.");
        setTips(null);
        setContent("");
      } finally {
        setIsLoading(false);
      }
    };

    fetchTips();
  }, []);

  const handleSave = async () => {
    if (!content.trim()) {
      toast.error("Content is required");
      return;
    }
    if (!tips?.id) {
      toast.error("No sell tips content to update");
      return;
    }

    const confirm = await Swal.fire({
      title: "Update selling tips?",
      text: "Do you want to save the changes?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, save",
    });

    if (confirm.isConfirmed) {
      try {
        await apiRequest.put("/selling-tips", {
          id: tips.id,
          content,
        });
        toast.success("Sell tips updated successfully");
        setTips((prev) => ({
          ...prev,
          content,
          updatedAt: new Date().toISOString(),
        }));
      } catch (error) {
        toast.error("Failed to update sell tips");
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
                <LightBulbIcon className="h-7 w-7  text-teal-600" />
                <h2 className="text-3xl font-semibold text-teal-600">
                  Selling Tips Management
                </h2>
              </div>
              {tips && !isLoading && (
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
            ) : !tips ? (
              <div className="text-center py-12 text-gray-600 text-lg">
                No selling tips content found.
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
                  <p>Created: {new Date(tips.createdAt).toLocaleString()}</p>
                  <p>Updated: {new Date(tips.updatedAt).toLocaleString()}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellTipsManagement;
