// import {
//   Button,
//   Card,
//   Input,
//   Pagination,
//   Select,
//   Space,
//   Table,
//   Tooltip,
// } from "antd";
// import { LogOut, User } from "lucide-react";
// import { useEffect, useState } from "react";
// import { toast } from "react-hot-toast";
// import Swal from "sweetalert2";
// import { apiRequest } from "../../../lib/apiRequest";

// const { Option } = Select;

// const UserSessions = () => {
//   const [sessions, setSessions] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [pagination, setPagination] = useState({
//     page: 1,
//     limit: 10,
//     total: 0,
//   });
//   const [filters, setFilters] = useState({
//     email: "",
//     role: "all",
//   });
//   const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
//   const ROLE_OPTIONS = [
//     "all",
//     "user",
//     "admin",
//     "super_admin",
//     "agent_broker",
//     // "loan_officer",
//     // "property_manager",
//     // "homeowner_landlord",
//   ]; // Updated roles

//   useEffect(() => {
//     fetchSessions();
//   }, [pagination.page, pagination.limit, filters]);

//   const fetchSessions = async () => {
//     setLoading(true);
//     try {
//       const params = new URLSearchParams();
//       if (filters.email) params.append("email", filters.email);
//       if (filters.role !== "all") params.append("role", filters.role);
//       params.append("page", pagination.page);
//       params.append("limit", pagination.limit);

//       const response = await apiRequest.get(
//         `/admin/all-users-session?${params.toString()}`
//       );
//       if (response.data.success) {
//         setSessions(response.data.data || []);
//         setPagination((prev) => ({
//           ...prev,
//           total: response.data.pagination?.total || 0,
//         }));
//       } else {
//         toast.error("Failed to load user sessions");
//       }
//     } catch (err) {
//       console.error("Error fetching sessions:", err);
//       toast.error("Failed to load user sessions");
//       setSessions([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleTerminateSession = async (sessionId) => {
//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "You want to terminate this session?",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#3085d6",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, terminate it!",
//     });

//     if (result.isConfirmed) {
//       try {
//         setLoading(true);
//         await apiRequest.delete(`/admin/session/${sessionId}`);
//         setSessions(
//           sessions.map((session) =>
//             session.id === sessionId ? { ...session, isActive: false } : session
//           )
//         );
//         toast.success("Session terminated successfully");
//         Swal.fire({
//           icon: "success",
//           title: "Success!",
//           text: "Session terminated successfully",
//           timer: 1500,
//           showConfirmButton: false,
//         });
//       } catch (err) {
//         console.error("Error terminating session:", err);
//         toast.error("Failed to terminate session");
//         Swal.fire({
//           icon: "error",
//           title: "Error!",
//           text: "Failed to terminate session",
//         });
//       } finally {
//         setLoading(false);
//       }
//     }
//   };

//   const handleFilterReset = () => {
//     setFilters({ email: "", role: "all" });
//     setPagination((prev) => ({ ...prev, page: 1 }));
//   };

//   const sessionsColumns = [
//     {
//       title: "S.No.",
//       key: "serial",
//       render: (_, __, index) => (
//         <span className="text-sm text-[#416577]">
//           {(pagination.page - 1) * pagination.limit + index + 1}
//         </span>
//       ),
//       width: 120,
//       ellipsis: true,
//     },
//     {
//       title: "User",
//       dataIndex: "user",
//       key: "user",
//       render: (user) => (
//         <span className="text-sm text-[#416577]">
//           {user?.username || user?.email || "Unknown"}
//         </span>
//       ),
//       width: 180,
//       ellipsis: true,
//     },
//     {
//       title: "Email",
//       dataIndex: "user",
//       key: "email",
//       render: (user) => (
//         <span className="text-sm text-[#416577]/60">
//           {user?.email || "N/A"}
//         </span>
//       ),
//       width: 180,
//       ellipsis: true,
//     },
//     {
//       title: "Role",
//       dataIndex: "user",
//       key: "role",
//       render: (user) => (
//         <span className="text-sm text-[#416577]/60">
//           {user?.role
//             ? user.role
//                 .split("_")
//                 .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
//                 .join(" ")
//             : "N/A"}
//         </span>
//       ),
//       width: 160,
//       ellipsis: true,
//     },

