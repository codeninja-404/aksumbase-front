// import React, { useState } from "react";
// import { apiRequest } from "../../../lib/apiRequest";
// import { Plus, Trash, Users } from "lucide-react";
// import {
//   Table,
//   Select,
//   Pagination,
//   Alert,
//   Card,
//   Space,
//   Input,
//   Button,
//   Modal,
//   Form,
//   Tag,
//   Popconfirm,
//   message,
// } from "antd";
// import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
// import useGetAdminData from "../../../shared/hooks/useGetAdminData";

// const { Option } = Select;

// const AdminManagement = () => {
//   const { admins, isLoading, pagination, filters, setFilters, fetchAdmins } =
//     useGetAdminData();
//   const [createModalVisible, setCreateModalVisible] = useState(false);
//   const [form] = Form.useForm();
//   const [loading, setLoading] = useState(false);

//   const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

//   const handleSearch = () => {
//     fetchAdmins(1, pagination.pageSize, filters);
//   };

//   const handleReset = () => {
//     setFilters({
//       search: "",
//       email: "",
//       zipCode: "",
//       city: "",
//       state: "",
//       address: "",
//     });
//     fetchAdmins(1, pagination.pageSize, {
//       search: "",
//       email: "",
//       zipCode: "",
//       city: "",
//       state: "",
//       address: "",
//     });
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === "Enter") {
//       handleSearch();
//     }
//   };

//   const handleDelete = async (id) => {
//     try {
//       const res = await apiRequest.delete(`/authentication/admin-delete/${id}`);
//       if (res.data.success) {
//         message.success("Admin deleted successfully");
//         fetchAdmins(pagination.current, pagination.pageSize, filters);
//       }
//     } catch (err) {
//       console.error(err);
//       message.error("Failed to delete admin");
//     }
//   };

//   const handleTableChange = (paginationInfo) => {
//     fetchAdmins(paginationInfo.current, paginationInfo.pageSize, filters);
//   };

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
//       title: "Role",
//       dataIndex: "role",
//       key: "role",
//       render: (role) => <Tag color="blue">{role}</Tag>,
//     },
//     {
//       title: "Phone",
//       dataIndex: "phone",
//       key: "phone",
//       render: (phone) => (
//         <span className="text-sm text-[#416577]/60">{phone || "-"}</span>
//       ),
//     },
//     {
//       title: "Zip Code",
//       dataIndex: "zipCode",
//       key: "zipCode",
//       render: (zipCode) => (
//         <span className="text-sm text-[#416577]/60">{zipCode || "-"}</span>
//       ),
//     },
//     {
//       title: "City",
//       dataIndex: "city",
//       key: "city",
//       render: (city) => (
//         <span className="text-sm text-[#416577]/60">{city || "-"}</span>
//       ),
//     },
//     {
//       title: "State",
//       dataIndex: "state",
//       key: "state",
//       render: (state) => (
//         <span className="text-sm text-[#416577]/60">{state || "-"}</span>
//       ),
//     },
//     {
//       title: "Address",
//       dataIndex: "address",
//       key: "address",
//       render: (address) => (
//         <span className="text-sm text-[#416577]/60">{address || "-"}</span>
//       ),
//     },
//     {
//       title: "Status",
//       dataIndex: "status",
//       key: "status",
//       render: (status) => (
//         <Tag color={status === "active" ? "green" : "volcano"}>{status}</Tag>
//       ),
//     },
//     {
//       title: "Created At",
//       dataIndex: "createdAt",
//       key: "createdAt",
//       render: (text) => (
//         <span className="text-sm text-[#416577]/60">
//           {new Date(text).toLocaleDateString()}
//         </span>
//       ),
//     },
//     {
//       title: "Actions",
//       key: "actions",
//       render: (_, record) => (
//         <Popconfirm
//           title="Are you sure you want to delete this admin?"
//           onConfirm={() => handleDelete(record.id)}
//           okText="Yes"
//           cancelText="No"
//         >
//           <Button variant="outlined" danger size="small">
//             <Trash className="h-4 w-4" />
//           </Button>
//         </Popconfirm>
//       ),
//     },
//   ];

//   return (
//     <div className="p-3 space-y-3">
//       {/* Filters */}
//       <Card className="shadow-sm">
//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
//           <div>
//             <label className="block text-sm font-medium text-[#416577] mb-1">
//               Search
//             </label>
//             <Input
//               placeholder="Search by username"
//               size="small"
//               className="w-full mb-2"
//               style={{ borderColor: "#41657733" }}
//               value={filters.search}
//               onChange={(e) =>
//                 setFilters((prev) => ({ ...prev, search: e.target.value }))
//               }
//               onKeyPress={handleKeyPress}
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-[#416577] mb-1">
//               Email
//             </label>
//             <Input
//               placeholder="Search by email"
//               size="small"
//               className="w-full mb-2"
//               style={{ borderColor: "#41657733" }}
//               value={filters.email}
//               onChange={(e) =>
//                 setFilters((prev) => ({ ...prev, email: e.target.value }))
//               }
//               onKeyPress={handleKeyPress}
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-[#416577] mb-1">
//               Zip Code
//             </label>
//             <Input
//               placeholder="Search by zip code"
//               size="small"
//               className="w-full mb-2"
//               style={{ borderColor: "#41657733" }}
//               value={filters.zipCode}
//               onChange={(e) =>
//                 setFilters((prev) => ({ ...prev, zipCode: e.target.value }))
//               }
//               onKeyPress={handleKeyPress}
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-[#416577] mb-1">
//               City
//             </label>
//             <Input
//               placeholder="Search by city"
//               size="small"
//               className="w-full mb-2"
//               style={{ borderColor: "#41657733" }}
//               value={filters.city}
//               onChange={(e) =>
//                 setFilters((prev) => ({ ...prev, city: e.target.value }))
//               }
//               onKeyPress={handleKeyPress}
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-[#416577] mb-1">
//               State
//             </label>
//             <Input
//               placeholder="Search by state"
//               size="small"
//               className="w-full mb-2"
//               style={{ borderColor: "#41657733" }}
//               value={filters.state}
//               onChange={(e) =>
//                 setFilters((prev) => ({ ...prev, state: e.target.value }))
//               }
//               onKeyPress={handleKeyPress}
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-[#416577] mb-1">
//               Address
//             </label>
//             <Input
//               placeholder="Search by address"
//               size="small"
//               className="w-full mb-2"
//               style={{ borderColor: "#41657733" }}
//               value={filters.address}
//               onChange={(e) =>
//                 setFilters((prev) => ({ ...prev, address: e.target.value }))
//               }
//               onKeyPress={handleKeyPress}
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-[#416577] mb-1">
//
//             </label>
//             <Space>
//               <Button type="primary" size="small" onClick={handleSearch}>
//                 <MagnifyingGlassIcon className="h-3 w-3 text-white" />
//               </Button>
//               <Button type="default" size="small" onClick={handleReset}>
//                 Reset
//               </Button>
//               <Button
//                 type="primary"
//                 size="small"
//                 icon={<Plus className="h-3 w-3" />}
//                 onClick={() => setCreateModalVisible(true)}
//               >
//                 Create Admin
//               </Button>
//             </Space>
//           </div>
//         </div>
//       </Card>

//       {/* Content Area */}
//       {isLoading ? (
//         <Card className="shadow-sm">
//           <div className="flex justify-center items-center h-64">
//             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1677ff]"></div>
//           </div>
//         </Card>
//       ) : (
//         <Card className="shadow-sm">
//           <div className="px-3 py-3">
//             <h3 className="text-base font-medium text-[#416577]">
//               Admin Accounts
//             </h3>
//           </div>
//           <Table
//             columns={columns}
//             dataSource={admins}
//             rowKey={(record) => record.id}
//             pagination={false}
//             size="small"
//             bordered
//             className="border-[#416577]/20"
//             headerStyle={{ backgroundColor: "#4165770d" }}
//             scroll={{ x: true }}
//           />
//         </Card>
//       )}

//       {/* Pagination */}
//       <Card className="shadow-sm">
//         <div className="flex justify-between items-center">
//           <Space>
//             <span className="text-sm exonerated sm:text-[#416577]/60">
//               Show
//             </span>
//             <Select
//               value={pagination.pageSize}
//               onChange={(value) => fetchAdmins(1, value, filters)}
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
//             current={pagination.current}
//             pageSize={pagination.pageSize}
//             total={pagination.total}
//             onChange={handleTableChange}
//             showSizeChanger={false}
//             size="small"
//             showTotal={(total, range) =>
//               `Page ${range[0]}-${range[1]} of ${total}`
//             }
//             style={{ color: "#416577" }}
//           />
//         </div>
//       </Card>

//       {/* Create Admin Modal */}
//       <Modal
//         title="Create Admin"
//         open={createModalVisible}
//         onCancel={() => setCreateModalVisible(false)}
//         footer={null}
//         destroyOnClose
//       >
//         <Form
//           form={form}
//           layout="vertical"
//           onFinish={async (values) => {
//             try {
//               setLoading(true);
//               const res = await apiRequest.post(
//                 "/authentication/admin-register",
//                 values
//               );
//               if (res.data.success) {
//                 message.success("Admin created successfully");
//                 form.resetFields();
//                 setCreateModalVisible(false);
//                 fetchAdmins(1, pagination.pageSize, filters);
//                 setLoading(false);
//               }
//             } catch (err) {
//               console.log(err.response.data.message);
//               message.error(
//                 err.response.data.message || "Failed to create admin"
//               );
//               setLoading(false);
//             }
//           }}
//         >
//           <Form.Item
//             label="Username"
//             name="username"
//             rules={[{ required: true, message: "Please enter username" }]}
//           >
//             <Input placeholder="Enter username" size="small" />
//           </Form.Item>

//           <Form.Item
//             label="Email"
//             name="email"
//             rules={[
//               { required: true, message: "Please enter email" },
//               { type: "email", message: "Enter a valid email" },
//             ]}
//           >
//             <Input placeholder="Enter email" size="small" />
//           </Form.Item>

//           <Form.Item
//             label="Password"
//             name="password"
//             rules={[
//               { required: true, message: "Please enter password" },
//               { min: 6, message: "Password must be at least 6 characters" },
//             ]}
//           >
//             <Input.Password placeholder="Enter password" size="small" />
//           </Form.Item>

//           <Form.Item>
//             <Button
//               type="primary"
//               loading={loading}
//               htmlType="submit"
//               block
//               size="small"
//             >
//               Create Admin
//             </Button>
//           </Form.Item>
//         </Form>
//       </Modal>
//     </div>
//   );
// };

// export default AdminManagement;
import React, { useState } from "react";
import { apiRequest } from "../../../lib/apiRequest";
import { Plus, Trash, Users } from "lucide-react";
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
  Form,
  Tag,
  Popconfirm,
  message,
} from "antd";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import useGetAdminData from "../../../shared/hooks/useGetAdminData";

const { Option } = Select;

const AdminManagement = () => {
  const { admins, isLoading, pagination, filters, setFilters, fetchAdmins } =
    useGetAdminData();
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

  const handleSearch = () => {
    fetchAdmins(1, pagination.pageSize, filters);
  };

  const handleReset = () => {
    setFilters({
      search: "",
      email: "",
      zipCode: "",
      city: "",
      state: "",
      address: "",
    });
    fetchAdmins(1, pagination.pageSize, {
      search: "",
      email: "",
      zipCode: "",
      city: "",
      state: "",
      address: "",
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await apiRequest.delete(`/authentication/admin-delete/${id}`);
      if (res.data.success) {
        message.success("Admin deleted successfully");
        fetchAdmins(pagination.current, pagination.pageSize, filters);
      }
    } catch (err) {
      console.error(err);
      message.error("Failed to delete admin");
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      const res = await apiRequest.put("/authentication/admin/user-status", {
        userId: id,
        status,
      });

      if (res.data.message) {
        message.success(
          res.data.message ||
            `Admin ${
              status === "active" ? "unsuspended" : "suspended"
            } successfully`
        );
        fetchAdmins(pagination.current, pagination.pageSize, filters);
      }
    } catch (err) {
      console.error("Failed to update admin status:", err);
      message.error("Failed to update admin status.");
    }
  };

  const handleTableChange = (paginationInfo) => {
    fetchAdmins(paginationInfo.current, paginationInfo.pageSize, filters);
  };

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
      title: "Role",
      dataIndex: "role",
      key: "role",
      render: (role) => <Tag color="blue">{role}</Tag>,
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
      render: (phone) => (
        <span className="text-sm text-[#416577]/60">{phone || "-"}</span>
      ),
    },
    {
      title: "Zip Code",
      dataIndex: "zipCode",
      key: "zipCode",
      render: (zipCode) => (
        <span className="text-sm text-[#416577]/60">{zipCode || "-"}</span>
      ),
    },
    {
      title: "City",
      dataIndex: "city",
      key: "city",
      render: (city) => (
        <span className="text-sm text-[#416577]/60">{city || "-"}</span>
      ),
    },
    {
      title: "State",
      dataIndex: "state",
      key: "state",
      render: (state) => (
        <span className="text-sm text-[#416577]/60">{state || "-"}</span>
      ),
    },
    {
      title: "Address",
      dataIndex: "address",
      key: "address",
      render: (address) => (
        <span className="text-sm text-[#416577]/60">{address || "-"}</span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag color={status === "active" ? "green" : "volcano"}>
          {status === "active" ? "Active" : "Suspended"}
        </Tag>
      ),
    },
    {
      title: "Created At",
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
        <Space size="middle">
          <Popconfirm
            title={`Are you sure you want to ${
              record.status === "active" ? "suspend" : "unsuspend"
            } this admin?`}
            onConfirm={() =>
              handleUpdateStatus(
                record.id,
                record.status === "active" ? "inactive" : "active"
              )
            }
            okText={record.status === "active" ? "Suspend" : "Unsuspend"}
            cancelText="No"
          >
            <Button
              type="primary"
              danger={record.status === "active"}
              size="small"
            >
              {record.status === "active" ? "Suspend" : "Unsuspend"}
            </Button>
          </Popconfirm>
          <Popconfirm
            title="Are you sure you want to delete this admin?"
            onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button danger size="small">
              <Trash className="h-4 w-4" />
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="p-3 space-y-3">
      <Card className="shadow-sm">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-[#416577] mb-1">
              Search
            </label>
            <Input
              placeholder="Search by username"
              size="small"
              className="w-full mb-2"
              style={{ borderColor: "#41657733" }}
              value={filters.search}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, search: e.target.value }))
              }
              onKeyPress={handleKeyPress}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#416577] mb-1">
              Email
            </label>
            <Input
              placeholder="Search by email"
              size="small"
              className="w-full mb-2"
              style={{ borderColor: "#41657733" }}
              value={filters.email}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, email: e.target.value }))
              }
              onKeyPress={handleKeyPress}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#416577] mb-1">
              Zip Code
            </label>
            <Input
              placeholder="Search by zip code"
              size="small"
              className="w-full mb-2"
              style={{ borderColor: "#41657733" }}
              value={filters.zipCode}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, zipCode: e.target.value }))
              }
              onKeyPress={handleKeyPress}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#416577] mb-1">
              City
            </label>
            <Input
              placeholder="Search by city"
              size="small"
              className="w-full mb-2"
              style={{ borderColor: "#41657733" }}
              value={filters.city}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, city: e.target.value }))
              }
              onKeyPress={handleKeyPress}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#416577] mb-1">
              State
            </label>
            <Input
              placeholder="Search by state"
              size="small"
              className="w-full mb-2"
              style={{ borderColor: "#41657733" }}
              value={filters.state}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, state: e.target.value }))
              }
              onKeyPress={handleKeyPress}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#416577] mb-1">
              Address
            </label>
            <Input
              placeholder="Search by address"
              size="small"
              className="w-full mb-2"
              style={{ borderColor: "#41657733" }}
              value={filters.address}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, address: e.target.value }))
              }
              onKeyPress={handleKeyPress}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#416577] mb-1">
               
            </label>
            <Space>
              <Button type="primary" size="small" onClick={handleSearch}>
                <MagnifyingGlassIcon className="h-3 w-3 text-white" />
              </Button>
              <Button type="default" size="small" onClick={handleReset}>
                Reset
              </Button>
              <Button
                type="primary"
                size="small"
                icon={<Plus className="h-3 w-3" />}
                onClick={() => setCreateModalVisible(true)}
              >
                Create Admin
              </Button>
            </Space>
          </div>
        </div>
      </Card>

      {isLoading ? (
        <Card className="shadow-sm">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1677ff]"></div>
          </div>
        </Card>
      ) : (
        <Card className="shadow-sm">
          <div className="px-3 py-3">
            <h3 className="text-base font-medium text-[#416577]">
              Admin Accounts
            </h3>
          </div>
          <Table
            columns={columns}
            dataSource={admins}
            rowKey={(record) => record.id}
            pagination={false}
            size="small"
            bordered
            className="border-[#416577]/20"
            scroll={{ x: true }}
          />
        </Card>
      )}

      <Card className="shadow-sm">
        <div className="flex justify-between items-center">
          <Space>
            <span className="text-sm text-[#416577]/60">Show</span>
            <Select
              value={pagination.pageSize}
              onChange={(value) => fetchAdmins(1, value, filters)}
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
              }
            } catch (err) {
              console.error(
                err.response?.data?.message || "Failed to create admin"
              );
              message.error(
                err.response?.data?.message || "Failed to create admin"
              );
            } finally {
              setLoading(false);
            }
          }}
        >
          <Form.Item
            label="Username"
            name="username"
            rules={[{ required: true, message: "Please enter username" }]}
          >
            <Input placeholder="Enter username" size="small" />
          </Form.Item>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please enter email" },
              { type: "email", message: "Enter a valid email" },
            ]}
          >
            <Input placeholder="Enter email" size="small" />
          </Form.Item>
          <Form.Item
            label="Password"
            name="password"
            rules={[
              { required: true, message: "Please enter password" },
              { min: 6, message: "Password must be at least 6 characters" },
            ]}
          >
            <Input.Password placeholder="Enter password" size="small" />
          </Form.Item>
          <Form.Item>
            <Button
              type="primary"
              loading={loading}
              htmlType="submit"
              block
              size="small"
            >
              Create Admin
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminManagement;
