import {
  Button,
  Card,
  Col,
  Form,
  Input,
  List,
  Row,
  Select,
  Typography,
} from "antd";
import { useState } from "react";

const { Option } = Select;
const { Title, Text } = Typography;

const staticRates = [
  { type: "30-Year Fixed", rate: "3.5%", loanType: "conventional" },
  { type: "15-Year Fixed", rate: "2.875%", loanType: "conventional" },
  { type: "FHA 30-Year Fixed", rate: "3.25%", loanType: "fha" },
  { type: "VA 30-Year Fixed", rate: "3.125%", loanType: "va" },
  { type: "Jumbo 30-Year Fixed", rate: "4.0%", loanType: "jumbo" },
];

export default function CompareMortgageRates() {
  const [zipCode, setZipCode] = useState("");
  const [loanType, setLoanType] = useState("conventional");
  const [creditScore, setCreditScore] = useState("700");
  const [homePurpose, setHomePurpose] = useState("buy");

  const filteredRates = staticRates.filter(
    (rate) => rate.loanType === loanType
  );

  return (
    <Row justify="center">
      <Col xs={24} md={16}>
        <Card style={{ padding: 16 }}>
          <Title level={4} style={{ color: "#1890FF" }}>
            Compare Mortgage Rates
          </Title>
          <Row gutter={[8, 8]}>
            {/* Form Section */}
            <Col xs={24} md={12}>
              <Form layout="vertical" style={{ marginBottom: 0 }}>
                <Form.Item label="ZIP Code" style={{ marginBottom: 8 }}>
                  <Input
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    placeholder="Enter your ZIP code"
                    size="middle"
                  />
                </Form.Item>
                <Form.Item label="Loan Type" style={{ marginBottom: 8 }}>
                  <Select
                    value={loanType}
                    onChange={(value) => setLoanType(value)}
                    size="middle"
                  >
                    <Option value="conventional">Conventional</Option>
                    <Option value="fha">FHA</Option>
                    <Option value="va">VA</Option>
                    <Option value="jumbo">Jumbo</Option>
                  </Select>
                </Form.Item>
                <Form.Item label="Credit Score" style={{ marginBottom: 8 }}>
                  <Select
                    value={creditScore}
                    onChange={(value) => setCreditScore(value)}
                    size="middle"
                  >
                    <Option value="800">Excellent (800+)</Option>
                    <Option value="700">Good (700-799)</Option>
                    <Option value="600">Fair (600-699)</Option>
                    <Option value="500">Poor (500-599)</Option>
                  </Select>
                </Form.Item>
                <Form.Item label="Home Purpose" style={{ marginBottom: 8 }}>
                  <Select
                    value={homePurpose}
                    onChange={(value) => setHomePurpose(value)}
                    size="middle"
                  >
                    <Option value="buy">Buy a Home</Option>
                    <Option value="refinance">Refinance</Option>
                  </Select>
                </Form.Item>
              </Form>
            </Col>

            {/* Rates Display Section */}
            <Col xs={24} md={12}>
              <Card style={{ padding: 16 }}>
                <Title level={5} style={{ color: "#1890FF" }}>
                  Current Rates
                </Title>
                <List
                  dataSource={filteredRates}
                  renderItem={(item) => (
                    <List.Item style={{ padding: 4 }}>
                      <Text style={{ fontSize: 12 }}>{item.type}</Text>
                      <Text strong style={{ fontSize: 12 }}>
                        {item.rate}
                      </Text>
                    </List.Item>
                  )}
                />
                <Button
                  type="primary"
                  size="middle"
                  block
                  style={{
                    marginTop: 16,
                    backgroundColor: "#1890FF",
                    borderColor: "#1890FF",
                  }}
                >
                  Get Personalized Rates
                </Button>
              </Card>
            </Col>
          </Row>
        </Card>
      </Col>
    </Row>
  );
}
