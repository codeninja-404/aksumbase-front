import { UploadOutlined } from "@ant-design/icons";
import {
  message as antdMessage,
  Button,
  Form,
  Input,
  Modal,
  Select,
  Upload,
} from "antd";
import { useEffect, useState } from "react";
import apiRequest from "../../../lib/apiRequest";

const { Option } = Select;

const CreatePackageModal = ({ fetchPackages }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [fileList, setFileList] = useState([]);
  const [form] = Form.useForm();

  const handleOpen = () => setIsModalOpen(true);

  const handleCancel = () => {
    setIsModalOpen(false);
    form.resetFields();
    setFileList([]); // Reset uploaded file
  };

  // Update totalPrice whenever singleListingPrice or listingLimit changes
  useEffect(() => {
    const singleListingPrice = form.getFieldValue("singleListingPrice");
    const listingLimit = form.getFieldValue("listingLimit");
    if (singleListingPrice && listingLimit) {
      const totalPrice =
        parseFloat(singleListingPrice) * parseInt(listingLimit);
      form.setFieldsValue({ totalPrice: totalPrice.toFixed(2) });
    } else {
      form.setFieldsValue({ totalPrice: undefined });
    }
  }, [form]);

  const handleCreate = async () => {
    try {
      const values = await form.validateFields();

      // Prepare FormData
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append(
        "singleListingPrice",
        parseFloat(values.singleListingPrice)
      );
      // formData.append("totalPrice", parseFloat(values.totalPrice));
      formData.append("listingLimit", parseInt(values.listingLimit));
      // formData.append("durationDays", 30);
      formData.append("features", JSON.stringify(values.features));
      formData.append("roleName", values.roleName || "user");

      // Append image if uploaded
      if (fileList.length > 0) {
        formData.append("image", fileList[0].originFileObj);
      }

      setIsCreating(true);
      const res = await apiRequest.post("/role-package", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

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
        <Form
          form={form}
          layout="vertical"
          initialValues={{ durationDays: 30 }}
        >
          <Form.Item
            name="name"
            label="Package Name"
            rules={[{ required: true, message: "Please enter package name" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="singleListingPrice"
            label="Single Listing Price"
            rules={[
              { required: true, message: "Please enter single listing price" },
            ]}
          >
            <Input
              type="number"
              step="0.01"
              onChange={() => {
                const singleListingPrice =
                  form.getFieldValue("singleListingPrice");
                const listingLimit = form.getFieldValue("listingLimit");
                if (singleListingPrice && listingLimit) {
                  form.setFieldsValue({
                    totalPrice: (
                      parseFloat(singleListingPrice) * parseInt(listingLimit)
                    ).toFixed(2),
                  });
                }
              }}
            />
          </Form.Item>

          <Form.Item
            name="listingLimit"
            label="Listing Limit"
            rules={[{ required: true, message: "Please enter listing limit" }]}
          >
            <Input
              type="number"
              onChange={() => {
                const singleListingPrice =
                  form.getFieldValue("singleListingPrice");
                const listingLimit = form.getFieldValue("listingLimit");
                if (singleListingPrice && listingLimit) {
                  form.setFieldsValue({
                    totalPrice: (
                      parseFloat(singleListingPrice) * parseInt(listingLimit)
                    ).toFixed(2),
                  });
                }
              }}
            />
          </Form.Item>

          <Form.Item
            name="totalPrice"
            label="Total Price"
            rules={[{ required: true, message: "Total price is required" }]}
          >
            <Input type="number" step="0.01" disabled />
          </Form.Item>

          <Form.Item
            name="durationDays"
            label="Duration Days"
            rules={[
              { required: true, message: "Duration is fixed at 30 days" },
            ]}
          >
            <Input type="number" value={30} disabled />
          </Form.Item>

          <Form.Item
            name="features"
            label="Features"
            rules={[
              { required: true, message: "Please select at least one feature" },
            ]}
          >
            <Select mode="multiple" placeholder="Select feature">
              <Select.Option value="basic-analytics">
                Basic Analytics
              </Select.Option>
              <Select.Option value="secure-payment">
                Secure Payment System
              </Select.Option>
              <Select.Option value="24-7-access">
                24/7 Platform Access
              </Select.Option>
              <Select.Option value="email-support">Email Support</Select.Option>
            </Select>

            {/* <Input placeholder="Feature1, Feature2, Feature3" /> */}
          </Form.Item>

          <Form.Item
            name="roleName"
            label="Role Name"
            rules={[{ required: true, message: "Please select a role" }]}
          >
            <Select placeholder="Select a role">
              <Option value="agent_broker">Agent Broker</Option>
              <Option value="property_manager">Property Manager</Option>
              <Option value="homeowner_landlord">Homeowner / Landlord</Option>
            </Select>
          </Form.Item>

          <Form.Item name="image" label="Image">
            <Upload
              listType="picture"
              maxCount={1}
              beforeUpload={() => false} // Prevent automatic upload
              fileList={fileList}
              onChange={({ fileList }) => setFileList(fileList)}
            >
              <Button icon={<UploadOutlined />}>Select Image</Button>
            </Upload>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default CreatePackageModal;
