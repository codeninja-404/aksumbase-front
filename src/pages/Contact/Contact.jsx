import {
  EnvironmentOutlined,
  MailOutlined,
  PhoneOutlined,
} from "@ant-design/icons";
import { Button, Card, Col, Form, Input, Row, Typography, message } from "antd";
import { useState } from "react";
import apiRequest from "../../lib/apiRequest";

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

const Contact = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values) => {
    try {
      console.log(values, "values");
      setLoading(true);

      const res = await apiRequest.post("/user/contact-user", values);

      if (res.data.success) {
        message.success(
          res.data.message || "Your message has been sent successfully!"
        );
        form.resetFields();
        setLoading(false);
      } else {
        message.error(
          res.data.message ||
            "Failed to send your message. Please try again later."
        );
        setLoading(false);
      }
    } catch (error) {
      console.error("Error submitting contact form:", error);
      message.error("Failed to send your message. Please try again later.");
      setLoading(false);
    }
  };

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
            Contact Us
          </Title>
          <Paragraph
            style={{ fontSize: "1rem", marginBottom: 20, color: "#F5F5F5" }}
          >
            We're here to help! Reach out with any questions or inquiries, and
            our team will get back to you promptly.
          </Paragraph>
        </div>
      </div>

      {/* Contact Form and Info Section */}
      <div className="py-12">
        <Row gutter={[24, 24]} justify="center" className="max-w-6xl !mx-auto">
          {/* Contact Form */}
          <Col xs={24} md={12}>
            <Card
              title={
                <Title level={4} style={{ margin: 0, color: "#2C3E50" }}>
                  Send Us a Message
                </Title>
              }
              style={{
                padding: 16,
                borderRadius: "6px",
                border: "1px solid #E0E0E0",
              }}
            >
              <Form
                form={form}
                layout="vertical"
                onFinish={handleSubmit}
                initialValues={{
                  name: "",
                  email: "",
                  subject: "",
                  message: "",
                }}
              >
                <Row gutter={16}>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label="Name"
                      name="name"
                      rules={[
                        { required: true, message: "Please enter your name" },
                      ]}
                    >
                      <Input placeholder="Your name" />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label="Email"
                      name="email"
                      rules={[
                        { required: true, message: "Please enter your email" },
                        {
                          type: "email",
                          message: "Please enter a valid email",
                        },
                      ]}
                    >
                      <Input placeholder="Your email" />
                    </Form.Item>
                  </Col>
                </Row>
                <Form.Item
                  label="Subject"
                  name="subject"
                  rules={[
                    { required: true, message: "Please enter a subject" },
                  ]}
                >
                  <Input placeholder="Subject of your message" />
                </Form.Item>
                <Form.Item
                  label="Message"
                  name="message"
                  rules={[
                    { required: true, message: "Please enter your message" },
                  ]}
                >
                  <TextArea placeholder="Write your message here..." rows={5} />
                </Form.Item>
                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    size="middle"
                    block
                    loading={loading}
                    style={{
                      backgroundColor: "#2C3E50",
                      borderColor: "#2C3E50",
                    }}
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                </Form.Item>
              </Form>
            </Card>
          </Col>

          {/* Contact Information */}
          <Col xs={24} md={12}>
            <Card
              title={
                <Title level={4} style={{ margin: 0, color: "#2C3E50" }}>
                  Contact Information
                </Title>
              }
              style={{
                padding: 16,
                borderRadius: "6px",
                border: "1px solid #E0E0E0",
              }}
            >
              <div
                style={{ display: "flex", flexDirection: "column", gap: 16 }}
              >
                <div style={{ display: "flex", alignItems: "center" }}>
                  <MailOutlined
                    style={{ fontSize: 18, color: "#2C3E50", marginRight: 8 }}
                  />
                  <div>
                    <Text strong style={{ color: "#2C3E50", display: "block" }}>
                      Email
                    </Text>
                    <Text style={{ fontSize: 13, color: "#7F8C8D" }}>
                      support@propertyplatform.com
                    </Text>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center" }}>
                  <PhoneOutlined
                    style={{ fontSize: 18, color: "#2C3E50", marginRight: 8 }}
                  />
                  <div>
                    <Text strong style={{ color: "#2C3E50", display: "block" }}>
                      Phone
                    </Text>
                    <Text style={{ fontSize: 13, color: "#7F8C8D" }}>
                      +1 (800) 123-4567
                    </Text>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center" }}>
                  <EnvironmentOutlined
                    style={{ fontSize: 18, color: "#2C3E50", marginRight: 8 }}
                  />
                  <div>
                    <Text strong style={{ color: "#2C3E50", display: "block" }}>
                      Address
                    </Text>
                    <Text style={{ fontSize: 13, color: "#7F8C8D" }}>
                      123 Property Lane, Suite 100, City, State 12345
                    </Text>
                  </div>
                </div>
              </div>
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
};

export default Contact;
