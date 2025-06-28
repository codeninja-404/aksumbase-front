import React, { useState } from "react";
import { Tabs, Typography, Row, Col, Card } from "antd";
import {
  CheckCircleOutlined,
  BellOutlined,
  SafetyCertificateOutlined,
} from "@ant-design/icons";
import SearchAgents from "./SearchAgents";
import FindMyMatch from "./FindMyMatch";
import OtherProfessionals from "./OtherProfessionals";
import useSiteConfiguration from "../../shared/hooks/useSiteConfiguration";

const { Title, Paragraph } = Typography;
const { TabPane } = Tabs;

const FindAgent = () => {
  const [selectedTab, setSelectedTab] = useState("search");
  const { config } = useSiteConfiguration();

  return (
    <div className="min-h-screen container mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="bg-white py-8">
        <div className=" mx-auto ">
          <Title
            level={1}
            style={{ textAlign: "center", fontSize: "1.8rem", marginBottom: 8 }}
          >
            Find the Perfect Real Estate Agent
          </Title>
          <Paragraph
            style={{
              textAlign: "center",
              fontSize: "1rem",
              color: "#595959",
              marginBottom: 16,
            }}
          >
            Connect with top-rated local agents who can help you buy or sell
            your home
          </Paragraph>
          <Tabs
            activeKey={selectedTab}
            onChange={setSelectedTab}
            centered
            style={{ marginTop: 16 }}
            tabBarStyle={{ marginBottom: 16 }}
          >
            <TabPane tab="Search Agents" key="search">
              <SearchAgents />
            </TabPane>
            {/* <TabPane tab="Find My Match" key="matching">
              <FindMyMatch />
            </TabPane> */}
            <TabPane tab="Other Professionals" key="professionals">
              <OtherProfessionals />
            </TabPane>
          </Tabs>
        </div>
      </div>

      {/* Why Choose Section */}
      <div className="bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Title
            level={2}
            style={{
              textAlign: "center",
              fontSize: "1.5rem",
              marginBottom: 24,
            }}
          >
            Why Choose an {config?.name} Agent?
          </Title>
          <Row gutter={[12, 12]} justify="center">
            <Col xs={24} md={8}>
              <Card
                hoverable
                style={{ textAlign: "center" }}
                bodyStyle={{ padding: 12 }}
              >
                <CheckCircleOutlined
                  style={{ fontSize: 32, color: "#1677ff", marginBottom: 8 }}
                />
                <Title level={5} style={{ fontSize: 14, marginBottom: 4 }}>
                  Verified Reviews
                </Title>
                <Typography.Text style={{ fontSize: 12 }}>
                  All reviews are from verified transactions
                </Typography.Text>
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card
                hoverable
                style={{ textAlign: "center" }}
                bodyStyle={{ padding: 12 }}
              >
                <BellOutlined
                  style={{ fontSize: 32, color: "#1677ff", marginBottom: 8 }}
                />
                <Title level={5} style={{ fontSize: 14, marginBottom: 4 }}>
                  Fast Response
                </Title>
                <Typography.Text style={{ fontSize: 12 }}>
                  Agents typically respond within 24 hours
                </Typography.Text>
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card
                hoverable
                style={{ textAlign: "center" }}
                bodyStyle={{ padding: 12 }}
              >
                <SafetyCertificateOutlined
                  style={{ fontSize: 32, color: "#1677ff", marginBottom: 8 }}
                />
                <Title level={5} style={{ fontSize: 14, marginBottom: 4 }}>
                  Trusted Network
                </Title>
                <Typography.Text style={{ fontSize: 12 }}>
                  All agents are licensed and vetted
                </Typography.Text>
              </Card>
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
};

export default FindAgent;
