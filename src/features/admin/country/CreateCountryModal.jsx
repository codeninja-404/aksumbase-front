import { Button, Form, Input, message, Modal, Select } from "antd";
import { useState } from "react";
import apiRequest from "../../../lib/apiRequest";

const CreateCountryModal = ({ refetch }) => {
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const openModal = () => setVisible(true);
  const closeModal = () => setVisible(false);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      await apiRequest.post("/country", values);

      message.success("Country created successfully");
      form.resetFields();
      closeModal();
      refetch();
    } catch (error) {
      if (error?.errorFields) {
        message.error("Please fix form errors");
      } else {
        console.error(error);
        message.error("Failed to create country");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button type="primary" onClick={openModal} className="mb-4">
        Create New Country
      </Button>

      <Modal
        title="Create New Country"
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
          initialValues={{ name: "", status: "active" }}
        >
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

export default CreateCountryModal;
