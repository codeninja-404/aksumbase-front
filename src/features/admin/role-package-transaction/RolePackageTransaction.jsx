// // Updated RolePackageTransaction with responsive table and 'View' button feature
// import { Button, Card, Modal, Pagination, Select, Space, Table } from "antd";
// import { Check, Eye } from "lucide-react";
// import { useEffect, useState } from "react";
// import { toast } from "react-hot-toast";
// import { Link } from "react-router-dom";
// import Swal from "sweetalert2";
// import { apiRequest } from "../../../lib/apiRequest";

// const { Option } = Select;

// const RolePackageTransaction = () => {
//   const [posts, setPosts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [viewModalVisible, setViewModalVisible] = useState(false);
//   const [viewRecord, setViewRecord] = useState(null);

//   const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
//   const [pagination, setPagination] = useState({
//     page: 1,
//     limit: PAGE_SIZE_OPTIONS[0],
//     total: 0,
//   });

//   useEffect(() => {
//     setPagination((prev) => ({ ...prev, page: 1 }));
//     fetchPosts();
//   }, []);

//   const fetchPosts = async () => {
//     try {
//       setLoading(true);
//       const params = new URLSearchParams();
//       params.append("page", pagination.page);
//       params.append("limit", pagination.limit);
//       const response = await apiRequest.get(
//         `/admin/role-applications?${params.toString()}`
//       );
//       if (response.data.success) {
//         setPosts(Array.isArray(response.data.data) ? response.data.data : []);
//         setPagination((prev) => ({
//           ...prev,
//           total: response.data.pagination?.total || 0,
//         }));
//       }
//       setLoading(false);
//     } catch (err) {
//       console.error("Error fetching posts:", err);
//       setError("Failed to load posts");
//       setLoading(false);
//       toast.error("Failed to load posts");
//       Swal.fire({
//         icon: "error",
//         title: "Error!",
//         text: "Failed to load posts",
//       });
//     }
//   };

//   const handleApproveRolePurchase = async (data) => {
//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "You want to accept this role purchase?",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#3085d6",
//     });
//     if (result.isConfirmed) {
//       try {
//         setLoading(true);
//         const response = await apiRequest.post(`/admin/role-activate`, {
//           userId: data?.userId,
//           rolePackageId: data?.rolePackageId,
//         });
//         if (response.data.success) {
//           toast.success("Role package accept successfully");
//           Swal.fire({
//             icon: "success",
//             title: "Success!",
//             text: "Role package accept successfully",
//             timer: 1500,
//             showConfirmButton: false,
//           });
//         } else throw new Error("Failed to approve role package");
//       } catch (err) {
//         console.error("Error accepting role package:", err);
//         toast.error("Failed to accept role package");
//         Swal.fire({
//           icon: "error",
//           title: "Error!",
//           text: "Failed to accept role package",
//         });
//       } finally {
//         setLoading(false);
//       }
//     }
//   };

//   const rolePackageTransactionColumns = [
//     {
//       title: "Username",
//       dataIndex: "user",
//       key: "username",
//       render: (user) => (
//         <span className="text-sm font-medium text-[#416577]">
//           {user?.username || "-"}
//         </span>
//       ),
//     },
//     {
//       title: "Email",
//       dataIndex: "user",
//       key: "email",
//       render: (user) => (
//         <span className="text-sm text-[#416577]/60">{user?.email || "_"}</span>
//       ),
//     },
//     {
//       title: "Phone",
//       dataIndex: "user",
//       key: "phone",
//       render: (user) => (
//         <span className="text-sm text-[#416577]/60">{user?.phone || "_"}</span>
//       ),
//     },
//     {
//       title: "Purchase Role",
//       dataIndex: "rolePackage",
//       key: "purchaseRole",
//       render: (purchaseRole) => (
//         <span className="text-sm text-[#416577]/60">
//           {purchaseRole?.roleName}
//         </span>
//       ),
//     },
//     {
//       title: "Payment",
//       dataIndex: "transaction",
//       key: "amount",
//       render: (transaction) => (
//         <span className="text-sm text-[#416577]/60">
//           {transaction?.amount || "_"}
//         </span>
//       ),
//     },
//     {
//       title: "Status",
//       dataIndex: "transaction",
//       key: "status",
//       render: (transaction) => (
//         <span
//           className={`px-2 py-1 text-xs font-semibold rounded-full ${
//             transaction?.status === "paid"
//               ? "bg-[#4C924D]/10 text-[#4C924D]"
//               : transaction === "failed"
//               ? "bg-[#E91D56]/10 text-[#E91D24]"
//               : "bg-[#E1C521]/10 text-[#416577]"
//           }`}
//         >
//           {transaction?.status || "_"}
//         </span>
//       ),
//     },
//     {
//       title: "Invoice",
//       dataIndex: "transaction",
//       key: "invoiceUrl",
//       render: (transaction) => (
//         <Link
//           to={transaction?.invoiceUrl}
//           target="_blank"
//           className="text-sm text-[#416577]/60"
//         >
//           View Invoice
//         </Link>
//       ),
//     },
//     {
//       title: "Actions",
//       key: "actions",
//       render: (_, record) => (
//         <Space size="small">
//           <Button
//             type="text"
//             icon={<Eye size={16} className="text-blue-600" />}
//             onClick={() => {
//               setViewRecord(record);
//               setViewModalVisible(true);
//             }}
//             title="View"
//           />
//           <Button
//             type="text"
//             icon={<Check size={16} className="text-[#4C924D]" />}
//             onClick={() => handleApproveRolePurchase(record)}
//             title="Approve"
//           />
//         </Space>
//       ),
//     },
//   ];

