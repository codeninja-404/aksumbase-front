import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Row, Col, Card, Typography, Divider, Spin } from "antd";
import apiRequest from "../../lib/apiRequest";
import PropertyCard from "../../components/PropertyCard";

const { Title, Text } = Typography;

const AgentDetails = () => {
  const { id: agentId } = useParams(); // ✅ GET ID FROM URL
  const [agent, setAgent] = useState(null);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAgentDetails = async () => {
      try {
        setLoading(true);
        const [agentRes, propertyRes] = await Promise.all([
          apiRequest.get(`/user/${agentId}`),
          apiRequest.get(`/property/by-agent/${agentId}`),
        ]);

        if (agentRes.data.success) setAgent(agentRes.data.data);
        if (propertyRes.data.success)
          setProperties(propertyRes.data.data || []);
      } catch (err) {
        console.error("Error fetching agent details:", err);
      } finally {
        setLoading(false);
      }
    };

    if (agentId) fetchAgentDetails();
  }, [agentId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-80">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4">
      <Row gutter={[24, 24]}>
        {/* Left Column: Profile + Review + Comments */}
        <Col xs={24} md={8}>
          <Card bordered className="w-full">
            <div className="flex flex-col items-center text-center">
              <img
                src={agent?.avatar || "https://via.placeholder.com/150"}
                alt={agent?.username}
                className="rounded-full w-24 h-24 object-cover mb-4"
              />
              <Title level={4}>{agent?.username || "Unknown Agent"}</Title>
              <Text type="secondary">{agent?.email}</Text>
              <Text style={{ display: "block", marginTop: 8 }}>
                Phone: {agent?.phone || "N/A"}
              </Text>
              <Text>City: {agent?.city || "Unknown"}</Text>
            </div>

            <Divider />

            {/* Add Review */}
            <div className="mt-4">
              <Title level={5}>Add a Review</Title>
              {/* <AgentReview targetUserId={agent?.id} /> */}
            </div>

            {/* Comments */}
            <div className="mt-6">
              <Title level={5}>User Comments</Title>
              {/* <CommentList agentId={agent?.id} /> */}
            </div>
          </Card>
        </Col>

        {/* Right Column: Properties */}
        <Col xs={24} md={16}>
          <Title level={4}>Agent's Properties</Title>
          <Row gutter={[16, 16]}>
            {properties.length > 0 ? (
              properties.map((property) => (
                <Col xs={24} sm={12} key={property.id}>
                  <PropertyCard property={property} />
                </Col>
              ))
            ) : (
              <Col span={24}>
                <Card>
                  <Text>No properties available for this agent.</Text>
                </Card>
              </Col>
            )}
          </Row>
        </Col>
      </Row>
    </div>
  );
};

export default AgentDetails;
