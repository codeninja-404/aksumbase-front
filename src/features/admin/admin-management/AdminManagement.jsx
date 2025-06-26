import React, { useState } from "react";
import {
  Table,
  Input,
  Button,
  Space,
  Typography,
  Popconfirm,
  message,
  Skeleton,
  Tag,
} from "antd";
import { DeleteOutlined, SearchOutlined } from "@ant-design/icons";
import useGetAdminData from "../../../shared/hooks/useGetAdminData";
import apiRequest from "../../../lib/apiRequest";
import { Modal, Form } from "antd";
import { PlusOutlined } from "@ant-design/icons";

const { Title } = Typography;

function AdminManagement() {
  const { admins, isLoading, pagination, filters, setFilters, fetchAdmins } =
    useGetAdminData();
  const [loading, setLoading] = useState(false);

  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [form] = Form.useForm();

  const handleDelete = async (id) => {
    try {
      const res = await apiRequest.delete(`/admin/all-admin/${id}`);
      if (res.data.success) {
        message.success("Admin deleted successfully");
        fetchAdmins(pagination.current, pagination.pageSize, filters);
      }
    } catch (err) {
      console.error(err);
      message.error("Failed to delete admin");
    }
  };

  const handleSearch = () => {
    fetchAdmins(1, pagination.pageSize, filters);
  };

  const handleTableChange = (paginationInfo) => {
    fetchAdmins(paginationInfo.current, paginationInfo.pageSize, filters);
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "username",
      key: "username",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
      render: (role) => <Tag color="blue">{role}</Tag>,
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "Zip Code",
      dataIndex: "zipCode",
      key: "zipCode",
    },
    {
      title: "City",
      dataIndex: "city",
      key: "city",
    },
    {
      title: "State",
      dataIndex: "state",
      key: "state",
    },
    {
      title: "Address",
      dataIndex: "address",
      key: "address",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag color={status === "active" ? "green" : "volcano"}>{status}</Tag>
      ),
    },
    {
      title: "Created At",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (text) => new Date(text).toLocaleString(),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Popconfirm
          title="Are you sure you want to delete this admin?"
          onConfirm={() => handleDelete(record.id)}
          okText="Yes"
          cancelText="No"
        >
          <Button type="primary" danger icon={<DeleteOutlined />} />
        </Popconfirm>
      ),
    },
  ];

  return (
    <div className="p-4">
      <Title level={3}>Admin Management</Title>

      <Space direction="vertical" size="middle" style={{ width: "100%" }}>
        <Space wrap>
          <Input
            placeholder="Search"
            value={filters.search}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, search: e.target.value }))
            }
            style={{ width: 200 }}
          />
          <Input
            placeholder="Email"
            value={filters.email}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, email: e.target.value }))
            }
            style={{ width: 200 }}
          />
          <Input
            placeholder="Zip Code"
            value={filters.zipCode}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, zipCode: e.target.value }))
            }
            style={{ width: 150 }}
          />
          <Input
            placeholder="City"
            value={filters.city}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, city: e.target.value }))
            }
            style={{ width: 150 }}
          />
          <Input
            placeholder="State"
            value={filters.state}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, state: e.target.value }))
            }
            style={{ width: 150 }}
          />
          <Input
            placeholder="Address"
            value={filters.address}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, address: e.target.value }))
            }
            style={{ width: 200 }}
          />
          <Button
            type="primary"
            icon={<SearchOutlined />}
            onClick={handleSearch}
          >
            Filter
          </Button>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setCreateModalVisible(true)}
          >
            Create Admin
          </Button>
        </Space>

        {isLoading ? (
          <Skeleton active paragraph={{ rows: 8 }} />
        ) : (
          <Table
            columns={columns}
            dataSource={admins}
            rowKey={(record) => record.id}
            pagination={{
              current: pagination.current,
              pageSize: pagination.pageSize,
              total: pagination.total,
            }}
            onChange={handleTableChange}
            bordered
            scroll={{ x: true }}
          />
        )}
      </Space>

      <Modal
        title="Create Admin"
        open={createModalVisible}
        onCancel={() => setCreateModalVisible(false)}
        footer={null}
        destroyOnClose
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={async (values) => {
            try {
              setLoading(true);
              const res = await apiRequest.post(
                "/authentication/admin-register",
                values
              );
              if (res.data.success) {
                message.success("Admin created successfully");
                form.resetFields();
                setCreateModalVisible(false);
                fetchAdmins(1, pagination.pageSize, filters);
                setLoading(false);
              }
            } catch (err) {
              console.error(err);
              message.error("Failed to create admin");
              setLoading(false);
            }
          }}
        >
          <Form.Item
            label="Username"
            name="username"
            rules={[{ required: true, message: "Please enter username" }]}
          >
            <Input placeholder="Enter username" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please enter email" },
              { type: "email", message: "Enter a valid email" },
            ]}
          >
            <Input placeholder="Enter email" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[
              { required: true, message: "Please enter password" },
              { min: 6, message: "Password must be at least 6 characters" },
            ]}
          >
            <Input.Password placeholder="Enter password" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" loading={loading} htmlType="submit" block>
              Create Admin
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default AdminManagement;
