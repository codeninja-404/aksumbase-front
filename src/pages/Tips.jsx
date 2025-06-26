import React, { useEffect, useState } from "react";
import { apiRequest } from "../lib/apiRequest";
import { toast } from "react-hot-toast";
import parse from "html-react-parser";
import { Card, Col, Row, Skeleton, Typography } from "antd";
import useContactInfo from "../shared/hooks/useContactInfo";

const { Title, Paragraph } = Typography;

const Tips = () => {
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const { contactInfo, isLoading: contactLoading } = useContactInfo();

  useEffect(() => {
    const fetchTips = async () => {
      try {
        const res = await apiRequest.get("/selling-tips");
        if (res.data.success && res.data.data?.content) {
          setContent(res.data.data.content);
        } else {
          toast.error("No tips data found.");
        }
      } catch (err) {
        toast.error("Failed to load selling tips.");
        setError("Unable to fetch data.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchTips();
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
            Selling Tips
          </Title>
          <Paragraph
            style={{ fontSize: "1rem", marginBottom: 20, color: "#F5F5F5" }}
          >
            Explore professional tips to maximize your property's value and
            appeal in today's market.
          </Paragraph>
        </div>
      </div>

      {/* Tips Content Section */}
      <div className="py-12 container mx-auto px-2">
        <Row justify="center" className="max-w-6xl !mx-auto">
          <Col xs={24}>
            <Card
              title={
                <Title level={4} style={{ margin: 0, color: "#2C3E50" }}>
                  Expert Selling Advice
                </Title>
              }
              style={{
                padding: 16,
                borderRadius: "6px",
                border: "1px solid #E0E0E0",
              }}
            >
              {isLoading ? (
                <div className="animate-pulse space-y-4">
                  <div className="h-6 bg-gray-200 w-2/3 rounded" />
                  <div className="h-4 bg-gray-200 w-full rounded" />
                  <div className="h-4 bg-gray-200 w-5/6 rounded" />
                  <div className="h-4 bg-gray-200 w-2/3 rounded" />
                </div>
              ) : error ? (
                <p className="text-red-600 text-center">{error}</p>
              ) : (
                <div className="prose prose-lg max-w-none text-gray-800">
                  {parse(content)}
                </div>
              )}
            </Card>
          </Col>
        </Row>
      </div>

      {/* Contact Footer */}
      <div className="py-12 text-center">
        {isLoading ? (
          <Skeleton.Input active size="default" style={{ width: 350 }} />
        ) : (
          <Paragraph style={{ fontSize: "1rem", color: "#7F8C8D" }}>
            Need personalized guidance?{" "}
            <a
              href={`mailto:${contactInfo?.email}`}
              className="text-[#2C3E50] underline hover:text-[#1e498c] transition"
            >
              Contact our sales team
            </a>{" "}
            for expert support.
          </Paragraph>
        )}
      </div>
    </div>
  );
};

export default Tips;
