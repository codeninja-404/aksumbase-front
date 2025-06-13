import React, { useState } from "react";
import { Form, Input, Button, Typography } from "antd";
import { toast } from "react-hot-toast";
import apiRequest from "../../lib/apiRequest";
import { useNavigate } from "react-router-dom";

const { Title, Text } = Typography;

function ResetPassword() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = async (values) => {
    if (values.newPassword !== values.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await apiRequest.post("authentication/reset-password", {
        email: values.email,
        resetCode: values.resetCode,
        newPassword: values.newPassword,
        confirmPassword: values.confirmPassword,
      });

      const data = res.data;

      if (data.success) {
        toast.success("Password has been reset successfully.");
        navigate("/login");
      } else {
        toast.error("Invalid reset code or email.");
      }
    } catch (err) {
      toast.error(err.message || "Reset failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md">
        <Title level={3} className="text-center text-gray-800">
          Reset Your Password
        </Title>
        <Text type="secondary" className="block text-center mb-6">
          Enter your email, reset code, and a new password.
        </Text>

        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item
            label="Email Address"
            name="email"
            rules={[
              { required: true, message: "Please enter your email address" },
              { type: "email", message: "Please enter a valid email" },
            ]}
          >
            <Input placeholder="you@example.com" />
          </Form.Item>

          <Form.Item
            label="Reset Code"
            name="resetCode"
            rules={[
              { required: true, message: "Enter the reset code sent to email" },
            ]}
          >
            <Input placeholder="6-digit reset code" />
          </Form.Item>

          <Form.Item
            label="New Password"
            name="newPassword"
            rules={[
              { required: true, message: "Enter your new password" },
              { min: 6, message: "Password must be at least 6 characters" },
            ]}
          >
            <Input.Password placeholder="New password" />
          </Form.Item>

          <Form.Item
            label="Confirm Password"
            name="confirmPassword"
            dependencies={["newPassword"]}
            rules={[
              { required: true, message: "Please confirm your password" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("newPassword") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject("Passwords do not match!");
                },
              }),
            ]}
          >
            <Input.Password placeholder="Confirm password" />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              className="w-full"
            >
              {loading ? "Resetting..." : "Reset Password"}
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
}

export default ResetPassword;
