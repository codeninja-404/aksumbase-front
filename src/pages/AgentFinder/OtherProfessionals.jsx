import React from "react";
import { Card, Row, Col, Rate, Button, Typography, Empty, Tag } from "antd";
import { MailOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

const professionals = [
  {
    id: 1,
    name: "John Smith",
    role: "Loan Officer",
    image: "https://via.placeholder.com/150",
    rating: 4.8,
    reviews: 89,
    company: "AksumBase Mortgage",
    specialties: ["First-time Buyers", "Refinancing"],
    contactInfo: { email: "john.smith@example.com" },
  },
  {
    id: 2,
    name: "Emily Brown",
    role: "Property Manager",
    image: "https://via.placeholder.com/150",
    rating: 4.7,
    reviews: 76,
    company: "AksumBase Property Management",
    specialties: ["Residential", "Commercial"],
    contactInfo: { email: "emily.brown@example.com" },
  },
];

const OtherProfessionals = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {professionals.length === 0 ? (
        <Empty description="No professionals found" />
      ) : (
        <Row gutter={[12, 12]}>
          {professionals.map((professional) => (
            <Col xs={24} md={12} lg={8} key={professional.id}>
              <Card
                hoverable
                cover={
                  <img
                    alt={professional.name}
                    src={professional.image}
                    style={{ height: 120, objectFit: "cover" }}
                  />
                }
                actions={[
                  <Button
                    type="primary"
                    // icon={<MailOutlined />}
                    href={`mailto:${
                      professional.contactInfo?.email || professional.email
                    }`}
                    target="_blank"
                    key="contact"
                    className="!w-1/3 !text-white"
                  >
                    <span className="flex items-center justify-center gap-1 pt-1">
                      <MailOutlined />
                      Contact
                    </span>
                  </Button>,
                ]}
                bodyStyle={{ padding: 12 }}
              >
                <Card.Meta
                  title={
                    <Title level={5} style={{ marginBottom: 4 }}>
                      {professional.name}
                    </Title>
                  }
                  description={
                    <>
                      <Text type="secondary">{professional.role}</Text>
                      <div style={{ marginTop: 4 }}>
                        <Rate
                          disabled
                          defaultValue={professional.rating}
                          allowHalf
                          style={{ fontSize: 14 }}
                        />
                        <Text type="secondary">
                          {" "}
                          ({professional.reviews} reviews)
                        </Text>
                      </div>
                      <Text
                        style={{ display: "block", marginTop: 4, fontSize: 12 }}
                      >
                        Company: {professional.company}
                      </Text>
                      <div style={{ marginTop: 4 }}>
                        <Text strong style={{ fontSize: 12 }}>
                          Specialties:
                        </Text>
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: 4,
                            marginTop: 2,
                          }}
                        >
                          {professional.specialties.map((specialty) => (
                            <Tag
                              color="blue"
                              key={specialty}
                              style={{ fontSize: 10 }}
                            >
                              {specialty}
                            </Tag>
                          ))}
                        </div>
                      </div>
                    </>
                  }
                />
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
};

export default OtherProfessionals;
