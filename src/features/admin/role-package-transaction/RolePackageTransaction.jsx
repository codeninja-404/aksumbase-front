// import { CheckCircleFilled, EyeOutlined } from "@ant-design/icons";
// import {
//   Button,
//   Card,
//   Descriptions,
//   Modal,
//   notification,
//   Pagination,
//   Select,
//   Space,
//   Table,
//   Tabs,
//   Typography,
// } from "antd";
// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { apiRequest } from "../../../lib/apiRequest";

// const { Title } = Typography;
// const { Option } = Select;
// const { confirm } = Modal;

// const RolePackageTransaction = () => {
//   const [rolePosts, setRolePosts] = useState([]);
//   const [boostingPosts, setBoostingPosts] = useState([]);
//   const [loading, setLoading] = useState({ role: false, boosting: false });
//   const [error, setError] = useState({ role: null, boosting: null });
//   const [viewModalVisible, setViewModalVisible] = useState(false);
//   const [viewRecord, setViewRecord] = useState(null);
//   const [activeTab, setActiveTab] = useState("role");

//   const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
//   const [pagination, setPagination] = useState({
//     role: { page: 1, limit: PAGE_SIZE_OPTIONS[0], total: 0 },
//     boosting: { page: 1, limit: PAGE_SIZE_OPTIONS[0], total: 0 },
//   });

//   const fetchPosts = async (type) => {
//     if (!["role", "boosting"].includes(type)) {
//       console.error("Invalid type:", type);
//       return;
//     }

//     try {
//       setLoading((prev) => ({ ...prev, [type]: true }));
//       setError((prev) => ({ ...prev, [type]: null }));

//       const params = new URLSearchParams({
//         page: pagination[type].page,
//         limit: pagination[type].limit,
//       });

//       const endpoint =
//         type === "role"
//           ? "/admin/role-applications"
//           : "/admin/boosting-applications";
//       const response = await apiRequest.get(`${endpoint}?${params.toString()}`);

//       if (response?.data?.success) {
//         const data = Array.isArray(response?.data?.data)
//           ? response.data.data
//           : [];
//         if (type === "role") {
//           setRolePosts(data);
//         } else {
//           setBoostingPosts(data);
//         }
//         setPagination((prev) => ({
//           ...prev,
//           [type]: {
//             ...prev[type],
//             total: response?.data?.pagination?.total || 0,
//           },
//         }));
//       } else {
//         throw new Error(`Invalid response format for ${type} transactions`);
//       }
//     } catch (err) {
//       const errorMessage =
//         err.response?.data?.message || `Failed to fetch ${type} transactions`;
//       console.error(`Error fetching ${type} transactions:`, err);
//       setError((prev) => ({ ...prev, [type]: errorMessage }));
//       notification.error({
//         message: "Error",
//         description: errorMessage,
//         placement: "topRight",
//       });
//     } finally {
//       setLoading((prev) => ({ ...prev, [type]: false }));
//     }
//   };

//   useEffect(() => {
//     fetchPosts(activeTab);
//   }, [activeTab, pagination[activeTab].page, pagination[activeTab].limit]);

//   const handleApprove = async (record, type) => {
//     if (
//       !record?.userId ||
//       !record?.[type === "role" ? "rolePackageId" : "boostingPackageId"]
//     ) {
//       notification.error({
//         message: "Error",
//         description: "Invalid record for approval",
//         placement: "topRight",
//       });
//       return;
//     }

//     confirm({
//       title: "Are you sure?",
//       content: `Do you want to approve this ${type} purchase?`,
//       okText: "Approve",
//       okType: "primary",
//       cancelText: "Cancel",
//       onOk: async () => {
//         try {
//           setLoading((prev) => ({ ...prev, [type]: true }));
//           const endpoint =
//             type === "role"
//               ? "/admin/role-activate"
//               : "/admin/boosting-activate";
//           const payload = {
//             userId: record.userId,
//             [type === "role" ? "rolePackageId" : "boostingPackageId"]:
//               record[type === "role" ? "rolePackageId" : "boostingPackageId"],
//           };

//           const response = await apiRequest.post(endpoint, payload);
//           if (response.data.success) {
//             notification.success({
//               message: "Success",
//               description: `${
//                 type.charAt(0).toUpperCase() + type.slice(1)
//               } package approved successfully`,
//               placement: "topRight",
//             });
//             await fetchPosts(type); // Refetch to update table
//           } else {
//             throw new Error(
//               response.data.message || `Failed to approve ${type} package`
//             );
//           }
//         } catch (err) {
//           const errorMessage =
//             err.response?.data?.message || `Failed to approve ${type} package`;
//           console.error(`Error approving ${type} package:`, err);
//           notification.error({
//             message: "Error",
//             description: errorMessage,
//             placement: "topRight",
//           });
//         } finally {
//           setLoading((prev) => ({ ...prev, [type]: false }));
//         }
//       },
//     });
//   };

