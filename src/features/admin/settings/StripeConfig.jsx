import React, { useState, useEffect } from "react";
import { Form, Input, Select, Button, Card, Typography, Skeleton } from "antd";
import { toast } from "react-hot-toast";
import { apiRequest } from "../../../lib/apiRequest";

const { Title } = Typography;
const { Option } = Select;

const StripeConfig = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isStripeConfigLoading, setIsStripeConfigLoading] = useState(true);
  const [stripeConfigId, setStripeConfigId] = useState(null);
  const [stripeConfigForm] = Form.useForm();

  const fetchStripeConfig = async () => {
    try {
      setIsStripeConfigLoading(true);
      const response = await apiRequest.get("/stripe-configuration");
      if (response?.data?.success) {
        const stripeConfig = response.data.payload[0];
        setStripeConfigId(stripeConfig.id);
        stripeConfigForm.setFieldsValue({
          stripeKey: stripeConfig.stripeKey,
          stripeSecret: stripeConfig.stripeSecret,
          stripeMethod: stripeConfig.stripeMethod,
          stripeWebhookSecret: stripeConfig.stripeWebhookSecret,
        });
      }
    } catch (error) {
      toast.error("Failed to load Stripe configuration");
      console.error("Stripe config fetch error:", error);
    } finally {
      setIsStripeConfigLoading(false);
    }
  };

  useEffect(() => {
    fetchStripeConfig();
  }, [stripeConfigForm]);

  const handleStripeConfigUpdate = async (values) => {
    setIsLoading(true);
    try {
      const stripeConfigData = {
        id: stripeConfigId,
        stripeKey: values.stripeKey,
        stripeSecret: values.stripeSecret,
        stripeMethod: values.stripeMethod,
        stripeWebhookSecret: values.stripeWebhookSecret,
      };

      const response = await apiRequest.put(
        "/stripe-configuration",
        stripeConfigData
      );
      if (response.data.success) {
        toast.success("Stripe configuration updated successfully");
        // Reset sensitive fields
        stripeConfigForm.resetFields(["stripeSecret", "stripeWebhookSecret"]);
        // Refetch the latest configuration to ensure UI is in sync with server
        await fetchStripeConfig();
      } else {
        throw new Error(
          response.data.message || "Failed to update configuration"
        );
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Failed to update Stripe configuration"
      );
      console.error("Stripe config update error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <Title level={4}>Stripe Configuration</Title>
      {isStripeConfigLoading ? (
        <Skeleton active paragraph={{ rows: 6 }} />
      ) : (
        <Form
          form={stripeConfigForm}
          layout="vertical"
          onFinish={handleStripeConfigUpdate}
        >
          <Form.Item
            label="Stripe Publishable Key"
            name="stripeKey"
            rules={[
              {
                required: true,
                message: "Please enter Stripe publishable key",
              },
            ]}
          >
            <Input placeholder="pk_test_xxxxxxxxxxxxxxxxxxxxxxxx" />
          </Form.Item>
          <Form.Item
            label="Stripe Secret Key"
            name="stripeSecret"
            rules={[{ message: "Please enter Stripe secret key" }]}
          >
            <Input.Password placeholder="Enter new secret key if changing" />
          </Form.Item>
          <Form.Item
            label="Stripe Method"
            name="stripeMethod"
            rules={[{ required: true, message: "Please select Stripe method" }]}
          >
            <Select placeholder="Select method">
              <Option value="sandbox">Sandbox</Option>
              <Option value="live">Live</Option>
            </Select>
          </Form.Item>
          <Form.Item
            label="Stripe Webhook Secret"
            name="stripeWebhookSecret"
            rules={[{ message: "Please enter Stripe webhook secret" }]}
          >
            <Input.Password placeholder="Enter new webhook secret if changing" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={isLoading}>
              {isLoading ? "Updating..." : "Update Stripe Configuration"}
            </Button>
          </Form.Item>
        </Form>
      )}
    </Card>
  );
};

export default StripeConfig;
