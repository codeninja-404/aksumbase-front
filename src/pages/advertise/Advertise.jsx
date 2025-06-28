import React, { useContext } from "react";
import {
  Button,
  Card,
  Col,
  Divider,
  List,
  Row,
  Tag,
  Tooltip,
  Typography,
  message,
  Badge,
} from "antd";
import { CheckCircle, Info } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import useGetRolePack from "../../shared/hooks/useGetRolePack";
import useSiteConfiguration from "../../shared/hooks/useSiteConfiguration";
import AksumBaseAudience from "./AksumBaseAudience";

const { Title, Text, Paragraph } = Typography;

// Loading Card Component
const LoadingCard = () => (
  <div className="w-full h-[360px] p-4 rounded-xl shadow animate-pulse bg-white flex flex-col justify-between">
    <div className="space-y-3">
      <div className="h-6 bg-gray-200 rounded w-3/4" />
      <div className="h-4 bg-gray-200 rounded w-1/3" />
      <div className="h-1 bg-gray-100 w-full rounded my-2" />
      <div className="h-8 bg-gray-200 rounded w-1/2" />
      <ul className="space-y-2 mt-3">
        {[...Array(3)].map((_, idx) => (
          <li key={idx} className="h-4 bg-gray-100 rounded w-5/6" />
        ))}
      </ul>
    </div>
    <div className="h-10 bg-gray-300 rounded-lg w-full mt-4" />
  </div>
);