//   const columns = (type) => [
//     {
//       title: "Username",
//       dataIndex: "user",
//       key: "username",
//       ellipsis: true,
//       width: 150,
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
//       ellipsis: true,
//       width: 150,
//       render: (user) => (
//         <span className="text-sm text-[#416577]/60">{user?.email || "-"}</span>
//       ),
//     },
//     {
//       title: "Phone",
//       dataIndex: "user",
//       ellipsis: true,
//       width: 150,
//       key: "phone",
//       render: (user) => (
//         <span className="text-sm text-[#416577]/60">{user?.phone || "-"}</span>
//       ),
//     },
//     {
//       title: type === "role" ? "Purchase Role" : "Boosting Package",
//       dataIndex: type === "role" ? "rolePackage" : "boostingPackage",
//       key: type === "role" ? "purchaseRole" : "boostingPackage",
//       ellipsis: true,
//       width: 150,
//       render: (packageData) => (
//         <span className="text-sm text-[#416577]/60">
//           {packageData?.[type === "role" ? "roleName" : "packageName"] || "-"}
//         </span>
//       ),
//     },
//     {
//       title: "Payment",
//       dataIndex: "transaction",
//       key: "transaction",
//       ellipsis: true,
//       width: 150,
//       render: (_, transaction) => {
//         console.log(transaction?.transactions, "transaction");
//         return (
//           <span className="text-sm text-[#416577]/60">
//             {transaction?.transactions[0]?.amount
//               ? `${transaction?.transactions[0]?.amount}`
//               : "-"}
//           </span>
//         );
//       },
//     },
//     {
//       title: "Status",
//       dataIndex: "transaction",
//       key: "status",
//       ellipsis: true,
//       width: 150,
//       render: (_, transaction) => (
//         <span
//           className={`px-2 py-1 text-xs font-semibold rounded-full ${
//             transaction?.transactions[0]?.status === "paid"
//               ? "bg-[#1677ff]/10 text-[#1677ff]"
//               : transaction?.transactions[0]?.status === "failed"
//               ? "bg-[#E91D24]/10 text-[#E91D24]"
//               : "bg-[#E1C521]/10 text-[#416577]"
//           }`}
//         >
//           {transaction?.transactions[0]?.status
//             ? transaction?.transactions[0]?.status.charAt(0).toUpperCase() +
//               transaction?.transactions[0]?.status.slice(1)
//             : "-"}
//         </span>
//       ),
//     },
//     {
//       title: "Invoice",
//       dataIndex: "transaction",
//       key: "invoiceUrl",
//       ellipsis: true,
//       width: 150,
//       render: (_, transaction) =>
//         transaction?.transactions[0]?.invoiceUrl ? (
//           <Link
//             to={transaction?.transactions[0].invoiceUrl}
//             target="_blank"
//             rel="noreferrer"
//             className="text-sm text-[#416577]/60 hover:text-[#416577]"
//           >
//             View Invoice
//           </Link>
//         ) : (
//           <span className="text-sm text-[#416577]/60">-</span>
//         ),
//     },
//     {
//       title: "Actions",
//       key: "actions",
//       render: (_, record) => (
//         <Space size="small">
//           <Button
//             // type="text"
//             variant="outlined"
//             icon={<EyeOutlined className="text-blue-600" />}
//             onClick={() => {
//               setViewRecord(record || {});
//               setViewModalVisible(true);
//             }}
//             title="View Details"
//             disabled={loading[type]}
//           />

//           {record?.isActive ? (
//             <Button
//               // type="text"
//               variant="outlined"
//               icon={<CheckCircleFilled className="text-orange-500" />}
//               onClick={() => handleApprove(record, type)}
//               title="Already Approve"
//               disabled
//             />
//           ) : (
//             <Button
//               // type="text"
//               variant="outlined"
//               icon={<CheckCircleFilled className="text-[#1677ff]" />}
//               onClick={() => handleApprove(record, type)}
//               title="Approve"
//               disabled={loading[type] || record?.transaction?.status === "paid"}
//             />
//           )}
//         </Space>
//       ),
//       ellipsis: true,
//       width: 150,
//     },
//   ];

