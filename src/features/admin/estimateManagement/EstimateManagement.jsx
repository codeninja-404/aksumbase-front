import React from "react";
import { Table, Button, Popconfirm, message, Typography, Skeleton } from "antd";
import { DeleteOutlined, MailOutlined } from "@ant-design/icons";

import useGetEstimate from "../../../shared/hooks/useGetEstimate";
import apiRequest from "../../../lib/apiRequest";

const { Title } = Typography;

function EstimateManagement() {
  const { estimates, isLoading, pagination, fetchEstimates } = useGetEstimate();

  const handleDelete = async (id) => {
    try {
      const res = await apiRequest.delete(`/admin/get-estimate/${id}`);
      if (res.data.success) {
        message.success(res.data.message || "Estimate deleted successfully");

        // Refetch current page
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
        <span>
          <MailOutlined style={{ marginRight: 8 }} />
          {text}
        </span>
      ),
    },
    {
      title: "Created At",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (text) => {
        const date = new Date(text);
        return date.toLocaleString();
      },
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
          <Button type="primary" danger icon={<DeleteOutlined />}>
            Delete
          </Button>
        </Popconfirm>
      ),
    },
  ];

  return (
    <div className="p-4">
      <Title level={3} style={{ marginBottom: 20 }}>
        Estimate Requests
      </Title>

      {isLoading ? (
        <Skeleton active paragraph={{ rows: 5 }} />
      ) : (
        <Table
          columns={columns}
          dataSource={estimates}
          rowKey={(record) => record.id}
          loading={isLoading}
          bordered
          pagination={{
            current: pagination.current,
            pageSize: pagination.pageSize,
            total: pagination.total,
          }}
          onChange={handleTableChange}
          scroll={{ x: true }}
        />
      )}
    </div>
  );
}

export default EstimateManagement;
