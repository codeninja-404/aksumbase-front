import React, { useState, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button, Card, Typography, Select, message } from "antd";
import { AuthContext } from "../../context/AuthContext";
import useSiteConfiguration from "../../shared/hooks/useSiteConfiguration";

const { Title, Paragraph, Text } = Typography;
const { Option } = Select;

const PackageDetails = () => {
  const { state } = useLocation();
  const { pkg } = state || {};
  const navigate = useNavigate();
  const { currentUser } = useContext(AuthContext);
  const { config } = useSiteConfiguration();
  const [selectedDays, setSelectedDays] = useState(30);

  if (!pkg) {
    return (
      <div className="sm:p-8 p-4 max-w-[800px] mx-auto bg-gray-50 min-h-screen">
        <Title level={2} style={{ color: "#ff4d4f", textAlign: "center" }}>
          Package Not Found
        </Title>
        <Paragraph style={{ textAlign: "center", color: "#595959" }}>
          Please select a valid package.
        </Paragraph>
        <Button
          type="primary"
          onClick={() => navigate("/advertise")}
          style={{ display: "block", margin: "0 auto", borderRadius: 8 }}
        >
          Back to Packages
        </Button>
      </div>
    );
  }

  const basePrice = pkg.price || 30;
  const calculatedPrice = (basePrice * selectedDays) / 30;

  const handlePurchase = () => {
    if (!currentUser.email) {
      message.error("Please log in to proceed.");
      return;
    }
    message.success(
      `Proceeding to purchase ${pkg.name} for ${selectedDays} days at $${calculatedPrice}`
    );
  };

  return (
    <div className="sm:p-8 p-4 max-w-[800px] mx-auto bg-gray-50 min-h-screen">
      <Button
        type="link"
        onClick={() => navigate("/advertise")}
        style={{ marginBottom: 16, fontSize: 16, color: "#3b82f6" }}
      >
        ← Back to All Packages
      </Button>
      <Title
        level={2}
        style={{ fontWeight: 800, marginBottom: 24, color: "#1f2937" }}
      >
        {pkg.name} - Package Details
      </Title>
      <Card
        bordered={false}
        style={{
          borderRadius: 16,
          boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
          background: "linear-gradient(145deg, #ffffff, #f8fafc)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <img
            src={
              pkg.image ||
              "https://img.freepik.com/free-vector/subscription-concept-illustration_114360-4941.jpg"
            }
            alt="Package"
            style={{
              width: "100%",
              height: 200,
              objectFit: "cover",
              borderRadius: 12,
            }}
          />
          <div>
            <Title level={4} style={{ marginBottom: 16, color: "#1f2937" }}>
              Package Information
            </Title>
            <Paragraph
              style={{ color: "#4b5563", fontSize: 16, marginBottom: 8 }}
            >
              <strong>Name:</strong> {pkg.name}
            </Paragraph>
            <Paragraph
              style={{ color: "#4b5563", fontSize: 16, marginBottom: 8 }}
            >
              <strong>Type:</strong>{" "}
              {pkg.isAd ? "Advertisement Package" : "Subscription Package"}
            </Paragraph>
            <Paragraph
              style={{ color: "#4b5563", fontSize: 16, marginBottom: 8 }}
            >
              <strong>Base Price:</strong> ${basePrice} for 30 days
            </Paragraph>
            <Title level={4} style={{ marginBottom: 16, color: "#1f2937" }}>
              Customize Your Plan
            </Title>
            <Paragraph style={{ color: "#4b5563", fontSize: 16 }}>
              Select the duration for your {pkg.name} package. Pricing is based
              on a 30-day rate of ${basePrice}.
            </Paragraph>
            <Select
              value={selectedDays}
              onChange={(value) => setSelectedDays(value)}
              style={{ width: 200, marginBottom: 16 }}
              size="large"
            >
              {[30, 60, 90, 120, 150, 180].map((days) => (
                <Option key={days} value={days}>
                  {days} Days
                </Option>
              ))}
            </Select>
            <Text strong style={{ fontSize: 18, color: "#1f2937" }}>
              Total Price: ${calculatedPrice}
            </Text>
          </div>
          <Button
            type="primary"
            size="large"
            onClick={handlePurchase}
            style={{
              borderRadius: 8,
              padding: "8px 16px",
              fontWeight: 600,
              fontSize: 16,
              height: 44,
              background: "linear-gradient(90deg, #3b82f6, #60a5fa)",
              border: "none",
              color: "white",
            }}
            className="hover:scale-[1.03] hover:shadow-md"
          >
            Proceed to Purchase
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default PackageDetails;
