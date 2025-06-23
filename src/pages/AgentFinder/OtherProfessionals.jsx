import React from "react";
import { Card, Row, Col, Rate, Button, Typography, Empty, Tag } from "antd";
import { MailOutlined } from "@ant-design/icons";
import useGetAgents from "../../shared/hooks/useGetAgents";
import { Link } from "react-router-dom";
import AgentReview from "./AgentReview";

const { Title, Text } = Typography;

const OtherProfessionals = () => {
  const { agentsByRole: professionals, isLoading } = useGetAgents({
    role: "other_professionals",
  });

  return (
    <>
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
          {professionals.length === 0 ? (
            <Empty description="No Data found" />
          ) : (
            <Row gutter={[12, 12]}>
              {professionals.map((agent) => (
                <Col xs={24} md={12} lg={8} key={agent.id}>
                  <Link to={`/find-agent/${agent.id}`}>
                    <Card
                      hoverable
                      cover={
                        <img
                          alt={agent.name}
                          src={agent.image}
                          style={{ height: 120, objectFit: "cover" }}
                        />
                      }
                      actions={[
                        <Button
                          type="primary"
                          href={`mailto:${agent.contactInfo.email}`}
                          target="_blank"
                          key="contact"
                          className="!w-[75%] !text-white"
                        >
                          <span className="flex items-center justify-center gap-1 pt-1">
                            <MailOutlined />
                            Contact
                          </span>
                        </Button>,
                        <AgentReview targetUserId={agent.id} key={"review"} />,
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
          )}
        </div>
      )}
    </>
  );
};

export default OtherProfessionals;
