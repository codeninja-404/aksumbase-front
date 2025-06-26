import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { Link } from "react-router-dom";
import { apiRequest } from "../../../lib/apiRequest";
import {
  ClipboardList,
  Flag,
  Check,
  Archive,
  Pencil,
  Trash2,
  Plus,
  X,
  AlertCircle,
  AlertTriangle,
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
  Form,
  Input,
  InputNumber,
  notification,
} from "antd";

const { TabPane } = Tabs;
const { Option } = Select;
const { confirm } = Modal;

const Moderation = () => {
  const [activeTab, setActiveTab] = useState("listings");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPosts, setSelectedPosts] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPost, setCurrentPost] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    address: "",
    city: "",
    zip: "",
    state: "",
    type: "buy",
    property: "single",
    bedrooms: 1,
    bathrooms: 1,
    size: 0,
    latitude: "",
    longitude: "",
  });
  const [filters, setFilters] = useState({
    region: "",
    agentId: "",
    postType: "",
    flagged: "",
    status: "all",
  });
  const [reviews, setReviews] = useState([]);
  const [logs, setLogs] = useState([]);
  const [logsLoading, setLogsLoading] = useState(false);
  const [isEditingReview, setIsEditingReview] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [reviewForm, setReviewForm] = useState({ content: "", rating: 1 });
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
    // { id: "reviews", name: "Review Moderation", icon: Star },
    // { id: "logs", name: "Audit Logs", icon: Clock },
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

  useEffect(() => {
    if (showCreateModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [showCreateModal]);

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
      toast.error("Failed to load posts");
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
        toast.error("Failed to load reviews");
      }
      setLoading(false);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      toast.error("Failed to load reviews");
      setLoading(false);
    }
  };

  const fetchLogs = async () => {
    setLogsLoading(true);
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
        toast.error("Failed to load audit logs");
      }
    } catch (err) {
      console.error("Error fetching logs:", err);
      toast.error("Failed to load audit logs");
      setLogs([]);
    } finally {
      setLogsLoading(false);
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
        toast.error("Failed to load flagged items");
      }
      setLoading(false);
    } catch (err) {
      console.error("Error fetching flagged items:", err);
      toast.error("Failed to load flagged items");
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

  const handleUpdatePost = async () => {
    try {
      setLoading(true);
      await apiRequest.put(`/property/${currentPost.id}`, formData);
      setPosts(
        posts.map((post) =>
          post.id === currentPost.id ? { ...post, ...formData } : post
        )
      );
      setIsEditing(false);
      setCurrentPost(null);
      toast.success("Property updated successfully");
      showSuccessNotification("Success", "Property updated successfully");
      fetchPosts();
    } catch (err) {
      console.error("Error updating post:", err);
      toast.error("Failed to update property");
      showErrorNotification("Error", "Failed to update property");
    } finally {
      setLoading(false);
    }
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
          toast.success("Property deleted successfully");
          showSuccessNotification("Deleted", "Property has been deleted");
        } catch (err) {
          console.error("Error deleting post:", err);
          toast.error("Failed to delete property");
          showErrorNotification("Error", "Failed to delete property");
        } finally {
          setLoading(false);
        }
      },
      "danger"
    );
  };

  const handleEdit = (post) => {
    setCurrentPost(post);
    setFormData({
      title: post.title || "",
      price: post.price || "",
      address: post.address || "",
      city: post.city || "",
      zip: post.zip || "",
      state: post.state || "",
      type: post.type || "buy",
      property: post.property || "single",
      bedrooms: post.bedrooms || 1,
      bathrooms: post.bathrooms || 1,
      size: post.size || 0,
      latitude: post.latitude || "",
      longitude: post.longitude || "",
    });
    setIsEditing(true);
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
            toast.success("Property approved successfully");
            showSuccessNotification(
              "Success",
              "Property approved successfully"
            );
          } else {
            throw new Error("Failed to approve property");
          }
        } catch (err) {
          console.error("Error approving post:", err);
          toast.error("Failed to approve property");
          showErrorNotification("Error", "Failed to approve property");
        } finally {
          setLoading(false);
        }
      }
    );
  };

  const handleSuspendPost = async (postId) => {
    showConfirmDialog(
      "Are you sure?",
      "You want to suspend this property?",
      async () => {
        try {
          setLoading(true);
          await apiRequest.put(`/property/${postId}/suspend`);
          setPosts(
            posts.map((post) =>
              post.id === postId ? { ...post, status: "suspended" } : post
            )
          );
          toast.success("Property suspended successfully");
          showSuccessNotification("Success", "Property suspended successfully");
        } catch (err) {
          console.error("Error suspending post:", err);
          toast.error("Failed to suspend property");
          showErrorNotification("Error", "Failed to suspend property");
        } finally {
          setLoading(false);
        }
      }
    );
  };

  const handleArchivePost = async (postId) => {
    showConfirmDialog(
      "Are you sure?",
      "You want to archive this property?",
      async () => {
        try {
          setLoading(true);
          await apiRequest.put(`/property/${postId}/archive`);
          setPosts(
            posts.map((post) =>
              post.id === postId ? { ...post, status: "archived" } : post
            )
          );
          toast.success("Property archived successfully");
          showSuccessNotification("Success", "Property archived successfully");
        } catch (err) {
          console.error("Error archiving post:", err);
          toast.error("Failed to archive property");
          showErrorNotification("Error", "Failed to archive property");
        } finally {
          setLoading(false);
        }
      }
    );
  };

  const handleBulkApprove = async () => {
    if (selectedPosts.length === 0) {
      toast.error("Please select at least one property");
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
            toast.success("Selected properties approved successfully");
            showSuccessNotification(
              "Success",
              "Selected properties approved successfully"
            );
          } else {
            throw new Error("Failed to approve selected properties");
          }
        } catch (err) {
          console.error("Error approving posts:", err);
          toast.error("Failed to approve selected properties");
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

  const handleBulkSuspend = async () => {
    showConfirmDialog(
      "Are you sure?",
      "You want to suspend these properties?",
      async () => {
        try {
          setLoading(true);
          await Promise.all(
            selectedPosts.map((postId) =>
              apiRequest.put(`/property/${postId}/suspend`)
            )
          );
          setPosts(
            posts.map((post) =>
              selectedPosts.includes(post.id)
                ? { ...post, status: "suspended" }
                : post
            )
          );
          setSelectedPosts([]);
          toast.success("Selected properties suspended");
          showSuccessNotification(
            "Success",
            "Selected properties suspended successfully"
          );
        } catch (err) {
          console.error("Error suspending posts:", err);
          toast.error("Failed to suspend selected properties");
          showErrorNotification(
            "Error",
            "Failed to suspend selected properties"
          );
        } finally {
          setLoading(false);
        }
      }
    );
  };

  const handleBulkArchive = async () => {
    showConfirmDialog(
      "Are you sure?",
      "You want to archive these properties?",
      async () => {
        try {
          setLoading(true);
          await Promise.all(
            selectedPosts.map((postId) =>
              apiRequest.put(`/property/${postId}/archive`)
            )
          );
          setPosts(
            posts.map((post) =>
              selectedPosts.includes(post.id)
                ? { ...post, status: "archived" }
                : post
            )
          );
          setSelectedPosts([]);
          toast.success("Selected properties archived");
          showSuccessNotification(
            "Success",
            "Selected properties archived successfully"
          );
        } catch (err) {
          console.error("Error archiving posts:", err);
          toast.error("Failed to archive selected properties");
          showErrorNotification(
            "Error",
            "Failed to archive selected properties"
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
          toast.success("Selected properties deleted");
          showSuccessNotification(
            "Success",
            "Selected properties deleted successfully"
          );
        } catch (err) {
          console.error("Error deleting posts:", err);
          toast.error("Failed to delete selected properties");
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

  const handleFlagPost = async (id) => {
    showConfirmDialog(
      "Are you sure?",
      "You want to flag this property?",
      async () => {
        Modal.confirm({
          title: "Flag Property",
          content: (
            <Input.TextArea
              placeholder="Enter flag reason..."
              id="flag-reason-input"
              rows={3}
            />
          ),
          onOk: async () => {
            const reason = document.getElementById("flag-reason-input")?.value;
            if (!reason) {
              showWarningNotification("Warning", "Please enter a flag reason");
              return;
            }
            try {
              await apiRequest.put(`/posts/${id}/flag`, { flagReason: reason });
              showSuccessNotification(
                "Success",
                "Property flagged successfully"
              );
              fetchFlaggedItems();
            } catch (err) {
              console.error("Error flagging post:", err);
              showErrorNotification("Error", "Failed to flag property");
            }
          },
        });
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
          await apiRequest.put(`/posts/${id}/report`, {
            userId: currentUser.id,
            reportReason: reason,
          });
          toast.success("Property reported successfully");
          showSuccessNotification("Success", "Property reported successfully");
          fetchFlaggedItems();
        } catch (err) {
          console.error("Error reporting post:", err);
          toast.error("Failed to report property");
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
          toast.error("Failed to approve flagged item");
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
          toast.error("Failed to approve review");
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
          toast.error("Failed to delete review");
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
      render: (_, record) => (
        <Space size="small" className="flex flex-wrap gap-2">
          <Button
            type="text"
            icon={<Check size={16} className="text-[#4C924D]" />}
            onClick={() => handleApprovePost(record.id)}
            title="Approve"
            className="hover:text-[#4C924D]/80"
          />
          <Button
            type="text"
            icon={<X size={16} className="text-[#E91D24]" />}
            onClick={() => handleSuspendPost(record.id)}
            title="Suspend"
            className="hover:text-[#E91D24]/80"
          />
          <Button
            type="text"
            icon={<Archive size={16} className="text-[#416577]" />}
            onClick={() => handleArchivePost(record.id)}
            title="Archive"
            className="hover:text-[#416577]/80"
          />
          <Button
            type="text"
            icon={<Pencil size={16} className="text-[#E1C521]" />}
            onClick={() => handleEdit(record)}
            title="Edit"
            className="hover:text-[#E1C521]/80"
          />
          <Button
            type="text"
            icon={<Trash2 size={16} className="text-[#E91D24]" />}
            onClick={() => handleDeletePost(record.id)}
            title="Delete"
            className="hover:text-[#E91D24]/80"
          />
          <Button
            type="text"
            icon={<AlertCircle size={16} className="text-blue-500" />}
            onClick={() => handleFlagPost(record.id)}
            title="Flag (System)"
            className="hover:text-blue-700"
          />
          <Button
            type="text"
            icon={<Flag size={16} className="text-red-600" />}
            onClick={() => handleReportPost(record.id)}
            title="Report"
            className="hover:text-red-800"
          />
        </Space>
      ),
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

  const reviewsColumns = [
    {
      title: "Reviewer",
      key: "reviewer",
      render: (_, record) => (
        <div className="flex items-center">
          {record.user?.avatar && (
            <img
              src={record.user.avatar || "/placeholder.svg"}
              alt=""
              className="h-8 w-8 rounded-full mr-2"
            />
          )}
          <span className="text-sm truncate">
            {record.user?.username || "Unknown"}
          </span>
        </div>
      ),
    },
    {
      title: "Property",
      key: "property",
      render: (_, record) => (
        <span className="text-sm truncate">
          {record.post?.title || "Deleted Property"}
        </span>
      ),
    },
    {
      title: "Rating",
      dataIndex: "rating",
      key: "rating",
      render: (rating) => (
        <span className="inline-block bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs">
          {rating || "N/A"} ★
        </span>
      ),
    },
    {
      title: "Content",
      dataIndex: "comment",
      key: "comment",
      render: (comment) => (
        <span className="text-sm text-[#416577]/60 truncate">
          {comment || "No comment"}
        </span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <span
          className={`inline-block px-2 py-1 rounded-full text-xs ${
            status === "approved"
              ? "bg-green-100 text-green-800"
              : status === "rejected"
              ? "bg-red-100 text-red-800"
              : "bg-yellow-100 text-yellow-800"
          }`}
        >
          {status || "Pending"}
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
      render: (_, record) => (
        <Space size="small" className="flex flex-wrap gap-2">
          {record.status === "pending" && (
            <Button
              type="text"
              icon={<Check size={16} className="text-green-600" />}
              onClick={() => handleApproveReview(record.id)}
              title="Approve"
              className="hover:text-green-800"
            />
          )}
          <Button
            type="text"
            icon={<Pencil size={16} className="text-blue-600" />}
            onClick={() => handleEditReview(record)}
            title="Edit"
            className="hover:text-blue-800"
          />
          <Button
            type="text"
            icon={<Trash2 size={16} className="text-red-600" />}
            onClick={() => handleDeleteReview(record.id)}
            title="Delete"
            className="hover:text-red-800"
          />
        </Space>
      ),
    },
  ];

  const logsColumns = [
    {
      title: "Time",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => (
        <span className="text-sm text-[#416577]/60">
          {date ? new Date(date).toLocaleString() : ""}
        </span>
      ),
    },
    {
      title: "User",
      key: "user",
      render: (_, record) => (
        <span className="text-sm text-red-500 truncate">
          {record.user?.username ||
            record.user?.email ||
            record.userId ||
            "System"}
        </span>
      ),
    },
    {
      title: "Action",
      dataIndex: "action",
      key: "action",
      render: (action) => <span className="text-sm truncate">{action}</span>,
    },
    {
      title: "Reason",
      dataIndex: "reason",
      key: "reason",
      render: (reason) => (
        <span className="text-sm text-[#416577]/60 truncate">
          {reason || "-"}
        </span>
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
          <Link to="/list-property">
            <Button
              size="small"
              style={{ backgroundColor: "#4C924D", color: "white" }}
              icon={<Plus size={16} className="mr-1" />}
              onClick={() => setShowCreateModal(true)}
            >
              Add New Property
            </Button>
          </Link>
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

      {activeTab === "reviews" && (
        <Card className="shadow-sm">
          <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
            <h3 className="text-base font-medium text-[#416577]">
              Review Moderation
            </h3>
            <Space size="small" wrap>
              <Select
                value={reviewFilters.status}
                onChange={(value) =>
                  setReviewFilters((prev) => ({ ...prev, status: value }))
                }
                size="small"
                style={{ width: 120 }}
                className="w-full sm:w-auto"
              >
                <Option value="all">All Status</Option>
                <Option value="pending">Pending</Option>
                <Option value="approved">Approved</Option>
                <Option value="rejected">Rejected</Option>
              </Select>
              <Select
                value={reviewFilters.reported}
                onChange={(value) =>
                  setReviewFilters((prev) => ({ ...prev, reported: value }))
                }
                size="small"
                style={{ width: 120 }}
                className="w-full sm:w-auto"
              >
                <Option value="all">All Reviews</Option>
                <Option value="reported">Reported</Option>
              </Select>
            </Space>
          </div>
          <div className="overflow-x-auto">
            <Table
              columns={reviewsColumns}
              dataSource={reviews}
              rowKey="id"
              pagination={false}
              size="small"
              bordered
              className="border-[#416577]/20 min-w-[800px]"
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

      <Modal
        title="Add New Property"
        open={showCreateModal}
        onCancel={() => setShowCreateModal(false)}
        footer={null}
        width="100%"
        style={{ maxWidth: "1200px", top: 20 }}
        className="max-w-[90vw] sm:max-w-[80vw] lg:max-w-[1200px]"
        bodyStyle={{ maxHeight: "70vh", overflowY: "auto" }}
      >
        <div className="px-4 py-4">
          <div className="text-[#416577]">New Post Form Placeholder</div>
        </div>
      </Modal>

      <Modal
        title="Edit Property"
        open={isEditing}
        onCancel={() => {
          setIsEditing(false);
          setCurrentPost(null);
        }}
        footer={null}
        width="100%"
        style={{ maxWidth: "800px", top: 20 }}
        className="max-w-[90vw] sm:max-w-[80vw] lg:max-w-[800px]"
        bodyStyle={{ maxHeight: "70vh", overflowY: "auto" }}
      >
        <Form onFinish={handleUpdatePost} layout="vertical">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Form.Item
              label="Title"
              name="title"
              initialValue={formData.title}
              rules={[{ required: true }]}
            >
              <Input
                size="small"
                onChange={(e) => handleInputChange("title", e.target.value)}
                style={{ borderColor: "#41657733" }}
              />
            </Form.Item>
            <Form.Item
              label="Price"
              name="price"
              initialValue={formData.price}
              rules={[{ required: true }]}
            >
              <InputNumber
                size="small"
                min={0}
                onChange={(value) => handleInputChange("price", value)}
                style={{ width: "100%", borderColor: "#41657733" }}
              />
            </Form.Item>
            <Form.Item
              label="Address"
              name="address"
              initialValue={formData.address}
              rules={[{ required: true }]}
            >
              <Input
                size="small"
                onChange={(e) => handleInputChange("address", e.target.value)}
                style={{ borderColor: "#41657733" }}
              />
            </Form.Item>
            <Form.Item
              label="City"
              name="city"
              initialValue={formData.city}
              rules={[{ required: true }]}
            >
              <Input
                size="small"
                onChange={(e) => handleInputChange("city", e.target.value)}
                style={{ borderColor: "#41657733" }}
              />
            </Form.Item>
            <Form.Item
              label="Zip"
              name="zip"
              initialValue={formData.zip}
              rules={[{ required: true }]}
            >
              <InputNumber
                size="small"
                min={0}
                onChange={(value) => handleInputChange("zip", value)}
                style={{ width: "100%", borderColor: "#41657733" }}
              />
            </Form.Item>
            <Form.Item
              label="State"
              name="state"
              initialValue={formData.state}
              rules={[{ required: true }]}
            >
              <InputNumber
                size="small"
                min={0}
                onChange={(value) => handleInputChange("state", value)}
                style={{ width: "100%", borderColor: "#41657733" }}
              />
            </Form.Item>
            <Form.Item
              label="Type"
              name="type"
              initialValue={formData.type}
              rules={[{ required: true }]}
            >
              <Select
                size="small"
                onChange={(value) => handleInputChange("type", value)}
                style={{ borderColor: "#41657733" }}
              >
                <Option value="buy">Buy</Option>
                <Option value="rent">Rent</Option>
              </Select>
            </Form.Item>
            <Form.Item
              label="Property Type"
              name="property"
              initialValue={formData.property}
              rules={[{ required: true }]}
            >
              <Select
                size="small"
                onChange={(value) => handleInputChange("property", value)}
                style={{ borderColor: "#41657733" }}
              >
                <Option value="single">Single Family</Option>
                <Option value="apartment">Apartment</Option>
                <Option value="condo">Condo</Option>
              </Select>
            </Form.Item>
            <Form.Item
              label="Bedrooms"
              name="bedrooms"
              initialValue={formData.bedrooms}
              rules={[{ required: true }]}
            >
              <InputNumber
                size="small"
                min={1}
                onChange={(value) => handleInputChange("bedrooms", value)}
                style={{ width: "100%", borderColor: "#41657733" }}
              />
            </Form.Item>
            <Form.Item
              label="Bathrooms"
              name="bathrooms"
              initialValue={formData.bathrooms}
              rules={[{ required: true }]}
            >
              <InputNumber
                size="small"
                min={1}
                onChange={(value) => handleInputChange("bathrooms", value)}
                style={{ width: "100%", borderColor: "#41657733" }}
              />
            </Form.Item>
            <Form.Item
              label="Size (sqft)"
              name="size"
              initialValue={formData.size}
              rules={[{ required: true }]}
            >
              <InputNumber
                size="small"
                min={0}
                onChange={(value) => handleInputChange("size", value)}
                style={{ width: "100%", borderColor: "#41657733" }}
              />
            </Form.Item>
            <Form.Item
              label="Latitude"
              name="latitude"
              initialValue={formData.latitude}
              rules={[{ required: true }]}
            >
              <Input
                size="small"
                onChange={(e) => handleInputChange("latitude", e.target.value)}
                style={{ borderColor: "#41657733" }}
              />
            </Form.Item>
            <Form.Item
              label="Longitude"
              name="longitude"
              initialValue={formData.longitude}
              rules={[{ required: true }]}
            >
              <Input
                size="small"
                onChange={(e) => handleInputChange("longitude", e.target.value)}
                style={{ borderColor: "#41657733" }}
              />
            </Form.Item>
          </div>
          <div className="flex justify-end space-x-3 mt-4">
            <Button
              size="small"
              onClick={() => {
                setIsEditing(false);
                setCurrentPost(null);
              }}
            >
              Cancel
            </Button>
            <Button
              size="small"
              type="primary"
              htmlType="submit"
              loading={loading}
              style={{ backgroundColor: "#4C924D" }}
            >
              {loading ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </Form>
      </Modal>

      <Modal
        title="Edit Review"
        open={isEditingReview}
        onCancel={() => {
          setIsEditingReview(false);
          setEditingReview(null);
        }}
        footer={null}
        width="100%"
        style={{ maxWidth: "500px", top: 20 }}
        className="max-w-[90vw] sm:max-w-[500px]"
        bodyStyle={{ maxHeight: "70vh", overflowY: "auto" }}
      >
        <Form
          onFinish={async () => {
            try {
              await apiRequest.put(
                `/reviews/${editingReview.id}/edit`,
                reviewForm
              );
              setIsEditingReview(false);
              setEditingReview(null);
              fetchReviews();
              showSuccessNotification("Success", "Review updated successfully");
            } catch (err) {
              console.error("Error updating review:", err);
              showErrorNotification("Error", "Failed to update review");
            }
          }}
          layout="vertical"
        >
          <Form.Item
            label="Content"
            name="content"
            initialValue={reviewForm.content}
            rules={[{ required: true }]}
          >
            <Input.TextArea
              size="small"
              onChange={(e) =>
                setReviewForm((prev) => ({ ...prev, content: e.target.value }))
              }
              style={{ borderColor: "#41657733" }}
            />
          </Form.Item>
          <Form.Item
            label="Rating"
            name="rating"
            initialValue={reviewForm.rating}
            rules={[{ required: true }]}
          >
            <InputNumber
              size="small"
              min={1}
              max={5}
              onChange={(value) =>
                setReviewForm((prev) => ({ ...prev, rating: Number(value) }))
              }
              style={{ width: "100%", borderColor: "#41657733" }}
            />
          </Form.Item>
          <div className="flex justify-end space-x-2">
            <Button size="small" onClick={() => setIsEditingReview(false)}>
              Cancel
            </Button>
            <Button
              size="small"
              type="primary"
              htmlType="submit"
              style={{ backgroundColor: "#4C924D" }}
            >
              Save
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default Moderation;