//   const handleTabChange = (key) => {
//     if (["role", "boosting"].includes(key)) {
//       setActiveTab(key);
//       if (!pagination[key].total) {
//         fetchPosts(key);
//       }
//     }
//   };

//   return (
//     <div className="p-3 space-y-3">
//       <Card className="shadow-sm">
//         {" "}
//         <Tabs activeKey={activeTab} onChange={handleTabChange}>
//           <Tabs.TabPane tab="Role Package Transactions" key="role" />
//           {/* <Tabs.TabPane tab="Boosting Package Transactions" key="boosting" /> */}
//         </Tabs>
//       </Card>

//       {error[activeTab] && (
//         <Card className="shadow-sm">
//           <p className="text-red-500 text-sm">{error[activeTab]}</p>
//         </Card>
//       )}

//       <Card className="shadow-sm overflow-x-auto">
//         <div className="px-3 py-3">
//           <h3 className="text-base font-medium text-[#416577]">
//             {activeTab === "role"
//               ? "Role Package Transactions"
//               : "Boosting Package Transactions"}
//           </h3>
//         </div>
//         <div className="w-full overflow-x-auto">
//           <Table
//             columns={columns(activeTab)}
//             dataSource={activeTab === "role" ? rolePosts : boostingPosts}
//             rowKey={(record) => record?.id || Math.random().toString()}
//             pagination={false}
//             size="small"
//             bordered
//             loading={loading[activeTab]}
//             className="border-[#416577]/20 min-w-[800px]"
//           />
//         </div>
//       </Card>

//       <Card className="shadow-sm">
//         <div className="flex justify-between items-center">
//           <Space>
//             <span className="text-sm text-[#416577]/60">Show</span>
//             <Select
//               value={pagination[activeTab].limit}
//               onChange={(value) =>
//                 setPagination((prev) => ({
//                   ...prev,
//                   [activeTab]: { ...prev[activeTab], page: 1, limit: value },
//                 }))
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
//             current={pagination[activeTab].page}
//             pageSize={pagination[activeTab].limit}
//             total={pagination[activeTab].total}
//             onChange={(page, pageSize) =>
//               setPagination((prev) => ({
//                 ...prev,
//                 [activeTab]: { ...prev[activeTab], page, limit: pageSize },
//               }))
//             }
//             showSizeChanger={false}
//             size="small"
//             showTotal={(total, range) =>
//               total
//                 ? `Showing ${range[0]}-${range[1]} of ${total} entries`
//                 : "No entries"
//             }
//             style={{ color: "#416577" }}
//             disabled={loading[activeTab]}
//           />
//         </div>
//       </Card>

//       <Modal
//         title={`${
//           activeTab === "role" ? "Role" : "Boosting"
//         } Package Transaction Details`}
//         open={viewModalVisible}
//         onCancel={() => {
//           setViewModalVisible(false);
//           setViewRecord(null);
//         }}
//         footer={null}
//         maskClosable={!loading[activeTab]}
//       >
//         {viewRecord ? (
//           <Descriptions
//             title="User Purchase Details"
//             column={1}
//             bordered
//             size="small"
//             labelStyle={{ fontWeight: 500, color: "#2C3E50", width: 160 }}
//             contentStyle={{ color: "#416577" }}
//           >
//             <Descriptions.Item label="Username">
//               {viewRecord.user?.username || "-"}
//             </Descriptions.Item>

//             <Descriptions.Item label="Email">
//               {viewRecord.user?.email || "-"}
//             </Descriptions.Item>

//             <Descriptions.Item label="Phone">
//               {viewRecord.user?.phone || "-"}
//             </Descriptions.Item>

//             <Descriptions.Item
//               label={
//                 activeTab === "role" ? "Purchase Role" : "Boosting Package"
//               }
//             >
//               {viewRecord[
//                 activeTab === "role" ? "rolePackage" : "boostingPackage"
//               ]?.[activeTab === "role" ? "roleName" : "packageName"] || "-"}
//             </Descriptions.Item>

//             <Descriptions.Item label="Status">
//               {viewRecord?.transactions?.[0]?.status
//                 ? viewRecord.transactions[0].status.charAt(0).toUpperCase() +
//                   viewRecord.transactions[0].status.slice(1)
//                 : "-"}
//             </Descriptions.Item>

//             <Descriptions.Item label="Amount">
//               {viewRecord?.transactions?.[0]?.amount
//                 ? `$${viewRecord.transactions[0].amount.toFixed(2)}`
//                 : "-"}
//             </Descriptions.Item>

