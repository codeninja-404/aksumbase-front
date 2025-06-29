// import React, { useState } from "react";
// import {
//   EnvelopeIcon,
//   UserGroupIcon,
//   ChartBarIcon,
//   BellIcon,
//   PlusIcon,
//   PencilIcon,
//   TrashIcon,
//   ArchiveBoxIcon,
// } from "@heroicons/react/24/outline";

// const Newsletter = () => {
//   const [activeTab, setActiveTab] = useState("builder");

//   const tabs = [
//     { id: "builder", name: "Newsletter Builder" },
//     { id: "segments", name: "User Segments" },
//     // { id: "analytics", name: "Campaign Analytics" },
//     // { id: "notifications", name: "System Notifications" },
//   ];

//   const filters = {
//     status: ["All Status", "Draft", "Scheduled", "Sent", "Archived"],
//     type: [
//       "All Types",
//       "Weekly Listings",
//       "Market Trends",
//       "New Agents",
//       "Promo Offers",
//     ],
//     segment: ["All Segments", "Buyers", "Sellers", "Agents", "Landlords"],
//   };

//   const sampleNewsletters = [
//     {
//       id: 1,
//       title: "Weekly Property Digest",
//       type: "Weekly Listings",
//       segment: "Buyers",
//       status: "Scheduled",
//       date: "2024-04-15",
//       recipients: 1250,
//       openRate: "45%",
//       clickRate: "12%",
//     },
//     {
//       id: 2,
//       title: "Market Trends Report",
//       type: "Market Trends",
//       segment: "Agents",
//       status: "Draft",
//       date: "2024-04-16",
//       recipients: 0,
//       openRate: "0%",
//       clickRate: "0%",
//     },
//     // Add more sample newsletters as needed
//   ];

//   return (
//     <div className="space-y-6">
//       {/* Header with Create Button */}
//       <div className="flex justify-between items-center">
//         <h2 className="text-2xl font-bold text-gray-900">
//           Newsletter & Communications
//         </h2>
//         <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700">
//           <PlusIcon className="h-5 w-5 mr-2" />
//           Create New Newsletter
//         </button>
//       </div>

//       {/* Tabs */}
//       <div className="border-b border-gray-200">
//         <nav className="-mb-px flex space-x-8">
//           {tabs.map((tab) => (
//             <button
//               key={tab.id}
//               onClick={() => setActiveTab(tab.id)}
//               className={`${
//                 activeTab === tab.id
//                   ? "border-indigo-500 text-indigo-600"
//                   : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
//               } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
//             >
//               {tab.name}
//             </button>
//           ))}
//         </nav>
//       </div>

//       {/* Filters */}
//       <div className="bg-white shadow rounded-lg p-4">
//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//           {Object.entries(filters).map(([key, options]) => (
//             <div key={key}>
//               <label
//                 htmlFor={key}
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 {key.charAt(0).toUpperCase() + key.slice(1)}
//               </label>
//               <select
//                 id={key}
//                 name={key}
//                 className="mt-1 block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
//               >
//                 {options.map((option) => (
//                   <option key={option} value={option}>
//                     {option}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Content Area */}
//       <div className="bg-white shadow rounded-lg">
//         <div className="px-4 py-5 sm:px-6">
//           <h3 className="text-lg leading-6 font-medium text-gray-900">
//             {activeTab === "builder" && "Newsletter Builder"}
//             {activeTab === "segments" && "User Segments"}
//             {/* {activeTab === "analytics" && "Campaign Analytics"}
//             {activeTab === "notifications" && "System Notifications"} */}
//           </h3>
//         </div>
//         <div className="border-t border-gray-200">
//           <div className="overflow-x-auto">
//             <table className="min-w-full divide-y divide-gray-200">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th
//                     scope="col"
//                     className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                   >
//                     Title
//                   </th>
//                   <th
//                     scope="col"
//                     className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                   >
//                     Type
//                   </th>
//                   <th
//                     scope="col"
//                     className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                   >
//                     Segment
//                   </th>
//                   <th
//                     scope="col"
//                     className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                   >
//                     Status
//                   </th>
//                   <th
//                     scope="col"
//                     className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                   >
//                     Date
//                   </th>
//                   <th
//                     scope="col"
//                     className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                   >
//                     Performance
//                   </th>
//                   <th
//                     scope="col"
//                     className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                   >
//                     Actions
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200">
//                 {sampleNewsletters.map((newsletter) => (
//                   <tr key={newsletter.id}>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="text-sm font-medium text-gray-900">
//                         {newsletter.title}
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
//                         {newsletter.type}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                       {newsletter.segment}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <span
//                         className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
//                           newsletter.status === "Scheduled"
//                             ? "bg-green-100 text-green-800"
//                             : newsletter.status === "Draft"
//                             ? "bg-yellow-100 text-yellow-800"
//                             : "bg-gray-100 text-gray-800"
//                         }`}
//                       >
//                         {newsletter.status}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                       {newsletter.date}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="text-sm text-gray-900">
//                         Recipients: {newsletter.recipients}
//                       </div>
//                       <div className="text-sm text-gray-900">
//                         Open Rate: {newsletter.openRate}
//                       </div>
//                       <div className="text-sm text-gray-900">
//                         Click Rate: {newsletter.clickRate}
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                       <div className="flex space-x-2">
//                         <button className="text-blue-600 hover:text-blue-900">
//                           <PencilIcon className="h-5 w-5" />
//                         </button>
//                         <button className="text-red-600 hover:text-red-900">
//                           <TrashIcon className="h-5 w-5" />
//                         </button>
//                         <button className="text-gray-600 hover:text-gray-900">
//                           <ArchiveBoxIcon className="h-5 w-5" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>

