// import React, { useEffect, useState } from "react";
// import {
//   Input,
//   Typography,
//   Table,
//   Avatar,
//   Rate,
//   Button,
//   message,
//   Popconfirm,
//   Tooltip,
//   Skeleton,
// } from "antd";
// import { SearchOutlined, DeleteOutlined } from "@ant-design/icons";
// import apiRequest from "../../../lib/apiRequest";

// const { Title } = Typography;

// function ReviewManagement() {
//   const [reviews, setReviews] = useState([]);
//   const [pagination, setPagination] = useState({
//     page: 1,
//     limit: 10,
//     total: 0,
//   });
//   const [loading, setLoading] = useState(false);
//   const [search, setSearch] = useState("");

//   const fetchReviews = async (searchQuery = "", page = 1, limit = 10) => {
//     setLoading(true);
//     try {
//       const res = await apiRequest.get(
//         `/user/review?search=${searchQuery}&page=${page}&limit=${limit}`
//       );

//       setReviews(res.data.data || []);
//       if (res.data.pagination) {
//         setPagination({
//           page: res.data.pagination.page,
//           limit: res.data.pagination.limit,
//           total: res.data.pagination.total,
//         });
//       }
//     } catch (err) {
//       console.error(err);
//       message.error("Failed to fetch reviews.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchReviews(search, pagination.page, pagination.limit);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const handleSearch = (value) => {
//     setSearch(value);
//     fetchReviews(value, 1, pagination.limit);
//   };

//   const handleDelete = async (id) => {
//     try {
//       await apiRequest.delete(`/admin/review/${id}`);
//       message.success("Review deleted successfully.");
//       fetchReviews(search, pagination.page, pagination.limit);
//     } catch (err) {
//       console.error(err);
//       message.error(err.response?.data?.error || "Failed to delete review.");
//     }
//   };

//   const handleTableChange = (pagination) => {
//     fetchReviews(search, pagination.current, pagination.pageSize);
//   };

//   const columns = [
//     {
//       title: "Reviewer",
//       dataIndex: "reviewer",
//       key: "reviewer",
//       responsive: ["xs", "sm", "md", "lg", "xl"],
//       ellipsis: true,
//       render: (reviewer) => {
//         const name = reviewer?.username || "Unknown";
//         return (
//           <div className="flex items-center gap-2">
//             <Avatar src={reviewer?.avatar}>{name?.[0]}</Avatar>
//             <Tooltip title={name}>
//               <span className="block w-[100px] truncate">{name}</span>
//             </Tooltip>
//           </div>
//         );
//       },
//     },
//     {
//       title: "Target User",
//       dataIndex: "targetUser",
//       key: "targetUser",
//       responsive: ["xs", "sm", "md", "lg", "xl"],
//       ellipsis: true,
//       render: (targetUser) => {
//         const name = targetUser?.username || "Unknown";
//         return (
//           <div className="flex items-center gap-2">
//             <Avatar src={targetUser?.avatar}>{name?.[0]}</Avatar>
//             <Tooltip title={name}>
//               <span className="block w-[100px] truncate">{name}</span>
//             </Tooltip>
//           </div>
//         );
//       },
//     },
//     {
//       title: "Rating",
//       dataIndex: "rating",
//       key: "rating",
//       responsive: ["xs", "sm", "md", "lg", "xl"],
//       render: (rating) => <Rate disabled allowHalf value={rating} />,
//       width: 120,
//     },
//     {
//       title: "Comment",
//       dataIndex: "comment",
//       key: "comment",
//       responsive: ["xs", "sm", "md", "lg", "xl"],
//       ellipsis: true,
//       render: (comment) => (
//         <Tooltip title={comment}>
//           <span className="block w-[200px] truncate">{comment}</span>
//         </Tooltip>
//       ),
//     },
//     {
//       title: "Date",
//       dataIndex: "createdAt",
//       key: "createdAt",
//       responsive: ["xs", "sm", "md", "lg", "xl"],
//       render: (date) => new Date(date).toLocaleDateString(),
//       width: 120,
//     },
//     {
//       title: "Action",
//       key: "action",
//       fixed: "right",
//       width: 80,
//       render: (_, record) => (
//         <Popconfirm
//           title="Are you sure you want to delete this review?"
//           onConfirm={() => handleDelete(record.id)}
//           okText="Yes"
//           cancelText="No"
//         >
//           <Button type="text" danger icon={<DeleteOutlined />} />
//         </Popconfirm>
//       ),
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       <div className="max-w-7xl mx-auto">
//         {/* Title and Search */}
//         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
//           <Title level={2} className="!mb-2">
//             Review Management
//           </Title>
//           <Input.Search
//             placeholder="Search reviewer..."
//             allowClear
//             enterButton={<SearchOutlined />}
//             onSearch={handleSearch}
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="max-w-xs"
//           />
//         </div>

