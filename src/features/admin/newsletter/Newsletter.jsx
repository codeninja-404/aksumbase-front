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
import {
  EnvelopeIcon,
  UserGroupIcon,
  ChartBarIcon,
  BellIcon,
} from "@heroicons/react/24/outline";
import { Archive, Pencil, Plus, Trash } from "lucide-react";
import { Card, Tabs, Table, Select, Space, Button } from "antd";

const { TabPane } = Tabs;
const { Option } = Select;

const Newsletter = () => {
  const [activeTab, setActiveTab] = useState("builder");

  const tabs = [
    { id: "builder", name: "Newsletter Builder" },
    { id: "segments", name: "User Segments" },
    // { id: "analytics", name: "Campaign Analytics" },
    // { id: "notifications", name: "System Notifications" },
  ];

  const filters = {
    status: ["All Status", "Draft", "Scheduled", "Sent", "Archived"],
    type: [
      "All Types",
      "Weekly Listings",
      "Market Trends",
      "New Agents",
      "Promo Offers",
    ],
    segment: ["All Segments", "Buyers", "Sellers", "Agents", "Landlords"],
  };

  const sampleNewsletters = [
    {
      id: 1,
      title: "Weekly Property Digest",
      type: "Weekly Listings",
      segment: "Buyers",
      status: "Scheduled",
      date: "2024-04-15",
      recipients: 1250,
      openRate: "45%",
      clickRate: "12%",
    },
    {
      id: 2,
      title: "Market Trends Report",
      type: "Market Trends",
      segment: "Agents",
      status: "Draft",
      date: "2024-04-16",
      recipients: 0,
      openRate: "0%",
      clickRate: "0%",
    },
  ];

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
        <span className="text-sm text-[#416577]/60">{segment}</span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <span
          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
            status === "Scheduled"
              ? "bg-green-100 text-[#1677ff]"
              : status === "Draft"
              ? "bg-yellow-100 text-yellow-800"
              : "bg-gray-100 text-[#416577]/60"
          }`}
        >
          {status}
        </span>
      ),
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      render: (date) => (
        <span className="text-sm text-[#416577]/60">{date}</span>
      ),
    },
    {
      title: "Performance",
      dataIndex: "",
      key: "performance",
      render: (_, record) => (
        <div className="text-sm text-[#416577]/60">
          <div>Recipients: {record.recipients}</div>
          <div>Open Rate: {record.openRate}</div>
          <div>Click Rate: {record.clickRate}</div>
        </div>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: () => (
        <Space>
          <Button type="link" size="small" className="text-[#416577]">
            <Pencil className="h-4 w-4" />
          </Button>
          <Button type="link" size="small" className="text-red-600">
            <Trash className="h-4 w-4" />
          </Button>
          <Button type="link" size="small" className="text-[#416577]/60">
            <Archive className="h-4 w-4" />
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="p-3 space-y-3">
      {/* Header */}
      <Card className="shadow-sm">
        <div className="px-3 py-3">
          <h3 className="text-base font-medium text-[#416577]">
            Newsletter & Communications
          </h3>
        </div>
      </Card>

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
              tab={
                <span className="flex items-center text-sm">{tab.name}</span>
              }
              key={tab.id}
            />
          ))}
        </Tabs>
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
                defaultValue={options[0]}
                size="small"
                style={{ width: "100%", borderColor: "#41657733" }}
              >
                {options.map((option) => (
                  <Option key={option} value={option}>
                    {option}
                  </Option>
                ))}
              </Select>
            </div>
          ))}
          <div>
            <label className="block text-sm font-medium text-[#416577] mb-1">
               
            </label>
            <Button
              type="primary"
              size="small"
              icon={<Plus className="h-3 w-3" />}
            >
              Create New Newsletter
            </Button>
          </div>
        </div>
      </Card>

      {/* Content Area */}
      <Card className="shadow-sm">
        <div className="px-3 py-3">
          <h3 className="text-base font-medium text-[#416577]">
            {activeTab === "builder" && "Newsletter Builder"}
            {activeTab === "segments" && "User Segments"}
            {activeTab === "analytics" && "Campaign Analytics"}
            {activeTab === "notifications" && "System Notifications"}
          </h3>
        </div>
        <Table
          columns={columns}
          dataSource={sampleNewsletters}
          rowKey="id"
          pagination={false}
          size="small"
          bordered
          className="border-[#416577]/20"
          headerStyle={{ backgroundColor: "#4165770d" }}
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
                12,500
              </div>
              <div className="text-sm text-[#1677ff]">+15% from last month</div>
            </div>
          </Card>
          <Card className="shadow-sm">
            <div className="p-4">
              <div className="text-sm font-medium text-[#416577]/60">
                Average Open Rate
              </div>
              <div className="mt-1 text-2xl font-semibold text-[#416577]">
                45%
              </div>
              <div className="text-sm text-[#1677ff]">+5% from last month</div>
            </div>
          </Card>
          <Card className="shadow-sm">
            <div className="p-4">
              <div className="text-sm font-medium text-[#416577]/60">
                Average Click Rate
              </div>
              <div className="mt-1 text-2xl font-semibold text-[#416577]">
                12%
              </div>
              <div className="text-sm text-red-600">-2% from last month</div>
            </div>
          </Card>
          <Card className="shadow-sm">
            <div className="p-4">
              <div className="text-sm font-medium text-[#416577]/60">
                Unsubscribe Rate
              </div>
              <div className="mt-1 text-2xl font-semibold text-[#416577]">
                0.8%
              </div>
              <div className="text-sm text-[#1677ff]">
                -0.2% from last month
              </div>
            </div>
          </Card>
        </div>
      </Card>
    </div>
  );
};

export default Newsletter;