//       {/* Performance Summary */}
//       <div className="bg-white shadow rounded-lg p-4">
//         <h3 className="text-lg font-medium text-gray-900 mb-4">
//           Campaign Performance
//         </h3>
//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
//           <div className="bg-gray-50 p-4 rounded-lg">
//             <div className="text-sm font-medium text-gray-500">
//               Total Recipients
//             </div>
//             <div className="mt-1 text-2xl font-semibold text-gray-900">
//               12,500
//             </div>
//             <div className="text-sm text-green-600">+15% from last month</div>
//           </div>
//           <div className="bg-gray-50 p-4 rounded-lg">
//             <div className="text-sm font-medium text-gray-500">
//               Average Open Rate
//             </div>
//             <div className="mt-1 text-2xl font-semibold text-gray-900">45%</div>
//             <div className="text-sm text-green-600">+5% from last month</div>
//           </div>
//           <div className="bg-gray-50 p-4 rounded-lg">
//             <div className="text-sm font-medium text-gray-500">
//               Average Click Rate
//             </div>
//             <div className="mt-1 text-2xl font-semibold text-gray-900">12%</div>
//             <div className="text-sm text-red-600">-2% from last month</div>
//           </div>
//           <div className="bg-gray-50 p-4 rounded-lg">
//             <div className="text-sm font-medium text-gray-500">
//               Unsubscribe Rate
//             </div>
//             <div className="mt-1 text-2xl font-semibold text-gray-900">
//               0.8%
//             </div>
//             <div className="text-sm text-green-600">-0.2% from last month</div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Newsletter;
import React, { useState } from "react";
import { Trash } from "lucide-react";
import { Card, Table, Select, Space, Button, message, Modal } from "antd";
import useNewsletters from "../../../hooks/useNewsletters";
import CreateNewsletterModal from "./CreateNewsletterModal";
import UpdateNewsletterModal from "./UpdateNewsletterModal";
import apiRequest from "../../../lib/apiRequest";

const { Option } = Select;

