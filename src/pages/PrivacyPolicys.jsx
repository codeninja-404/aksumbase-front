import parse from "html-react-parser";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { Card, Col, Row, Typography } from "antd";
import { apiRequest } from "../lib/apiRequest";
import useSiteConfiguration from "../shared/hooks/useSiteConfiguration";

const { Title, Paragraph } = Typography;

const PrivacyPolicys = () => {
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const { config } = useSiteConfiguration();

  useEffect(() => {
    const fetchPressContent = async () => {
      try {
        const res = await apiRequest.get("/privacy-policy");
        if (res.data.success && res.data.data?.content) {
          setContent(res.data.data.content);
        } else {
          toast.error("No privacy policy content available.");
        }
      } catch {
        toast.error("Failed to load privacy policy page.");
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
            Privacy Policy
          </Title>
          <Paragraph
            style={{ fontSize: "1rem", marginBottom: 20, color: "#F5F5F5" }}
          >
            Learn about how we collect, use, and protect your personal
            information at {config?.name}.
          </Paragraph>
        </div>
      </div>

      {/* Privacy Policy Content Section */}
      <div className="py-12 container mx-auto px-2">
        <Row justify="center" className="max-w-6xl !mx-auto">
          <Col xs={24}>
            <Card
              title={
                <Title level={4} style={{ margin: 0, color: "#2C3E50" }}>
                  Our Privacy Commitment
                </Title>
              }
              style={{
                padding: 16,
                borderRadius: "6px",
                border: "1px solid #E0E0E0",
              }}
            >
              {isLoading ? (
                <div className="space-y-4 animate-pulse">
                  <div className="h-6 bg-gray-200 w-2/3 rounded" />
                  <div className="h-4 bg-gray-200 w-full rounded" />
                  <div className="h-4 bg-gray-200 w-5/6 rounded" />
                  <div className="h-4 bg-gray-200 w-2/3 rounded" />
                </div>
              ) : (
                <div className="prose prose-lg max-w-none text-gray-800">
                  {parse(content)}
                </div>
              )}
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default PrivacyPolicys;