//         {loading ? (
//           <div className="space-y-2">
//             {Array.from({ length: 5 }).map((_, i) => (
//               <Skeleton
//                 active
//                 title={false}
//                 paragraph={{ rows: 1, width: "100%" }}
//                 key={i}
//               />
//             ))}
//           </div>
//         ) : (
//           <Table
//             columns={columns}
//             dataSource={reviews}
//             rowKey="id"
//             scroll={{ x: "max-content" }}
//             pagination={{
//               current: pagination.page,
//               pageSize: pagination.limit,
//               total: pagination.total,
//               showTotal: (total) => `${total} reviews`,
//             }}
//             onChange={handleTableChange}
//           />
//         )}
//       </div>
//     </div>
//   );
// }

// export default ReviewManagement;
import React, { useEffect, useState } from "react";
import { apiRequest } from "../../../lib/apiRequest";
import { Users, Trash, Eye } from "lucide-react";
import {
  Table,
  Select,
  Pagination,
  Alert,
  Card,
  Space,
  Input,
  Button,
  Modal,
  Rate,
  Popconfirm,
  message,
} from "antd";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

const { Option } = Select;

const ReviewManagement = () => {
  const [reviews, setReviews] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
  });
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [selectedReview, setSelectedReview] = useState(null);

  const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

  const fetchReviews = async (searchQuery = "", page = 1, limit = 10) => {
    setLoading(true);
    try {
      const res = await apiRequest.get(
        `/user/review?search=${searchQuery}&page=${page}&limit=${limit}`
      );
      setReviews(res.data.data || []);
      if (res.data.pagination) {
        setPagination({
          page: res.data.pagination.page,
          limit: res.data.pagination.limit,
          total: res.data.pagination.total,
        });
      }
    } catch (err) {
      console.error(err);
      message.error("Failed to fetch reviews.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews(search, pagination.page, pagination.limit);
  }, []);

  const handleSearch = () => {
    fetchReviews(search, 1, pagination.limit);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleDelete = async (id) => {
    try {
      await apiRequest.delete(`/admin/review/${id}`);
      message.success("Review deleted successfully.");
      fetchReviews(search, pagination.page, pagination.limit);
    } catch (err) {
      console.error(err);
      message.error(err.response?.data?.error || "Failed to delete review.");
    }
  };

  const handleTableChange = (paginationInfo) => {
    fetchReviews(search, paginationInfo.current, paginationInfo.pageSize);
  };

  const handleView = (review) => {
    setSelectedReview(review);
    setViewModalVisible(true);
  };

  const columns = [
    {
      title: "Reviewer",
      dataIndex: "reviewer",
      key: "reviewer",
      render: (reviewer) => {
        const name = reviewer?.username || "Unknown";
        return (
          <div className="flex items-center">
            {reviewer?.avatar ? (
              <img
                src={reviewer.avatar}
                alt={name}
                className="w-8 h-8 rounded-full mr-2"
              />
            ) : (
              <Users size={20} className="text-[#416577]/40 mr-2" />
            )}
            <span className="text-sm font-medium text-[#416577]">{name}</span>
          </div>
        );
      },
    },
    {
      title: "Target User",
      dataIndex: "targetUser",
      key: "targetUser",
      render: (targetUser) => {
        const name = targetUser?.username || "Unknown";
        return (
          <div className="flex items-center">
            {targetUser?.avatar ? (
              <img
                src={targetUser.avatar}
                alt={name}
                className="w-8 h-8 rounded-full mr-2"
              />
            ) : (
              <Users size={20} className="text-[#416577]/40 mr-2" />
            )}
            <span className="text-sm font-medium text-[#416577]">{name}</span>
          </div>
        );
      },
    },
    {
      title: "Rating",
      dataIndex: "rating",
      key: "rating",
      render: (rating) => (
        <Rate disabled allowHalf value={rating} style={{ fontSize: 14 }} />
      ),
      width: 120,
    },
    {
      title: "Comment",
      dataIndex: "comment",
      key: "comment",
      render: (comment) => (
        <span className="text-sm text-[#416577]/60">{comment || "-"}</span>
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
      width: 120,
    },
    {
      title: "Action",
      key: "action",
      fixed: "right",
      width: 120,
      render: (_, record) => (
        <Space>
          <Button
            variant="outlined"
            size="small"
            onClick={() => handleView(record)}
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this review?"
            onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button variant="outlined" danger size="small">
              <Trash className="h-4 w-4" />
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="p-3 space-y-3">
      {/* Filters */}
      <Card className="shadow-sm">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-[#416577] mb-1">
              Search
            </label>
            <Space.Compact style={{ width: "100%" }}>
              <Input
                placeholder="Search by reviewer"
                size="small"
                className="w-full mb-2"
                style={{ borderColor: "#41657733" }}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <Button variant="outlined" size="small" onClick={handleSearch}>
                <MagnifyingGlassIcon className="h-3 w-3 " />
              </Button>
            </Space.Compact>
          </div>
        </div>
      </Card>

      {/* Content Area */}
      {loading ? (
        <Card className="shadow-sm">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1677ff]"></div>
          </div>
        </Card>
      ) : (
        <Card className="shadow-sm">
          <div className="px-3 py-3">
            <h3 className="text-base font-medium text-[#416577]">
              Review Management
            </h3>
          </div>
          <Table
            columns={columns}
            dataSource={reviews}
            rowKey="id"
            pagination={false}
            size="small"
            bordered
            className="border-[#416577]/20"
            headerStyle={{ backgroundColor: "#4165770d" }}
            scroll={{ x: "max-content" }}
          />
        </Card>
      )}

      {/* Pagination */}
      <Card className="shadow-sm">
        <div className="flex justify-between items-center">
          <Space>
            <span className="text-sm text-[#416577]/60">Show</span>
            <Select
              value={pagination.limit}
              onChange={(value) => fetchReviews(search, 1, value)}
              size="small"
              style={{ width: 80 }}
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
            onChange={handleTableChange}
            showSizeChanger={false}
            size="small"
            showTotal={(total, range) =>
              `Page ${range[0]}-${range[1]} of ${total}`
            }
            style={{ color: "#416577" }}
          />
        </div>
      </Card>

      {/* View Review Modal */}
      <Modal
        title="Review Details"
        open={viewModalVisible}
        onCancel={() => setViewModalVisible(false)}
        footer={null}
        destroyOnClose
      >
        {selectedReview && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#416577] mb-1">
                Reviewer
              </label>
              <div className="flex items-center">
                {selectedReview.reviewer?.avatar ? (
                  <img
                    src={selectedReview.reviewer.avatar}
                    alt={selectedReview.reviewer?.username || "Unknown"}
                    className="w-8 h-8 rounded-full mr-2"
                  />
                ) : (
                  <Users size={20} className="text-[#416577]/40 mr-2" />
                )}
                <span className="text-sm text-[#416577]">
                  {selectedReview.reviewer?.username || "Unknown"}
                </span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#416577] mb-1">
                Target User
              </label>
              <div className="flex items-center">
                {selectedReview.targetUser?.avatar ? (
                  <img
                    src={selectedReview.targetUser.avatar}
                    alt={selectedReview.targetUser?.username || "Unknown"}
                    className="w-8 h-8 rounded-full mr-2"
                  />
                ) : (
                  <Users size={20} className="text-[#416577]/40 mr-2" />
                )}
                <span className="text-sm text-[#416577]">
                  {selectedReview.targetUser?.username || "Unknown"}
                </span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#416577] mb-1">
                Rating
              </label>
              <Rate
                disabled
                allowHalf
                value={selectedReview.rating}
                style={{ fontSize: 14 }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#416577] mb-1">
                Comment
              </label>
              <span className="text-sm text-[#416577]/60">
                {selectedReview.comment || "-"}
              </span>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#416577] mb-1">
                Date
              </label>
              <span className="text-sm text-[#416577]/60">
                {new Date(selectedReview.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ReviewManagement;