const Newsletter = () => {
  const [filter, setFilters] = useState({
    status: "All Status",
    segment: "All Segments",
    type: "All Types",
    page: 1,
    limit: 10,
  });

  const { newsletters, pagination, loading, summary, refetch } =
    useNewsletters(filter);

  const filters = {
    status: ["All Status", "Draft", "Sent", "Archived"],
    type: [
      "All Types",
      "Weekly Listings",
      "Market Trends",
      "New Agents",
      "Promo Offers",
    ],
    segment: [
      "All Segments",
      "homeowner_landlord",
      "agent_broker",
      "property_manager",
      "user",
    ],
  };

  const displaySegment = (segment) =>
    segment.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      page: 1, // reset page on filter change
    }));
  };

  const columns = [
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      render: (title) => (
        <span className="text-sm font-medium text-[#416577]">{title}</span>
      ),
    },
    {
      title: "Type",
      dataIndex: "type",
      key: "type",
      render: (type) => (
        <span className="text-sm text-[#416577]/60">{type}</span>
      ),
    },
    {
      title: "Segment",
      dataIndex: "segment",
      key: "segment",
      render: (segment) => (
        <span className="text-sm text-[#416577]/60">
          {displaySegment(segment)}
        </span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => {
        const statusValue = status?.toLowerCase();

        let colorClass = "bg-gray-100 text-[#416577]/60";
        let label = status;

        if (statusValue === "sent") {
          colorClass = "bg-green-100 text-[#1677ff]";
          label = "Sent";
        } else if (statusValue === "draft") {
          colorClass = "bg-yellow-100 text-yellow-800";
          label = "Draft";
        } else if (statusValue === "archived") {
          colorClass = "bg-gray-300 text-gray-700";
          label = "Archived";
        }

        return (
          <span
            className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${colorClass}`}
          >
            {label}
          </span>
        );
      },
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      render: (date) => (
        <span className="text-sm text-[#416577]/60">
          {new Date(date).toLocaleDateString()}
        </span>
      ),
    },
    {
      title: "Performance",
      key: "performance",
      render: (_, record) => {
        const recipients = record.recipients || 0;

        const openRate =
          recipients > 0 ? ((record.openRate || 0) / recipients) * 100 : 0;

        const clickRate =
          recipients > 0 ? ((record.clickRate || 0) / recipients) * 100 : 0;

        return (
          <div className="text-sm text-[#416577]/60">
            <div>Recipients: {recipients}</div>
            <div>Open Rate: {openRate.toFixed(2)}%</div>
            <div>Click Rate: {clickRate.toFixed(2)}%</div>
          </div>
        );
      },
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => {
        const handleDelete = () => {
          Modal.confirm({
            title: "Are you sure you want to delete this newsletter?",
            content: `Title: ${record.title}`,
            okText: "Yes, Delete",
            okType: "danger",
            cancelText: "Cancel",
            onOk: async () => {
              try {
                await apiRequest.delete(`/admin/newsletters/${record.id}`);
                message.success("Newsletter deleted successfully");
                refetch();
              } catch (error) {
                console.error(error);
                message.error("Failed to delete newsletter");
              }
            },
          });
        };

        return (
          <Space>
            <UpdateNewsletterModal onUpdated={refetch} newsletter={record} />
            <Button
              type="link"
              size="small"
              className="!text-red-600"
              onClick={handleDelete}
            >
              <Trash className="h-4 w-4" />
            </Button>
          </Space>
        );
      },
    },
  ];

  return (
    <div className="p-3 space-y-3">
      {/* Header */}
      <Card className="shadow-sm">
        <div className="px-3 py-3">
          <h3 className="text-base font-medium text-[#416577]">
            Newsletter Management
          </h3>
        </div>
      </Card>

      {/* Filters */}
      <Card className="shadow-sm">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 p-3">
          {Object.entries(filters).map(([key, options]) => (
            <div key={key}>
              <label className="block text-sm font-medium text-[#416577] mb-1">
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </label>
              <Select
                value={filter[key]}
                size="small"
                style={{ width: "100%", borderColor: "#41657733" }}
                onChange={(val) => handleFilterChange(key, val)}
              >
                {options.map((option) => (
                  <Option key={option} value={option}>
                    {option === "All Segments" ||
                    option === "All Status" ||
                    option === "All Types"
                      ? option
                      : key === "segment"
                      ? displaySegment(option)
                      : option}
                  </Option>
                ))}
              </Select>
            </div>
          ))}
          <div>
            <label className="block text-sm font-medium text-[#416577] mb-1">
              &nbsp;
            </label>
            <CreateNewsletterModal refetch={refetch} />
          </div>
        </div>
      </Card>

      {/* Table */}
      <Card className="shadow-sm">
        <Table
          columns={columns}
          dataSource={newsletters}
          rowKey="id"
          pagination={{
            current: filter.page,
            pageSize: filter.limit,
            total: pagination?.total,
            onChange: (page, pageSize) =>
              setFilters((prev) => ({ ...prev, page, limit: pageSize })),
          }}
          loading={loading}
          size="small"
          bordered
          className="border-[#416577]/20"
          scroll={{ x: "max-content" }}
        />
      </Card>

      {/* Performance Summary */}
      <Card className="shadow-sm">
        <div className="px-3 py-3">
          <h3 className="text-base font-medium text-[#416577]">
            Campaign Performance
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-4 p-3">
          <Card className="shadow-sm">
            <div className="p-4">
              <div className="text-sm font-medium text-[#416577]/60">
                Total Recipients
              </div>
              <div className="mt-1 text-2xl font-semibold text-[#416577]">
                {summary?.totalRecipients?.toFixed(2)?.toLocaleString() ?? 0}
              </div>
            </div>
          </Card>
          <Card className="shadow-sm">
            <div className="p-4">
              <div className="text-sm font-medium text-[#416577]/60">
                Average Open Rate
              </div>
              <div className="mt-1 text-2xl font-semibold text-[#416577]">
                {summary?.averageOpenRate?.toFixed(2) ?? 0}%
              </div>
            </div>
          </Card>
          <Card className="shadow-sm">
            <div className="p-4">
              <div className="text-sm font-medium text-[#416577]/60">
                Average Click Rate
              </div>
              <div className="mt-1 text-2xl font-semibold text-[#416577]">
                {summary?.averageClickRate?.toFixed(2) ?? 0}%
              </div>
            </div>
          </Card>
          <Card className="shadow-sm">
            <div className="p-4">
              <div className="text-sm font-medium text-[#416577]/60">
                Unsubscribe Rate
              </div>
              <div className="mt-1 text-2xl font-semibold text-[#416577]">
                {summary?.averageUnsubscribeRate?.toFixed(2) ?? 0}%
              </div>
            </div>
          </Card>
        </div>
      </Card>
    </div>
  );
};

export default Newsletter;
