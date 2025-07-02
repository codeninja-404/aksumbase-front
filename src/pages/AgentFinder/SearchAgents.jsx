import { MailOutlined, SearchOutlined } from "@ant-design/icons";
import {
  Button,
  Col,
  Collapse,
  Empty,
  Form,
  Input,
  message,
  Pagination,
  Rate,
  Row,
  Select,
  Typography,
} from "antd";
import { useState } from "react";
import { Link } from "react-router-dom";
import apiRequest from "../../lib/apiRequest";
import useGetAgents from "../../shared/hooks/useGetAgents";

const { Option } = Select;
const { Panel } = Collapse;
const { Title, Text } = Typography;

const SearchAgents = () => {
  const [form] = Form.useForm();
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 6;
  const page = currentPage;
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const { agentsByRole, isLoading, pagination } = useGetAgents(
    {
      role: "agent_broker",
    },
    limit,
    page
  );
  const [agents2, setAgents2] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFinish = async (values) => {
    setLoading(true);
    try {
      // Build query parameters from form inputs (omit empty fields)
      const queryParams = new URLSearchParams();
      queryParams.append("role", "agent_broker");
      if (values.location) queryParams.append("search", values.location);
      if (values.address) queryParams.append("address", values.address);
      if (values.city) queryParams.append("city", values.city);
      if (values.state) queryParams.append("state", values.state);
      if (values.zipCode) queryParams.append("zipCode", values.zipCode);
      if (values.phone) queryParams.append("phone", values.phone);
      if (values.email) queryParams.append("email", values.email);
      // Note: propertyType and serviceType are not sent to API as they are not supported

      const res = await apiRequest.get(
        `/user/by-role?${queryParams.toString()}`
      );
      if (!res.data.success) {
        throw new Error(res.data.message || "API request failed");
      }

      // Map API response to agents structure
      const mappedAgents = (res.data.data || []).map((item) => ({
        id: item.id,
        name: item.username || "Unknown Agent",
        image: item.avatar || "https://via.placeholder.com/150", // Default placeholder
        rating: item.averageRating || 0, // Not provided
        reviews: item.totalReviews || 0, // Not provided
        specialties: [], // Not provided
        languages: [], // Not provided
        brokerage: "", // Not provided
        city: item.city || "Unknown",
        state: item.state || "",
        zipCode: item.zipCode || "",
        recentActivity: item.userRole?.isActive
          ? `Active since ${new Date(
              item.userRole.startDate
            ).toLocaleDateString()}`
          : "No recent activity", // Derive from userRole
        contactInfo: {
          email: item.email || "",
          phone: item.phone || "",
        },
      }));

      // Apply client-side filters for propertyType and serviceType (not supported by API)
      const filteredAgents = mappedAgents.filter((agent) => {
        // Skip filtering for address, city, state, zipCode, phone, email as they are handled by API
        // Add client-side filtering for propertyType and serviceType if needed
        return true; // Currently no client-side filtering needed
      });

      setAgents2(filteredAgents);
      if (filteredAgents.length === 0) {
        message.warning("No agents found for the given criteria.");
      }
    } catch (err) {
      console.error("API error:", err);
      message.error("Failed to fetch agents. Please try again.");
      setAgents2([]);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    form.resetFields();
    setAgents2([]);
    setShowAdvancedFilters(false);
  };

  const agents = agents2.length ? agents2 : agentsByRole;

  return (
    <div>
      <div className="max-w-3xl mx-auto py-8">
        <Form
          form={form}
          layout="vertical"
          onFinish={handleFinish}
          initialValues={{ propertyType: "all", serviceType: "all" }}
          style={{ marginBottom: 16 }}
        >
          <Row gutter={12}>
            <Col xs={24}>
              <Form.Item name="location" style={{ marginBottom: 12 }}>
                <Input
                  prefix={<SearchOutlined />}
                  placeholder="Search by anything (city, ZIP, neighborhood...)"
                  size="middle"
                />
              </Form.Item>
            </Col>
            {/* <Col xs={24}>
              <Button
                type="link"
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                style={{ padding: 0, marginBottom: 8 }}
              >
                {showAdvancedFilters
                  ? "Hide Advanced Filters"
                  : "Show Advanced Filters"}
              </Button>
            </Col> */}

            <Col xs={24} className="pb-5">
              <Collapse size="small">
                <Panel header="Advanced Filters" key="1">
                  <Row gutter={12}>
                    <Col xs={24} sm={12}>
                      <Form.Item
                        name="address"
                        label="Address"
                        style={{ marginBottom: 12 }}
                      >
                        <Input placeholder="Street address" size="middle" />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                      <Form.Item
                        name="city"
                        label="City"
                        style={{ marginBottom: 12 }}
                      >
                        <Input placeholder="City" size="middle" />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                      <Form.Item
                        name="state"
                        label="State"
                        style={{ marginBottom: 12 }}
                      >
                        <Input placeholder="State (e.g., NY)" size="middle" />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                      <Form.Item
                        name="zipCode"
                        label="ZIP Code"
                        style={{ marginBottom: 12 }}
                      >
                        <Input placeholder="ZIP code" size="middle" />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                      <Form.Item
                        name="phone"
                        label="Phone"
                        style={{ marginBottom: 12 }}
                      >
                        <Input placeholder="Phone number" size="middle" />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                      <Form.Item
                        name="email"
                        label="Email"
                        style={{ marginBottom: 12 }}
                      >
                        <Input placeholder="Email address" size="middle" />
                      </Form.Item>
                    </Col>
                    {/* <Col xs={24} sm={12}>
                        <Form.Item
                          name="propertyType"
                          label="Property Type"
                          style={{ marginBottom: 12 }}
                        >
                          <Select size="middle">
                            <Option value="all">All Property Types</Option>
                            <Option value="residential">Residential</Option>
                            <Option value="commercial">Commercial</Option>
                            <Option value="luxury">Luxury</Option>
                          </Select>
                        </Form.Item>
                      </Col>
                      <Col xs={24} sm={12}>
                        <Form.Item
                          name="serviceType"
                          label="Service Type"
                          style={{ marginBottom: 12 }}
                        >
                          <Select size="middle">
                            <Option value="all">All Services</Option>
                            <Option value="buying">Buying</Option>
                            <Option value="selling">Selling</Option>
                            <Option value="both">Both</Option>
                          </Select>
                        </Form.Item>
                      </Col> */}
                  </Row>
                </Panel>
              </Collapse>
            </Col>

            <Col xs={24} sm={12}>
              <Form.Item style={{ marginBottom: 0 }}>
                <Button
                  type="primary"
                  htmlType="submit"
                  size="middle"
                  block
                  loading={loading}
                >
                  Search Agents
                </Button>
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item style={{ marginBottom: 0 }}>
                <Button size="middle" block onClick={handleReset}>
                  Clear
                </Button>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </div>
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {[...Array(6)].map((_, index) => (
            <div
              key={index}
              className="flex flex-col lg:flex-row lg:items-center rounded-md p-5 bg-white shadow-sm border border-gray-100 animate-pulse"
            >
              {/* Image skeleton */}
              <div className="flex justify-start w-full md:w-auto mb-5 lg:mb-0 md:mr-5">
                <div className="w-[120px] h-[120px] min-w-[120px] min-h-[120px] rounded-full bg-gray-300"></div>
              </div>

              {/* Content skeleton */}
              <div className="flex flex-col justify-between flex-grow w-full lg:ml-5">
                <div>
                  <div className="h-4 bg-gray-300 rounded w-1/2 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/3 mb-2"></div>

                  {/* Rating bar placeholders */}
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-3 w-16 bg-gray-200 rounded"></div>
                    <div className="h-3 w-8 bg-gray-200 rounded"></div>
                  </div>

                  {/* Recent activity */}
                  <div className="h-3 bg-gray-200 rounded w-full mb-3"></div>

                  {/* Specialties */}
                  <div className="mb-3">
                    <div className="h-3 w-20 bg-gray-300 rounded mb-1"></div>
                    <div className="flex flex-wrap gap-1">
                      {[...Array(3)].map((__, i) => (
                        <div
                          key={i}
                          className="h-4 w-10 bg-gray-200 rounded-full"
                        ></div>
                      ))}
                    </div>
                  </div>

                  {/* Language & City */}
                  <div className="h-3 bg-gray-200 rounded w-2/3 mb-1"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/3 mb-1"></div>
                </div>

                {/* Button placeholder */}
                <div className="mt-4 self-end">
                  <div className="h-8 w-24 bg-gray-300 rounded"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {agents.length === 0 ? (
            <Empty description="No agents found" />
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {agents?.map((agent) => (
                  <Link key={agent.id} to={`/find-agent/${agent.id}`}>
                    <div className="flex flex-col lg:flex-row lg:items-center rounded-md p-5 bg-white shadow-sm border border-gray-100 hover:bg-gray-100 transition duration-200">
                      {/* Image section */}
                      <div className="flex justify-start w-full md:w-auto mb-5 lg:mb-0 md:mr-5">
                        <img
                          alt={agent.name}
                          src={
                            agent.image || "/User-Profile-PNG-Free-Image.png"
                          }
                          className="w-[120px] h-[120px] min-w-[120px] min-h-[120px] object-cover rounded-full"
                        />
                      </div>

                      {/* Content section */}
                      <div className="flex flex-col justify-between flex-grow w-full lg:ml-5">
                        <div>
                          <h3 className="text-lg font-semibold mb-1">
                            {agent.name}
                          </h3>
                          <p className="text-sm text-gray-500 mb-1">
                            {agent.brokerage || "N/A"}
                          </p>
                          <div className="flex items-center text-sm mb-1">
                            <Rate
                              disabled
                              defaultValue={agent.rating}
                              allowHalf
                              style={{ fontSize: 14 }}
                            />
                            <span className="ml-2 text-gray-500">
                              ({agent.reviews || 0} review
                              {agent.reviews === 1 ? "" : "s"})
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 mb-2">
                            {agent.recentActivity || "No recent activity"}
                          </p>

                          <div className="mb-2">
                            <p className="text-xs font-semibold">
                              Specialties:
                            </p>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {agent.specialties?.length ? (
                                agent.specialties.map((specialty) => (
                                  <Tag
                                    color="blue"
                                    key={specialty}
                                    style={{ fontSize: 10 }}
                                  >
                                    {specialty}
                                  </Tag>
                                ))
                              ) : (
                                <span className="text-xs text-gray-500">
                                  None
                                </span>
                              )}
                            </div>
                          </div>

                          <p className="text-xs mt-1">
                            <strong>Languages:</strong>{" "}
                            {agent.languages?.length
                              ? agent.languages.join(", ")
                              : "None"}
                          </p>
                          <p className="text-xs mt-1">
                            <strong>City:</strong> {agent.city}
                          </p>
                        </div>

                        {/* Contact Button */}
                        <div className="mt-4 self-end">
                          <Button
                            type="primary"
                            onClick={(e) => e.stopPropagation()}
                            href={`mailto:${agent.contactInfo.email}`}
                            target="_blank"
                            key="contact"
                            className="!text-white"
                          >
                            <span className="flex items-center gap-1">
                              <MailOutlined />
                              Contact
                            </span>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* <Row gutter={[12, 12]}>
                {agents.map((agent) => (
                  <Col xs={24} md={12} lg={8} key={agent.id}>
                    <Link to={`/find-agent/${agent.id}`}>
                      <Card
                        hoverable
                        cover={
                          <img
                            alt={agent.name}
                            src={
                              agent.image || "/User-Profile-PNG-Free-Image.png"
                            }
                            style={{ height: 120, objectFit: "cover" }}
                          />
                        }
                        actions={[
                          <Button
                            type="primary"
                            onClick={(e) => e.stopPropagation()}
                            href={`mailto:${agent.contactInfo.email}`}
                            target="_blank"
                            key="contact"
                            className="!w-[35%] !text-white"
                          >
                            <span className="flex items-center justify-center gap-1 pt-1">
                              <MailOutlined />
                              Contact
                            </span>
                          </Button>,
                        ]}
                        bodyStyle={{ padding: 12 }}
                      >
                        <Card.Meta
                          title={
                            <Title level={5} style={{ marginBottom: 4 }}>
                              {agent.name}
                            </Title>
                          }
                          description={
                            <>
                              <Text type="secondary">
                                {agent.brokerage || "N/A"}
                              </Text>
                              <div style={{ marginTop: 4 }}>
                                <Rate
                                  disabled
                                  defaultValue={agent.rating}
                                  allowHalf
                                  style={{ fontSize: 14 }}
                                />
                                <Text type="secondary">
                                  {" "}
                                  (
                                  {parseInt(agent.reviews) - 2
                                    ? `${agent.reviews} review`
                                    : `${agent.reviews} reviews`}{" "}
                                  )
                                </Text>
                              </div>
                              <Text
                                style={{
                                  display: "block",
                                  marginTop: 4,
                                  fontSize: 12,
                                }}
                              >
                                {agent.recentActivity || "No recent activity"}
                              </Text>
                              <div style={{ marginTop: 4 }}>
                                <Text strong style={{ fontSize: 12 }}>
                                  Specialties:
                                </Text>
                                <div
                                  style={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: 4,
                                    marginTop: 2,
                                  }}
                                >
                                  {agent.specialties.length ? (
                                    agent.specialties.map((specialty) => (
                                      <Tag
                                        color="blue"
                                        key={specialty}
                                        style={{ fontSize: 10 }}
                                      >
                                        {specialty}
                                      </Tag>
                                    ))
                                  ) : (
                                    <Text style={{ fontSize: 10 }}>None</Text>
                                  )}
                                </div>
                              </div>
                              <Text
                                style={{
                                  display: "block",
                                  marginTop: 4,
                                  fontSize: 12,
                                }}
                              >
                                <strong>Languages:</strong>{" "}
                                {agent.languages.length
                                  ? agent.languages.join(", ")
                                  : "None"}
                              </Text>
                              <Text
                                style={{
                                  display: "block",
                                  marginTop: 2,
                                  fontSize: 12,
                                }}
                              >
                                <strong>City:</strong> {agent.city}
                              </Text>
                            </>
                          }
                        />
                      </Card>
                    </Link>
                  </Col>
                ))}
              </Row> */}
              <div className="mt-6 flex justify-center">
                <Pagination
                  current={currentPage}
                  pageSize={limit}
                  total={pagination?.total || 0}
                  onChange={(page) => setCurrentPage(page)}
                  showSizeChanger={false}
                />
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchAgents;
