import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button, Card, Row, Col, Skeleton, List, Typography } from "antd";
import {
  FileTextOutlined,
  BarChartOutlined,
  HomeOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";
import { apiRequest } from "../../lib/apiRequest";
import Paragraph from "antd/es/typography/Paragraph";

const { Title, Text } = Typography;

const Sell = () => {
  const [resources, setResources] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchResources = async () => {
      try {
        setIsLoading(true);
        const response = await apiRequest.get("/get-seller-resources");
        if (response.data.success) {
          let fetchedResources = response.data.data
            .slice(0, 5)
            .map((resource) => {
              let descriptionItems = [];
              try {
                if (
                  typeof resource.description === "string" &&
                  resource.description.trim().startsWith("[")
                ) {
                  const parsed = JSON.parse(resource.description.trim());
                  descriptionItems = Array.isArray(parsed)
                    ? parsed
                    : [resource.description || "No description"];
                } else if (typeof resource.description === "string") {
                  descriptionItems = resource.description
                    .split(",")
                    .map((item) => item.trim().replace(/['"\[\]]/g, ""));
                } else {
                  descriptionItems = [resource.description || "No description"];
                }
              } catch (error) {
                console.error(
                  `Error parsing description for ${resource.title}:`,
                  error,
                  resource.description
                );
                descriptionItems = resource.description
                  ? resource.description
                      .split(",")
                      .map((item) => item.trim().replace(/['"\[\]]/g, ""))
                  : ["No description"];
              }
              return { ...resource, descriptionItems };
            });

          const priorityResources = fetchedResources.filter((r) =>
            ["Selling Guide", "Market Trends", "Home Improvement"].includes(
              r.title
            )
          );
          const endResources = fetchedResources.filter((r) =>
            ["Professional Services", "Downloadable Resources"].includes(
              r.title
            )
          );
          const orderedResources = [...priorityResources, ...endResources];

          const placeholders = Array(5 - orderedResources.length).fill({
            id: `placeholder-${Math.random()}`,
            title: "Resource Unavailable",
            descriptionItems: ["No description available"],
          });
          setResources([...orderedResources, ...placeholders]);
        } else {
          setResources(
            Array(5)
              .fill()
              .map((_, i) => ({
                id: `placeholder-${i}`,
                title: "Resource Unavailable",
                descriptionItems: ["No description available"],
              }))
          );
        }
      } catch (error) {
        console.error("Error fetching seller resources:", error);
        setResources(
          Array(5)
            .fill()
            .map((_, i) => ({
              id: `placeholder-${i}`,
              title: "Resource Unavailable",
              descriptionItems: ["No description available"],
            }))
        );
      } finally {
        setIsLoading(false);
      }
    };
    fetchResources();
  }, []);

  const getResourceLink = (index) => {
    const links = ["/tips", "/insights", "/market-analysis"];
    return index < 3 ? links[index] : null;
  };

  const getResourceIcon = (title) => {
    switch (title) {
      case "Selling Guide":
        return <FileTextOutlined style={{ fontSize: 18, color: "#2C3E50" }} />;
      case "Market Trends":
        return <BarChartOutlined style={{ fontSize: 18, color: "#2C3E50" }} />;
      case "Home Improvement":
        return <HomeOutlined style={{ fontSize: 18, color: "#2C3E50" }} />;
      case "Downloadable Resources":
        return null;
      case "Professional Services":
        return null;
      default:
        return <FileTextOutlined style={{ fontSize: 18, color: "#2C3E50" }} />;
    }
  };

  return (
    <div className="min-h-screen container mx-auto px-4 sm:px-6 lg:px-8 bg-white">
      {/* Hero Banner */}
      <div
        className="bg-cover bg-center py-12 text-gray-800"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80')",
          backgroundBlendMode: "overlay",
          backgroundColor: "rgba(0, 0, 0, 0.3)",
        }}
      >
        <div className="max-w-7xl mx-auto text-center px-4">
          <Title
            level={1}
            style={{
              fontSize: "2rem",
              fontWeight: "600",
              marginBottom: 12,
              color: "#FFFFFF",
            }}
          >
            Sell Your Home
          </Title>
          <Paragraph
            style={{ fontSize: "1rem", marginBottom: 20, color: "#F5F5F5" }}
          >
            Maximize your sale with expert tools and support.
          </Paragraph>
          {/* <Button
            type="primary"
            size="large"
            style={{
              backgroundColor: "#2C3E50",
              borderColor: "#2C3E50",
              padding: "8px 20px",
              fontSize: "1rem",
            }}
          >
            <Link to="/explore-options" style={{ color: "#FFFFFF" }}>
              Get Started
            </Link>
          </Button> */}
        </div>
      </div>

      {/* List Your Home Section */}
      <div className="py-12">
        <Row gutter={[24, 24]} justify="center" className="max-w-6xl !mx-auto">
          <Col xs={24} md={12}>
            <Card
              style={{
                padding: 16,
                borderRadius: "6px",
                border: "1px solid #E0E0E0",
              }}
              cover={
                <img
                  alt="Sell Yourself"
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  style={{
                    height: "160px",
                    objectFit: "cover",
                    borderRadius: "6px 6px 0 0",
                  }}
                />
              }
            >
              <Title level={4} style={{ color: "#2C3E50", marginBottom: 10 }}>
                Sell Yourself
              </Title>
              <Text
                type="secondary"
                style={{ fontSize: 13, color: "#7F8C8D", marginBottom: 12 }}
              >
                List independently on AksumBase to reach a wide audience.
              </Text>
              <List
                style={{ marginBottom: 12 }}
                dataSource={[
                  "Free listing on AksumBase",
                  "Control listing details",
                  "Set your schedule",
                ]}
                renderItem={(item) => (
                  <List.Item style={{ padding: "4px 0" }}>
                    <CheckCircleOutlined
                      style={{ color: "#2C3E50", marginRight: 8, fontSize: 14 }}
                    />
                    <Text style={{ fontSize: 13 }}>{item}</Text>
                  </List.Item>
                )}
              />
              <Link to="/list-property">
                <Button type="primary" size="middle" block>
                  List Your Property
                </Button>
              </Link>
            </Card>
          </Col>
          <Col xs={24} md={12}>
            <Card
              style={{
                padding: 16,
                borderRadius: "6px",
                border: "1px solid #E0E0E0",
              }}
              cover={
                <img
                  alt="Sell with Agent"
                  src="https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  style={{
                    height: "160px",
                    objectFit: "cover",
                    borderRadius: "6px 6px 0 0",
                  }}
                />
              }
            >
              <Title level={4} style={{ color: "#2C3E50", marginBottom: 10 }}>
                Sell with Agent
              </Title>
              <Text
                type="secondary"
                style={{ fontSize: 13, color: "#7F8C8D", marginBottom: 12 }}
              >
                Partner with a local expert for optimal results.
              </Text>
              <List
                style={{ marginBottom: 12 }}
                dataSource={[
                  "Professional guidance",
                  "Market analysis & pricing",
                  "Marketing & negotiations",
                ]}
                renderItem={(item) => (
                  <List.Item style={{ padding: "4px 0" }}>
                    <CheckCircleOutlined
                      style={{ color: "#2C3E50", marginRight: 8, fontSize: 14 }}
                    />
                    <Text style={{ fontSize: 13 }}>{item}</Text>
                  </List.Item>
                )}
              />
              <Link to="/find-agent">
                {" "}
                <Button size="middle" color="primary" variant="outlined" block>
                  Find Agent
                </Button>
              </Link>
            </Card>
          </Col>
        </Row>
      </div>

      {/* Seller Resources Section */}
      <div className="py-12 ">
        <Title
          level={2}
          style={{ textAlign: "center", color: "#2C3E50", marginBottom: 32 }}
        >
          Seller Resources
        </Title>
        {isLoading ? (
          <Row
            gutter={[16, 16]}
            justify="center"
            className="max-w-6xl !mx-auto"
          >
            {[...Array(3)].map((_, index) => (
              <Col xs={24} md={8} key={index}>
                <Card
                  style={{
                    padding: 12,
                    borderRadius: "6px",
                    border: "1px solid #E0E0E0",
                  }}
                >
                  <Skeleton active paragraph={{ rows: 2 }} />
                </Card>
              </Col>
            ))}
            {[...Array(2)].map((_, index) => (
              <Col xs={24} md={12} key={index + 3}>
                <Card
                  style={{
                    padding: 12,
                    borderRadius: "6px",
                    border: "1px solid #E0E0E0",
                  }}
                >
                  <Skeleton active paragraph={{ rows: 3 }} />
                </Card>
              </Col>
            ))}
          </Row>
        ) : (
          <>
            <Row
              gutter={[16, 16]}
              justify="center"
              className="max-w-6xl !mx-auto"
            >
              {resources.slice(0, 3).map((resource, index) => (
                <Col xs={24} md={8} key={resource.id}>
                  <Card
                    style={{
                      padding: 16,
                      borderRadius: "6px",
                      border: "1px solid #E0E0E0",
                    }}
                    cover={
                      index === 0 ? (
                        <img
                          alt={resource.title}
                          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                          style={{
                            height: "160px",
                            objectFit: "cover",
                            borderRadius: "6px 6px 0 0",
                          }}
                        />
                      ) : index === 1 ? (
                        <img
                          alt={resource.title}
                          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                          style={{
                            height: "160px",
                            objectFit: "cover",
                            borderRadius: "6px 6px 0 0",
                          }}
                        />
                      ) : (
                        <img
                          alt={resource.title}
                          src="https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                          style={{
                            height: "160px",
                            objectFit: "cover",
                            borderRadius: "6px 6px 0 0",
                          }}
                        />
                      )
                    }
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        marginBottom: 8,
                      }}
                    >
                      {getResourceIcon(resource.title)}
                      <Title
                        level={5}
                        style={{ margin: "0 0 0 8px", color: "#2C3E50" }}
                      >
                        {resource.title}
                      </Title>
                    </div>
                    <div className="flex  flex-col">
                      <Text
                        type="secondary"
                        style={{
                          fontSize: 13,
                          color: "#7F8C8D",
                          marginBottom: 8,
                        }}
                      >
                        {resource.descriptionItems[0]}
                      </Text>
                      <Link
                        to={getResourceLink(index)}
                        style={{ color: "#005eff", fontSize: 13 }}
                      >
                        Learn more →
                      </Link>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>

            <Row
              gutter={[16, 16]}
              justify="center"
              style={{ marginTop: 24 }}
              className="max-w-6xl !mx-auto"
            >
              {resources.slice(3, 5).map((resource) => (
                <Col xs={24} md={12} key={resource.id}>
                  <Card
                    style={{
                      padding: 16,
                      border: "1px solid #E0E0E0",
                      borderRadius: "6px",
                      backgroundColor: "#FFFFFF",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        marginBottom: 12,
                      }}
                    >
                      {getResourceIcon(resource.title)}
                      <Title
                        level={5}
                        style={{ margin: "0 0 0 8px", color: "#2C3E50" }}
                      >
                        {resource.title}
                      </Title>
                    </div>
                    <List
                      dataSource={resource.descriptionItems}
                      renderItem={(item) => (
                        <List.Item style={{ padding: "6px 0" }}>
                          <CheckCircleOutlined
                            style={{
                              color: "#2C3E50",
                              marginRight: 8,
                              fontSize: 14,
                            }}
                          />
                          <Text style={{ fontSize: 13, color: "#333333" }}>
                            {item.trim()}
                          </Text>
                        </List.Item>
                      )}
                    />
                  </Card>
                </Col>
              ))}
            </Row>
          </>
        )}
      </div>
    </div>
  );
};

export default Sell;