//   return (
//     <div className="p-3 space-y-3">
//       <Card className="shadow-sm overflow-x-auto">
//         <div className="px-3 py-3">
//           <h3 className="text-base font-medium text-[#416577]">
//             Role Package Transactions
//           </h3>
//         </div>
//         <Table
//           columns={rolePackageTransactionColumns}
//           dataSource={posts}
//           rowKey="id"
//           pagination={false}
//           size="small"
//           bordered
//           loading={loading}
//           className="border-[#416577]/20 w-full"
//           scroll={{ x: true }}
//         />
//       </Card>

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
//             onChange={(page, pageSize) =>
//               setPagination((prev) => ({ ...prev, page, limit: pageSize }))
//             }
//             showSizeChanger={false}
//             size="small"
//             showTotal={(total, range) =>
//               `Page ${range[0]}-${range[1]} of ${total}`
//             }
//             style={{ color: "#416577" }}
//           />
//         </div>
//       </Card>

//       <Modal
//         title="Transaction Details"
//         visible={viewModalVisible}
//         footer={null}
//         onCancel={() => setViewModalVisible(false)}
//       >
//         {viewRecord && (
//           <div className="space-y-2">
//             <p>
//               <strong>Username:</strong> {viewRecord.user?.username}
//             </p>
//             <p>
//               <strong>Email:</strong> {viewRecord.user?.email}
//             </p>
//             <p>
//               <strong>Phone:</strong> {viewRecord.user?.phone}
//             </p>
//             <p>
//               <strong>Purchase Role:</strong> {viewRecord.rolePackage?.roleName}
//             </p>
//             <p>
//               <strong>Status:</strong> {viewRecord.transaction?.status}
//             </p>
//             <p>
//               <strong>Amount:</strong> {viewRecord.transaction?.amount}
//             </p>
//             <p>
//               <strong>Invoice:</strong>{" "}
//               <a
//                 href={viewRecord.transaction?.invoiceUrl}
//                 target="_blank"
//                 rel="noreferrer"
//               >
//                 View
//               </a>
//             </p>
//           </div>
//         )}
//       </Modal>
//     </div>
//   );
// };

