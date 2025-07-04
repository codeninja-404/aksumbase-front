// import React, { useState, useEffect } from "react";
// import { apiRequest } from "../../../lib/apiRequest";
// import { Users, Home, FileText } from "lucide-react";
// import {
//   Table,
//   Tabs,
//   Select,
//   Pagination,
//   Alert,
//   Card,
//   Space,
//   Input,
//   Button,
//   Tooltip,
// } from "antd";
// import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

// const { TabPane } = Tabs;
// const { Option } = Select;

// const Listings = () => {
//   const [activeTab, setActiveTab] = useState("user");
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [isSuspending, setSetIsSuspending] = useState(false);
//   const [error, setError] = useState(null);
//   const [pagination, setPagination] = useState({
//     total: 0,
//     page: 1,
//     limit: 10,
//     search: "",
//     roles: "user",
//   });

//   const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

//   const fetchUsers = async () => {
//     try {
//       const query = `/admin/all-users?page=${pagination.page}&limit=${pagination.limit}&role=${pagination.roles}&search=${pagination.search}`;
//       setLoading(true);
//       const response = await apiRequest.get(query);
//       if (response.data.success) {
//         setUsers(response.data.data);
//         setPagination((prev) => ({
//           ...prev,
//           total: response.data.pagination.total,
//         }));
//       }
//       setLoading(false);
//     } catch (err) {
//       console.error("Error fetching users:", err);
//       setError("Failed to load users");
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, [pagination.page, pagination.limit, pagination.roles]);

//   const handleSearch = () => {
//     setPagination((prev) => ({ ...prev, page: 1 }));
//     fetchUsers();
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === "Enter") {
//       handleSearch();
//     }
//   };

//   const handleTabChange = (key) => {
//     setActiveTab(key);
//     setPagination((prev) => ({ ...prev, roles: key, page: 1 }));
//   };
//   const handleSuspendUser = async (user, status) => {
//     console.log("Suspend user:", user);

//     try {
//       const query = `/authentication/admin/user-status`;
//       setSetIsSuspending(true);

//       // Send the user ID and status in the request body
//       const response = await apiRequest.put(query, {
//         id: user.id, // Assuming `user.id` is the user ID
//         status: status, // Pass either "active" or "inactive"
//       });

//       console.log("User status updated:", response.data);
//     } catch (error) {
//       console.error("Failed to update user status:", error);
//     } finally {
//       setSetIsSuspending(false);
//     }
//   };

//   const filteredUsers = users;

//   const tabs = [
//     {
//       key: "user",
//       label: (
//         <span className="flex items-center text-sm">{`User Accounts`}</span>
//       ),
//     },
//     {
//       key: "homeowner_landlord",
//       label: <span className="flex items-center text-sm">{`Homeowner`}</span>,
//     },

//     {
//       key: "agent_broker",
//       label: (
//         <span className="flex items-center text-sm">{`Agent Accounts`}</span>
//       ),
//     },
//     {
//       key: "property_manager",
//       label: (
//         <span className="flex items-center text-sm">{`Property Manager`}</span>
//       ),
//     },
//     // {
//     //   key: "admin",
//     //   label: (
//     //     <span className="flex items-center text-sm">{`Admin Accounts`}</span>
//     //   ),
//     // },
//   ];

//   const columns = [
//     {
//       title: "User",
//       dataIndex: "username",
//       key: "username",
//       render: (username, record) => (
//         <div className="flex items-center">
//           {record.avatar ? (
//             <img
//               src={record.avatar}
//               alt={username}
//               className="w-8 h-8 rounded-full mr-2"
//             />
//           ) : (
//             <Users size={20} className="text-[#416577]/40 mr-2" />
//           )}
//           <span className="text-sm font-medium text-[#416577]">{username}</span>
//         </div>
//       ),
//     },
//     {
//       title: "Email",
//       dataIndex: "email",
//       key: "email",
//       render: (email) => (
//         <span className="text-sm text-[#416577]/60">{email}</span>
//       ),
//     },
//     {
//       title: "Created At",
//       dataIndex: "createdAt",
//       key: "createdAt",
//       render: (date) => (
//         <span className="text-sm text-[#416577]/60">
//           {new Date(date).toLocaleDateString()}
//         </span>
//       ),
//     },
//     {
//       title: "Action",
//       key: "action",
//       render: (_, record) => (
//         <Tooltip title={`Suspend ${record.email}`}>
//           <Button
//             type="primary"
//             danger
//             size="small"
//             onClick={() => handleSuspendUser(record)}
//           >
//             Suspend
//           </Button>
//         </Tooltip>
//       ),
//     },
//   ];

//   const handlePageChange = (page, pageSize) => {
//     setPagination((prev) => ({ ...prev, page, limit: pageSize }));
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1677ff]"></div>
//       </div>
//     );
//   }

