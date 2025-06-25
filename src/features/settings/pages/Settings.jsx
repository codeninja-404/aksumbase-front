import {
  DevicePhoneMobileIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/outline";
import {
  Badge,
  Button,
  Card,
  Col,
  Input,
  List,
  message,
  Modal,
  Pagination,
  Row,
  Skeleton,
  Space,
  Statistic,
  Switch,
  Table,
  Tabs,
  Tag,
  Tooltip,
  Typography,
} from "antd";
import {
  BarChart,
  Bell,
  CheckCircle,
  CreditCard,
  Home,
  Rocket,
  Shield,
  User,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { AuthContext } from "../../../context/AuthContext";
import apiRequest from "../../../lib/apiRequest";
import useGetRolePack from "../../../shared/hooks/useGetRolePack";
import useGetUserProperty from "../../../shared/hooks/useGetUserProperty";
import useGetUserSessions from "../../../shared/hooks/useGetUserSessions";
import ChangePassword from "../ChangePassword";
import GoogleTranslate2 from "./GoogleTranslate2";
import Packages from "./Packages";
import PropertiesTab from "./PropertiesTab";
import { useSearchParams } from "react-router-dom";
import UserProfile from "./UserProfile";

const { Title, Text } = Typography;

const Settings = () => {
  const [searchParams] = useSearchParams();
  const activeTabParam = searchParams.get("active_tab");
  const [activeTab, setActiveTab] = useState(activeTabParam || "profile");
  const { currentUser, updateUser } = React.useContext(AuthContext);

  const [showActionModal, setShowActionModal] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(
    currentUser?.isTwoFactorEnabled || false
  );
  const [actionType, setActionType] = useState("");
  const {
    packages: apiPackages,
    isLoading: isPlansLoading,
    error,
  } = useGetRolePack();

  // Properties states
  const [isLoadingTwoFac, setIsLoadingTwoFac] = useState(false);

  const itemsPerPage = 5;

  // Static statistics
  const statistics = {
    sellCounts: { totalSold: 5, activeListings: 5, boostedProperties: 0 },
    financial: {
      totalRevenue: 2500000,
      averageSalePrice: 500000,
      pendingPayments: 150000,
    },
    sellDetails: [
      {
        id: "s1",
        title: "Suburban House",
        salePrice: 600000,
        date: "2025-05-15",
      },
      { id: "s2", title: "City Loft", salePrice: 400000, date: "2025-04-20" },
      {
        id: "s3",
        title: "Lake Cottage",
        salePrice: 350000,
        date: "2025-03-10",
      },
    ],
  };

  const handleTwoFactorEnabled = async (checked) => {
    setIsLoadingTwoFac(true);
    try {
      if (checked) {
        await apiRequest.post("/authentication/setup-2fa");
        message.success("Two-Factor Authentication enabled.");
      } else {
        await apiRequest.post("/authentication/remove-2fa");
        message.success("Two-Factor Authentication disabled.");
      }
      setTwoFactorEnabled(checked);
      updateUser({ ...currentUser, isTwoFactorEnabled: checked });
      setIsLoadingTwoFac(false);
    } catch (error) {
      console.error("2FA toggle error:", error);
      message.error("Failed to update Two-Factor Authentication setting.");
    }
  };

  const renderSecurityTab = () => (
    <Card
      title="Security Settings"
      style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}
    >
      <List
        itemLayout="horizontal"
        dataSource={[
          {
            title: "Two-Factor Authentication",
            description: "Add an extra layer of security to your account",
            action: (
              <Switch
                checked={twoFactorEnabled}
                onChange={(checked) => handleTwoFactorEnabled(checked)}
                loading={isLoadingTwoFac}
              />
            ),
          },
          {
            title: "Change Password",
            description: "Update your password regularly",
            action: <ChangePassword />,
          },
        ]}
        renderItem={(item) => (
          <List.Item actions={[item.action]}>
            <List.Item.Meta title={item.title} description={item.description} />
          </List.Item>
        )}
      />
    </Card>
  );

  const renderNotificationsTab = () => {
    const [isEnabled, setIsEnabled] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
      if (currentUser?.isNotificationEnabled !== undefined) {
        setIsEnabled(currentUser?.isNotificationEnabled);
      }
    }, [currentUser]);

    const handleToggle = async (checked) => {
      setIsUpdating(true);
      try {
        await apiRequest.put("/authentication/update-profile", {
          isNotificationEnabled: checked,
          email: currentUser.email,
        });
        setIsEnabled(checked);
        message.success(
          `Notifications ${checked ? "enabled" : "disabled"} successfully`
        );
      } catch (err) {
        message.error("Failed to update notification settings");
      } finally {
        setIsUpdating(false);
      }
    };

    return (
      <Card
        title="Notification Preferences"
        style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}
      >
        <List
          itemLayout="horizontal"
          dataSource={[
            {
              title: "Email Notifications",
              description: "Receive updates about your account",
              action: (
                <Switch
                  checked={isEnabled}
                  onChange={handleToggle}
                  loading={isUpdating}
                />
              ),
            },
          ]}
          renderItem={(item) => (
            <List.Item actions={[item.action]}>
              <List.Item.Meta
                title={item.title}
                description={item.description}
              />
            </List.Item>
          )}
        />
      </Card>
    );
  };

  const renderLanguageTab = () => (
    <Card
      title="Language Settings"
      style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}
    >
      <GoogleTranslate2 />
    </Card>
  );

  const renderDevicesTab = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const limit = 5;
    const { sessions, isLoading, pagination, refetch } = useGetUserSessions(
      limit,
      currentPage
    );

    const handleLogout = (id) => {
      Modal.confirm({
        title: "Confirm Logout",
        content: "Are you sure you want to terminate this session?",
        okText: "Yes",
        cancelText: "Cancel",
        onOk: async () => {
          try {
            const res = await apiRequest.delete(`/user/session/${id}`, {});
            if (res.data.success) {
              message.success("Session terminated successfully.");
              refetch();
            } else {
              message.error("Failed to terminate session.");
            }
          } catch (err) {
            console.log(err, "err err");
            console.error("Session termination failed", err);
            message.error("Failed to terminate session.");
          }
        },
      });
    };

    const columns = [
      {
        title: "Device Info",
        dataIndex: "deviceInfo",
        key: "deviceInfo",
        render: (text) => (
          <Tooltip title={text}>
            <span className="truncate max-w-[220px] block">{text}</span>
          </Tooltip>
        ),
      },
      {
        title: "IP",
        dataIndex: "ip",
        key: "ip",
        // responsive: ["sm"],
        render: (text) => text || "N/A",
      },
      {
        title: "Expires",
        dataIndex: "expiresAt",
        key: "expiresAt",
        // responsive: ["md"],
        render: (text) => new Date(text).toLocaleString(),
      },
      {
        title: "Created At",
        dataIndex: "createdAt",
        key: "createdAt",
        // responsive: ["lg"],
        render: (text) => new Date(text).toLocaleString(),
      },
      {
        title: "Status",
        dataIndex: "isActive",
        key: "isActive",
        render: (isActive) => (
          <Badge
            status={isActive ? "success" : "default"}
            text={isActive ? "Active" : "Inactive"}
          />
        ),
        // responsive: ["sm"],
      },
      {
        title: "Action",
        key: "action",
        render: (_, record) => {
          console.log(record, "record data");
          return (
            <>
              {record.isCurrentUserSession ? (
                <Tooltip title="You cannot logout the current session">
                  <Button ghost type="link" disabled className="-ml-2">
                    Your Session
                  </Button>
                </Tooltip>
              ) : (
                <Button
                  danger
                  type="link"
                  onClick={() => handleLogout(record.id)}
                >
                  Logout
                </Button>
              )}
            </>
          );
        },
        fixed: "right",
        width: 120,
      },
    ];
    if (isLoading) {
      return (
        <Card
          title="Connected Devices"
          style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}
        >
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-between animate-pulse p-4 border rounded-md"
              >
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-1/2" />
                  <div className="h-3 bg-gray-200 rounded w-1/3" />
                </div>
                <div className="h-6 w-16 bg-gray-200 rounded" />
              </div>
            ))}
          </div>
        </Card>
      );
    }

    return (
      <div className="w-full overflow-x-auto">
        <Card
          title="Connected Devices"
          style={{
            minWidth: 700,
            borderRadius: "6px",
            border: "1px solid #E0E0E0",
          }}
        >
          <Table
            rowKey="id"
            columns={columns}
            dataSource={sessions}
            loading={isLoading}
            pagination={false}
            locale={{ emptyText: "No active sessions found" }}
            scroll={{ x: 800 }}
            // Add any other props you need here
          />

          <div className="flex justify-end mt-4">
            <Pagination
              current={currentPage}
              pageSize={limit}
              total={pagination?.total || 0}
              onChange={(page) => setCurrentPage(page)}
              showSizeChanger={false}
            />
          </div>
        </Card>
      </div>
    );
  };

  const renderPropertiesTab = () => {
    // Active Properties
    const [activeSearch, setActiveSearch] = useState("");
    const [activePage, setActivePage] = useState(1);

    const {
      properties: activeProperties,
      pagination: activePagination,
      isLoading: isActiveLoading,
    } = useGetUserProperty({
      statusFilter: "active",
      search: activeSearch,
      page: activePage,
      limit: itemsPerPage,
    });

    // Sold Properties
    const [soldSearch, setSoldSearch] = useState("");
    const [soldPage, setSoldPage] = useState(1);

    const {
      properties: soldProperties,
      pagination: soldPagination,
      isLoading: isSoldLoading,
    } = useGetUserProperty({
      statusFilter: "sold",
      search: soldSearch,
      page: soldPage,
      limit: itemsPerPage,
    });

    // Shared Columns
    const getColumns = () => [
      {
        title: "Title",
        dataIndex: "name",
        key: "name",
      },
      {
        title: "Price",
        dataIndex: "price",
        key: "price",
        render: (price) => `${price ? `$${price}` : "N/A"}`,
      },
      {
        title: "Status",
        dataIndex: "status",
        key: "status",
        render: (status) => (
          <Tag color={status === "approved" ? "green" : "red"}>
            {status?.toUpperCase()}
          </Tag>
        ),
      },
      {
        title: "Actions",
        key: "actions",
        render: (_, record) => (
          <Space wrap>
            <Button icon={<Rocket size={16} />}>Boost</Button>
            <Button icon={<Bell size={16} />}>Advertise</Button>
            <Button icon={<CheckCircle size={16} />}>Mark Sold</Button>
          </Space>
        ),
      },
    ];
    const getColumns2 = () => [
      {
        title: "Title",
        dataIndex: "name",
        key: "name",
      },
      {
        title: "Price",
        dataIndex: "price",
        key: "price",
        render: (price) => `${price ? `$${price}` : "N/A"}`,
      },
      {
        title: "Sale Date",
        dataIndex: "updatedAt",
        key: "updatedAt",
        render: (date) => new Date(date).toLocaleDateString(),
      },
    ];

    return (
      <Row gutter={[24, 24]}>
        {/* Active Properties */}
        <Col xs={24}>
          <Card
            title="Active Listings"
            extra={
              <Input.Search
                placeholder="Search properties..."
                value={activeSearch}
                onChange={(e) => {
                  setActiveSearch(e.target.value);
                  setActivePage(1);
                }}
                style={{ width: 200 }}
              />
            }
            style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}
          >
            {isActiveLoading ? (
              <Skeleton active />
            ) : (
              <Table
                columns={getColumns()}
                dataSource={activeProperties}
                rowKey="id"
                pagination={{
                  current: activePage,
                  pageSize: itemsPerPage,
                  total: activePagination.total,
                  onChange: setActivePage,
                  showSizeChanger: false,
                }}
                scroll={{ x: 800 }}
              />
            )}
          </Card>
        </Col>

        {/* Sold Properties */}
        <Col xs={24}>
          <Card
            title="Sold Properties"
            extra={
              <Input.Search
                placeholder="Search sold properties..."
                value={soldSearch}
                onChange={(e) => {
                  setSoldSearch(e.target.value);
                  setSoldPage(1);
                }}
                style={{ width: 200 }}
              />
            }
            style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}
          >
            {isSoldLoading ? (
              <Skeleton active />
            ) : (
              <Table
                columns={getColumns2()}
                dataSource={soldProperties}
                rowKey="id"
                pagination={{
                  current: soldPage,
                  pageSize: itemsPerPage,
                  total: soldPagination.total,
                  onChange: setSoldPage,
                  showSizeChanger: false,
                }}
                scroll={{ x: 800 }}
              />
            )}
          </Card>
        </Col>
      </Row>
    );
  };

  const renderStatisticsTab = () => (
    <Row gutter={[24, 24]}>
      <Col xs={24}>
        <Card
          title="Sale Counts"
          style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}
        >
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={8}>
              <Statistic
                title="Total Sold"
                value={statistics.sellCounts.totalSold}
                valueStyle={{ color: "#52c41a" }}
                prefix={<CheckCircle size={20} />}
              />
            </Col>
            <Col xs={24} sm={8}>
              <Statistic
                title="Active Listings"
                value={statistics.sellCounts.activeListings}
                valueStyle={{ color: "#1890ff" }}
                prefix={<Home size={20} />}
              />
            </Col>
            <Col xs={24} sm={8}>
              <Statistic
                title="Boosted Properties"
                value={statistics.sellCounts.boostedProperties}
                valueStyle={{ color: "#722ed1" }}
                prefix={<Rocket size={20} />}
              />
            </Col>
          </Row>
        </Card>
      </Col>

      <Col xs={24}>
        <Card
          title="Financial Statistics"
          style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}
        >
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={8}>
              <Statistic
                title="Total Revenue"
                value={statistics.financial.totalRevenue}
                precision={0}
                valueStyle={{ color: "#52c41a" }}
                prefix="$"
              />
            </Col>
            <Col xs={24} sm={8}>
              <Statistic
                title="Average Sale Price"
                value={statistics.financial.averageSalePrice}
                precision={0}
                valueStyle={{ color: "#1890ff" }}
                prefix="$"
              />
            </Col>
            <Col xs={24} sm={8}>
              <Statistic
                title="Pending Payments"
                value={statistics.financial.pendingPayments}
                precision={0}
                valueStyle={{ color: "#faad14" }}
                prefix="$"
              />
            </Col>
          </Row>
        </Card>
      </Col>

      <Col xs={24}>
        <Card
          title="Recent Sales"
          style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}
        >
          <Table
            columns={[
              {
                title: "Property",
                dataIndex: "title",
                key: "title",
              },
              {
                title: "Sale Price",
                dataIndex: "salePrice",
                key: "salePrice",
                render: (price) => `$${price.toLocaleString()}`,
              },
              {
                title: "Date",
                dataIndex: "date",
                key: "date",
              },
            ]}
            dataSource={statistics.sellDetails}
            rowKey="id"
            pagination={false}
            scroll={{ x: 600 }}
          />
        </Card>
      </Col>
    </Row>
  );

  const tabItems = [
    {
      key: "profile",
      label: (
        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <User size={18} />
          Profile
        </span>
      ),
      children: <UserProfile />,
    },
    {
      key: "security",
      label: (
        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Shield size={18} />
          Security
        </span>
      ),
      children: renderSecurityTab(),
    },
    {
      key: "notifications",
      label: (
        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Bell size={18} />
          Notifications
        </span>
      ),
      children: renderNotificationsTab(),
    },
    {
      key: "language",
      label: (
        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <GlobeAltIcon className="w-[18px] h-[18px]" />
          Language
        </span>
      ),
      children: renderLanguageTab(),
    },
    {
      key: "devices",
      label: (
        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <DevicePhoneMobileIcon className="w-[18px] h-[18px]" />
          Devices
        </span>
      ),
      children: renderDevicesTab(),
    },
    {
      key: "packages",
      label: (
        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <CreditCard size={18} />
          Packages
        </span>
      ),
      children: (
        <Packages
          currentUser={currentUser}
          updateUser={updateUser}
          apiPackages={apiPackages}
          isPlansLoading={isPlansLoading}
          error={error}
        />
      ),
    },
    {
      key: "properties",
      label: (
        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Home size={18} />
          My Properties
        </span>
      ),
      children: <PropertiesTab />,
    },
    {
      key: "statistics",
      label: (
        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <BarChart size={18} />
          Statistics
        </span>
      ),
      children: renderStatisticsTab(),
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        padding: "24px 0",
      }}
      className="min-h-screen "
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}>
          <div className="mb-6">
            <Title level={2} style={{ color: "#2C3E50", margin: 0 }}>
              Settings
            </Title>
            <Text style={{ color: "#7F8C8D" }}>
              Manage your account settings and preferences
            </Text>
          </div>

          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={tabItems}
            tabPosition={window.innerWidth < 640 ? "top" : "left"}
            style={{ minHeight: 400 }}
            className="flex flex-col sm:flex-row"
          />
        </Card>
      </div>
    </div>
  );
};

export default Settings;
