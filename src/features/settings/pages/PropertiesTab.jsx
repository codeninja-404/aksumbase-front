import React, { useState } from "react";
import {
  Button,
  Card,
  Col,
  Drawer,
  Input,
  Row,
  Skeleton,
  Space,
  Table,
  Tag,
} from "antd";
import { Rocket, Bell, CheckCircle, Plus } from "lucide-react";
import useGetUserProperty from "../../../shared/hooks/useGetUserProperty";
import NewPropertyListing from "../../../pages/NewPropertyListing/NewPropertyListing";
import AddProperty from "./AddProperty";

const PropertiesTab = () => {
  const itemsPerPage = 5;
  const [drawerVisible, setDrawerVisible] = useState(false);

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
          {/* <Button icon={<Bell size={16} />}>Advertise</Button> */}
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

  const showDrawer = () => {
    setDrawerVisible(true);
  };

  const onClose = () => {
    setDrawerVisible(false);
  };

  return (
    <>
      <Row gutter={[24, 24]}>
        {/* Active Properties */}
        <Col xs={24}>
          <Card
            title="Active Listings"
            extra={
              <Space>
                <Input.Search
                  placeholder="Search properties..."
                  value={activeSearch}
                  onChange={(e) => {
                    setActiveSearch(e.target.value);
                    setActivePage(1);
                  }}
                  style={{ width: 200 }}
                />
                <Button
                  type="primary"
                  icon={<Plus size={16} />}
                  onClick={showDrawer}
                >
                  Add Property
                </Button>
              </Space>
            }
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

      <Drawer
        title="Create New Property Listing"
        placement="right"
        width={1200}
        onClose={onClose}
        open={drawerVisible}
        styles={{
          body: {
            padding: 0,
            backgroundColor: "#f5f5f5",
          },
        }}
      >
        <AddProperty onCloseDrawer={onClose} />
      </Drawer>
    </>
  );
};

export default PropertiesTab;
