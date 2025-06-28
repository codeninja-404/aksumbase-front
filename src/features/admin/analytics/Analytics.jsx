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
// import { Card, Tabs, Table, Select, Input, Button, Space } from "antd";

// const { TabPane } = Tabs;
// const { Option } = Select;

// const Analytics = () => {
//   const [activeTab, setActiveTab] = useState("realtime");

//   const tabs = [
//     { id: "realtime", name: "Real-Time Dashboard" },
//     { id: "reports", name: "Weekly Reports" },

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
//   ];

//   const columns = [
//     {
//       title: "Report",
//       dataIndex: "title",
//       key: "title",
//       render: (title) => (
//         <span className="text-sm font-medium text-[#416577]">{title}</span>
//       ),
//     },
//     {
//       title: "Type",
//       dataIndex: "type",
//       key: "type",
//       render: (type) => (
//         <span className="text-sm text-[#416577]/60">{type}</span>
//       ),
//     },
//     {
//       title: "Period",
//       dataIndex: "period",
//       key: "period",
//       render: (period) => (
//         <span className="text-sm text-[#416577]/60">{period}</span>
//       ),
//     },
//     {
//       title: "Status",
//       dataIndex: "status",
//       key: "status",
//       render: (status) => (
//         <span
//           className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
//             status === "Generated"
//               ? "bg-green-100 text-[#1677ff]"
//               : "bg-yellow-100 text-yellow-800"
//           }`}
//         >
//           {status}
//         </span>
//       ),
//     },
//     {
//       title: "Date",
//       dataIndex: "date",
//       key: "date",
//       render: (date) => (
//         <span className="text-sm text-[#416577]/60">{date}</span>
//       ),
//     },
//     {
//       title: "Metrics",
//       dataIndex: "metrics",
//       key: "metrics",
//       render: (metrics) => (
//         <div className="text-sm text-[#416577]/60">
//           {Object.entries(metrics).map(([key, value]) => (
//             <div key={key}>
//               {key}: {value}
//             </div>
//           ))}
//         </div>
//       ),
//     },
//     {
//       title: "Actions",
//       key: "actions",
//       render: () => (
//         <Button type="link" size="small" className="text-[#416577]">
//           Download
//         </Button>
//       ),
//     },
//   ];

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
//           onChange={setActiveTab}
//           tabBarStyle={{
//             marginBottom: "-2px",
//             borderBottom: "none",
//           }}
//         >
//           {tabs.map((tab) => (
//             <TabPane
//               tab={
//                 <span className="flex items-center text-sm">{tab.name}</span>
//               }
//               key={tab.id}
//             />
//           ))}
//         </Tabs>
//       </Card>

//       {/* Real-Time Stats */}
//       {activeTab === "realtime" && (
//         <Card className="shadow-sm">
//           <div className="px-3 py-3">
//             <h3 className="text-base font-medium text-[#416577]">
//               Real-Time Dashboard
//             </h3>
//           </div>
//           <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 p-3">
//             {realTimeStats.map((stat) => (
//               <Card key={stat.id} className="shadow-sm">
//                 <div className="p-4">
//                   <div className="flex items-center">
//                     <div className="flex-shrink-0">
//                       <stat.icon
//                         className="h-6 w-6 text-[#416577]/40"
//                         aria-hidden="true"
//                       />
//                     </div>
//                     <div className="ml-5 w-0 flex-1">
//                       <dl>
//                         <dt className="text-sm font-medium text-[#416577]/60 truncate">
//                           {stat.name}
//                         </dt>
//                         <dd className="flex items-baseline">
//                           <div className="text-2xl font-semibold text-[#416577]">
//                             {stat.value}
//                           </div>
//                           <div
//                             className={`ml-2 flex items-baseline text-sm font-semibold ${
//                               stat.changeType === "positive"
//                                 ? "text-[#1677ff]"
//                                 : "text-red-600"
//                             }`}
//                           >
//                             {stat.change}
//                           </div>
//                         </dd>
//                       </dl>
//                     </div>
//                   </div>
//                 </div>
//               </Card>
//             ))}
//           </div>
//         </Card>
//       )}

//       {/* Reports Table */}
//       {activeTab === "reports" && (
//         <Card className="shadow-sm">
//           <div className="px-3 py-3">
//             <h3 className="text-base font-medium text-[#416577]">
//               Weekly Reports
//             </h3>
//           </div>
//           <Table
//             columns={columns}
//             dataSource={sampleReports}
//             rowKey="id"
//             pagination={false}
//             size="small"
//             bordered
//             className="border-[#416577]/20"
//             headerStyle={{ backgroundColor: "#4165770d" }}
//             scroll={{ x: "max-content" }}
//           />
//         </Card>
//       )}

//     </div>
//   );
// };

// export default Analytics;
import React, { useState, useEffect } from "react";
import { saveAs } from "file-saver";
import {
  BookOpenIcon,
  CalendarIcon,
  DollarSignIcon,
  DownloadIcon,
  FlagIcon,
  HelpCircleIcon,
  HomeIcon,
  MessageSquareIcon,
} from "lucide-react";
import { Card, Tabs, Table, Button, message } from "antd";
import apiRequest from "../../../lib/apiRequest";
import { HiOutlineUserGroup } from "react-icons/hi";

const { TabPane } = Tabs;

