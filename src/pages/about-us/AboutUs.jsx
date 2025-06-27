import {
  EnvironmentOutlined,
  MailOutlined,
  PhoneOutlined,
} from "@ant-design/icons";
import { Card, Col, Row, Typography } from "antd";

const { Title, Text, Paragraph } = Typography;

function AboutUs() {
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
            About Us
          </Title>
          <Paragraph className="text-base md:text-lg text-gray-200">
            AksumBase is your trusted partner for managing, buying, and selling
            properties with ease and confidence. We combine technology and
            expert knowledge to help you make smarter real estate decisions.
          </Paragraph>
        </div>
      </div>

      {/* Additional Support Section */}
      <div className="py-12">
        <Title
          level={2}
          style={{ textAlign: "center", color: "#2C3E50", marginBottom: 32 }}
        >
          Need More Help?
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
                <MailOutlined
                  style={{ fontSize: 18, color: "#2C3E50", marginRight: 8 }}
                />
                <Title level={5} style={{ margin: 0, color: "#2C3E50" }}>
                  FAQs
                </Title>
              </div>
              <Text style={{ fontSize: 13, color: "#7F8C8D" }}>
                Visit our FAQ page for answers to common questions about
                listing, selling, and managing properties.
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
                <PhoneOutlined
                  style={{ fontSize: 18, color: "#2C3E50", marginRight: 8 }}
                />
                <Title level={5} style={{ margin: 0, color: "#2C3E50" }}>
                  Live Support
                </Title>
              </div>
              <Text style={{ fontSize: 13, color: "#7F8C8D" }}>
                Connect with our support team via phone or live chat for
                immediate assistance.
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
                <EnvironmentOutlined
                  style={{ fontSize: 18, color: "#2C3E50", marginRight: 8 }}
                />
                <Title level={5} style={{ margin: 0, color: "#2C3E50" }}>
                  Visit Us
                </Title>
              </div>
              <Text style={{ fontSize: 13, color: "#7F8C8D" }}>
                Stop by our office for in-person support or to discuss your
                property needs.
              </Text>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
}

export default AboutUs;
