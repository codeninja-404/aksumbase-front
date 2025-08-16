import { Button, Form, Input, message, Modal, Select } from "antd";
import { Pencil } from "lucide-react";
import { useEffect, useState } from "react";
import apiRequest from "../../../lib/apiRequest";

const UpdateCountryModal = ({ country, onUpdated }) => {
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const openModal = () => setVisible(true);
  const closeModal = () => setVisible(false);

  useEffect(() => {
    if (country && visible) {
      form.setFieldsValue(country);
    }
  }, [country, visible, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      const res = await apiRequest.put(`/country`, {
        ...values,
        id: country.id,
      });

      message.success("Country updated successfully");
      if (onUpdated) onUpdated(res.data.data);

      form.resetFields();
      closeModal();
    } catch (error) {
      if (error?.errorFields) {
        message.error("Please fix form errors");
      } else {
        console.error(error);
        message.error("Failed to update country");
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
        title="Update Country"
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
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Name"
            rules={[{ required: true, message: "Please enter name" }]}
          >
            <Input placeholder="Name" className="rounded-md" />
          </Form.Item>

          <Form.Item
            name="status"
            label="Status"
            rules={[{ required: true, message: "Please select status" }]}
          >
            <Select>
              <Select.Option value="active">Active</Select.Option>
              <Select.Option value="inactive">Inactive</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default UpdateCountryModal;
