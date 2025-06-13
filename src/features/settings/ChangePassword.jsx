import React, { useState } from "react";
import { Modal, Form, Input, Button } from "antd";
import { toast } from "react-hot-toast";
import apiRequest from "../../lib/apiRequest";

function ChangePassword() {
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  // We'll take email as an input inside the modal now
  const [form] = Form.useForm();

  const showModal = () => setVisible(true);
  const hideModal = () => {
    setVisible(false);
    form.resetFields();
  };

  const onFinish = async (values) => {
    if (values.newPassword !== values.passwordConfirmation) {
      toast.error("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await apiRequest.put("authentication/change-password", {
        email: values.email,
        oldPassword: values.oldPassword,
        newPassword: values.newPassword,
        passwordConfirmation: values.passwordConfirmation,
      });

      const data = res.data;

      if (data.success) {
        toast.success("Password changed successfully.");
        hideModal();
      } else {
        toast.error(data.message || "Change failed.");
      }
    } catch (error) {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button onClick={showModal}>Change</Button>

      <Modal
        title="Change Password"
        open={visible}
        onCancel={hideModal}
        footer={null}
        centered
        className="rounded-lg"
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          requiredMark={false}
        >
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Please enter a valid email" },
            ]}
          >
            <Input placeholder="Enter your email" />
          </Form.Item>

          <Form.Item
            label="Old Password"
            name="oldPassword"
            rules={[{ required: true, message: "Enter your old password" }]}
          >
            <Input.Password placeholder="Old password" />
          </Form.Item>

          <Form.Item
            label="New Password"
            name="newPassword"
            rules={[
              { required: true, message: "Enter your new password" },
              { min: 6, message: "Minimum 6 characters" },
            ]}
          >
            <Input.Password placeholder="New password" />
          </Form.Item>

          <Form.Item
            label="Confirm New Password"
            name="passwordConfirmation"
            dependencies={["newPassword"]}
            rules={[
              { required: true, message: "Please confirm your new password" },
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
              {loading ? "Changing..." : "Change Password"}
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}

export default ChangePassword;
