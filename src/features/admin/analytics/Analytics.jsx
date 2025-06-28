// import React, { useState } from "react";
// import {
//   ChartBarIcon,
//   ClockIcon,
//   DocumentTextIcon,
//   MapIcon,
//   ArrowTrendingUpIcon,
//   UserGroupIcon,
//   HomeIcon,
//   CurrencyDollarIcon,
// } from "@heroicons/react/24/outline";

// const Analytics = () => {
//   const [activeTab, setActiveTab] = useState("realtime");

//   const tabs = [
//     { id: "realtime", name: "Real-Time Dashboard" },
//     { id: "reports", name: "Weekly Reports" },
//     // { id: "export", name: "Data Export" },
//     // { id: "heatmaps", name: "Usage Heatmaps" },
//   ];

//   const realTimeStats = [
//     {
//       id: 1,
//       name: "Active Users",
//       value: "1,234",
//       change: "+12%",
//       changeType: "positive",
//       icon: UserGroupIcon,
//     },
//     {
//       id: 2,
//       name: "Listings Today",
//       value: "156",
//       change: "+5%",
//       changeType: "positive",
//       icon: HomeIcon,
//     },
//     {
//       id: 3,
//       name: "Flagged Content",
//       value: "23",
//       change: "-3%",
//       changeType: "negative",
//       icon: ArrowTrendingUpIcon,
//     },
//     {
//       id: 4,
//       name: "Revenue Today",
//       value: "$4,567",
//       change: "+8%",
//       changeType: "positive",
//       icon: CurrencyDollarIcon,
//     },
//   ];

//   const sampleReports = [
//     {
//       id: 1,
//       title: "Weekly Listings Report",
//       type: "Listings",
//       period: "Apr 8-14, 2024",
//       status: "Generated",
//       date: "2024-04-15",
//       metrics: {
//         newListings: 1250,
//         approvedListings: 1150,
//         suspendedListings: 50,
//         revenue: "$12,500",
//       },
//     },
//     {
//       id: 2,
//       title: "Agent Activity Report",
//       type: "Agents",
//       period: "Apr 8-14, 2024",
//       status: "Pending",
//       date: "2024-04-15",
//       metrics: {
//         newAgents: 25,
//         activeAgents: 150,
//         inactiveAgents: 15,
//         revenue: "$8,750",
//       },
//     },
//     // Add more sample reports as needed
//   ];

//   return (
//     <div className="space-y-6">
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

