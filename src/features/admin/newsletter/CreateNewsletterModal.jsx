import React, { useState } from "react";
import { Modal, Form, Input, Select, Button, message } from "antd";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import apiRequest from "../../../lib/apiRequest";

const { Option } = Select;

const types = [
  "Weekly Listings",
  "Market Trends",
  "New Agents",
  "Promo Offers",
];

const segments = [
  "homeowner_landlord",
  "agent_broker",
  "property_manager",
  "user",
];

const statuses = ["Draft", "Sent", "Archived"];

const CreateNewsletterModal = ({ refetch }) => {
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const openModal = () => setVisible(true);
  const closeModal = () => setVisible(false);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      setLoading(true);

      const formData = new FormData();
      Object.entries(values).forEach(([key, value]) => {
        formData.append(key, value);
      });

      // Call API using your custom apiRequest.post
      const res = await apiRequest.post("/admin/newsletters", formData);

      message.success("Newsletter created successfully");
      form.resetFields();
      closeModal();
      refetch();
    } catch (error) {
      if (error?.errorFields) {
        message.error("Please fix form errors");
      } else {
        console.error(error);
        message.error("Failed to create newsletter");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button type="primary" onClick={openModal} className="mb-4">
        Create New Newsletter
      </Button>

      <Modal
        title="Create New Newsletter"
        open={visible}
        onCancel={closeModal}
        footer={[
          <Button key="cancel" onClick={closeModal} disabled={loading}>
            Cancel
          </Button>,
          <Button
            key="submit"
            type="primary"
            loading={loading}
            onClick={handleSubmit}
          >
            Create
          </Button>,
        ]}
        className="rounded-lg"
        bodyStyle={{ padding: "1rem" }}
      >
        <Form
          form={form}
          layout="vertical"
          initialValues={{
            title: "",
            subject: "",
            content: "",
            type: "",
            segment: "",
            status: "",
          }}
          className="space-y-4"
        >
          <Form.Item
            name="title"
            label="Title"
            rules={[{ required: true, message: "Please enter title" }]}
          >
            <Input placeholder="Title" className="rounded-md" />
          </Form.Item>

          <Form.Item
            name="subject"
            label="Subject"
            rules={[{ required: true, message: "Please enter subject" }]}
          >
            <Input placeholder="Subject" className="rounded-md" />
          </Form.Item>

          <Form.Item
            name="content"
            label="Content"
            rules={[{ required: true, message: "Please enter content" }]}
          >
            <ReactQuill className="min-h-[120px]" />
          </Form.Item>

          <Form.Item
            name="type"
            label="Type"
            rules={[{ required: true, message: "Please select a type" }]}
          >
            <Select placeholder="Select Type" className="w-full rounded-md">
              {types.map((t) => (
                <Option key={t} value={t}>
                  {t}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="segment"
            label="Segment"
            rules={[{ required: true, message: "Please select a segment" }]}
          >
            <Select placeholder="Select Segment" className="w-full rounded-md">
              {segments.map((s) => {
                // underscore replace and capitalize words
                const label = s
                  .split("_")
                  .map(
                    (word) =>
                      word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
                  )
                  .join(" ");

                return (
                  <Option key={s} value={s}>
                    {label}
                  </Option>
                );
              })}
            </Select>
          </Form.Item>

          <Form.Item
            name="status"
            label="Status"
            rules={[{ required: true, message: "Please select a status" }]}
          >
            <Select placeholder="Select Status" className="w-full rounded-md">
              {statuses.map((st) => (
                <Option key={st} value={st}>
                  {st}
                </Option>
              ))}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default CreateNewsletterModal;