// export default RolePackageTransaction;
import React, { useState, useEffect } from "react";
import {
  Button,
  Card,
  Tabs,
  Table,
  Pagination,
  Select,
  Space,
  Typography,
  Modal,
  notification,
} from "antd";
import { CheckCircleFilled, EyeOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { apiRequest } from "../../../lib/apiRequest";

const { Title } = Typography;
const { Option } = Select;
const { confirm } = Modal;

const RolePackageTransaction = () => {
  const [rolePosts, setRolePosts] = useState([]);
  const [boostingPosts, setBoostingPosts] = useState([]);
  const [loading, setLoading] = useState({ role: false, boosting: false });
  const [error, setError] = useState({ role: null, boosting: null });
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [viewRecord, setViewRecord] = useState(null);
  const [activeTab, setActiveTab] = useState("role");

  const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
  const [pagination, setPagination] = useState({
    role: { page: 1, limit: PAGE_SIZE_OPTIONS[0], total: 0 },
    boosting: { page: 1, limit: PAGE_SIZE_OPTIONS[0], total: 0 },
  });

  const fetchPosts = async (type) => {
    if (!["role", "boosting"].includes(type)) {
      console.error("Invalid type:", type);
      return;
    }

    try {
      setLoading((prev) => ({ ...prev, [type]: true }));
      setError((prev) => ({ ...prev, [type]: null }));

      const params = new URLSearchParams({
        page: pagination[type].page,
        limit: pagination[type].limit,
      });

      const endpoint =
        type === "role"
          ? "/admin/role-applications"
          : "/admin/boosting-applications";
      const response = await apiRequest.get(`${endpoint}?${params.toString()}`);

      if (response?.data?.success) {
        const data = Array.isArray(response?.data?.data)
          ? response.data.data
          : [];
        if (type === "role") {
          setRolePosts(data);
        } else {
          setBoostingPosts(data);
        }
        setPagination((prev) => ({
          ...prev,
          [type]: {
            ...prev[type],
            total: response?.data?.pagination?.total || 0,
          },
        }));
      } else {
        throw new Error(`Invalid response format for ${type} transactions`);
      }
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || `Failed to fetch ${type} transactions`;
      console.error(`Error fetching ${type} transactions:`, err);
      setError((prev) => ({ ...prev, [type]: errorMessage }));
      notification.error({
        message: "Error",
        description: errorMessage,
        placement: "topRight",
      });
    } finally {
      setLoading((prev) => ({ ...prev, [type]: false }));
    }
  };

  useEffect(() => {
    fetchPosts(activeTab);
  }, [activeTab, pagination[activeTab].page, pagination[activeTab].limit]);

  const handleApprove = async (record, type) => {
    if (
      !record?.userId ||
      !record?.[type === "role" ? "rolePackageId" : "boostingPackageId"]
    ) {
      notification.error({
        message: "Error",
        description: "Invalid record for approval",
        placement: "topRight",
      });
      return;
    }

    confirm({
      title: "Are you sure?",
      content: `Do you want to approve this ${type} purchase?`,
      okText: "Approve",
      okType: "primary",
      cancelText: "Cancel",
      onOk: async () => {
        try {
          setLoading((prev) => ({ ...prev, [type]: true }));
          const endpoint =
            type === "role"
              ? "/admin/role-activate"
              : "/admin/boosting-activate";
          const payload = {
            userId: record.userId,
            [type === "role" ? "rolePackageId" : "boostingPackageId"]:
              record[type === "role" ? "rolePackageId" : "boostingPackageId"],
          };

          const response = await apiRequest.post(endpoint, payload);
          if (response.data.success) {
            notification.success({
              message: "Success",
              description: `${
                type.charAt(0).toUpperCase() + type.slice(1)
              } package approved successfully`,
              placement: "topRight",
            });
            await fetchPosts(type); // Refetch to update table
          } else {
            throw new Error(
              response.data.message || `Failed to approve ${type} package`
            );
          }
        } catch (err) {
          const errorMessage =
            err.response?.data?.message || `Failed to approve ${type} package`;
          console.error(`Error approving ${type} package:`, err);
          notification.error({
            message: "Error",
            description: errorMessage,
            placement: "topRight",
          });
        } finally {
          setLoading((prev) => ({ ...prev, [type]: false }));
        }
      },
    });
  };

  const columns = (type) => [
    {
      title: "Username",
      dataIndex: "user",
      key: "username",
      render: (user) => (
        <span className="text-sm font-medium text-[#416577]">
          {user?.username || "-"}
        </span>
      ),
    },
    {
      title: "Email",
      dataIndex: "user",
      key: "email",
      render: (user) => (
        <span className="text-sm text-[#416577]/60">{user?.email || "-"}</span>
      ),
    },
    {
      title: "Phone",
      dataIndex: "user",
      key: "phone",
      render: (user) => (
        <span className="text-sm text-[#416577]/60">{user?.phone || "-"}</span>
      ),
    },
    {
      title: type === "role" ? "Purchase Role" : "Boosting Package",
      dataIndex: type === "role" ? "rolePackage" : "boostingPackage",
      key: type === "role" ? "purchaseRole" : "boostingPackage",
      render: (packageData) => (
        <span className="text-sm text-[#416577]/60">
          {packageData?.[type === "role" ? "roleName" : "packageName"] || "-"}
        </span>
      ),
    },
    {
      title: "Payment",
      dataIndex: "transaction",
      key: "amount",
      render: (transaction) => (
        <span className="text-sm text-[#416577]/60">
          {transaction?.amount ? `$${transaction.amount.toFixed(2)}` : "-"}
        </span>
      ),
    },
    {
      title: "Status",
      dataIndex: "transaction",
      key: "status",
      render: (transaction) => (
        <span
          className={`px-2 py-1 text-xs font-semibold rounded-full ${
            transaction?.status === "paid"
              ? "bg-[#4C924D]/10 text-[#4C924D]"
              : transaction?.status === "failed"
              ? "bg-[#E91D24]/10 text-[#E91D24]"
              : "bg-[#E1C521]/10 text-[#416577]"
          }`}
        >
          {transaction?.status
            ? transaction.status.charAt(0).toUpperCase() +
              transaction.status.slice(1)
            : "-"}
        </span>
      ),
    },
    {
      title: "Invoice",
      dataIndex: "transaction",
      key: "invoiceUrl",
      render: (transaction) =>
        transaction?.invoiceUrl ? (
          <Link
            to={transaction.invoiceUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-[#416577]/60 hover:text-[#416577]"
          >
            View Invoice
          </Link>
        ) : (
          <span className="text-sm text-[#416577]/60">-</span>
        ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space size="small">
          <Button
            type="text"
            icon={<EyeOutlined className="text-blue-600" />}
            onClick={() => {
              setViewRecord(record || {});
              setViewModalVisible(true);
            }}
            title="View Details"
            disabled={loading[type]}
          />
          <Button
            type="text"
            icon={<CheckCircleFilled className="text-[#4C924D]" />}
            onClick={() => handleApprove(record, type)}
            title="Approve"
            disabled={loading[type] || record?.transaction?.status === "paid"}
          />
        </Space>
      ),
    },
  ];

  const handleTabChange = (key) => {
    if (["role", "boosting"].includes(key)) {
      setActiveTab(key);
      if (!pagination[key].total) {
        fetchPosts(key);
      }
    }
  };

  return (
    <div className="p-3 space-y-3">
      <Title level={4}>Package Transactions</Title>
      <Tabs activeKey={activeTab} onChange={handleTabChange} type="card">
        <Tabs.TabPane tab="Role Package Transactions" key="role" />
        <Tabs.TabPane tab="Boosting Package Transactions" key="boosting" />
      </Tabs>

      {error[activeTab] && (
        <Card className="shadow-sm">
          <p className="text-red-500 text-sm">{error[activeTab]}</p>
        </Card>
      )}

      <Card className="shadow-sm overflow-x-auto">
        <div className="px-3 py-3">
          <h3 className="text-base font-medium text-[#416577]">
            {activeTab === "role"
              ? "Role Package Transactions"
              : "Boosting Package Transactions"}
          </h3>
        </div>
        <Table
          columns={columns(activeTab)}
          dataSource={activeTab === "role" ? rolePosts : boostingPosts}
          rowKey={(record) => record?.id || Math.random().toString()}
          pagination={false}
          size="small"
          bordered
          loading={loading[activeTab]}
          className="border-[#416577]/20 w-full"
          scroll={{ x: "max-content" }}
        />
      </Card>

      <Card className="shadow-sm">
        <div className="flex justify-between items-center">
          <Space>
            <span className="text-sm text-[#416577]/60">Show</span>
            <Select
              value={pagination[activeTab].limit}
              onChange={(value) =>
                setPagination((prev) => ({
                  ...prev,
                  [activeTab]: { ...prev[activeTab], page: 1, limit: value },
                }))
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
            current={pagination[activeTab].page}
            pageSize={pagination[activeTab].limit}
            total={pagination[activeTab].total}
            onChange={(page, pageSize) =>
              setPagination((prev) => ({
                ...prev,
                [activeTab]: { ...prev[activeTab], page, limit: pageSize },
              }))
            }
            showSizeChanger={false}
            size="small"
            showTotal={(total, range) =>
              total
                ? `Showing ${range[0]}-${range[1]} of ${total} entries`
                : "No entries"
            }
            style={{ color: "#416577" }}
            disabled={loading[activeTab]}
          />
        </div>
      </Card>

      <Modal
        title={`${
          activeTab === "role" ? "Role" : "Boosting"
        } Package Transaction Details`}
        open={viewModalVisible}
        onCancel={() => {
          setViewModalVisible(false);
          setViewRecord(null);
        }}
        footer={null}
        maskClosable={!loading[activeTab]}
      >
        {viewRecord ? (
          <div className="space-y-2">
            <p>
              <strong>Username:</strong> {viewRecord.user?.username || "-"}
            </p>
            <p>
              <strong>Email:</strong> {viewRecord.user?.email || "-"}
            </p>
            <p>
              <strong>Phone:</strong> {viewRecord.user?.phone || "-"}
            </p>
            <p>
              <strong>
                {activeTab === "role" ? "Purchase Role" : "Boosting Package"}:
              </strong>{" "}
              {viewRecord[
                activeTab === "role" ? "rolePackage" : "boostingPackage"
              ]?.[activeTab === "role" ? "roleName" : "packageName"] || "-"}
            </p>
            <p>
              <strong>Status:</strong>{" "}
              {viewRecord.transaction?.status
                ? viewRecord.transaction.status.charAt(0).toUpperCase() +
                  viewRecord.transaction.status.slice(1)
                : "-"}
            </p>
            <p>
              <strong>Amount:</strong>{" "}
              {viewRecord.transaction?.amount
                ? `$${viewRecord.transaction.amount.toFixed(2)}`
                : "-"}
            </p>
            <p>
              <strong>Invoice:</strong>{" "}
              {viewRecord.transaction?.invoiceUrl ? (
                <a
                  href={viewRecord.transaction.invoiceUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Invoice
                </a>
              ) : (
                "-"
              )}
            </p>
          </div>
        ) : (
          <p>No data available</p>
        )}
      </Modal>
    </div>
  );
};

export default RolePackageTransaction;