//             <Descriptions.Item label="Invoice">
//               {viewRecord?.transactions?.[0]?.invoiceUrl ? (
//                 <Link
//                   href={viewRecord.transactions[0].invoiceUrl}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                 >
//                   View Invoice
//                 </Link>
//               ) : (
//                 "-"
//               )}
//             </Descriptions.Item>
//           </Descriptions>
//         ) : (
//           <Text type="secondary">No data available</Text>
//         )}
//       </Modal>
//     </div>
//   );
// };

// export default RolePackageTransaction;
import { CheckCircleFilled, EyeOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Descriptions,
  Modal,
  notification,
  Pagination,
  Select,
  Space,
  Table,
  Tabs,
  Typography,
} from "antd";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../../../lib/apiRequest";

const { Text } = Typography;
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
            await fetchPosts(type);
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

  // Columns for the nested transactions table
  const transactionColumns = [
    {
      title: "Transaction ID",
      dataIndex: "id",
      key: "id",
      ellipsis: true,
      width: 150,
      render: (id) => (
        <span className="text-sm text-[#416577]/60">{id || "-"}</span>
      ),
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      ellipsis: true,
      width: 100,
      render: (amount) => (
        <span className="text-sm text-[#416577]/60">
          {amount ? `$${amount.toFixed(2)}` : "-"}
        </span>
      ),
    },
    {
      title: "Currency",
      dataIndex: "currency",
      key: "currency",
      ellipsis: true,
      width: 100,
      render: (currency) => (
        <span className="text-sm text-[#416577]/60">
          {currency?.toUpperCase() || "-"}
        </span>
      ),
    },
    {
      title: "Method",
      dataIndex: "method",
      key: "method",
      ellipsis: true,
      width: 100,
      render: (method) => (
        <span className="text-sm text-[#416577]/60">
          {method ? method.charAt(0).toUpperCase() + method.slice(1) : "-"}
        </span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      ellipsis: true,
      width: 100,
      render: (status) => (
        <span
          className={`px-2 py-1 text-xs font-semibold rounded-full ${
            status === "paid"
              ? "bg-[#1677ff]/10 text-[#1677ff]"
              : status === "failed"
              ? "bg-[#E91D24]/10 text-[#E91D24]"
              : "bg-[#E1C521]/10 text-[#416577]"
          }`}
        >
          {status ? status.charAt(0).toUpperCase() + status.slice(1) : "-"}
        </span>
      ),
    },
    {
      title: "Invoice",
      dataIndex: "invoiceUrl",
      key: "invoiceUrl",
      ellipsis: true,
      width: 100,
      render: (invoiceUrl) =>
        invoiceUrl ? (
          <Link
            to={invoiceUrl}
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
      title: "Created At",
      dataIndex: "createdAt",
      key: "createdAt",
      ellipsis: true,
      width: 150,
      render: (createdAt) => (
        <span className="text-sm text-[#416577]/60">
          {createdAt ? new Date(createdAt).toLocaleString() : "-"}
        </span>
      ),
    },
  ];

  const columns = (type) => [
    {
      title: "Username",
      dataIndex: "user",
      key: "username",
      ellipsis: true,
      width: 150,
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
      ellipsis: true,
      width: 150,
      render: (user) => (
        <span className="text-sm text-[#416577]/60">{user?.email || "-"}</span>
      ),
    },
    {
      title: "Phone",
      dataIndex: "user",
      ellipsis: true,
      width: 150,
      key: "phone",
      render: (user) => (
        <span className="text-sm text-[#416577]/60">{user?.phone || "-"}</span>
      ),
    },
    {
      title: type === "role" ? "Purchase Role" : "Boosting Package",
      dataIndex: type === "role" ? "rolePackage" : "boostingPackage",
      key: type === "role" ? "purchaseRole" : "boostingPackage",
      ellipsis: true,
      width: 150,
      render: (packageData) => (
        <span className="text-sm text-[#416577]/60">
          {packageData?.[type === "role" ? "roleName" : "packageName"] || "-"}
        </span>
      ),
    },
    {
      title: "Payment",
      dataIndex: "transactions",
      key: "payment",
      ellipsis: true,
      width: 150,
      render: (transactions) => (
        <span className="text-sm text-[#416577]/60">
          {transactions?.length > 0
            ? `$${transactions[0].amount.toFixed(2)} (${
                transactions.length
              } total)`
            : "-"}
        </span>
      ),
    },
    {
      title: "Status",
      dataIndex: "transactions",
      key: "status",
      ellipsis: true,
      width: 150,
      render: (transactions) => (
        <span
          className={`px-2 py-1 text-xs font-semibold rounded-full ${
            transactions?.[0]?.status === "paid"
              ? "bg-[#1677ff]/10 text-[#1677ff]"
              : transactions?.[0]?.status === "failed"
              ? "bg-[#E91D24]/10 text-[#E91D24]"
              : "bg-[#E1C521]/10 text-[#416577]"
          }`}
        >
          {transactions?.[0]?.status
            ? transactions[0].status.charAt(0).toUpperCase() +
              transactions[0].status.slice(1)
            : "-"}
        </span>
      ),
    },
    {
      title: "Invoice",
      dataIndex: "transactions",
      key: "invoiceUrl",
      ellipsis: true,
      width: 150,
      render: (transactions) =>
        transactions?.[0]?.invoiceUrl ? (
          <Link
            to={transactions[0].invoiceUrl}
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
            variant="outlined"
            icon={<EyeOutlined className="text-blue-600" />}
            onClick={() => {
              setViewRecord(record || {});
              setViewModalVisible(true);
            }}
            title="View Details"
            disabled={loading[type]}
          />
          {record?.isActive ? (
            <Button
              variant="outlined"
              icon={<CheckCircleFilled className="text-orange-500" />}
              title="Already Approved"
              disabled
            />
          ) : (
            <Button
              variant="outlined"
              icon={<CheckCircleFilled className="text-[#1677ff]" />}
              onClick={() => handleApprove(record, type)}
              title="Approve"
              disabled={
                loading[type] ||
                !record?.transactions?.some((t) => t.status === "paid")
              }
            />
          )}
        </Space>
      ),
      ellipsis: true,
      width: 150,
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
      <Card className="shadow-sm">
        <Tabs activeKey={activeTab} onChange={handleTabChange}>
          <Tabs.TabPane tab="Role Package Transactions" key="role" />
          {/* <Tabs.TabPane tab="Boosting Package Transactions" key="boosting" /> */}
        </Tabs>
      </Card>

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
        <div className="w-full overflow-x-auto">
          <Table
            columns={columns(activeTab)}
            dataSource={activeTab === "role" ? rolePosts : boostingPosts}
            rowKey={(record) => record?.id || Math.random().toString()}
            pagination={false}
            size="small"
            bordered
            loading={loading[activeTab]}
            className="border-[#416577]/20 min-w-[800px]"
            expandable={{
              expandedRowRender: (record) => (
                <Table
                  columns={transactionColumns}
                  dataSource={record.transactions || []}
                  rowKey={(transaction) => transaction.id}
                  pagination={false}
                  size="small"
                  bordered
                  className="border-[#416577]/20"
                />
              ),
              rowExpandable: (record) => record.transactions?.length > 0,
            }}
          />
        </div>
      </Card>

      <Card className="shadow-sm">
        <div className="flex justify-between items-center">
          <Space>
            <span className="text-sm text-[#416577]/60">Show</span>
            <Select
              社交:value={pagination[activeTab].limit}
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
          <>
            <Descriptions
              title="User Purchase Details"
              column={1}
              bordered
              size="small"
              labelStyle={{ fontWeight: 500, color: "#2C3E50", width: 160 }}
              contentStyle={{ color: "#416577" }}
            >
              <Descriptions.Item label="Username">
                {viewRecord.user?.username || "-"}
              </Descriptions.Item>
              <Descriptions.Item label="Email">
                {viewRecord.user?.email || "-"}
              </Descriptions.Item>
              <Descriptions.Item label="Phone">
                {viewRecord.user?.phone || "-"}
              </Descriptions.Item>
              <Descriptions.Item
                label={
                  activeTab === "role" ? "Purchase Role" : "Boosting Package"
                }
              >
                {viewRecord[
                  activeTab === "role" ? "rolePackage" : "boostingPackage"
                ]?.[activeTab === "role" ? "roleName" : "packageName"] || "-"}
              </Descriptions.Item>
            </Descriptions>
            <div className="mt-4">
              <h4 className="text-sm font-medium text-[#2C3E50]">
                Transactions
              </h4>
              <div className="w-full overflow-x-auto">
                <Table
                  columns={transactionColumns}
                  dataSource={viewRecord.transactions || []}
                  rowKey={(transaction) => transaction.id}
                  pagination={false}
                  size="small"
                  bordered
                  className="border-[#416577]/20"
                />
              </div>
            </div>
          </>
        ) : (
          <Text type="secondary">No data available</Text>
        )}
      </Modal>
    </div>
  );
};

export default RolePackageTransaction;
