import { useState, useEffect } from "react";
import { Button, Card, message } from "antd";
import { apiRequest } from "../../../lib/apiRequest";
import { toast } from "react-hot-toast";
import Swal from "sweetalert2";
import { DocumentTextIcon, CheckIcon } from "@heroicons/react/24/outline";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const PressManagement = () => {
  const [article, setArticle] = useState(null);
  const [isDataLoading, setIsDataLoading] = useState(true);
  const [content, setContent] = useState("");

  // Fetch article
  useEffect(() => {
    const fetchData = async () => {
      setIsDataLoading(true);
      try {
        const [pressResponse] = await Promise.all([apiRequest.get("/press")]);

        if (pressResponse.data.success && pressResponse.data.data) {
          const articleData = pressResponse.data.data;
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
      message.error("Content is required");
      return;
    }
    if (!article?.id) {
      message.error("No article to update");
      return;
    }
    const confirm = await Swal.fire({
      title: "Update press content?",
      text: "Are you sure you want to save these changes?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, save",
      confirmButtonColor: "#1677ff",
      cancelButtonColor: "#d9d9d9",
    });
    if (confirm.isConfirmed) {
      try {
        await apiRequest.put("/press", {
          id: article.id,
          content: content,
        });
        message.success("Content updated");
        setArticle((prev) => ({
          ...prev,
          content,
          updatedAt: new Date().toISOString(),
        }));
      } catch (error) {
        message.error("Failed to update content");
      }
    }
  };

  return (
    <div className="p-3 space-y-3">
      <Card bordered={false} className="shadow-sm">
        <div className="sticky top-0 bg-white z-10 pb-4 border-b border-[#416577]/20">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <DocumentTextIcon className="h-7 w-7 text-[#416577]" />
              <h2 className="text-2xl font-medium text-[#416577]">
                Press & Media Management
              </h2>
            </div>
            {article && !isDataLoading && (
              <Button
                type="primary"
                onClick={handleSave}
                style={{ backgroundColor: "#1677ff", borderColor: "#1677ff" }}
                className="hover:bg-[#1677ff]/90"
              >
                <CheckIcon className="h-5 w-5 mr-1" />
                Save Changes
              </Button>
            )}
          </div>
        </div>
        <div className="mt-6 space-y-6">
          {isDataLoading ? (
            <Card className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1677ff]"></div>
            </Card>
          ) : !article ? (
            <div className="text-center py-12 text-[#416577]/60 text-lg">
              No press content found.
            </div>
          ) : (
            <div className="space-y-6">
              <div className="border border-[#416577]/20 rounded-md shadow-sm">
                <ReactQuill
                  value={content}
                  onChange={setContent}
                  className="min-h-[500px] rounded-md"
                  theme="snow"
                />
              </div>
              <div className="flex flex-col sm:flex-row justify-between text-sm text-[#416577]/60">
                <p>Created: {new Date(article.createdAt).toLocaleString()}</p>
                <p>Updated: {new Date(article.updatedAt).toLocaleString()}</p>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default PressManagement;
