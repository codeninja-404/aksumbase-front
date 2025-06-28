import React from "react";
import { useState, useEffect } from "react";
import { apiRequest } from "../../../lib/apiRequest";
import { Users, Home, FileText } from "lucide-react";
import {
  Table,
  Tabs,
  Select,
  Pagination,
  Alert,
  Card,
  Space,
  Input,
} from "antd";

const { TabPane } = Tabs;
const { Option } = Select;

const Listings = () => {
  const [activeTab, setActiveTab] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [roles, setRoles] = useState("user");
  const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: PAGE_SIZE_OPTIONS[0],
    search: "",
    roles,
  });

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const query = `/admin/all-users?page=${pagination.page}&limit=${pagination.limit}&role=${pagination.roles}&search=${pagination.search}`;
        setLoading(true);
        const response = await apiRequest.get(query);
        if (response.data.success) {
          setUsers(response.data.data);
          setPagination((prev) => ({
            ...prev,
            total: response.data.pagination.total,
          }));
          const uniqueRoles = [
            ...new Set(response.data.data.map((user) => user.role)),
          ];
        }
        setLoading(false);
      } catch (err) {
        console.error("Error fetching users:", err);
        setError("Failed to load users");
        setLoading(false);
      }
    };

    fetchUsers();
  }, [pagination.page, pagination.limit, activeTab, pagination.search, roles]);

  const filteredUsers = activeTab
    ? users.filter((user) => user.role === activeTab)
    : users;

  // const tabs = roles.map((role, index) => ({
  //   key: role,
  //   label: (
  //     <span className="flex items-center text-sm">
  //       {index % 3 === 0 && <Users size={16} className="mr-1" />}
  //       {index % 3 === 1 && <Home size={16} className="mr-1" />}
  //       {index % 3 === 2 && <FileText size={16} className="mr-1" />}
  //       {`${role.charAt(0).toUpperCase() + role.slice(1)} Accounts`}
  //     </span>
  //   ),
  // }));

  const tabs = [
    {
      key: "user",
      label: (
        <span className="flex items-center text-sm">{`User Accounts`}</span>
      ),
    },
    {
      key: "agent_broker",
      label: (
        <span className="flex items-center text-sm">{`Agent Accounts`}</span>
      ),
    },
    {
      key: "admin",
      label: (
        <span className="flex items-center text-sm">{`admin Accounts`}</span>
      ),
    },
  ];

  const columns = [
    {
      title: "User",
      dataIndex: "username",
      key: "username",
      render: (username, record) => (
        <div className="flex items-center">
          {record.avatar ? (
            <img
              src={record.avatar}
              alt={username}
              className="w-8 h-8 rounded-full mr-2"
            />
          ) : (
            <Users size={20} className="text-[#416577]/40 mr-2" />
          )}
          <span className="text-sm font-medium text-[#416577]">{username}</span>
        </div>
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      render: (email) => (
        <span className="text-sm text-[#416577]/60">{email}</span>
      ),
    },
    {
      title: "Created At",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => (
        <span className="text-sm text-[#416577]/60">
          {new Date(date).toLocaleDateString()}
        </span>
      ),
    },
  ];

  const handlePageChange = (page, pageSize) => {
    setPagination((prev) => ({ ...prev, page, limit: pageSize }));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4C924D]"></div>
      </div>
    );
  }

  if (error) {
    return <Alert message={error} type="error" showIcon className="m-4" />;
  }

  return (
    <div className="p-3 space-y-3">
      {/* Tabs */}
      <Card
        bordered={false}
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
        >
          {tabs.map((tab) => (
            <TabPane
              tab={tab.label}
              key={tab.key}
              onClick={() => setRoles(tab.key)}
            />
          ))}
        </Tabs>
      </Card>

      {/* Filters */}
      <Card className="shadow-sm">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-[#416577] mb-1">
              Search
            </label>
            <Input
              placeholder={`Search `}
              size="small"
              className="w-full mb-2"
              style={{
                borderColor: "#41657733",
              }}
              value={pagination.search}
              onChange={(e) =>
                setPagination((prev) => ({
                  ...prev,
                  search: e.target.value,
                }))
              }
            />
          </div>
        </div>
      </Card>

      {/* Content Area */}
      <Card className="shadow-sm">
        <div className="px-3 py-3">
          <h3 className="text-base font-medium text-[#416577]">
            {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Accounts
          </h3>
        </div>
        <Table
          columns={columns}
          dataSource={filteredUsers}
          rowKey="id"
          pagination={false}
          size="small"
          bordered
          className="border-[#416577]/20"
          headerStyle={{ backgroundColor: "#4165770d" }}
        />
      </Card>

      {/* Pagination */}
      <Card className="shadow-sm">
        <div className="flex justify-between items-center">
          <Space>
            <span className="text-sm text-[#416577]/60">Show</span>
            <Select
              value={pagination.limit}
              onChange={(value) =>
                setPagination((prev) => ({ ...prev, page: 1, limit: value }))
              }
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
            onChange={handlePageChange}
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
};

export default Listings;
