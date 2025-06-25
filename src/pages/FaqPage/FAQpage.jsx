import React from "react";
import { Card, Col, Collapse, Row, Typography } from "antd";
import { QuestionCircleOutlined } from "@ant-design/icons";

const { Title, Text, Paragraph } = Typography;
const { Panel } = Collapse;

const FAQpage = () => {
  return (
    <div className="min-h-screen mx-auto bg-white">
      {/* Hero Banner */}
      <div
        className="bg-cover bg-center py-12 text-gray-800"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80)",
          backgroundBlendMode: "overlay",
          backgroundColor: "rgba(0, 0, 0, 0.3)",
        }}
      >
        <div className="mx-auto text-center max-w-6xl">
          <Title
            level={1}
            style={{
              fontSize: "2rem",
              fontWeight: "600",
              marginBottom: 12,
              color: "#FFFFFF",
            }}
          >
            Frequently Asked Questions
          </Title>
          <Paragraph
            style={{ fontSize: "1rem", marginBottom: 20, color: "#F5F5F5" }}
          >
            Find answers to common questions about listing, selling, and
            managing properties. If you need further assistance, feel free to
            contact us!
          </Paragraph>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="py-12 container mx-auto px-2">
        <Row justify="center" className="max-w-6xl !mx-auto">
          <Col xs={24}>
            <Card
              title={
                <Title level={4} style={{ margin: 0, color: "#2C3E50" }}>
                  Common Questions
                </Title>
              }
              style={{
                padding: 16,
                borderRadius: "6px",
                border: "1px solid #E0E0E0",
              }}
            >
              <Collapse
                accordion
                bordered={false}
                expandIcon={({ isActive }) => (
                  <QuestionCircleOutlined
                    style={{ fontSize: 18, color: "#2C3E50" }}
                    rotate={isActive ? 90 : 0}
                  />
                )}
                style={{ background: "#FFFFFF" }}
              >
                <Panel
                  header={
                    <Text strong style={{ color: "#2C3E50", fontSize: 16 }}>
                      How do I list a property on your platform?
                    </Text>
                  }
                  key="1"
                >
                  <Text style={{ fontSize: 13, color: "#7F8C8D" }}>
                    To list a property, create an account, navigate to the "List
                    Property" section, and fill out the required details about
                    your property, including photos, description, and pricing.
                    Our team will review your submission and contact you if
                    additional information is needed.
                  </Text>
                </Panel>
                <Panel
                  header={
                    <Text strong style={{ color: "#2C3E50", fontSize: 16 }}>
                      What are the fees for selling a property?
                    </Text>
                  }
                  key="2"
                >
                  <Text style={{ fontSize: 13, color: "#7F8C8D" }}>
                    Fees vary depending on the property type and listing
                    package. Basic listings are free, while premium listings may
                    incur a small fee for additional visibility. Please check
                    our pricing page or contact support for detailed
                    information.
                  </Text>
                </Panel>
                <Panel
                  header={
                    <Text strong style={{ color: "#2C3E50", fontSize: 16 }}>
                      How long does it take to sell a property?
                    </Text>
                  }
                  key="3"
                >
                  <Text style={{ fontSize: 13, color: "#7F8C8D" }}>
                    The time to sell a property depends on factors like
                    location, market conditions, and pricing. On average,
                    properties listed on our platform sell within 30-60 days,
                    but this can vary. We recommend competitive pricing and
                    high-quality photos to attract buyers faster.
                  </Text>
                </Panel>
                <Panel
                  header={
                    <Text strong style={{ color: "#2C3E50", fontSize: 16 }}>
                      Can I manage multiple properties on your platform?
                    </Text>
                  }
                  key="4"
                >
                  <Text style={{ fontSize: 13, color: "#7F8C8D" }}>
                    Yes, our platform supports managing multiple properties. You
                    can track inquiries, update listings, and monitor
                    performance for all your properties from your dashboard.
                    Contact our support team for assistance with bulk uploads or
                    advanced management tools.
                  </Text>
                </Panel>
                <Panel
                  header={
                    <Text strong style={{ color: "#2C3E50", fontSize: 16 }}>
                      What should I do if I encounter issues with a buyer?
                    </Text>
                  }
                  key="5"
                >
                  <Text style={{ fontSize: 13, color: "#7F8C8D" }}>
                    If you face issues with a buyer, contact our support team
                    immediately via email or phone. We offer mediation services
                    to resolve disputes and ensure a smooth transaction process.
                    Always keep communication within our platform for
                    record-keeping.
                  </Text>
                </Panel>
              </Collapse>
            </Card>
          </Col>
        </Row>
      </div>

      {/* Additional Support Section */}
      <div className="py-12">
        <Title
          level={2}
          style={{ textAlign: "center", color: "#2C3E50", marginBottom: 32 }}
        >
          Still Need Help?
        </Title>
        <Row gutter={[16, 16]} justify="center" className="max-w-6xl !mx-auto">
          <Col xs={24} md={8}>
            <Card
              style={{
                padding: 16,
                borderRadius: "6px",
                border: "1px solid #E0E0E0",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <QuestionCircleOutlined
                  style={{ fontSize: 18, color: "#2C3E50", marginRight: 8 }}
                />
                <Title level={5} style={{ margin: 0, color: "#2C3E50" }}>
                  Contact Support
                </Title>
              </div>
              <Text style={{ fontSize: 13, color: "#7F8C8D" }}>
                Reach out to our support team via email or phone for
                personalized assistance with any questions or issues.
              </Text>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card
              style={{
                padding: 16,
                borderRadius: "6px",
                border: "1px solid #E0E0E0",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <QuestionCircleOutlined
                  style={{ fontSize: 18, color: "#2C3E50", marginRight: 8 }}
                />
                <Title level={5} style={{ margin: 0, color: "#2C3E50" }}>
                  Live Chat
                </Title>
              </div>
              <Text style={{ fontSize: 13, color: "#7F8C8D" }}>
                Connect with our team through live chat for immediate answers to
                your questions during business hours.
              </Text>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card
              style={{
                padding: 16,
                borderRadius: "6px",
                border: "1px solid #E0E0E0",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <QuestionCircleOutlined
                  style={{ fontSize: 18, color: "#2C3E50", marginRight: 8 }}
                />
                <Title level={5} style={{ margin: 0, color: "#2C3E50" }}>
                  Visit Us
                </Title>
              </div>
              <Text style={{ fontSize: 13, color: "#7F8C8D" }}>
                Stop by our office for in-person support or to discuss your
                property needs with our team.
              </Text>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default FAQpage;
