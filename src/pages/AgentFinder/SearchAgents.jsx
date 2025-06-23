// import React, { useState } from "react";
// import {
//   Form,
//   Input,
//   Select,
//   Button,
//   Collapse,
//   Row,
//   Col,
//   Card,
//   Rate,
//   Tag,
//   Typography,
//   Empty,
//   message,
// } from "antd";
// import { SearchOutlined, MailOutlined } from "@ant-design/icons";
// import apiRequest from "../../lib/apiRequest";

// const { Option } = Select;
// const { Panel } = Collapse;
// const { Title, Text } = Typography;

// const SearchAgents = () => {
//   const [form] = Form.useForm();
//   const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
//   const [agents, setAgents] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const handleFinish = async (values) => {
//     setLoading(true);
//     try {
//       // Build query parameters from form inputs (omit empty fields)
//       const queryParams = new URLSearchParams();
//       queryParams.append("role", "agent_broker");
//       if (values.location) queryParams.append("search", values.location);
//       if (values.address) queryParams.append("address", values.address);
//       if (values.city) queryParams.append("city", values.city);
//       if (values.state) queryParams.append("state", values.state);
//       if (values.zipCode) queryParams.append("zipCode", values.zipCode);
//       if (values.phone) queryParams.append("phone", values.phone);
//       if (values.email) queryParams.append("email", values.email);

//       const res = await apiRequest.get(
//         `/user/by-role?${queryParams.toString()}`
//       );
//       if (!res.data.success) {
//         throw new Error("API request failed");
//       }

//       // Map API response to agents structure
//       const mappedAgents = (res.data.data || []).map((item) => ({
//         id: item.id,
//         name: item.username || "Unknown Agent",
//         image: "https://via.placeholder.com/150", // Default placeholder
//         rating: 0, // Not provided
//         reviews: 0, // Not provided
//         specialties: [], // Not provided
//         languages: [], // Not provided
//         brokerage: "", // Not provided
//         city: item.city || "Unknown",
//         recentActivity: "", // Not provided
//         contactInfo: { email: item.email || "", phone: item.phone || "" },
//       }));

//       // Apply advanced filters client-side
//       const filteredAgents = mappedAgents.filter((agent) => {
//         if (
//           values.address &&
//           agent.address &&
//           !agent.address.toLowerCase().includes(values.address.toLowerCase())
//         )
//           return false;
//         if (
//           values.city &&
//           agent.city &&
//           !agent.city.toLowerCase().includes(values.city.toLowerCase())
//         )
//           return false;
//         if (
//           values.state &&
//           agent.state &&
//           !agent.state.toLowerCase().includes(values.state.toLowerCase())
//         )
//           return false;
//         if (
//           values.zipCode &&
//           agent.zipCode &&
//           !agent.zipCode.includes(values.zipCode)
//         )
//           return false;
//         if (
//           values.phone &&
//           agent.contactInfo.phone &&
//           !agent.contactInfo.phone.includes(values.phone)
//         )
//           return false;
//         if (
//           values.email &&
//           agent.contactInfo.email &&
//           !agent.contactInfo.email
//             .toLowerCase()
//             .includes(values.email.toLowerCase())
//         )
//           return false;
//         return true;
//       });

//       setAgents(filteredAgents);
//       if (filteredAgents.length === 0) {
//         message.warning("No agents found for the given criteria.");
//       }
//     } catch (err) {
//       console.error("API error:", err);
//       message.error("Failed to fetch agents. Please try again.");
//       setAgents([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleReset = () => {
//     form.resetFields();
//     setAgents([]);
//   };

