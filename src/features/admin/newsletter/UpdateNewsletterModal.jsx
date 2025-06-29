import React, { useState, useEffect } from "react";
import { Modal, Form, Input, Select, Button, message } from "antd";
import ReactQuill from "react-quill";
import { Pencil } from "lucide-react";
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

const UpdateNewsletterModal = ({ newsletter, onUpdated }) => {
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const openModal = () => setVisible(true);
  const closeModal = () => setVisible(false);

  useEffect(() => {
    if (newsletter && visible) {
      form.setFieldsValue({
        ...newsletter,
        content: newsletter?.content || "",
      });
    }
  }, [newsletter, visible, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      setLoading(true);

      const formData = new FormData();
      Object.entries(values).forEach(([key, value]) => {
        formData.append(key, value);
      });

      // API call for update (PUT)
      const res = await apiRequest.put(
        `/admin/newsletters/${newsletter.id}`,
        formData
      );

      message.success("Newsletter updated successfully");

      if (onUpdated) {
        onUpdated(res.data.data);
      }

      form.resetFields();
      closeModal();
    } catch (error) {
      if (error?.errorFields) {
        message.error("Please fix form errors");
      } else {
        console.error(error);
        message.error("Failed to update newsletter");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button
        type="link"
        size="small"
        className="text-[#416577]"
        onClick={openModal}
      >
        <Pencil className="w-4 h-4" />
      </Button>

      <Modal
        title="Update Newsletter"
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
            Update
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

export default UpdateNewsletterModal;