//       {/* Real-Time Stats */}
//       {activeTab === "realtime" && (
//         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
//           {realTimeStats.map((stat) => (
//             <div
//               key={stat.id}
//               className="bg-white overflow-hidden shadow rounded-lg"
//             >
//               <div className="p-5">
//                 <div className="flex items-center">
//                   <div className="flex-shrink-0">
//                     <stat.icon
//                       className="h-6 w-6 text-gray-400"
//                       aria-hidden="true"
//                     />
//                   </div>
//                   <div className="ml-5 w-0 flex-1">
//                     <dl>
//                       <dt className="text-sm font-medium text-gray-500 truncate">
//                         {stat.name}
//                       </dt>
//                       <dd className="flex items-baseline">
//                         <div className="text-2xl font-semibold text-gray-900">
//                           {stat.value}
//                         </div>
//                         <div
//                           className={`ml-2 flex items-baseline text-sm font-semibold ${
//                             stat.changeType === "positive"
//                               ? "text-green-600"
//                               : "text-red-600"
//                           }`}
//                         >
//                           {stat.change}
//                         </div>
//                       </dd>
//                     </dl>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Reports Table */}
//       {activeTab === "reports" && (
//         <div className="bg-white shadow rounded-lg">
//           <div className="px-4 py-5 sm:px-6">
//             <h3 className="text-lg leading-6 font-medium text-gray-900">
//               Weekly Reports
//             </h3>
//           </div>
//           <div className="border-t border-gray-200">
//             <div className="overflow-x-auto">
//               <table className="min-w-full divide-y divide-gray-200">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th
//                       scope="col"
//                       className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                     >
//                       Report
//                     </th>
//                     <th
//                       scope="col"
//                       className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                     >
//                       Type
//                     </th>
//                     <th
//                       scope="col"
//                       className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                     >
//                       Period
//                     </th>
//                     <th
//                       scope="col"
//                       className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                     >
//                       Status
//                     </th>
//                     <th
//                       scope="col"
//                       className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                     >
//                       Date
//                     </th>
//                     <th
//                       scope="col"
//                       className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                     >
//                       Metrics
//                     </th>
//                     <th
//                       scope="col"
//                       className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                     >
//                       Actions
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {sampleReports.map((report) => (
//                     <tr key={report.id}>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="text-sm font-medium text-gray-900">
//                           {report.title}
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
//                           {report.type}
//                         </span>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                         {report.period}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <span
//                           className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
//                             report.status === "Generated"
//                               ? "bg-green-100 text-green-800"
//                               : "bg-yellow-100 text-yellow-800"
//                           }`}
//                         >
//                           {report.status}
//                         </span>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                         {report.date}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="text-sm text-gray-900">
//                           {Object.entries(report.metrics).map(
//                             ([key, value]) => (
//                               <div key={key}>
//                                 {key}: {value}
//                               </div>
//                             )
//                           )}
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                         <button className="text-indigo-600 hover:text-indigo-900">
//                           Download
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Data Export */}
//       {activeTab === "export" && (
//         <div className="bg-white shadow rounded-lg p-6">
//           <h3 className="text-lg font-medium text-gray-900 mb-4">
//             Export Data
//           </h3>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <h4 className="text-sm font-medium text-gray-900 mb-2">
//                 Export Format
//               </h4>
//               <select className="mt-1 block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm">
//                 <option>CSV</option>
//                 <option>Excel</option>
//                 <option>JSON</option>
//               </select>
//             </div>
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <h4 className="text-sm font-medium text-gray-900 mb-2">
//                 Date Range
//               </h4>
//               <div className="flex space-x-4">
//                 <input
//                   type="date"
//                   className="mt-1 block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
//                 />
//                 <input
//                   type="date"
//                   className="mt-1 block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
//                 />
//               </div>
//             </div>
//           </div>
//           <div className="mt-4">
//             <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700">
//               Export Data
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Usage Heatmaps */}
//       {activeTab === "heatmaps" && (
//         <div className="bg-white shadow rounded-lg p-6">
//           <h3 className="text-lg font-medium text-gray-900 mb-4">
//             Usage Heatmaps
//           </h3>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <h4 className="text-sm font-medium text-gray-900 mb-2">
//                 Search Patterns
//               </h4>
//               <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
//                 <span className="text-gray-500">
//                   Search Heatmap Visualization
//                 </span>
//               </div>
//             </div>
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <h4 className="text-sm font-medium text-gray-900 mb-2">
//                 User Behavior Flow
//               </h4>
//               <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
//                 <span className="text-gray-500">
//                   Behavior Flow Visualization
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Analytics;
import React, { useState } from "react";
import {
  ChartBarIcon,
  ClockIcon,
  DocumentTextIcon,
  MapIcon,
  ArrowTrendingUpIcon,
  UserGroupIcon,
  HomeIcon,
  CurrencyDollarIcon,
} from "@heroicons/react/24/outline";
import { Card, Tabs, Table, Select, Input, Button, Space } from "antd";

const { TabPane } = Tabs;
const { Option } = Select;

const Analytics = () => {
  const [activeTab, setActiveTab] = useState("realtime");

  const tabs = [
    { id: "realtime", name: "Real-Time Dashboard" },
    { id: "reports", name: "Weekly Reports" },
    // { id: "export", name: "Data Export" },
    // { id: "heatmaps", name: "Usage Heatmaps" },
  ];

  const realTimeStats = [
    {
      id: 1,
      name: "Active Users",
      value: "1,234",
      change: "+12%",
      changeType: "positive",
      icon: UserGroupIcon,
    },
    {
      id: 2,
      name: "Listings Today",
      value: "156",
      change: "+5%",
      changeType: "positive",
      icon: HomeIcon,
    },
    {
      id: 3,
      name: "Flagged Content",
      value: "23",
      change: "-3%",
      changeType: "negative",
      icon: ArrowTrendingUpIcon,
    },
    {
      id: 4,
      name: "Revenue Today",
      value: "$4,567",
      change: "+8%",
      changeType: "positive",
      icon: CurrencyDollarIcon,
    },
  ];

  const sampleReports = [
    {
      id: 1,
      title: "Weekly Listings Report",
      type: "Listings",
      period: "Apr 8-14, 2024",
      status: "Generated",
      date: "2024-04-15",
      metrics: {
        newListings: 1250,
        approvedListings: 1150,
        suspendedListings: 50,
        revenue: "$12,500",
      },
    },
    {
      id: 2,
      title: "Agent Activity Report",
      type: "Agents",
      period: "Apr 8-14, 2024",
      status: "Pending",
      date: "2024-04-15",
      metrics: {
        newAgents: 25,
        activeAgents: 150,
        inactiveAgents: 15,
        revenue: "$8,750",
      },
    },
  ];

  const columns = [
    {
      title: "Report",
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
      title: "Period",
      dataIndex: "period",
      key: "period",
      render: (period) => (
        <span className="text-sm text-[#416577]/60">{period}</span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <span
          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
            status === "Generated"
              ? "bg-green-100 text-[#1677ff]"
              : "bg-yellow-100 text-yellow-800"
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
      title: "Metrics",
      dataIndex: "metrics",
      key: "metrics",
      render: (metrics) => (
        <div className="text-sm text-[#416577]/60">
          {Object.entries(metrics).map(([key, value]) => (
            <div key={key}>
              {key}: {value}
            </div>
          ))}
        </div>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: () => (
        <Button type="link" size="small" className="text-[#416577]">
          Download
        </Button>
      ),
    },
  ];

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
              tab={
                <span className="flex items-center text-sm">{tab.name}</span>
              }
              key={tab.id}
            />
          ))}
        </Tabs>
      </Card>

      {/* Real-Time Stats */}
      {activeTab === "realtime" && (
        <Card className="shadow-sm">
          <div className="px-3 py-3">
            <h3 className="text-base font-medium text-[#416577]">
              Real-Time Dashboard
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 p-3">
            {realTimeStats.map((stat) => (
              <Card key={stat.id} className="shadow-sm">
                <div className="p-4">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <stat.icon
                        className="h-6 w-6 text-[#416577]/40"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-[#416577]/60 truncate">
                          {stat.name}
                        </dt>
                        <dd className="flex items-baseline">
                          <div className="text-2xl font-semibold text-[#416577]">
                            {stat.value}
                          </div>
                          <div
                            className={`ml-2 flex items-baseline text-sm font-semibold ${
                              stat.changeType === "positive"
                                ? "text-[#1677ff]"
                                : "text-red-600"
                            }`}
                          >
                            {stat.change}
                          </div>
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Card>
      )}

      {/* Reports Table */}
      {activeTab === "reports" && (
        <Card className="shadow-sm">
          <div className="px-3 py-3">
            <h3 className="text-base font-medium text-[#416577]">
              Weekly Reports
            </h3>
          </div>
          <Table
            columns={columns}
            dataSource={sampleReports}
            rowKey="id"
            pagination={false}
            size="small"
            bordered
            className="border-[#416577]/20"
            headerStyle={{ backgroundColor: "#4165770d" }}
            scroll={{ x: "max-content" }}
          />
        </Card>
      )}

      {/* Data Export */}
      {activeTab === "export" && (
        <Card className="shadow-sm">
          <div className="px-3 py-3">
            <h3 className="text-base font-medium text-[#416577]">
              Data Export
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 p-3">
            <div>
              <label className="block text-sm font-medium text-[#416577] mb-1">
                Export Format
              </label>
              <Select
                defaultValue="CSV"
                size="small"
                style={{ width: "100%", borderColor: "#41657733" }}
              >
                <Option value="CSV">CSV</Option>
                <Option value="Excel">Excel</Option>
                <Option value="JSON">JSON</Option>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#416577] mb-1">
                Date Range
              </label>
              <Space>
                <Input
                  type="date"
                  size="small"
                  style={{ borderColor: "#41657733" }}
                />
                <Input
                  type="date"
                  size="small"
                  style={{ borderColor: "#41657733" }}
                />
              </Space>
            </div>
          </div>
          <div className="p-3">
            <Button
              type="primary"
              size="small"
              className="bg-[#416577] hover:bg-[#416577]/80"
            >
              Export Data
            </Button>
          </div>
        </Card>
      )}

      {/* Usage Heatmaps */}
      {activeTab === "heatmaps" && (
        <Card className="shadow-sm">
          <div className="px-3 py-3">
            <h3 className="text-base font-medium text-[#416577]">
              Usage Heatmaps
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 p-3">
            <Card className="shadow-sm">
              <div className="p-4">
                <h4 className="text-sm font-medium text-[#416577] mb-2">
                  Search Patterns
                </h4>
                <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-[#416577]/60">
                    Search Heatmap Visualization
                  </span>
                </div>
              </div>
            </Card>
            <Card className="shadow-sm">
              <div className="p-4">
                <h4 className="text-sm font-medium text-[#416577] mb-2">
                  User Behavior Flow
                </h4>
                <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-[#416577]/60">
                    Behavior Flow Visualization
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Analytics;
