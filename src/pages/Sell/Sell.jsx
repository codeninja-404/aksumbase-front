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
import useGetSellBanner from "../../shared/hooks/useGetSellBanner";
import useGetSellerResources from "../../shared/hooks/useGetSellerResources";

const { Title, Text } = Typography;

const Sell = () => {
  const { resources, isLoading } = useGetSellerResources();
  const { sellBanner, sellTypes, loading } = useGetSellBanner();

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

  console.log(resources);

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
    <div className="min-h-screen  mx-auto  bg-white">
      {/* Hero Banner */}
      {loading ? (
        <div className="bg-gray-300 animate-pulse py-12">
          <div className="mx-auto text-center">
            <div className="h-8 w-3/4 mx-auto bg-gray-400 rounded mb-4"></div>
            <div className="h-4 w-2/3 mx-auto bg-gray-400 rounded mb-4"></div>
            <div className="h-10 w-40 mx-auto bg-gray-500 rounded"></div>
          </div>
        </div>
      ) : (
        <div
          className="bg-cover bg-center py-12 text-gray-800"
          style={{
            backgroundImage: `url(${sellBanner?.image})`,
            backgroundBlendMode: "overlay",
            backgroundColor: "rgba(0, 0, 0, 0.3)",
          }}
        >
          <div className="mx-auto text-center">
            <Title
              level={1}
              style={{
                fontSize: "2rem",
                fontWeight: "600",
                marginBottom: 12,
                color: "#FFFFFF",
              }}
            >
              {sellBanner?.title}
            </Title>
            <Paragraph
              style={{ fontSize: "1rem", marginBottom: 20, color: "#F5F5F5" }}
            >
              {sellBanner?.description}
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
      )}

      {/* List Your Home Section */}
      <div className="py-12">
        {loading ? (
          <Row
            gutter={[24, 24]}
            justify="center"
            className="max-w-6xl !mx-auto animate-pulse"
          >
            {[1, 2].map((_, index) => (
              <Col xs={24} md={12} key={index}>
                <Card
                  style={{
                    padding: 16,
                    borderRadius: "6px",
                    border: "1px solid #E0E0E0",
                  }}
                  cover={
                    <div
                      style={{
                        height: "160px",
                        backgroundColor: "#d1d5db",
                        borderRadius: "6px 6px 0 0",
                      }}
                    />
                  }
                >
                  <div className="h-6 bg-gray-300 rounded mb-3 w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-4 w-full"></div>
                  <div className="space-y-2 mb-4">
                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-4/6"></div>
                  </div>
                  <div className="h-10 bg-gray-300 rounded"></div>
                </Card>
              </Col>
            ))}
          </Row>
        ) : (
          <Row
            gutter={[24, 24]}
            justify="center"
            className="max-w-6xl !mx-auto"
          >
            {sellTypes?.map((type, index) => (
              <Col xs={24} md={12} key={type.id || index}>
                <Card
                  style={{
                    padding: 16,
                    borderRadius: "6px",
                    border: "1px solid #E0E0E0",
                  }}
                  cover={
                    <img
                      alt={type.title}
                      src={
                        type.image ||
                        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                      }
                      style={{
                        height: "160px",
                        objectFit: "cover",
                        borderRadius: "6px 6px 0 0",
                      }}
                    />
                  }
                >
                  <Title
                    level={4}
                    style={{ color: "#2C3E50", marginBottom: 10 }}
                  >
                    {type.title}
                  </Title>
                  <Text
                    type="secondary"
                    style={{
                      fontSize: 13,
                      color: "#7F8C8D",
                      marginBottom: 12,
                      display: "block",
                    }}
                  >
                    {type.description}
                  </Text>
                  <List
                    style={{ marginBottom: 12 }}
                    dataSource={
                      Array.isArray(type.items) && type.items.length > 0
                        ? type.items
                        : ["Item 1", "Item 2"]
                    }
                    renderItem={(item, idx) => (
                      <List.Item style={{ padding: "4px 0" }} key={idx}>
                        <CheckCircleOutlined
                          style={{
                            color: "#2C3E50",
                            marginRight: 8,
                            fontSize: 14,
                          }}
                        />
                        <Text style={{ fontSize: 13 }}>{item}</Text>
                      </List.Item>
                    )}
                  />
                  <Link to={index === 1 ? "/find-agent" : "/list-property"}>
                    <Button
                      type="primary"
                      size="middle"
                      block
                      className="border-blue-500"
                      style={
                        index === 1
                          ? {
                              backgroundColor: "transparent",
                              border: "1px solid #2C3E50",
                              color: "#2C3E50",
                            }
                          : undefined
                      }
                    >
                      {index === 1 ? "Find Agent" : "List Your Property"}
                    </Button>
                  </Link>
                </Card>
              </Col>
            ))}
          </Row>
        )}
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
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      height: "100%", // make all cards same height
                      width: "100%", // ensures full width of col
                    }}
                    cover={
                      index === 0 ? (
                        <img
                          alt={resource.title}
                          src={
                            resource.image ||
                            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                          }
                          style={{
                            height: "160px",
                            objectFit: "cover",
                            borderRadius: "6px 6px 0 0",
                          }}
                        />
                      ) : index === 1 ? (
                        <img
                          alt={resource.title}
                          src={
                            resource.image ||
                            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                          }
                          style={{
                            height: "160px",
                            objectFit: "cover",
                            borderRadius: "6px 6px 0 0",
                          }}
                        />
                      ) : (
                        <img
                          alt={resource.title}
                          src={
                            resource.image ||
                            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                          }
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
