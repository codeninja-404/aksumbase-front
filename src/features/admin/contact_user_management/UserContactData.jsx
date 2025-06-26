import React from "react";
import { Table, Button, Popconfirm, message, Typography, Skeleton } from "antd";
import {
  DeleteOutlined,
  MailOutlined,
  UserOutlined,
  CommentOutlined,
} from "@ant-design/icons";

import useGetContactUsers from "../../../shared/hooks/useGetContactUsers";
import apiRequest from "../../../lib/apiRequest";

const { Title } = Typography;

function UserContactData() {
  const { contacts, isLoading, pagination, fetchContacts } =
    useGetContactUsers();

  const handleDelete = async (id) => {
    try {
      const res = await apiRequest.delete(`/admin/contact-user/${id}`);
      if (res.data.success) {
        message.success(res.data.message || "Contact deleted successfully");

        // Refetch current page after delete
        fetchContacts(pagination.current, pagination.pageSize);
      }
    } catch (err) {
      console.error(err);
      message.error("Failed to delete contact");
    }
  };

  const handleTableChange = (paginationInfo) => {
    fetchContacts(paginationInfo.current, paginationInfo.pageSize);
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      render: (text) => (
        <span>
          <UserOutlined style={{ marginRight: 8 }} />
          {text}
        </span>
      ),
    },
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
      title: "Subject",
      dataIndex: "subject",
      key: "subject",
    },
    {
      title: "Message",
      dataIndex: "message",
      key: "message",
      render: (text) => (
        <span
          style={{
            display: "block",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
            maxWidth: 300,
          }}
          title={text}
        >
          <CommentOutlined style={{ marginRight: 8 }} />
          {text.length > 100 ? `${text.slice(0, 100)}...` : text}
        </span>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Popconfirm
          title="Are you sure to delete this contact?"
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
        Contacted Users
      </Title>

      {isLoading ? (
        <Skeleton active paragraph={{ rows: 5 }} />
      ) : (
        <Table
          columns={columns}
          dataSource={contacts}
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

export default UserContactData;
