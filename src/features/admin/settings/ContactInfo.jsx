import React, { useEffect, useState } from "react";
import { Form, Input, Button, Card, message, Skeleton } from "antd";
import apiRequest from "../../../lib/apiRequest";
import Title from "antd/es/typography/Title";

const { TextArea } = Input;

function ContactInfo() {
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [contactId, setContactId] = useState(null);

  const fetchContactInfo = async () => {
    setIsLoading(true);
    try {
      const res = await apiRequest.get("/contact-information");
      if (res.data.success) {
        const data = res.data.data;
        form.setFieldsValue(data);
        setContactId(data.id);
      } else {
        message.error("Failed to load contact information");
      }
    } catch (err) {
      console.error(err);
      message.error("Error fetching contact information");
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdate = async (values) => {
    if (!contactId) return;
    setSaving(true);
    try {
      const payload = {
        id: contactId,
        ...values,
      };

      const res = await apiRequest.put(`/contact-information`, payload);

      if (res.data.success) {
        message.success("Contact info updated successfully");
      } else {
        message.error("Update failed");
      }
    } catch (err) {
      console.error(err);
      message.error("Error updating contact information");
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    fetchContactInfo();
  }, []);

  return (
    <Card>
      <Title level={4}>Contact Information</Title>
      {isLoading ? (
        <Skeleton active paragraph={{ rows: 6 }} />
      ) : (
        <Form form={form} layout="vertical" onFinish={handleUpdate}>
          <Form.Item label="Email" name="email" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Email 2" name="email2">
            <Input />
          </Form.Item>
          <Form.Item label="Phone" name="phone" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Phone 2" name="phone2">
            <Input />
          </Form.Item>
          <Form.Item
            label="Address"
            name="address"
            rules={[{ required: true }]}
          >
            <TextArea rows={2} />
          </Form.Item>
          <Form.Item label="Address 2" name="address2">
            <TextArea rows={2} />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={saving}>
              Update Contact Info
            </Button>
          </Form.Item>
        </Form>
      )}
    </Card>
  );
}

export default ContactInfo;