//   if (error) {
//     return <Alert message={error} type="error" showIcon className="m-4" />;
//   }

//   return (
//     <div className="p-3 space-y-3">
//       {/* Tabs */}
//       <Card
//         bordered={false}
//         className="shadow-sm"
//         style={{ borderBottom: "2px solid #41657733" }}
//       >
//         <Tabs
//           activeKey={activeTab}
//           onChange={handleTabChange}
//           tabBarStyle={{
//             marginBottom: "-2px",
//             borderBottom: "none",
//           }}
//         >
//           {tabs.map((tab) => (
//             <TabPane tab={tab.label} key={tab.key} />
//           ))}
//         </Tabs>
//       </Card>

//       {/* Filters */}
//       <Card className="shadow-sm">
//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
//           <div>
//             <label className="block text-sm font-medium text-[#416577] mb-1">
//               Search
//             </label>
//             <Space.Compact style={{ width: "100%" }}>
//               <Input
//                 placeholder={`Search `}
//                 size="small"
//                 className="w-full mb-2"
//                 style={{
//                   borderColor: "#41657733",
//                 }}
//                 value={pagination.search}
//                 onChange={(e) =>
//                   setPagination((prev) => ({
//                     ...prev,
//                     search: e.target.value,
//                   }))
//                 }
//                 onKeyPress={handleKeyPress}
//               />
//               <Button size="small" onClick={handleSearch}>
//                 <MagnifyingGlassIcon className="h-3 w-3 text-[#416577]" />
//               </Button>
//             </Space.Compact>
//           </div>
//         </div>
//       </Card>

//       {/* Content Area */}
//       <Card className="shadow-sm">
//         <div className="px-3 py-3">
//           <h3 className="text-base font-medium text-[#416577]">
//             {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Accounts
//           </h3>
//         </div>
//         <div style={{ overflowX: "auto" }}>
//           <Table
//             columns={columns}
//             dataSource={filteredUsers}
//             rowKey="id"
//             pagination={false}
//             size="small"
//             bordered
//             className="border-[#416577]/20"
//             headerStyle={{ backgroundColor: "#4165770d" }}
//           />
//         </div>
//       </Card>

//       {/* Pagination */}
//       <Card className="shadow-sm">
//         <div className="flex justify-between items-center">
//           <Space>
//             <span className="text-sm text-[#416577]/60">Show</span>
//             <Select
//               value={pagination.limit}
//               onChange={(value) =>
//                 setPagination((prev) => ({ ...prev, page: 1, limit: value }))
//               }
//               size="small"
//               style={{ width: 80 }}
//             >
//               {PAGE_SIZE_OPTIONS.map((size) => (
//                 <Option key={size} value={size}>
//                   {size}
//                 </Option>
//               ))}
//             </Select>
//             <span className="text-sm text-[#416577]/60">entries</span>
//           </Space>
//           <Pagination
//             current={pagination.page}
//             pageSize={pagination.limit}
//             total={pagination.total}
//             onChange={handlePageChange}
//             showSizeChanger={false}
//             size="small"
//             showTotal={(total, range) =>
//               `Page ${range[0]}-${range[1]} of ${total}`
//             }
//             style={{ color: "#416577" }}
//           />
//         </div>
//       </Card>
//     </div>
//   );
// };

// export default Listings;
import React, { useState, useEffect } from "react";
import { apiRequest } from "../../../lib/apiRequest";
import { Users } from "lucide-react";
import {
  Table,
  Tabs,
  Select,
  Pagination,
  Alert,
  Card,
  Space,
  Input,
  Button,
  Tooltip,
  Modal,
  message,
} from "antd";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

const { TabPane } = Tabs;
const { Option } = Select;