const Analytics = () => {
  const [activeTab, setActiveTab] = useState("realtime");
  const [realTimeData, setRealTimeData] = useState([]);
  const [weeklyReports, setWeeklyReports] = useState([]);
  const [loadingRealTime, setLoadingRealTime] = useState(false);
  const [loadingReports, setLoadingReports] = useState(false);

  const tabs = [
    { id: "realtime", name: "Real-Time Dashboard" },
    { id: "reports", name: "Weekly Reports" },
  ];

  // Fetch real-time data
  useEffect(() => {
    const fetchRealTimeData = async () => {
      setLoadingRealTime(true);
      try {
        const res = await apiRequest.get("/admin/analysis");
        if (res.data.success) {
          const { data } = res.data;
          setRealTimeData([
            {
              id: 1,
              name: "Total Users",
              value: data.totalUsers.toString(),
              icon: HiOutlineUserGroup,
            },
            {
              id: 2,
              name: "Total Properties",
              value: data.totalProperties.toString(),
              icon: HomeIcon,
            },
            {
              id: 3,
              name: "Listings Today",
              value: data.todayListingCount.toString(),
              icon: HomeIcon,
            },
            {
              id: 4,
              name: "Flagged Content",
              value: data.totalFlaggedContent.toString(),
              icon: FlagIcon,
            },
            {
              id: 5,
              name: "Total Blogs",
              value: data.totalBlog.toString(),
              icon: BookOpenIcon,
            },
            {
              id: 6,
              name: "Property Tour Requests",
              value: data.totalPropertyTourRequest.toString(),
              icon: CalendarIcon,
            },
            {
              id: 7,
              name: "Property Contact Requests",
              value: data.totalPropertyContactUserRequest.toString(),
              icon: MessageSquareIcon,
            },
            {
              id: 8,
              name: "Total Contact Users",
              value: data.totalContactUser.toString(),
              icon: MessageSquareIcon,
            },
            {
              id: 9,
              name: "Estimate Requests",
              value: data.totalGetEstimate.toString(),
              icon: DollarSignIcon,
            },
            {
              id: 10,
              name: "Total FAQs",
              value: data.totalFaqs.toString(),
              icon: HelpCircleIcon,
            },
          ]);
        } else {
          message.error("Failed to fetch real-time data");
        }
      } catch (err) {
        console.error(err);
        message.error("Failed to fetch real-time data");
      } finally {
        setLoadingRealTime(false);
      }
    };

    if (activeTab === "realtime") {
      fetchRealTimeData();
    }
  }, [activeTab]);

  // Fetch weekly reports
  useEffect(() => {
    const fetchWeeklyReports = async () => {
      setLoadingReports(true);
      try {
        const res = await apiRequest.get("/admin/weekly-report");
        if (res.data.success) {
          const { weeklyProperties, weeklyAgents, weeklyUsers } = res.data.data;
          const combinedReports = [
            ...weeklyProperties.map((prop) => ({
              id: prop.id,
              title: prop.title,
              type: "Property",
              period: `${new Date(
                prop.createdAt
              ).toLocaleDateString()} - ${new Date().toLocaleDateString()}`,
              status: prop.status === "approved" ? "Generated" : "Pending",
              date: new Date(prop.createdAt).toLocaleDateString(),
              metrics: {
                Price: `$${prop.price}`,
                Bedrooms: prop.bedrooms,
                Bathrooms: prop.bathrooms,
                Views: prop.views,
                City: prop.city,
                Status: prop.status,
                Flagged: prop.flagged ? "Yes" : "No",
              },
            })),
            ...weeklyAgents.map((agent) => ({
              id: agent.id,
              title: `${agent.username}'s Activity`,
              type: "Agent",
              period: `${new Date(
                agent.createdAt
              ).toLocaleDateString()} - ${new Date().toLocaleDateString()}`,
              status: agent.status === "active" ? "Generated" : "Pending",
              date: new Date(agent.createdAt).toLocaleDateString(),
              metrics: {
                Email: agent.email,
                Role: agent.role,
                Status: agent.status,
                ReputationScore: agent.reputationScore,
              },
            })),
            ...weeklyUsers.map((user) => ({
              id: user.id,
              title: `${user.username}'s Activity`,
              type: "User",
              period: `${new Date(
                user.createdAt
              ).toLocaleDateString()} - ${new Date().toLocaleDateString()}`,
              status: user.status === "active" ? "Generated" : "Pending",
              date: new Date(user.createdAt).toLocaleDateString(),
              metrics: {
                Email: user.email,
                Role: user.role,
                Status: user.status,
                ReputationScore: user.reputationScore,
              },
            })),
          ];
          setWeeklyReports(combinedReports);
        } else {
          message.error("Failed to fetch weekly reports");
        }
      } catch (err) {
        console.error(err);
        message.error("Failed to fetch weekly reports");
      } finally {
        setLoadingReports(false);
      }
    };

    if (activeTab === "reports") {
      fetchWeeklyReports();
    }
  }, [activeTab]);

  // Download CSV functionality
  const downloadReport = (record) => {
    const csvContent = [
      ["Field", "Value"],
      ["Title", record.title],
      ["Type", record.type],
      ["Period", record.period],
      ["Status", record.status],
      ["Date", record.date],
      ...Object.entries(record.metrics).map(([key, value]) => [key, value]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, `${record.title}-${record.date}.csv`);
  };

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
              ? "bg-green-100 text-[#4C924D]"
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
      render: (_, record) => (
        <Button
          type="link"
          size="small"
          className="text-[#416577]"
          onClick={() => downloadReport(record)}
        >
          <DownloadIcon className="h-4 w-4 mr-1" />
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
          {loadingRealTime ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4C924D]"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 p-3">
              {realTimeData.map((stat) => (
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
                          </dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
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
          {loadingReports ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4C924D]"></div>
            </div>
          ) : (
            <Table
              columns={columns}
              dataSource={weeklyReports}
              rowKey="id"
              pagination={false}
              size="small"
              bordered
              className="border-[#416577]/20"
              headerStyle={{ backgroundColor: "#4165770d" }}
              scroll={{ x: "max-content" }}
            />
          )}
        </Card>
      )}
    </div>
  );
};

export default Analytics;
