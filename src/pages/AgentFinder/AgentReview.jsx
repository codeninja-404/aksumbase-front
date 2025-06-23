import React, { useContext, useState } from "react";
import { Button, Form, Input, Rate, message } from "antd";
import apiRequest from "../../lib/apiRequest";
import { AuthContext } from "../../context/AuthContext";

function AgentReview({ targetUserId, onReviewSubmit }) {
  const [form] = Form.useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { currentUser } = useContext(AuthContext);

  const handleSubmit = async (values) => {
    if (!currentUser?.email) {
      message.error("You must be logged in to submit a review.");
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await apiRequest.post("/user/review", {
        targetUserId,
        rating: values.rating,
        comment: values.comment,
      });

      if (res.data.message) {
        message.success("Review submitted successfully!");
        form.resetFields();
        onReviewSubmit();
      }
    } catch (err) {
      console.error(err);
      message.error(err.response.data.error || "Failed to submit review.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="border rounded-md p-4 bg-white shadow-sm">
      <h1 className="text-center text-lg sm:text-xl sm:font-semibold">
        Add Review
      </h1>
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
    </div>
  );
}

export default AgentReview;