const Listings = () => {
  const [activeTab, setActiveTab] = useState("user");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSuspending, setIsSuspending] = useState(false);
  const [error, setError] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    search: "",
    roles: "user",
  });

  const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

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
      }
      setLoading(false);
    } catch (err) {
      console.error("Error fetching users:", err);
      setError("Failed to load users");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [pagination.page, pagination.limit, pagination.roles]);

  const handleSearch = () => {
    setPagination((prev) => ({ ...prev, page: 1 }));
    fetchUsers();
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleTabChange = (key) => {
    setActiveTab(key);
    setPagination((prev) => ({ ...prev, roles: key, page: 1 }));
  };

  const showSuspendModal = (user) => {
    setSelectedUser(user);
    setSelectedStatus(user.status === "active" ? "inactive" : "active");
    setIsModalVisible(true);
  };

  const handleUpdateStatus = async () => {
    try {
      const query = `/authentication/admin/user-status`;
      setIsSuspending(true);

      await apiRequest.put(query, {
        userId: selectedUser.id,
        status: selectedStatus,
      });

      message.success(
        `User ${
          selectedStatus === "active" ? "unsuspended" : "suspended"
        } successfully`
      );
      setIsModalVisible(false);
      fetchUsers();
    } catch (error) {
      console.error("Failed to update user status:", error);
      message.error("Failed to update user status.");
    } finally {
      setIsSuspending(false);
    }
  };

  const filteredUsers = users;

  const tabs = [
    {
      key: "user",
      label: <span className="flex items-center text-sm">User Accounts</span>,
    },
    {
      key: "homeowner_landlord",
      label: <span className="flex items-center text-sm">Homeowner</span>,
    },
    {
      key: "agent_broker",
      label: <span className="flex items-center text-sm">Agent Accounts</span>,
    },
    {
      key: "property_manager",
      label: (
        <span className="flex items-center text-sm">Property Manager</span>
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
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <span
          className={`text-sm capitalize ${
            status === "active" ? "text-green-600" : "text-red-600"
          }`}
        >
          {status === "active" ? "Active" : "Suspended"}
        </span>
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
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Tooltip
          title={`${record.status === "active" ? "Suspend" : "Unsuspend"} ${
            record.email
          }`}
        >
          <Button
            type="primary"
            danger={record.status === "active"}
            size="small"
            onClick={() => showSuspendModal(record)}
          >
            {record.status === "active" ? "Suspend" : "Unsuspend"}
          </Button>
        </Tooltip>
      ),
    },
  ];

  const handlePageChange = (page, pageSize) => {
    setPagination((prev) => ({ ...prev, page, limit: pageSize }));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1677ff]"></div>
      </div>
    );
  }

  if (error) {
    return <Alert message={error} type="error" showIcon className="m-4" />;
  }

  return (
    <div className="p-3 space-y-3">
      <Card
        bordered={false}
        className="shadow-sm"
        style={{ borderBottom: "2px solid #41657733" }}
      >
        <Tabs
          activeKey={activeTab}
          onChange={handleTabChange}
          tabBarStyle={{
            marginBottom: "-2px",
            borderBottom: "none",
          }}
        >
          {tabs.map((tab) => (
            <TabPane tab={tab.label} key={tab.key} />
          ))}
        </Tabs>
      </Card>

      <Card className="shadow-sm">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-[#416577] mb-1">
              Search
            </label>
            <Space.Compact style={{ width: "100%" }}>
              <Input
                placeholder="Search"
                size="small"
                className="w-full mb-2"
                style={{ borderColor: "#41657733" }}
                value={pagination.search}
                onChange={(e) =>
                  setPagination((prev) => ({
                    ...prev,
                    search: e.target.value,
                  }))
                }
                onKeyPress={handleKeyPress}
              />
              <Button size="small" onClick={handleSearch}>
                <MagnifyingGlassIcon className="h-3 w-3 text-[#416577]" />
              </Button>
            </Space.Compact>
          </div>
        </div>
      </Card>

      <Card className="shadow-sm">
        <div className="px-3 py-3">
          <h3 className="text-base font-medium text-[#416577]">
            {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Accounts
          </h3>
        </div>
        <div style={{ overflowX: "auto" }}>
          <Table
            columns={columns}
            dataSource={filteredUsers}
            rowKey="id"
            pagination={false}
            size="small"
            bordered
            className="border-[#416577]/20"
          />
        </div>
      </Card>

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

      <Modal
        title={`${
          selectedUser?.status === "active" ? "Suspend" : "Unsuspend"
        } ${selectedUser?.email}`}
        open={isModalVisible}
        onOk={handleUpdateStatus}
        onCancel={() => setIsModalVisible(false)}
        confirmLoading={isSuspending}
        okText={selectedUser?.status === "active" ? "Suspend" : "Unsuspend"}
      >
        <p>
          Are you sure you want to{" "}
          {selectedUser?.status === "active" ? "suspend" : "unsuspend"} this
          user?
        </p>
      </Modal>
    </div>
  );
};

export default Listings;
