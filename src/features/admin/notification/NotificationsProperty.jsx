import React from "react";
import { Card, Table, Space } from "antd";
import usePropertyNotifications from "./usePropertyNotifications";
import apiRequest from "../../../lib/apiRequest";

function NotificationsProperty() {
  const { notifications, loading, pagination, fetchNotifications } =
    usePropertyNotifications(1, 3);

  const markAsRead = async (id) => {
    try {
      await apiRequest.put(
        "/admin/property-is-read-notifications/update-read",
        { ids: [id] }
      );
      fetchNotifications(pagination.page, pagination.limit); // refresh table
    } catch (error) {
      console.error("Failed to mark as read:", error);
    }
  };

  const columns = [
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      render: (text) => (
        <span className="text-sm font-medium text-[#416577]">{text}</span>
      ),
    },
    {
      title: "City",
      dataIndex: "city",
      key: "city",
      render: (text) => (
        <span className="text-sm text-[#416577]/60">{text}</span>
      ),
    },
    {
      title: "Country",
      dataIndex: "country",
      key: "country",
      render: (text) => (
        <span className="text-sm text-[#416577]/60">{text}</span>
      ),
    },
    {
      title: "Date",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (text) => (
        <span className="text-sm text-[#416577]/60">
          {new Date(text).toLocaleDateString()}
        </span>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <button
            className="px-2 py-1 bg-blue-500 text-white rounded text-xs"
            onClick={() => markAsRead(record.id)}
          >
            Mark as Read
          </button>
        </Space>
      ),
    },
  ];

  return (
    <div className="p-3 space-y-3">
      <Card className="shadow-sm">
        <div className="px-3 py-3">
          <h3 className="text-base font-medium text-[#416577]">
            Unread Property Notifications
          </h3>
        </div>
      </Card>

      <Card className="shadow-sm">
        <Table
          columns={columns}
          dataSource={notifications}
          rowKey="id"
          pagination={{
            current: pagination.page,
            pageSize: pagination.limit,
            total: pagination.total,
            onChange: (page, pageSize) => fetchNotifications(page, pageSize),
          }}
          loading={loading}
          size="small"
          bordered
          className="border-[#416577]/20"
          scroll={{ x: "max-content" }}
        />
      </Card>
    </div>
  );
}

export default NotificationsProperty;
