import React, { useState } from "react";
import {
  Button,
  Card,
  Col,
  Drawer,
  Input,
  message,
  Popconfirm,
  Row,
  Skeleton,
  Space,
  Table,
  Tag,
} from "antd";
import { Rocket, CheckCircle, Plus, Edit, Trash } from "lucide-react";

import AddProperty from "./AddProperty";
import EditProperty from "./EditProperty";
import useGetUserProperty from "../../../shared/hooks/useGetUserProperty";
import apiRequest from "../../../lib/apiRequest";
import SoldModal from "./SoldModal";

const PropertiesTab = () => {
  const itemsPerPage = 5;
  const [addDrawerVisible, setAddDrawerVisible] = useState(false);
  const [editDrawerVisible, setEditDrawerVisible] = useState(false);
  const [selectedPropertyId, setSelectedPropertyId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Active Properties
  const [activeSearch, setActiveSearch] = useState("");
  const [activePage, setActivePage] = useState(1);

  const {
    properties: activeProperties,
    pagination: activePagination,
    isLoading: isActiveLoading,
    refetch: refetchActive,
  } = useGetUserProperty({
    isSold: "false",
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
    refetch: refetchSold,
  } = useGetUserProperty({
    isSold: "true",
    search: soldSearch,
    page: soldPage,
    limit: itemsPerPage,
  });

  console.log(activeProperties);
  // Shared Columns for Active Listings
  const getColumns = () => [
    {
      title: "Title",
      dataIndex: "name",
      key: "name",
      width: 200, // Explicit width to ensure visibility
      ellipsis: true, // Truncate long titles
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      width: 120,
      render: (price) => `${price ? `$${price.toLocaleString()}` : "N/A"}`,
    },
    {
      title: "Approval",
      dataIndex: "status",
      key: "status",
      width: 100,
      render: (status) => (
        <Tag color={status === "approved" ? "green" : "orange"}>
          {status?.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: "Sold",
      dataIndex: "isSold",
      key: "isSold",
      width: 100,
      render: (isSold) => (
        <Tag color={isSold ? "blue" : "default"}>
          {isSold ? "SOLD" : "AVAILABLE"}
        </Tag>
      ),
    },

    {
      title: "Actions",
      key: "actions",
      width: 200, // Wider to accommodate buttons
      render: (_, record) => (
        <Space wrap>
          {/* <Button icon={<Rocket size={16} />}>Boost</Button> */}
          <Button
            icon={<CheckCircle size={16} />}
            disabled={record.isSold || record.status === "pending"}
            onClick={() => {
              setSelectedPropertyId(record.id); // set the ID of the current property
              setIsModalOpen(true); // open the modal
            }}
          >
            Sold
          </Button>

          <Button
            icon={<Edit size={16} />}
            onClick={() => {
              setSelectedPropertyId(record.id);
              setEditDrawerVisible(true);
            }}
          />
          <Button>
            <Popconfirm
              title="Delete this property?"
              description="This action cannot be undone."
              okText="Yes"
              cancelText="Cancel"
              okButtonProps={{ danger: true }}
              onConfirm={async () => {
                try {
                  const response = await apiRequest.delete(
                    `/property/${record.id}`
                  );
                  if (response.data.success) {
                    message.success("Property deleted successfully.");
                    refetchActive();
                  } else {
                    message.error("Failed to delete property.");
                  }
                } catch (err) {
                  console.error("Error deleting property:", err);
                  message.error("Failed to delete property.");
                }
              }}
            >
              <Trash size={16} style={{ cursor: "pointer", color: "red" }} />
            </Popconfirm>
          </Button>
        </Space>
      ),
    },
  ];

  // Columns for Sold Listings
  const getColumns2 = () => [
    {
      title: "Title",
      dataIndex: "name",
      key: "name",
      width: 200,
      ellipsis: true,
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      width: 120,
      render: (price) => `${price ? `$${price.toLocaleString()}` : "N/A"}`,
    },
    {
      title: "Sale Date",
      dataIndex: "updatedAt",
      key: "updatedAt",
      width: 120,
      render: (date) => new Date(date).toLocaleDateString(),
    },
  ];

  const showAddDrawer = () => {
    setAddDrawerVisible(true);
  };

  const closeAddDrawer = () => {
    setAddDrawerVisible(false);
  };

  const closeEditDrawer = () => {
    setEditDrawerVisible(false);
    setSelectedPropertyId(null);
  };
  // const openSoldModal = (propertyId) => {
  //   setSelectedPropertyId(propertyId);
  //   setIsModalOpen(true);
  // };

  // const closeSoldModal = () => {
  //   setIsModalOpen(false);
  //   setSelectedPropertyId(null);
  // };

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
                  onClick={showAddDrawer}
                >
                  Add Property
                </Button>
              </Space>
            }
            style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}
            bodyStyle={{ padding: 0 }} // Remove padding to maximize table space
          >
            {isActiveLoading ? (
              <Skeleton active style={{ padding: 24 }} />
            ) : (
              <div style={{ overflowX: "auto" }}>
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
                  scroll={{ x: 800 }} // Fixed scroll width for better control
                />
              </div>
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
            bodyStyle={{ padding: 0 }}
          >
            {isSoldLoading ? (
              <Skeleton active style={{ padding: 24 }} />
            ) : (
              <div style={{ overflowX: "auto" }}>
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
                  scroll={{ x: 600 }} // Smaller scroll width for fewer columns
                />
              </div>
            )}
          </Card>
        </Col>
      </Row>

      {/* Add Property Drawer */}
      <Drawer
        title="Create New Property Listing"
        placement="right"
        width={1200}
        onClose={closeAddDrawer}
        open={addDrawerVisible}
        styles={{
          body: {
            padding: 0,
            backgroundColor: "#f5f5f5",
          },
        }}
      >
        <AddProperty onCloseDrawer={closeAddDrawer} />
      </Drawer>

      {/* Edit Property Drawer */}
      <Drawer
        title="Edit Property Listing"
        placement="right"
        width={1200}
        onClose={closeEditDrawer}
        open={editDrawerVisible}
        styles={{
          body: {
            padding: 0,
            backgroundColor: "#f5f5f5",
          },
        }}
      >
        {selectedPropertyId && (
          <EditProperty
            proId={selectedPropertyId}
            onCloseDrawer={closeEditDrawer}
          />
        )}
      </Drawer>

      <SoldModal
        id={selectedPropertyId}
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default PropertiesTab;
