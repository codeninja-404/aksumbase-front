import React, { useState } from "react";
import { Form, Input, Button, Typography } from "antd";
import { toast } from "react-hot-toast";
import apiRequest from "../../lib/apiRequest";
import { useNavigate } from "react-router-dom";

const { Title, Text, Link } = Typography;

function ForgetPassword() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = async (values) => {
    setLoading(true);

    try {
      const res = await apiRequest.post("authentication/forgot-password", {
        email: values.email,
      });
      const data = res.data;
      if (data.success) {
        toast.success("Password reset link sent to your email.");
        navigate(`/reset-password?email=${values.email}`);
      } else {
        toast.error(data.message || "Something went wrong.");
      }
    } catch (error) {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md">
        <Title level={3} className="text-center text-gray-800">
          Forgot Your Password?
        </Title>
        <Text type="secondary" className="block text-center mb-6">
          Enter your email and we’ll send you a reset code in your email.
        </Text>

        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item
            label="Email Address"
            name="email"
            rules={[
              {
                required: true,
                message: "Please enter your email address",
              },
              {
                type: "email",
                message: "Please enter a valid email",
              },
            ]}
          >
            <Input placeholder="you@example.com" />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              loading={loading}
              className="rounded-lg"
            >
              {loading ? "Sending..." : "Send Reset Code"}
            </Button>
          </Form.Item>
        </Form>

        <div className="text-center mt-4 text-sm text-gray-600">
          Remember your password?{" "}
          <Link href="/login" className="text-blue-600">
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ForgetPassword;
