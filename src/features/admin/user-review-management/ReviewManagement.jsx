import React, { useEffect, useState } from "react";
import {
  Input,
  Typography,
  Table,
  Avatar,
  Rate,
  Button,
  message,
  Popconfirm,
  Tooltip,
  Skeleton,
} from "antd";
import { SearchOutlined, DeleteOutlined } from "@ant-design/icons";
import apiRequest from "../../../lib/apiRequest";

const { Title } = Typography;

function ReviewManagement() {
  const [reviews, setReviews] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
  });
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (value) => {
    setSearch(value);
    fetchReviews(value, 1, pagination.limit);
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

  const handleTableChange = (pagination) => {
    fetchReviews(search, pagination.current, pagination.pageSize);
  };

  const columns = [
    {
      title: "Reviewer",
      dataIndex: "reviewer",
      key: "reviewer",
      responsive: ["xs", "sm", "md", "lg", "xl"],
      ellipsis: true,
      render: (reviewer) => {
        const name = reviewer?.username || "Unknown";
        return (
          <div className="flex items-center gap-2">
            <Avatar src={reviewer?.avatar}>{name?.[0]}</Avatar>
            <Tooltip title={name}>
              <span className="block w-[100px] truncate">{name}</span>
            </Tooltip>
          </div>
        );
      },
    },
    {
      title: "Target User",
      dataIndex: "targetUser",
      key: "targetUser",
      responsive: ["xs", "sm", "md", "lg", "xl"],
      ellipsis: true,
      render: (targetUser) => {
        const name = targetUser?.username || "Unknown";
        return (
          <div className="flex items-center gap-2">
            <Avatar src={targetUser?.avatar}>{name?.[0]}</Avatar>
            <Tooltip title={name}>
              <span className="block w-[100px] truncate">{name}</span>
            </Tooltip>
          </div>
        );
      },
    },
    {
      title: "Rating",
      dataIndex: "rating",
      key: "rating",
      responsive: ["xs", "sm", "md", "lg", "xl"],
      render: (rating) => <Rate disabled allowHalf value={rating} />,
      width: 120,
    },
    {
      title: "Comment",
      dataIndex: "comment",
      key: "comment",
      responsive: ["xs", "sm", "md", "lg", "xl"],
      ellipsis: true,
      render: (comment) => (
        <Tooltip title={comment}>
          <span className="block w-[200px] truncate">{comment}</span>
        </Tooltip>
      ),
    },
    {
      title: "Date",
      dataIndex: "createdAt",
      key: "createdAt",
      responsive: ["xs", "sm", "md", "lg", "xl"],
      render: (date) => new Date(date).toLocaleDateString(),
      width: 120,
    },
    {
      title: "Action",
      key: "action",
      fixed: "right",
      width: 80,
      render: (_, record) => (
        <Popconfirm
          title="Are you sure you want to delete this review?"
          onConfirm={() => handleDelete(record.id)}
          okText="Yes"
          cancelText="No"
        >
          <Button type="text" danger icon={<DeleteOutlined />} />
        </Popconfirm>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Title and Search */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <Title level={2} className="!mb-2">
            Review Management
          </Title>
          <Input.Search
            placeholder="Search reviewer..."
            allowClear
            enterButton={<SearchOutlined />}
            onSearch={handleSearch}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-xs"
          />
        </div>

        {loading ? (
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton
                active
                title={false}
                paragraph={{ rows: 1, width: "100%" }}
                key={i}
              />
            ))}
          </div>
        ) : (
          <Table
            columns={columns}
            dataSource={reviews}
            rowKey="id"
            scroll={{ x: "max-content" }}
            pagination={{
              current: pagination.page,
              pageSize: pagination.limit,
              total: pagination.total,
              showTotal: (total) => `${total} reviews`,
            }}
            onChange={handleTableChange}
          />
        )}
      </div>
    </div>
  );
}

export default ReviewManagement;
