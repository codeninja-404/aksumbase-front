import React, { useState } from "react";
import { Modal, Button, Form, Input, Rate, message } from "antd";
import apiRequest from "../../lib/apiRequest"; // Adjust to your actual API helper path
import { MdAddComment } from "react-icons/md";

function AgentReview({ targetUserId }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    form.resetFields();
  };

  const handleSubmit = async (values) => {
    setIsSubmitting(true);
    try {
      const res = await apiRequest.post("/user/review", {
        targetUserId,
        rating: values.rating,
        comment: values.comment,
      });

      if (res.data.message) {
        message.success("Review submitted successfully!");
        handleCancel();
      }
    } catch (err) {
      console.error(err);
      message.error("Failed to submit review.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="">
      <Button
        type="primary"
        onClick={showModal}
        key="review"
        className="!w-[75%] !text-white"
      >
        <span className="flex items-center justify-center gap-1 ">
          <MdAddComment />
          Add Review
        </span>
      </Button>

      <Modal
        title="Add Review for Agent"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{ rating: 0, comment: "" }}
        >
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
            <Input.TextArea rows={4} placeholder="Write your experience..." />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={isSubmitting}
              className="w-full"
            >
              Submit Review
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default AgentReview;
