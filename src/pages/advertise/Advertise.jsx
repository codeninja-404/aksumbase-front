import React, { useEffect, useState } from "react";
import {
  Row,
  Col,
  Card,
  Typography,
  Button,
  List,
  Skeleton,
  message,
  Tag,
  Divider,
} from "antd";
import { CheckCircle } from "react-feather";
import apiRequest from "../../lib/apiRequest";

const { Title, Text, Paragraph } = Typography;

const Advertise = () => {
  const [isPlansLoading, setIsPlansLoading] = useState(true);
  const [packages, setPackages] = useState([]);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await apiRequest.get("/role-package");

        const transformed = response.data.map((pkg) => ({
          id: pkg.id,
          name: pkg.name,
          price: pkg.price,
          duration: `${pkg.durationDays} days`,
          features: pkg.features,
          role: pkg.roleName,
          type: "subscription", // Since it's all from role-package, assume subscription
        }));

        setPackages(transformed);
      } catch (error) {
        console.error(error);
        message.error("Failed to load role packages");
      } finally {
        setIsPlansLoading(false);
      }
    };

    fetchPackages();
  }, []);

  const adPackages = [
    {
      id: "listing_boost",
      name: "Listing Boost",
      price: 9.99,
      duration: "7 days",
      features: ["Top of search and maps", "Sponsored badge"],
      type: "advertisement",
    },
    {
      id: "profile_boost",
      name: "Profile Boost",
      price: 14.99,
      duration: "7 days",
      features: ["Highlighted in Agent Finder", "Sponsored badge"],
      type: "advertisement",
    },
    {
      id: "combo_boost",
      name: "Combo Boost",
      price: 19.99,
      duration: "7 days",
      features: ["Listing and profile boost", "Sponsored badge"],
      type: "advertisement",
    },
  ];

  const handlePurchasePackage = (packageId, type) => {
    message.success(`You selected the "${packageId}" ${type} package.`);
  };

  const renderPackageCard = (pkg, isAd = false) => (
    <Card
      key={pkg.id}
      hoverable
      bordered
      className="package-card"
      style={{
        height: "100%", // ensures equal height
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        borderRadius: 12,
        boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
      }}
      actions={[
        <Button
          type="primary"
          block
          size="large"
          onClick={() =>
            handlePurchasePackage(
              pkg.id,
              isAd ? "advertisement" : "subscription"
            )
          }
        >
          Purchase Now
        </Button>,
      ]}
    >
      <div>
        <Title level={4} style={{ marginBottom: 4 }}>
          {pkg.name}
        </Title>
        <Text type="secondary">{pkg.duration}</Text>
        <Divider style={{ margin: "12px 0" }} />
        <Title level={2} style={{ color: "#1677ff", marginBottom: 16 }}>
          ${pkg.price.toFixed(2)}
          {pkg.price > 0 && (
            <Text type="secondary" style={{ fontSize: 14, marginLeft: 4 }}>
              {isAd ? " / 7 days" : " / mo"}
            </Text>
          )}
        </Title>

        <List
          dataSource={pkg.features}
          size="small"
          renderItem={(feature) => (
            <List.Item>
              <CheckCircle
                size={16}
                style={{ color: "#52c41a", marginRight: 8 }}
              />
              <Text>{feature}</Text>
            </List.Item>
          )}
        />
      </div>

      {!isAd && (
        <div style={{ marginTop: 12 }}>
          <Tag color="blue">{pkg.role.replace(/_/g, " ")}</Tag>
        </div>
      )}
    </Card>
  );

  return (
    <div className="sm:p-6 p-2 max-w-[1300px] mx-auto bg-white min-h-screen">
      {/* Zillow-style Hero Heading */}
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <Title level={2} style={{ fontWeight: "bold", marginBottom: 16 }}>
          Partner with AksumBase to Grow Your Business
        </Title>
        <Paragraph
          style={{
            fontSize: 16,
            color: "#555",
            maxWidth: 700,
            margin: "0 auto",
          }}
        >
          Reach millions of buyers, sellers and renters on the largest real
          estate network on the web.
        </Paragraph>
        <Text strong style={{ fontSize: 15, color: "#1677ff" }}>
          Select your industry to get started
        </Text>
      </div>

      {/* Subscription Section */}
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <Title level={3} style={{ marginBottom: 20 }}>
            Subscription Packages
          </Title>
          <Row gutter={[24, 24]}>
            {isPlansLoading
              ? packages?.map((i) => (
                  <Col xs={24} sm={12} lg={8} key={i}>
                    <Skeleton active />
                  </Col>
                ))
              : packages.map((pkg) => (
                  <Col xs={24} sm={12} lg={8} key={pkg.id}>
                    {renderPackageCard(pkg)}
                  </Col>
                ))}
          </Row>
        </Col>

        {/* Advertisement Section */}
        <Col span={24} style={{ marginTop: 48 }}>
          <Title level={3} style={{ marginBottom: 20 }}>
            Advertisement Packages
          </Title>
          <Row gutter={[24, 24]}>
            {adPackages.map((pkg) => (
              <Col xs={24} sm={12} lg={8} key={pkg.id}>
                {renderPackageCard(pkg, true)}
              </Col>
            ))}
          </Row>
        </Col>
      </Row>
    </div>
  );
};

export default Advertise;