//     {
//       title: "Device Info",
//       dataIndex: "deviceInfo",
//       key: "deviceInfo",
//       render: (deviceInfo) => {
//         const maxLength = 50;
//         const shortText =
//           deviceInfo && deviceInfo.length > maxLength
//             ? `${deviceInfo.slice(0, maxLength)}...`
//             : deviceInfo || "N/A";

//         return (
//           <Tooltip title={deviceInfo || "N/A"}>
//             <span className="text-sm text-[#416577]/60">{shortText}</span>
//           </Tooltip>
//         );
//       },
//       width: 200,
//       ellipsis: true,
//     },

//     {
//       title: "IP Address",
//       dataIndex: "deviceInfo",
//       key: "ipAddress",
//       render: (deviceInfo) => {
//         const ip = deviceInfo?.split("IP: ")[1] || "N/A";
//         return <span className="text-sm text-[#416577]/60">{ip}</span>;
//       },
//       width: 120,
//       ellipsis: true,
//     },
//     {
//       title: "Status",
//       dataIndex: "isActive",
//       key: "status",
//       render: (isActive) => (
//         <span
//           className={`px-2 py-1 text-xs font-semibold rounded-full ${
//             isActive
//               ? "bg-[#1677ff]/10 text-[#1677ff]"
//               : "bg-[#E91D24]/10 text-[#E91D24]"
//           }`}
//         >
//           {isActive ? "Active" : "Inactive"}
//         </span>
//       ),
//       width: 120,
//       ellipsis: true,
//     },
//     {
//       title: "Actions",
//       key: "actions",
//       render: (_, record) => (
//         <Space size="small">
//           {record.isCurrentUserSession ? (
//             <Tooltip title="You cannot logout the current session">
//               <Button ghost type="link" disabled className="-ml-2">
//                 Your Session
//               </Button>
//             </Tooltip>
//           ) : (
//             <Button
//               type="text"
//               icon={<LogOut size={16} className="text-[#E91D24]" />}
//               onClick={() => handleTerminateSession(record.id)}
//               title="Terminate Session"
//               className="hover:text-[#E91D24]/80"
//               disabled={loading}
//             />
//           )}
//         </Space>
//       ),
//       width: 140,
//     },
//   ];

