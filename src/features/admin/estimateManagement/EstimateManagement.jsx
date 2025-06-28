import React from "react";
import {
  Table,
  Button,
  Popconfirm,
  message,
  Card,
  Space,
  Select,
  Pagination,
} from "antd";
import { Mail, Trash } from "lucide-react";
import useGetEstimate from "../../../shared/hooks/useGetEstimate";
import apiRequest from "../../../lib/apiRequest";

const { Option } = Select;

function EstimateManagement() {
  const { estimates, isLoading, pagination, fetchEstimates } = useGetEstimate();

  const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

  const handleDelete = async (id) => {
    try {
      const res = await apiRequest.delete(`/admin/get-estimate/${id}`);
      if (res.data.success) {
        message.success(res.data.message || "Estimate deleted successfully");
        fetchEstimates(pagination.current, pagination.pageSize);
      }
    } catch (err) {
      console.error(err);
      message.error("Failed to delete estimate");
    }
  };

  const handleTableChange = (paginationInfo) => {
    fetchEstimates(paginationInfo.current, paginationInfo.pageSize);
  };

  const columns = [
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      render: (text) => (
        <span className="flex items-center">
          <Mail size={16} className="text-[#416577]/40 mr-2" />
          <span className="text-sm text-[#416577]/60">{text}</span>
        </span>
      ),
    },
    {
      title: "Created At",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (text) => (
        <span className="text-sm text-[#416577]/60">
          {new Date(text).toLocaleString()}
        </span>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Popconfirm
          title="Are you sure to delete this estimate?"
          onConfirm={() => handleDelete(record.id)}
          okText="Yes"
          cancelText="No"
        >
          <Button type="primary" danger size="small">
            <Trash className="h-4 w-4" />
          </Button>
        </Popconfirm>
      ),
    },
  ];

  return (
    <div className="p-3 space-y-3">
      {/* Header */}
      <Card className="shadow-sm">
        <div className="px-3 py-3">
          <h3 className="text-base font-medium text-[#416577]">
            Estimate Requests
          </h3>
        </div>
      </Card>

      {/* Content Area */}
      {isLoading ? (
        <Card className="shadow-sm">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4C924D]"></div>
          </div>
        </Card>
      ) : (
        <Card className="shadow-sm">
          <Table
            columns={columns}
            dataSource={estimates}
            rowKey={(record) => record.id}
            pagination={false}
            size="small"
            bordered
            className="border-[#416577]/20"
            headerStyle={{ backgroundColor: "#4165770d" }}
            scroll={{ x: true }}
          />
        </Card>
      )}

      {/* Pagination */}
      <Card className="shadow-sm">
        <div className="flex justify-between items-center">
          <Space>
            <span className="text-sm text-[#416577]/60">Show</span>
            <Select
              value={pagination.pageSize}
              onChange={(value) => fetchEstimates(1, value)}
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
            current={pagination.current}
            pageSize={pagination.pageSize}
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
    </div>
  );
}

export default EstimateManagement;
