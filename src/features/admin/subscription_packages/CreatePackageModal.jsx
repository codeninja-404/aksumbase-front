import React, { useState } from "react";
import {
  Modal,
  Form,
  Input,
  Button,
  message as antdMessage,
  Select,
} from "antd";
import apiRequest from "../../../lib/apiRequest";

const { Option } = Select;

const CreatePackageModal = ({ fetchPackages }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [form] = Form.useForm();

  const handleOpen = () => setIsModalOpen(true);

  const handleCancel = () => {
    setIsModalOpen(false);
    form.resetFields();
  };

  const handleCreate = async () => {
    try {
      const values = await form.validateFields();
      const payload = {
        name: values.name,
        price: parseFloat(values.price),
        durationDays: parseInt(values.durationDays),
        features: values.features.split(",").map((f) => f.trim()),
        roleName: values.roleName || "user",
      };

      setIsCreating(true);
      const res = await apiRequest.post("/role-package", payload);
      if (res.data?.data) {
        antdMessage.success("Package created successfully!");
        handleCancel();
        fetchPackages();
      }
    } catch (err) {
      antdMessage.error("Creation failed!");
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <>
      <Button type="primary" onClick={handleOpen}>
        Create Package
      </Button>

      <Modal
        title="Create New Package"
        open={isModalOpen}
        onOk={handleCreate}
        onCancel={handleCancel}
        okText="Create"
        cancelText="Cancel"
        confirmLoading={isCreating}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Package Name"
            rules={[{ required: true, message: "Please enter package name" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="price"
            label="Price"
            rules={[{ required: true, message: "Please enter price" }]}
          >
            <Input type="number" />
          </Form.Item>
          <Form.Item
            name="durationDays"
            label="Duration Days"
            rules={[{ required: true, message: "Please enter duration" }]}
          >
            <Input type="number" />
          </Form.Item>
          <Form.Item
            name="features"
            label="Features (comma separated)"
            rules={[
              { required: true, message: "Please enter at least one feature" },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="roleName"
            label="Role Name"
            rules={[{ required: true, message: "Please select a role" }]}
          >
            <Select placeholder="Select a role">
              <Select.Option value="agent_broker">Agent Broker</Select.Option>
              <Select.Option value="property_manager">
                Property Manager
              </Select.Option>
              <Select.Option value="homeowner_landlord">
                Homeowner / Landlord
              </Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default CreatePackageModal;