const Advertise = () => {
  const navigate = useNavigate();
  const { currentUser } = useContext(AuthContext);
  const { packages, isLoading, error } = useGetRolePack();
  const { config } = useSiteConfiguration();

  const adPackages = [
    {
      id: "listing_boost",
      name: "Listing Boost",
      price: 9.99,
      duration: "7 days",
      features: [
        "Top placement in search results and maps",
        "Premium sponsored badge",
        "Enhanced listing visibility",
      ],
      type: "advertisement",
    },
    {
      id: "profile_boost",
      name: "Profile Boost",
      price: 14.99,
      duration: "7 days",
      features: [
        "Highlighted in Agent Finder",
        "Premium sponsored badge",
        "Priority profile placement",
      ],
      type: "advertisement",
    },
    {
      id: "combo_boost",
      name: "Combo Boost",
      price: 19.99,
      duration: "7 days",
      features: [
        "Combined listing and profile boost",
        "Premium sponsored badge",
        "Maximum visibility package",
      ],
      type: "advertisement",
    },
  ];

  const renderPackageCard = (pkg, isAd = false, isActive = false) => {
    // Optional: assign different images based on package name or type
    const imageUrl = isAd
      ? "https://img.freepik.com/free-vector/flat-design-digital-marketing-agency-banner_23-2149151610.jpg"
      : "https://img.freepik.com/free-vector/subscription-concept-illustration_114360-4941.jpg";

    return (
      <Card
        key={pkg.id}
        hoverable={!isActive}
        bordered={false}
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          transition: isActive
            ? "none"
            : "transform 0.2s ease, box-shadow 0.2s ease",
        }}
        className={`${
          isActive ? "" : "hover:-translate-y-1 hover:shadow-lg"
        } package-card`}
      >
        {/* Card Image */}
        <div style={{ height: 160, overflow: "hidden" }}>
          <img
            src={imageUrl}
            alt="Package"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </div>

        {/* Card Content */}
        <div style={{ padding: "16px", flexGrow: 1, position: "relative" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <Title level={4} style={{ margin: 0, fontWeight: 700 }}>
              {pkg.name}
            </Title>
            <Tooltip
              title={isAd ? "Advertisement Package" : "Subscription Package"}
            >
              <Info size={16} style={{ color: "#8c8c8c" }} />
            </Tooltip>
          </div>

          {isActive && (
            <Badge
              status="success"
              text="Active"
              style={{ position: "absolute", top: 10, right: 16, fontSize: 12 }}
            />
          )}
          {!isAd && pkg.role && (
            <Tag
              color="blue"
              style={{
                display: "inline-block",
                borderRadius: 4,
                padding: "3px 6px",
                fontWeight: 500,
                fontSize: 12,
                marginBottom: 5,
              }}
            >
              {pkg.role.replace(/_/g, " ")}
            </Tag>
          )}

          <Text
            type="secondary"
            style={{ fontSize: 13, display: "block", marginBottom: 8 }}
          >
            {pkg.duration}
          </Text>

          <Divider style={{ margin: "8px 0", borderColor: "#e8e8e8" }} />

          <Title
            level={3}
            style={{
              color: "#1677ff",
              margin: "0 0 12px 0",
              fontWeight: 700,
              fontSize: 22,
            }}
          >
            ${pkg.price.toFixed(2)}
            {pkg.price > 0 && (
              <Text type="secondary" style={{ fontSize: 13, marginLeft: 6 }}>
                {isAd ? " / 7 days" : " / mo"}
              </Text>
            )}
          </Title>

          <List
            dataSource={pkg.features}
            size="small"
            split={false}
            renderItem={(feature) => (
              <List.Item style={{ padding: "4px 0" }}>
                <CheckCircle
                  size={16}
                  style={{ color: "#52c41a", marginRight: 8, flexShrink: 0 }}
                />
                <Text style={{ fontSize: 14 }}>{feature}</Text>
              </List.Item>
            )}
          />
        </div>

        {/* Button & Tag */}
        <div style={{ padding: "0 16px 16px 16px" }}>
          <Button
            type="primary"
            block
            onClick={() => {
              if (!currentUser.email) {
                return message.error("Please log in to proceed.");
              }
              if (
                currentUser.role === "admin" ||
                currentUser.role === "super_admin"
              ) {
                return navigate("/admin/subscription_packages");
              }
              if (currentUser) navigate("/settings?active_tab=packages");
            }}
            size="large"
            loading={isLoading}
            style={{
              borderRadius: 6,
              padding: "6px 12px",
              fontWeight: 500,
              fontSize: 15,
              height: 40,
              background: isLoading ? "#d9d9d9" : "#1677ff",
              border: "none",
            }}
            className="hover:scale-[1.02] hover:shadow-sm"
          >
            {isLoading ? "Loading..." : "Get Started"}
          </Button>
        </div>
      </Card>
    );
  };

  if (error) {
    return (
      <div className="sm:p-8 p-4 max-w-[1400px] mx-auto bg-gray-50">
        <Title level={2} style={{ color: "#ff4d4f", textAlign: "center" }}>
          Error Loading Packages
        </Title>
        <Paragraph style={{ textAlign: "center", color: "#595959" }}>
          Unable to load packages: {error.message}. Please try again later.
        </Paragraph>
      </div>
    );
  }

  return (
    <>
      <div
        style={{
          backgroundImage: `url("https://t4.ftcdn.net/jpg/07/53/01/35/360_F_753013593_me7SSKfJ8AolYxgJrNUZGy4A1RZfXaoN.jpg")`,
          backgroundBlendMode: "overlay",
          backgroundColor: "rgba(0, 0, 0, 0.3)",
          textAlign: "center",
          marginBottom: 48,
          padding: "32px 16px",
        }}
      >
        <Title
          level={2}
          style={{ fontWeight: 800, marginBottom: 16, color: "white" }}
        >
          Grow Your Business with {config?.name}
        </Title>
        <Paragraph
          style={{
            fontSize: 17,
            color: "white",
            maxWidth: 800,
            margin: "0 auto 16px",
            lineHeight: 1.6,
          }}
        >
          Connect with millions of buyers, sellers, and renters on the largest
          real estate network on the web. Choose a plan that suits your needs
          and start growing today.
        </Paragraph>
        <Text strong style={{ fontSize: 16, color: "white" }}>
          Select a package to get started
        </Text>
      </div>

      <div className="sm:p-8 p-4 max-w-[1400px] mx-auto bg-gray-50">
        <Row gutter={[16, 16]}>
          {/* Subscription Packages */}
          <Col xs={24} style={{ marginTop: 48 }}>
            <Title level={3} style={{ marginBottom: 20, fontWeight: 700 }}>
              Subscription Packages
            </Title>
            <Row gutter={[24, 24]}>
              {isLoading
                ? Array.from({ length: 3 }).map((_, i) => (
                    <Col xs={24} sm={12} lg={8} key={i}>
                      <LoadingCard />
                    </Col>
                  ))
                : packages.map((pkg) => (
                    <Col xs={24} sm={12} lg={8} key={pkg.id}>
                      {renderPackageCard(pkg)}
                    </Col>
                  ))}
            </Row>
          </Col>

          {/* Advertisement Packages */}
          {/* <Col xs={24} style={{ marginTop: 48 }}>
            <Title level={3} style={{ marginBottom: 20, fontWeight: 700 }}>
              Advertisement Packages
            </Title>
            <Row gutter={[24, 24]}>
              {adPackages.map((pkg) => (
                <Col xs={24} sm={12} lg={8} key={pkg.id}>
                  {renderPackageCard(pkg, true)}
                </Col>
              ))}
            </Row>
          </Col> */}

          <AksumBaseAudience />
        </Row>
      </div>
    </>
  );
};

export default Advertise;
