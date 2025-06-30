import {
  Button,
  Card,
  Modal,
  Pagination,
  Skeleton,
  Space,
  Table,
  Tabs,
  Tag,
  Tooltip,
  Typography,
} from "antd";
import { MessageSquare } from "lucide-react";
import React, { useState, useEffect } from "react";
import { message } from "antd";
import apiRequest from "../../../lib/apiRequest";
import { EditOutlined } from "@ant-design/icons";
import { ChangeStatusButton } from "./ChangeStatusButton";

const { Text } = Typography;

const Requests = () => {
  const [tourPage, setTourPage] = useState(1);
  const [contactPage, setContactPage] = useState(1);
  const [tourData, setTourData] = useState([]);
  const [contactData, setContactData] = useState([]);
  const [tourPagination, setTourPagination] = useState({
    total: 0,
    skip: 0,
    limit: 5,
  });
  const [contactPagination, setContactPagination] = useState({
    total: 0,
    skip: 0,
    limit: 5,
  });
  const [isTourLoading, setIsTourLoading] = useState(false);
  const [isContactLoading, setIsContactLoading] = useState(false);
  const [tourError, setTourError] = useState(null);
  const [contactError, setContactError] = useState(null);
  const itemsPerPage = 5;

  // Fetch Tour Requests
  useEffect(() => {
    const fetchTourRequests = async () => {
      setIsTourLoading(true);
      try {
        const response = await apiRequest.get(`/user/property/tour-request`, {
          params: { page: tourPage, limit: itemsPerPage },
        });
        if (response.data.success) {
          setTourData(response.data.data);
          setTourPagination(response.data.pagination);
        } else {
          setTourError("Failed to fetch tour requests");
          message.error("Failed to fetch tour requests");
        }
      } catch (err) {
        console.error("Error fetching tour requests:", err);
        setTourError("Failed to fetch tour requests");
        message.error("Failed to fetch tour requests");
      } finally {
        setIsTourLoading(false);
      }
    };

    fetchTourRequests();
  }, [tourPage]);

  // Fetch Contact Requests
  useEffect(() => {
    const fetchContactRequests = async () => {
      setIsContactLoading(true);
      try {
        const response = await apiRequest.get(`/user/property/contact-user`, {
          params: { page: contactPage, limit: itemsPerPage },
        });
        if (response.data.success) {
          setContactData(response.data.data);
          setContactPagination(response.data.pagination);
        } else {
          setContactError("Failed to fetch contact requests");
          message.error("Failed to fetch contact requests");
        }
      } catch (err) {
        console.error("Error fetching contact requests:", err);
        setContactError("Failed to fetch contact requests");
        message.error("Failed to fetch contact requests");
      } finally {
        setIsContactLoading(false);
      }
    };

    fetchContactRequests();
  }, [contactPage]);

  console.log(contactData);

  const tourColumns = [
    {
      title: "Property",
      dataIndex: ["property", "title"],
      key: "propertyTitle",
      width: 200,
      render: (text) => (
        <Tooltip title={text}>
          <span className="truncate block">{text}</span>
        </Tooltip>
      ),
    },
    {
      title: "Requester",
      dataIndex: "name",
      key: "name",
      width: 200,
      render: (text) => (
        <Tooltip title={text}>
          <span className="truncate block">{text}</span>
        </Tooltip>
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      width: 200,
      render: (text) => (
        <Tooltip title={text}>
          <span className="truncate block">{text}</span>
        </Tooltip>
      ),
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
      width: 200,
      render: (text) => text || "N/A",
    },
    {
      title: "Request Date",
      dataIndex: "createdAt",
      key: "createdAt",
      width: 200,
      render: (date) => new Date(date).toLocaleDateString(),
    },
    {
      title: "Tour Times",
      dataIndex: "tourTimes",
      key: "tourTimes",
      width: 200,
      render: (tourTimes) =>
        tourTimes?.length > 0 ? (
          <Tooltip
            title={tourTimes.map((t, i) => (
              <div key={i}>{`${t.date} at ${t.time}`}</div>
            ))}
          >
            <span className="truncate block">
              {tourTimes.map((t) => `${t.date} ${t.time}`).join(", ")}
            </span>
          </Tooltip>
        ) : (
          "N/A"
        ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 200,
      render: (status) => (
        <Tag
          color={
            status === "approved"
              ? "green"
              : status === "pending"
              ? "orange"
              : status === "rejected"
              ? "red"
              : "blue"
          }
        >
          {(status || "pending").toUpperCase()}
        </Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      fixed: "right",
      width: 200,
      render: (_, record) => {
        if (record.tourTimes?.length > 0) {
          return <ChangeStatusButton record={record} />;
        }
        return null;
      },
    },
  ];

  const contactColumns = [
    {
      title: "Property",
      dataIndex: ["property", "title"],
      key: "propertyTitle",
      width: 200,
      render: (text) => (
        <Tooltip title={text}>
          <span className="truncate block">{text}</span>
        </Tooltip>
      ),
    },
    {
      title: "Requester",
      dataIndex: "name",
      key: "name",
      width: 200,
      render: (text) => (
        <Tooltip title={text}>
          <span className="truncate block">{text}</span>
        </Tooltip>
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      width: 200,
      render: (text) => (
        <Tooltip title={text}>
          <span className="truncate block">{text}</span>
        </Tooltip>
      ),
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
      width: 200,
      render: (text) => text || "N/A",
    },
    {
      title: "Request Date",
      dataIndex: "createdAt",
      key: "createdAt",
      width: 200,
      render: (date) => new Date(date).toLocaleDateString(),
    },
    {
      title: "Message",
      dataIndex: "message",
      key: "message",
      width: 200,
      render: (text) => (
        <Tooltip title={text}>
          <span className="truncate block">{text}</span>
        </Tooltip>
      ),
    },
  ];

  return (
    <Card
      title="Requests"
      style={{ borderRadius: "6px", border: "1px solid #E0E0E0" }}
    >
      <Tabs
        defaultActiveKey="tour"
        items={[
          {
            key: "tour",
            label: "Tour Requests",
            children: (
              <>
                {tourError ? (
                  <Text type="danger">{tourError}</Text>
                ) : isTourLoading ? (
                  <Skeleton active />
                ) : (
                  <>
                    <Table
                      columns={tourColumns}
                      dataSource={tourData}
                      rowKey="id"
                      pagination={false}
                      scroll={{ x: "max-content" }}
                      locale={{ emptyText: "No tour requests found" }}
                    />
                    <div className="flex justify-end mt-4">
                      <Pagination
                        current={tourPage}
                        pageSize={tourPagination.limit}
                        total={tourPagination.total}
                        onChange={setTourPage}
                        showSizeChanger={false}
                      />
                    </div>
                  </>
                )}
              </>
            ),
          },
          {
            key: "contact",
            label: "Contact Requests",
            children: (
              <>
                {contactError ? (
                  <Text type="danger">{contactError}</Text>
                ) : isContactLoading ? (
                  <Skeleton active />
                ) : (
                  <>
                    <Table
                      columns={contactColumns}
                      dataSource={contactData}
                      rowKey="id"
                      pagination={false}
                      scroll={{ x: "max-content" }}
                      locale={{ emptyText: "No contact requests found" }}
                    />
                    <div className="flex justify-end mt-4">
                      <Pagination
                        current={contactPage}
                        pageSize={contactPagination.limit}
                        total={contactPagination.total}
                        onChange={setContactPage}
                        showSizeChanger={false}
                      />
                    </div>
                  </>
                )}
              </>
            ),
          },
        ]}
      />
    </Card>
  );
};

export default Requests;