//   return (
//     <div>
//       <div className="max-w-3xl mx-auto py-8">
//         <Form
//           form={form}
//           layout="vertical"
//           onFinish={handleFinish}
//           initialValues={{ propertyType: "all", serviceType: "all" }}
//           style={{ marginBottom: 16 }}
//         >
//           <Row gutter={12}>
//             <Col xs={24}>
//               <Form.Item
//                 name="location"
//                 label="Location"
//                 style={{ marginBottom: 12 }}
//               >
//                 <Input
//                   prefix={<SearchOutlined />}
//                   placeholder="City, ZIP code, or neighborhood (e.g., test)"
//                   size="middle"
//                 />
//               </Form.Item>
//             </Col>
//             <Col xs={24}>
//               <Button
//                 type="link"
//                 onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
//                 style={{ padding: 0, marginBottom: 8 }}
//               >
//                 {showAdvancedFilters
//                   ? "Hide Advanced Filters"
//                   : "Show Advanced Filters"}
//               </Button>
//             </Col>
//             {showAdvancedFilters && (
//               <Col xs={24}>
//                 <Collapse>
//                   <Panel header="Advanced Filters" key="1">
//                     <Row gutter={12}>
//                       <Col xs={24} sm={12}>
//                         <Form.Item
//                           name="address"
//                           label="Address"
//                           style={{ marginBottom: 12 }}
//                         >
//                           <Input
//                             placeholder="Street address (e.g., test)"
//                             size="middle"
//                           />
//                         </Form.Item>
//                       </Col>
//                       <Col xs={24} sm={12}>
//                         <Form.Item
//                           name="city"
//                           label="City"
//                           style={{ marginBottom: 12 }}
//                         >
//                           <Input placeholder="City" size="middle" />
//                         </Form.Item>
//                       </Col>
//                       <Col xs={24} sm={12}>
//                         <Form.Item
//                           name="state"
//                           label="State"
//                           style={{ marginBottom: 12 }}
//                         >
//                           <Input placeholder="State (e.g., NY)" size="middle" />
//                         </Form.Item>
//                       </Col>
//                       <Col xs={24} sm={12}>
//                         <Form.Item
//                           name="zipCode"
//                           label="ZIP Code"
//                           style={{ marginBottom: 12 }}
//                         >
//                           <Input placeholder="ZIP code" size="middle" />
//                         </Form.Item>
//                       </Col>
//                       <Col xs={24} sm={12}>
//                         <Form.Item
//                           name="phone"
//                           label="Phone"
//                           style={{ marginBottom: 12 }}
//                         >
//                           <Input
//                             placeholder="Phone number (e.g., 12334)"
//                             size="middle"
//                           />
//                         </Form.Item>
//                       </Col>
//                       <Col xs={24} sm={12}>
//                         <Form.Item
//                           name="email"
//                           label="Email"
//                           style={{ marginBottom: 12 }}
//                         >
//                           <Input
//                             placeholder="Email address (e.g., saidularefin8@gmail.com)"
//                             size="middle"
//                           />
//                         </Form.Item>
//                       </Col>
//                       <Col xs={24} sm={12}>
//                         <Form.Item
//                           name="propertyType"
//                           label="Property Type"
//                           style={{ marginBottom: 12 }}
//                         >
//                           <Select size="middle">
//                             <Option value="all">All Property Types</Option>
//                             <Option value="residential">Residential</Option>
//                             <Option value="commercial">Commercial</Option>
//                             <Option value="luxury">Luxury</Option>
//                           </Select>
//                         </Form.Item>
//                       </Col>
//                       <Col xs={24} sm={12}>
//                         <Form.Item
//                           name="serviceType"
//                           label="Service Type"
//                           style={{ marginBottom: 12 }}
//                         >
//                           <Select size="middle">
//                             <Option value="all">All Services</Option>
//                             <Option value="buying">Buying</Option>
//                             <Option value="selling">Selling</Option>
//                             <Option value="both">Both</Option>
//                           </Select>
//                         </Form.Item>
//                       </Col>
//                     </Row>
//                   </Panel>
//                 </Collapse>
//               </Col>
//             )}
//             <Col xs={24} sm={12}>
//               <Form.Item style={{ marginBottom: 0 }}>
//                 <Button
//                   type="primary"
//                   htmlType="submit"
//                   size="middle"
//                   block
//                   loading={loading}
//                 >
//                   Search Agents
//                 </Button>
//               </Form.Item>
//             </Col>
//             <Col xs={24} sm={12}>
//               <Form.Item style={{ marginBottom: 0 }}>
//                 <Button size="middle" block onClick={handleReset}>
//                   Clear
//                 </Button>
//               </Form.Item>
//             </Col>
//           </Row>
//         </Form>
//       </div>
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {agents.length === 0 ? (
//           <Empty description="No agents found" />
//         ) : (
//           <Row gutter={[12, 12]}>
//             {agents.map((agent) => (
//               <Col xs={24} md={12} lg={8} key={agent.id}>
//                 <Card
//                   hoverable
//                   cover={
//                     <img
//                       alt={agent.name}
//                       src={agent.image}
//                       style={{ height: 120, objectFit: "cover" }}
//                     />
//                   }
//                   actions={[
//                     <Button
//                       type="primary"
//                       href={`mailto:${agent.contactInfo.email}`}
//                       target="_blank"
//                       key="contact"
//                       className="!w-1/3 !text-white"
//                     >
//                       <span className="flex items-center justify-center gap-1 pt-1">
//                         <MailOutlined />
//                         Contact
//                       </span>
//                     </Button>,
//                   ]}
//                   bodyStyle={{ padding: 12 }}
//                 >
//                   <Card.Meta
//                     title={
//                       <Title level={5} style={{ marginBottom: 4 }}>
//                         {agent.name}
//                       </Title>
//                     }
//                     description={
//                       <>
//                         <Text type="secondary">{agent.brokerage || "N/A"}</Text>
//                         <div style={{ marginTop: 4 }}>
//                           <Rate
//                             disabled
//                             defaultValue={agent.rating}
//                             allowHalf
//                             style={{ fontSize: 14 }}
//                           />
//                           <Text type="secondary">
//                             {" "}
//                             ({agent.reviews} reviews)
//                           </Text>
//                         </div>
//                         <Text
//                           style={{
//                             display: "block",
//                             marginTop: 4,
//                             fontSize: 12,
//                           }}
//                         >
//                           {agent.recentActivity || "No recent activity"}
//                         </Text>
//                         <div style={{ marginTop: 4 }}>
//                           <Text strong style={{ fontSize: 12 }}>
//                             Specialties:
//                           </Text>
//                           <div
//                             style={{
//                               display: "flex",
//                               flexWrap: "wrap",
//                               gap: 4,
//                               marginTop: 2,
//                             }}
//                           >
//                             {agent.specialties.length ? (
//                               agent.specialties.map((specialty) => (
//                                 <Tag
//                                   color="blue"
//                                   key={specialty}
//                                   style={{ fontSize: 10 }}
//                                 >
//                                   {specialty}
//                                 </Tag>
//                               ))
//                             ) : (
//                               <Text style={{ fontSize: 10 }}>None</Text>
//                             )}
//                           </div>
//                         </div>
//                         <Text
//                           style={{
//                             display: "block",
//                             marginTop: 4,
//                             fontSize: 12,
//                           }}
//                         >
//                           <strong>Languages:</strong>{" "}
//                           {agent.languages.length
//                             ? agent.languages.join(", ")
//                             : "None"}
//                         </Text>
//                         <Text
//                           style={{
//                             display: "block",
//                             marginTop: 2,
//                             fontSize: 12,
//                           }}
//                         >
//                           <strong>City:</strong> {agent.city}
//                         </Text>
//                       </>
//                     }
//                   />
//                 </Card>
//               </Col>
//             ))}
//           </Row>
//         )}
//       </div>
//     </div>
//   );
// };

// export default SearchAgents;
import React, { useState } from "react";
import {
  Form,
  Input,
  Select,
  Button,
  Collapse,
  Row,
  Col,
  Card,
  Rate,
  Typography,
  Empty,
  message,
  Pagination,
} from "antd";
import { SearchOutlined, MailOutlined } from "@ant-design/icons";
import apiRequest from "../../lib/apiRequest";
import AgentReview from "./AgentReview";
import useGetAgents from "../../shared/hooks/useGetAgents";
import { Link } from "react-router-dom";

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
              <Form.Item
                name="location"
                label="Location"
                style={{ marginBottom: 12 }}
              >
                <Input
                  prefix={<SearchOutlined />}
                  placeholder="City, ZIP code, or neighborhood"
                  size="middle"
                />
              </Form.Item>
            </Col>
            <Col xs={24}>
              <Button
                type="link"
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                style={{ padding: 0, marginBottom: 8 }}
              >
                {showAdvancedFilters
                  ? "Hide Advanced Filters"
                  : "Show Advanced Filters"}
              </Button>
            </Col>
            {showAdvancedFilters && (
              <Col xs={24}>
                <Collapse>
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
                      <Col xs={24} sm={12}>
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
                      </Col>
                    </Row>
                  </Panel>
                </Collapse>
              </Col>
            )}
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {[...Array(6)].map((_, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-md p-4 shadow animate-pulse"
            >
              <div className="h-32 bg-gray-300 rounded-md mb-4"></div>
              <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2 mb-2"></div>
              <div className="flex items-center gap-2 mb-2">
                <div className="h-3 w-12 bg-gray-200 rounded"></div>
                <div className="h-3 w-8 bg-gray-200 rounded"></div>
              </div>
              <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-5/6"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {agents.length === 0 ? (
            <Empty description="No agents found" />
          ) : (
            <>
              <Row gutter={[12, 12]}>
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
              </Row>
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
