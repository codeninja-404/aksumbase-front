import React, { useState } from "react";
import {
  Row,
  Col,
  Card,
  Typography,
  Button,
  List,
  Skeleton,
  message,
} from "antd";
import { CheckCircle } from "react-feather";

const { Title, Text } = Typography;

const Advertise = () => {
  const [isPlansLoading, setIsPlansLoading] = useState(false);

  const packages = [
    {
      id: "basic_user",
      name: "Basic User",
      price: 0,
      features: ["Save homes", "Set alerts"],
      duration: "Unlimited",
      role: "user",
      type: "subscription",
    },
    {
      id: "homeowner_plus",
      name: "Homeowner Plus",
      price: 29.99,
      features: [
        "Unlimited photos",
        "Featured listings",
        "Premium selling guides",
      ],
      duration: "30 days",
      role: "homeowner_plus",
      type: "subscription",
    },
    {
      id: "agent_pro",
      name: "Agent Pro",
      price: 49.99,
      features: ["Unlimited listings", "Highlighted profile", "Market reports"],
      duration: "30 days",
      role: "agent_pro",
      type: "subscription",
    },
  ];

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
    message.success(`we are working with it`);
  };

  return (
    <div className="p-6 max-w-[1300px] mx-auto">
      <Row gutter={[24, 24]}>
        {/* Subscription Packages */}
        <Col xs={24}>
          <Card title="Subscription Packages">
            {isPlansLoading ? (
              <Row gutter={[16, 16]}>
                {[1, 2, 3].map((i) => (
                  <Col xs={24} sm={12} lg={8} key={i}>
                    <Skeleton active />
                  </Col>
                ))}
              </Row>
            ) : (
              <Row gutter={[16, 16]}>
                {packages.map((pkg) => (
                  <Col xs={24} sm={12} lg={8} key={pkg.id}>
                    <Card
                      hoverable
                      actions={[
                        <Button
                          key="purchase"
                          type="primary"
                          onClick={() =>
                            handlePurchasePackage(pkg.id, "subscription")
                          }
                          block
                        >
                          Purchase
                        </Button>,
                      ]}
                    >
                      <Title level={4}>{pkg.name}</Title>
                      <Title level={2} className="text-blue-800 my-4">
                        ${pkg.price.toFixed(2)}
                        {pkg.price > 0 && (
                          <Text type="secondary" className="text-sm ml-1">
                            /mo
                          </Text>
                        )}
                      </Title>
                      <Text type="secondary">{pkg.duration}</Text>
                      <List
                        size="small"
                        dataSource={pkg.features}
                        renderItem={(feature) => (
                          <List.Item>
                            <CheckCircle
                              size={16}
                              style={{
                                color: "#52c41a",
                                marginRight: 8,
                              }}
                            />
                            {feature}
                          </List.Item>
                        )}
                      />
                    </Card>
                  </Col>
                ))}
              </Row>
            )}
          </Card>
        </Col>

        {/* Advertisement Packages */}
        <Col xs={24}>
          <Card title="Advertisement Packages">
            <Row gutter={[16, 16]}>
              {adPackages.map((pkg) => (
                <Col xs={24} sm={12} lg={8} key={pkg.id}>
                  <Card
                    hoverable
                    actions={[
                      <Button
                        key="purchase"
                        type="primary"
                        onClick={() =>
                          handlePurchasePackage(pkg.id, "advertisement")
                        }
                        block
                      >
                        Purchase
                      </Button>,
                    ]}
                  >
                    <Title level={4}>{pkg.name}</Title>
                    <Title level={2} className="text-blue-800 my-4">
                      ${pkg.price.toFixed(2)}
                    </Title>
                    <Text type="secondary">{pkg.duration}</Text>
                    <List
                      size="small"
                      dataSource={pkg.features}
                      renderItem={(feature) => (
                        <List.Item>
                          <CheckCircle
                            size={16}
                            style={{
                              color: "#52c41a",
                              marginRight: 8,
                            }}
                          />
                          {feature}
                        </List.Item>
                      )}
                    />
                  </Card>
                </Col>
              ))}
            </Row>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Advertise;
