import React from "react";
import { Form, Select, Input, Button, Row, Col, Card } from "antd";
import { DollarOutlined } from "@ant-design/icons";

const { Option } = Select;

const FindMyMatch = () => {
  const [form] = Form.useForm();

  const handleFinish = (values) => {
    console.log("Match values:", values);
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <Card
        title={
          <h3 style={{ fontSize: 16, margin: 0 }}>
            Find Your Perfect Agent Match
          </h3>
        }
        bodyStyle={{ padding: 16 }}
      >
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item
            name="service"
            label="Are you buying or selling?"
            rules={[{ required: true, message: "Please select an option" }]}
            style={{ marginBottom: 12 }}
          >
            <Select placeholder="Select an option" size="middle">
              <Option value="buying">Buying</Option>
              <Option value="selling">Selling</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="zipCode"
            label="ZIP Code"
            rules={[{ required: true, message: "Please enter a ZIP code" }]}
            style={{ marginBottom: 12 }}
          >
            <Input placeholder="Enter your ZIP code" size="middle" />
          </Form.Item>
          <Form.Item
            name="timeline"
            label="Timeline"
            rules={[{ required: true, message: "Please select a timeline" }]}
            style={{ marginBottom: 12 }}
          >
            <Select placeholder="Select a timeline" size="middle">
              <Option value="immediately">Immediately</Option>
              <Option value="1month">Within 1 month</Option>
              <Option value="3months">Within 3 months</Option>
              <Option value="6months">Within 6 months</Option>
            </Select>
          </Form.Item>
          <Row gutter={12}>
            <Col xs={24} sm={12}>
              <Form.Item
                name="priceMin"
                label="Min Price"
                rules={[
                  { required: true, message: "Please enter a minimum price" },
                ]}
                style={{ marginBottom: 12 }}
              >
                <Input
                  prefix={<DollarOutlined />}
                  placeholder="Minimum price"
                  type="number"
                  size="middle"
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                name="priceMax"
                label="Max Price"
                rules={[
                  { required: true, message: "Please enter a maximum price" },
                ]}
                style={{ marginBottom: 12 }}
              >
                <Input
                  prefix={<DollarOutlined />}
                  placeholder="Maximum price"
                  type="number"
                  size="middle"
                />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item style={{ marginBottom: 0 }}>
            <Button type="primary" htmlType="submit" size="middle" block>
              Find My Match
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default FindMyMatch;
