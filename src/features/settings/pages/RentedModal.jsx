import React, { useEffect, useState } from "react";
import { Form, Input, Modal, message } from "antd";
import apiRequest from "../../../lib/apiRequest";

const RentedModal = ({ id, open, onClose, onRented }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      form.resetFields();
    }
  }, [open, form]);

  const handleOk = async () => {
    try {
      setLoading(true);

      const { rentedPrice: rentPrice, rentedFeedback: rentFeedback } =
        await form.validateFields();

      await apiRequest.put("/user/property/update-rent", {
        id,
        rentPrice,
        rentFeedback,
      });

      message.success("Property marked as rented!");
      onRented?.({ id, rentPrice, rentFeedback });
      onClose();
    } catch (error) {
      console.error("Error updating rented status:", error);
      message.error(
        error?.response?.data?.message || "Failed to mark as rented."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title="Mark Property as Rented"
      open={open}
      onCancel={onClose}
      onOk={handleOk}
      okText="Mark as Rented"
      confirmLoading={loading}
      destroyOnClose
    >
      <Form layout="vertical" form={form}>
        <Form.Item
          name="rentedPrice"
          label="Rented Price"
          rules={[{ required: true, message: "Rented price is required" }]}
        >
          <Input type="number" placeholder="Enter rented price" />
        </Form.Item>

        <Form.Item name="rentedFeedback" label="Feedback (Optional)">
          <Input.TextArea rows={3} placeholder="Enter feedback (optional)" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default RentedModal;
