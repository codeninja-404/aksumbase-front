import { QuestionCircleOutlined } from "@ant-design/icons";
import { Card, Col, Collapse, Row, Skeleton, Typography } from "antd";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import apiRequest from "../../lib/apiRequest";

const { Title, Text, Paragraph } = Typography;
const { Panel } = Collapse;

const FAQpage = () => {
  const [content, setContent] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPressContent = async () => {
      try {
        const res = await apiRequest.get("/get-faqs");
        if (res.data.success && res.data?.data) {
          setContent(res.data.data || []);
        } else {
          toast.error("No faqs available.");
        }
      } catch {
        toast.error("Failed to load faqs page.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPressContent();
  }, []);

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
              {isLoading ? (
                <>
                  {[...Array(3)].map((_, index) => (
                    <Skeleton
                      key={index}
                      active
                      title
                      paragraph={{ rows: 2 }}
                      style={{ marginBottom: 16 }}
                    />
                  ))}
                </>
              ) : (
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
                  {content?.map((faq) => (
                    <Panel
                      key={faq._id}
                      header={
                        <Text strong style={{ color: "#2C3E50", fontSize: 16 }}>
                          {faq?.question}
                        </Text>
                      }
                    >
                      <Text style={{ fontSize: 13, color: "#7F8C8D" }}>
                        {faq?.answer}
                      </Text>
                    </Panel>
                  ))}
                </Collapse>
              )}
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
          {[
            {
              title: "Contact Support",
              description:
                "Reach out to our support team via email or phone for personalized assistance with any questions or issues.",
            },
            {
              title: "Live Chat",
              description:
                "Connect with our team through live chat for immediate answers to your questions during business hours.",
            },
            {
              title: "Visit Us",
              description:
                "Stop by our office for in-person support or to discuss your property needs with our team.",
            },
          ].map((item, index) => (
            <Col key={index} xs={24} md={8}>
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
                    {item.title}
                  </Title>
                </div>
                <Text style={{ fontSize: 13, color: "#7F8C8D" }}>
                  {item.description}
                </Text>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
};

export default FAQpage;