//   return (
//     <div className="p-3 space-y-3">
//       {/* Filters */}
//       <Card className="shadow-sm">
//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//           <div>
//             <label className="block text-sm font-medium text-[#416577] mb-1">
//               Email
//             </label>
//             <Input
//               placeholder="Enter Email"
//               value={filters.email}
//               onChange={(e) =>
//                 setFilters((prev) => ({ ...prev, email: e.target.value }))
//               }
//               size="small"
//               style={{ borderColor: "#41657733" }}
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-[#416577] mb-1">
//               Role
//             </label>
//             <Select
//               value={filters.role}
//               onChange={(value) =>
//                 setFilters((prev) => ({ ...prev, role: value }))
//               }
//               size="small"
//               className="w-full"
//               style={{ borderColor: "#41657733" }}
//             >
//               {ROLE_OPTIONS.map((role) => (
//                 <Option key={role} value={role}>
//                   {role === "all"
//                     ? "All Roles"
//                     : role
//                         .split("_")
//                         .map(
//                           (word) => word.charAt(0).toUpperCase() + word.slice(1)
//                         )
//                         .join(" ")}
//                 </Option>
//               ))}
//             </Select>
//           </div>
//         </div>
//         <div className="flex justify-end mt-3">
//           <Button
//             size="small"
//             onClick={handleFilterReset}
//             style={{ backgroundColor: "#f5f5f5", color: "#416577" }}
//           >
//             Reset Filters
//           </Button>
//         </div>
//       </Card>

//       {/* Sessions Table */}
//       <Card className="shadow-sm">
//         <div className="px-3 py-3 flex justify-between items-center">
//           <h3 className="text-base font-medium text-[#416577]">
//             User Sessions
//           </h3>
//         </div>
//         <Table
//           columns={sessionsColumns}
//           dataSource={sessions}
//           rowKey="id"
//           pagination={false}
//           size="small"
//           bordered
//           loading={loading}
//           className="border-[#416577]/20"
//           // Enables horizontal scroll
//           scroll={{ x: "max-content" }}
//           headerStyle={{ backgroundColor: "#4165770d" }}
//         />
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
//     </div>
//   );
// };

// export default UserSessions;
import React from "react";
import {
  Button,
  Card,
  Input,
  Pagination,
  Select,
  Space,
  Table,
  Tooltip,
  Popconfirm,
} from "antd";
import { LogOut, User } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { apiRequest } from "../../../lib/apiRequest";

const { Option } = Select;

const UserSessions = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
  });
  const [filters, setFilters] = useState({
    email: "",
    role: "all",
  });
  const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
  const ROLE_OPTIONS = ["all", "user", "admin", "super_admin", "agent_broker"];

  useEffect(() => {
    fetchSessions();
  }, [pagination.page, pagination.limit, filters]); // Fixed: Changed pagination.pagination.limit to pagination.limit

  const fetchSessions = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.email) params.append("email", filters.email);
      if (filters.role !== "all") params.append("role", filters.role);
      params.append("page", pagination.page);
      params.append("limit", pagination.limit);

      const response = await apiRequest.get(
        `/admin/all-users-session?${params.toString()}`
      );
      if (response.data.success) {
        setSessions(response.data.data || []);
        setPagination((prev) => ({
          ...prev,
          total: response.data.pagination?.total || 0,
        }));
      } else {
        toast.error("Failed to load user sessions");
      }
    } catch (err) {
      console.error("Error fetching sessions:", err);
      toast.error("Failed to load user sessions");
      setSessions([]);
    } finally {
      setLoading(false);
    }
  };

  const handleTerminateSession = async (sessionId) => {
    try {
      setLoading(true);
      await apiRequest.delete(`/admin/session/${sessionId}`);
      setSessions(
        sessions.map((session) =>
          session.id === sessionId ? { ...session, isActive: false } : session
        )
      );
      toast.success("Session terminated successfully");
    } catch (err) {
      console.error("Error terminating session:", err);
      toast.error("Failed to terminate session");
    } finally {
      setLoading(false);
    }
  };

  const handleFilterReset = () => {
    setFilters({ email: "", role: "all" });
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const sessionsColumns = [
    {
      title: "S.No.",
      key: "serial",
      render: (_, __, index) => (
        <span className="text-sm text-[#416577]">
          {(pagination.page - 1) * pagination.limit + index + 1}
        </span>
      ),
      width: 120,
      ellipsis: true,
    },
    {
      title: "User",
      dataIndex: "user",
      key: "user",
      render: (user) => (
        <span className="text-sm text-[#416577]">
          {user?.username || user?.email || "Unknown"}
        </span>
      ),
      width: 180,
      ellipsis: true,
    },
    {
      title: "Email",
      dataIndex: "user",
      key: "email",
      render: (user) => (
        <span className="text-sm text-[#416577]/60">
          {user?.email || "N/A"}
        </span>
      ),
      width: 180,
      ellipsis: true,
    },
    {
      title: "Role",
      dataIndex: "user",
      key: "role",
      render: (user) => (
        <span className="text-sm text-[#416577]/60">
          {user?.role
            ? user.role
                .split("_")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ")
            : "N/A"}
        </span>
      ),
      width: 160,
      ellipsis: true,
    },
    {
      title: "Device Info",
      dataIndex: "deviceInfo",
      key: "deviceInfo",
      render: (deviceInfo) => {
        const maxLength = 50;
        const shortText =
          deviceInfo && deviceInfo.length > maxLength
            ? `${deviceInfo.slice(0, maxLength)}...`
            : deviceInfo || "N/A";

        return (
          <Tooltip title={deviceInfo || "N/A"}>
            <span className="text-sm text-[#416577]/60">{shortText}</span>
          </Tooltip>
        );
      },
      width: 200,
      ellipsis: true,
    },
    {
      title: "IP Address",
      dataIndex: "deviceInfo",
      key: "ipAddress",
      render: (deviceInfo) => {
        const ip = deviceInfo?.split("IP: ")[1] || "N/A";
        return <span className="text-sm text-[#416577]/60">{ip}</span>;
      },
      width: 120,
      ellipsis: true,
    },
    {
      title: "Status",
      dataIndex: "isActive",
      key: "status",
      render: (isActive) => (
        <span
          className={`px-2 py-1 text-xs font-semibold rounded-full ${
            isActive
              ? "bg-[#1677ff]/10 text-[#1677ff]"
              : "bg-[#E91D24]/10 text-[#E91D24]"
          }`}
        >
          {isActive ? "Active" : "Inactive"}
        </span>
      ),
      width: 120,
      ellipsis: true,
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space size="small">
          {record.isCurrentUserSession ? (
            <Tooltip title="You cannot logout the current session">
              <Button ghost type="link" disabled className="-ml-2">
                Your Session
              </Button>
            </Tooltip>
          ) : (
            <Popconfirm
              title="Are you sure?"
              description="Do you want to terminate this session?"
              onConfirm={() => handleTerminateSession(record.id)}
              okText="Yes, terminate it!"
              cancelText="No"
              okButtonProps={{ style: { backgroundColor: "#3085d6" } }}
              cancelButtonProps={{
                style: { backgroundColor: "#d33", color: "#fff" },
              }}
            >
              <Button
                type="text"
                icon={<LogOut size={16} className="text-[#E91D24]" />}
                title="Terminate Session"
                className="hover:text-[#E91D24]/80"
                disabled={loading}
              />
            </Popconfirm>
          )}
        </Space>
      ),
      width: 140,
    },
  ];

  return (
    <div className="p-3 space-y-3">
      {/* Filters */}
      <Card className="shadow-sm">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-[#416577] mb-1">
              Email
            </label>
            <Input
              placeholder="Enter Email"
              value={filters.email}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, email: e.target.value }))
              }
              size="small"
              style={{ borderColor: "#41657733" }}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#416577] mb-1">
              Role
            </label>
            <Select
              value={filters.role}
              onChange={(value) =>
                setFilters((prev) => ({ ...prev, role: value }))
              }
              size="small"
              className="w-full"
              style={{ borderColor: "#41657733" }}
            >
              {ROLE_OPTIONS.map((role) => (
                <Option key={role} value={role}>
                  {role === "all"
                    ? "All Roles"
                    : role
                        .split("_")
                        .map(
                          (word) => word.charAt(0).toUpperCase() + word.slice(1)
                        )
                        .join(" ")}
                </Option>
              ))}
            </Select>
          </div>
        </div>
        <div className="flex justify-end mt-3">
          <Button
            size="small"
            onClick={handleFilterReset}
            style={{ backgroundColor: "#f5f5f5", color: "#416577" }}
          >
            Reset Filters
          </Button>
        </div>
      </Card>

      {/* Sessions Table */}
      <Card className="shadow-sm">
        <div className="px-3 py-3 flex justify-between items-center">
          <h3 className="text-base font-medium text-[#416577]">
            User Sessions
          </h3>
        </div>
        <Table
          columns={sessionsColumns}
          dataSource={sessions}
          rowKey="id"
          pagination={false}
          size="small"
          bordered
          loading={loading}
          className="border-[#416577]/20"
          scroll={{ x: "max-content" }}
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
            onChange={(page, pageSize) =>
              setPagination((prev) => ({ ...prev, page, limit: pageSize }))
            }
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

export default UserSessions;
