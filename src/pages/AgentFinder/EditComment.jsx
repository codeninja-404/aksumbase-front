import React, { useState, useEffect } from "react";
import { Modal, Form, Input, Rate, Button, message, Tooltip } from "antd";
import { EditOutlined } from "@ant-design/icons";
import apiRequest from "../../lib/apiRequest";
import { Pen, Pencil } from "lucide-react";
import { MdEditNote } from "react-icons/md";

function EditComment({ review, refetch }) {
  const [form] = Form.useForm();
  const [visible, setVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const openModal = () => {
    if (review) {
      form.setFieldsValue({
        rating: review.rating,
        comment: review.comment,
      });
    }
    setVisible(true);
  };

  const handleCancel = () => {
    setVisible(false);
  };

  const handleSubmit = async (values) => {
    setIsSubmitting(true);
    try {
      const res = await apiRequest.put(`/user/review`, {
        rating: values.rating,
        comment: values.comment,
        id: review.id,
      });

      if (res.data.message) {
        message.success("Review updated successfully!");
        setVisible(false);
        refetch();
      }
    } catch (err) {
      console.error(err);
      message.error(err.response?.data?.error || "Failed to update review.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Edit Button */}
      <Tooltip title="Edit Review">
        <Button size="small" icon={<Pencil size={15} />} onClick={openModal} />
      </Tooltip>

      <Modal
        title="Edit Review"
        open={visible}
        onCancel={handleCancel}
        footer={null}
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            label="Rating"
            name="rating"
            rules={[{ required: true, message: "Please provide a rating" }]}
          >
            <Rate />
          </Form.Item>

          <Form.Item
            label="Comment"
            name="comment"
            rules={[{ required: true, message: "Please write a comment" }]}
          >
            <Input.TextArea rows={4} placeholder="Update your experience..." />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={isSubmitting}
              block
            >
              Update Review
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}

export default EditComment;
