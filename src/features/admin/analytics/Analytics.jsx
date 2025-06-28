import React, { useState, useEffect } from "react";
import { saveAs } from "file-saver";
import {
  Users,
  HomeIcon,
  FlagIcon,
  BookOpenIcon,
  CalendarIcon,
  MessageSquareIcon,
  DollarSignIcon,
  HelpCircleIcon,
  DownloadIcon,
  Eye,
} from "lucide-react";
import {
  Card,
  Tabs,
  Table,
  Button,
  message,
  Select,
  Pagination,
  Space,
  Modal,
  Tooltip,
  Image,
} from "antd";
import apiRequest from "../../../lib/apiRequest";

const { TabPane } = Tabs;
const { Option } = Select;
const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

const Analytics = () => {
  const [activeTab, setActiveTab] = useState("realtime");
  const [reportTab, setReportTab] = useState("properties");
  const [realTimeData, setRealTimeData] = useState([]);
  const [weeklyProperties, setWeeklyProperties] = useState([]);
  const [weeklyAgents, setWeeklyAgents] = useState([]);
  const [weeklyUsers, setWeeklyUsers] = useState([]);
  const [loadingRealTime, setLoadingRealTime] = useState(false);
  const [loadingReports, setLoadingReports] = useState(false);
  const [pagination, setPagination] = useState({
    properties: { page: 1, limit: 10, total: 0 },
    agents: { page: 1, limit: 10, total: 0 },
    users: { page: 1, limit: 10, total: 0 },
  });
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);

  const tabs = [
    { id: "realtime", name: "Real-Time Dashboard" },
    { id: "reports", name: "Weekly Reports" },
  ];

  const reportTabs = [
    { id: "properties", name: "Properties" },
    { id: "agents", name: "Agents" },
    { id: "users", name: "Users" },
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
              icon: Users,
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
        const res = await apiRequest.get(
          `/admin/weekly-report?page=${pagination[reportTab].page}&limit=${pagination[reportTab].limit}`
        );
        if (res.data.success) {
          const { weeklyProperties, weeklyAgents, weeklyUsers } = res.data.data;
          setWeeklyProperties(
            weeklyProperties.map((prop) => ({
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
              },
              details: prop,
            }))
          );
          setWeeklyAgents(
            weeklyAgents.map((agent) => ({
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
              details: agent,
            }))
          );
          setWeeklyUsers(
            weeklyUsers.map((user) => ({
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
              details: user,
            }))
          );
          setPagination((prev) => ({
            ...prev,
            properties: {
              ...prev.properties,
              total: res.data.pagination.total.properties,
            },
            agents: { ...prev.agents, total: res.data.pagination.total.agents },
            users: { ...prev.users, total: res.data.pagination.total.users },
          }));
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
  }, [
    activeTab,
    reportTab,
    pagination[reportTab].page,
    pagination[reportTab].limit,
  ]);

  // Download CSV functionality
  const downloadReport = (record) => {
    const details = { ...record.details };
    delete details.id; // Exclude id
    const csvContent = [
      ["Field", "Value"],
      ["Title", record.title],
      ["Type", record.type],
      ["Period", record.period],
      ["Status", record.status],
      ["Date", record.date],
      ...Object.entries(details).map(([key, value]) => [
        key,
        Array.isArray(value)
          ? value.join(", ")
          : value
          ? value.toString()
          : "-",
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, `${record.title}-${record.date}.csv`);
  };

  // View report details
  const handleView = (record) => {
    setSelectedReport(record);
    setViewModalVisible(true);
  };

  const columnsProperties = [
    {
      title: "Report",
      dataIndex: "title",
      key: "title",
      width: 200,
      ellipsis: true,
      render: (title) => (
        <Tooltip title={title}>
          <span className="text-sm font-medium text-[#416577]">{title}</span>
        </Tooltip>
      ),
    },
    {
      title: "Type",
      dataIndex: "type",
      key: "type",
      width: 120,
      render: (type) => (
        <span className="text-sm text-[#416577]/60">{type}</span>
      ),
    },
    {
      title: "Period",
      dataIndex: "period",
      key: "period",
      width: 180,
      ellipsis: true,
      render: (period) => (
        <Tooltip title={period}>
          <span className="text-sm text-[#416577]/60">{period}</span>
        </Tooltip>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 120,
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
      width: 120,
      render: (date) => (
        <span className="text-sm text-[#416577]/60">{date}</span>
      ),
    },
    {
      title: "Metrics",
      dataIndex: "metrics",
      key: "metrics",
      width: 300,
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
      width: 150,
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            size="small"
            className="text-[#416577] hover:text-[#1677ff]"
            onClick={() => handleView(record)}
          >
            <Eye className="h-4 w-4 mr-1" />
            View
          </Button>
          <Button
            type="link"
            size="small"
            className="text-[#416577] hover:text-[#1677ff]"
            onClick={() => downloadReport(record)}
          >
            <DownloadIcon className="h-4 w-4 mr-1" />
            Download
          </Button>
        </Space>
      ),
    },
  ];

  const columnsAgentsUsers = [
    {
      title: "Report",
      dataIndex: "title",
      key: "title",
      width: 200,
      ellipsis: true,
      render: (title) => (
        <Tooltip title={title}>
          <span className="text-sm font-medium text-[#416577]">{title}</span>
        </Tooltip>
      ),
    },
    {
      title: "Type",
      dataIndex: "type",
      key: "type",
      width: 120,
      render: (type) => (
        <span className="text-sm text-[#416577]/60">{type}</span>
      ),
    },
    {
      title: "Period",
      dataIndex: "period",
      key: "period",
      width: 180,
      ellipsis: true,
      render: (period) => (
        <Tooltip title={period}>
          <span className="text-sm text-[#416577]/60">{period}</span>
        </Tooltip>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 120,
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
      width: 120,
      render: (date) => (
        <span className="text-sm text-[#416577]/60">{date}</span>
      ),
    },
    {
      title: "Metrics",
      dataIndex: "metrics",
      key: "metrics",
      width: 300,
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
      width: 150,
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            size="small"
            className="text-[#416577] hover:text-[#1677ff]"
            onClick={() => handleView(record)}
          >
            <Eye className="h-4 w-4 mr-1" />
            View
          </Button>
          <Button
            type="link"
            size="small"
            className="text-[#416577] hover:text-[#1677ff]"
            onClick={() => downloadReport(record)}
          >
            <DownloadIcon className="h-4 w-4 mr-1" />
            Download
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="p-3 space-y-3">
      {/* Main Tabs */}
      <Card
        bordered={false}
        className="shadow-sm"
        style={{ borderBottom: "2px solid #41657733" }}
      >
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          tabBarStyle={{ marginBottom: "-2px", borderBottom: "none" }}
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
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1677ff]"></div>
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

      {/* Weekly Reports */}
      {activeTab === "reports" && (
        <Card className="shadow-sm">
          <div className="px-3 py-3">
            <h3 className="text-base font-medium text-[#416577]">
              Weekly Reports
            </h3>
          </div>
          <Tabs
            activeKey={reportTab}
            onChange={setReportTab}
            tabBarStyle={{ marginBottom: "-2px", borderBottom: "none" }}
          >
            {reportTabs.map((tab) => (
              <TabPane
                tab={
                  <span className="flex items-center text-sm">{tab.name}</span>
                }
                key={tab.id}
              />
            ))}
          </Tabs>
          {loadingReports ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1677ff]"></div>
            </div>
          ) : (
            <>
              {/* Properties Table */}
              {reportTab === "properties" && (
                <>
                  <Table
                    columns={columnsProperties}
                    dataSource={weeklyProperties}
                    rowKey="id"
                    pagination={false}
                    size="small"
                    bordered
                    className="border-[#416577]/20"
                    headerStyle={{ backgroundColor: "#4165770d" }}
                    scroll={{ x: "max-content" }}
                  />
                  <Card className="shadow-sm mt-3">
                    <div className="flex justify-between items-center">
                      <Space>
                        <span className="text-sm text-[#416577]/60">Show</span>
                        <Select
                          value={pagination.properties.limit}
                          onChange={(value) =>
                            setPagination((prev) => ({
                              ...prev,
                              properties: {
                                ...prev.properties,
                                page: 1,
                                limit: value,
                              },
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
                        <span className="text-sm text-[#416577]/60">
                          entries
                        </span>
                      </Space>
                      <Pagination
                        current={pagination.properties.page}
                        pageSize={pagination.properties.limit}
                        total={pagination.properties.total}
                        onChange={(page, pageSize) =>
                          setPagination((prev) => ({
                            ...prev,
                            properties: {
                              ...prev.properties,
                              page,
                              limit: pageSize,
                            },
                          }))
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
                </>
              )}
              {/* Agents Table */}
              {reportTab === "agents" && (
                <>
                  <Table
                    columns={columnsAgentsUsers}
                    dataSource={weeklyAgents}
                    rowKey="id"
                    pagination={false}
                    size="small"
                    bordered
                    className="border-[#416577]/20"
                    headerStyle={{ backgroundColor: "#4165770d" }}
                    scroll={{ x: "max-content" }}
                  />
                  <Card className="shadow-sm mt-3">
                    <div className="flex justify-between items-center">
                      <Space>
                        <span className="text-sm text-[#416577]/60">Show</span>
                        <Select
                          value={pagination.agents.limit}
                          onChange={(value) =>
                            setPagination((prev) => ({
                              ...prev,
                              agents: { ...prev.agents, page: 1, limit: value },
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
                        <span className="text-sm text-[#416577]/60">
                          entries
                        </span>
                      </Space>
                      <Pagination
                        current={pagination.agents.page}
                        pageSize={pagination.agents.limit}
                        total={pagination.agents.total}
                        onChange={(page, pageSize) =>
                          setPagination((prev) => ({
                            ...prev,
                            agents: { ...prev.agents, page, limit: pageSize },
                          }))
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
                </>
              )}
              {/* Users Table */}
              {reportTab === "users" && (
                <>
                  <Table
                    columns={columnsAgentsUsers}
                    dataSource={weeklyUsers}
                    rowKey="id"
                    pagination={false}
                    size="small"
                    bordered
                    className="border-[#416577]/20"
                    headerStyle={{ backgroundColor: "#4165770d" }}
                    scroll={{ x: "max-content" }}
                  />
                  <Card className="shadow-sm mt-3">
                    <div className="flex justify-between items-center">
                      <Space>
                        <span className="text-sm text-[#416577]/60">Show</span>
                        <Select
                          value={pagination.users.limit}
                          onChange={(value) =>
                            setPagination((prev) => ({
                              ...prev,
                              users: { ...prev.users, page: 1, limit: value },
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
                        <span className="text-sm text-[#416577]/60">
                          entries
                        </span>
                      </Space>
                      <Pagination
                        current={pagination.users.page}
                        pageSize={pagination.users.limit}
                        total={pagination.users.total}
                        onChange={(page, pageSize) =>
                          setPagination((prev) => ({
                            ...prev,
                            users: { ...prev.users, page, limit: pageSize },
                          }))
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
                </>
              )}
            </>
          )}
        </Card>
      )}

      {/* View Report Modal */}
      <Modal
        title={
          <span className="text-xl font-semibold text-[#416577]">
            Report Details
          </span>
        }
        open={viewModalVisible}
        onCancel={() => setViewModalVisible(false)}
        footer={null}
        destroyOnClose
        width={800}
        className="rounded-lg"
        bodyStyle={{
          maxHeight: "80vh",
          overflowY: "auto",
          backgroundColor: "#f9fafb",
        }}
      >
        {selectedReport && (
          <div className="p-6 space-y-6 bg-white rounded-lg shadow-md">
            {/* General Info */}
            <div>
              <h3 className="text-lg font-medium text-[#416577] border-b border-[#416577]/20 pb-2 mb-4">
                General Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#416577]">
                    Title
                  </label>
                  <span className="text-sm text-[#416577]/60">
                    {selectedReport.title}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#416577]">
                    Type
                  </label>
                  <span className="text-sm text-[#416577]/60">
                    {selectedReport.type}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#416577]">
                    Period
                  </label>
                  <span className="text-sm text-[#416577]/60">
                    {selectedReport.period}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#416577]">
                    Status
                  </label>
                  <span
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      selectedReport.status === "Generated"
                        ? "bg-green-100 text-[#1677ff]"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {selectedReport.status}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#416577]">
                    Date
                  </label>
                  <span className="text-sm text-[#416577]/60">
                    {selectedReport.date}
                  </span>
                </div>
              </div>
            </div>

            {/* Property or User Details */}
            <div>
              <h3 className="text-lg font-medium text-[#416577] border-b border-[#416577]/20 pb-2 mb-4">
                {selectedReport.type === "Property"
                  ? "Property Details"
                  : "User Details"}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedReport.type === "Property" ? (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Price
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        ${selectedReport.details.price}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Slug
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.slug}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Address
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.address}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        City
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.city}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        State
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.state}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Zip
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.zip}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Latitude
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.latitude}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Longitude
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.longitude}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Neighborhood
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.neighborhood}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Views
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.views}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Type
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.type}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Property
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.property}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Bedrooms
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.bedrooms}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Bathrooms
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.bathrooms}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Size
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.size}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Lot Size
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.lotSize}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Year Built
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.yearBuilt}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        HOA Fees
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        ${selectedReport.details.hoaFees}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Lease Length
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.leaseLength}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Furnished
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.furnished ? "Yes" : "No"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Deposit
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        ${selectedReport.details.deposit}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Move-In Date
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {new Date(
                          selectedReport.details.moveInDate
                        ).toLocaleDateString()}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Amenities
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.amenities.join(", ")}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Garage
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.garage ? "Yes" : "No"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Basement
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.basement ? "Yes" : "No"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Fireplace
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.fireplace ? "Yes" : "No"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Pool
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.pool ? "Yes" : "No"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Pet
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.pet}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Utilities
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.utilities}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Income
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.income}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        School
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.school}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Bus
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.bus}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Restaurant
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.restaurant}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Description
                      </label>
                      <div
                        className="text-sm text-[#416577]/60"
                        dangerouslySetInnerHTML={{
                          __html: selectedReport.details.description,
                        }}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Listing Status
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.listingStatus}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Listing Type
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.listingType}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        User Name
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.userName}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        User Email
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.userEmail}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Flagged
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.flagged ? "Yes" : "No"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Reported By
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.reportedBy.join(", ") || "-"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Flag Reason
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.flagReason || "-"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Flag Status
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.flagStatus}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Flagged At
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.flaggedAt
                          ? new Date(
                              selectedReport.details.flaggedAt
                            ).toLocaleDateString()
                          : "-"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Created At
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {new Date(
                          selectedReport.details.createdAt
                        ).toLocaleDateString()}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Updated At
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {new Date(
                          selectedReport.details.updatedAt
                        ).toLocaleDateString()}
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Username
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.username}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Email
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.email}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Phone
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.phone || "-"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Bio
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.bio || "-"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Address
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.address || "-"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        City
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.city || "-"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        State
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.state || "-"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Zip Code
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.zipCode || "-"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Previous Role
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.previousRole || "-"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Role
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.role}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Is Admin
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.isAdmin ? "Yes" : "No"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Status
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.status}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Reset Code
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.resetCode || "-"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Reset Code Expiration
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.resetCodeExpiration
                          ? new Date(
                              selectedReport.details.resetCodeExpiration
                            ).toLocaleDateString()
                          : "-"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Flagged
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.flagged ? "Yes" : "No"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Flag Reason
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.flagReason || "-"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Notifications Enabled
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.isNotificationEnabled
                          ? "Yes"
                          : "No"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Two-Factor Enabled
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.isTwoFactorEnabled
                          ? "Yes"
                          : "No"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Two-Factor Temp Token
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.twoFactorTempToken || "-"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Two-Factor Temp Expiration
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.twoFactorTempExp
                          ? new Date(
                              selectedReport.details.twoFactorTempExp
                            ).toLocaleDateString()
                          : "-"}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Created At
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {new Date(
                          selectedReport.details.createdAt
                        ).toLocaleDateString()}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Updated At
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {new Date(
                          selectedReport.details.updatedAt
                        ).toLocaleDateString()}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Reputation Score
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.reputationScore}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#416577]">
                        Reputation History
                      </label>
                      <span className="text-sm text-[#416577]/60">
                        {selectedReport.details.reputationHistory
                          ? selectedReport.details.reputationHistory.join(", ")
                          : "-"}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Images/Avatar Section */}
            <div>
              <h3 className="text-lg font-medium text-[#416577] border-b border-[#416577]/20 pb-2 mb-4">
                {selectedReport.type === "Property" ? "Images" : "Avatar"}
              </h3>
              {selectedReport.type === "Property" ? (
                <div className="flex flex-wrap gap-4">
                  {selectedReport.details.images &&
                  selectedReport.details.images.length > 0 ? (
                    selectedReport.details.images.map((img, index) => (
                      <a
                        key={index}
                        href={img.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group"
                      >
                        <Image
                          src={img.url}
                          alt={`Property image ${index + 1}`}
                          width={120}
                          height={120}
                          style={{ objectFit: "cover", borderRadius: "8px" }}
                          className="transition-transform duration-200 group-hover:scale-105 group-hover:border-2 group-hover:border-[#1677ff]"
                          preview={false}
                        />
                      </a>
                    ))
                  ) : (
                    <span className="text-sm text-[#416577]/60">
                      No images available
                    </span>
                  )}
                </div>
              ) : (
                <div>
                  {selectedReport.details.avatar ? (
                    <a
                      href={selectedReport.details.avatar}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group"
                    >
                      <Image
                        src={selectedReport.details.avatar}
                        alt="Avatar"
                        width={120}
                        height={120}
                        style={{ objectFit: "cover", borderRadius: "8px" }}
                        className="transition-transform duration-200 group-hover:scale-105 group-hover:border-2 group-hover:border-[#1677ff]"
                        preview={false}
                      />
                    </a>
                  ) : (
                    <span className="text-sm text-[#416577]/60">
                      No avatar available
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Analytics;
