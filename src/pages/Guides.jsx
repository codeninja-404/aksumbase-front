import React, { useEffect, useState } from "react";
import { apiRequest } from "../lib/apiRequest";
import { toast } from "react-hot-toast";
import parse from "html-react-parser";
import { Card, Col, Row, Typography } from "antd";
import useContactInfo from "../shared/hooks/useContactInfo";

const { Title, Paragraph } = Typography;

const Guides = () => {
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const { contactInfo } = useContactInfo();

  useEffect(() => {
    const fetchGuides = async () => {
      try {
        const res = await apiRequest.get("/buying-guides");
        if (res.data.success && res.data.data?.content) {
          setContent(res.data.data.content);
        } else {
          toast.error("No guide content found.");
        }
      } catch (err) {
        toast.error("Failed to load buying guides.");
        setError("Unable to fetch data.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchGuides();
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
            Buying Guides
          </Title>
          <Paragraph
            style={{ fontSize: "1rem", marginBottom: 20, color: "#F5F5F5" }}
          >
            Whether you're a first-time buyer or a seasoned investor, our guides
            will help you navigate the property buying process in Europe.
          </Paragraph>
        </div>
      </div>

      {/* Guides Content Section */}
      <div className="py-12 container mx-auto px-2">
        <Row justify="center" className="max-w-6xl !mx-auto">
          <Col xs={24}>
            <Card
              title={
                <Title level={4} style={{ margin: 0, color: "#2C3E50" }}>
                  Property Buying Advice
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
        <Paragraph style={{ fontSize: "1rem", color: "#7F8C8D" }}>
          Have questions?{" "}
          <a
            href={`mailto:${contactInfo?.email}`}
            className="text-[#2C3E50] underline hover:text-[#1e498c] transition"
          >
            Contact our team
          </a>{" "}
          for personalized advice.
        </Paragraph>
      </div>
    </div>
  );
};

export default Guides;
