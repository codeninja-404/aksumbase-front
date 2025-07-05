// import React, { useState } from "react";
// import {
//   Modal,
//   Form,
//   Input,
//   Button,
//   message as antdMessage,
//   Select,
//   Upload,
// } from "antd";
// import { UploadOutlined } from "@ant-design/icons";
// import apiRequest from "../../../lib/apiRequest";

// const { Option } = Select;

// const CreatePackageModal = ({ fetchPackages }) => {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isCreating, setIsCreating] = useState(false);
//   const [fileList, setFileList] = useState([]);
//   const [form] = Form.useForm();

//   const handleOpen = () => setIsModalOpen(true);

//   const handleCancel = () => {
//     setIsModalOpen(false);
//     form.resetFields();
//     setFileList([]); // reset uploaded file
//   };

//   const handleCreate = async () => {
//     try {
//       const values = await form.validateFields();

//       // Prepare FormData
//       const formData = new FormData();
//       formData.append("name", values.name);
//       formData.append("price", parseFloat(values.price));
//       formData.append("durationDays", parseInt(values.durationDays));
//       formData.append(
//         "features",
//         JSON.stringify(values.features.split(",").map((f) => f.trim()))
//       );
//       formData.append("roleName", values.roleName || "user");

//       // append image if uploaded
//       if (fileList.length > 0) {
//         formData.append("image", fileList[0].originFileObj);
//       }

//       setIsCreating(true);
//       const res = await apiRequest.post("/role-package", formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//       });

//       if (res.data?.data) {
//         antdMessage.success("Package created successfully!");
//         handleCancel();
//         fetchPackages();
//       }
//     } catch (err) {
//       antdMessage.error("Creation failed!");
//     } finally {
//       setIsCreating(false);
//     }
//   };

//   return (
//     <>
//       <Button type="primary" onClick={handleOpen}>
//         Create Package
//       </Button>

//       <Modal
//         title="Create New Package"
//         open={isModalOpen}
//         onOk={handleCreate}
//         onCancel={handleCancel}
//         okText="Create"
//         cancelText="Cancel"
//         confirmLoading={isCreating}
//       >
//         <Form form={form} layout="vertical">
//           <Form.Item
//             name="name"
//             label="Package Name"
//             rules={[{ required: true, message: "Please enter package name" }]}
//           >
//             <Input />
//           </Form.Item>

//           <Form.Item
//             name="price"
//             label="Per Listing Price"
//             rules={[{ required: true, message: "Please enter price" }]}
//           >
//             <Input type="number" />
//           </Form.Item>
//           <Form.Item
//             name="listingLimit"
//             label="Listing limit"
//             rules={[{ required: true, message: "Please enter price" }]}
//           >
//             <Input type="number" />
//           </Form.Item>
//           <Form.Item
//             name="totalPrice"
//             label="Total Price"
//             rules={[{ required: true, message: "Please enter price" }]}
//           >
//             <Input type="number" />
//           </Form.Item>

//           <Form.Item
//             name="durationDays"
//             label="Duration Days"
//             // rules={[{ required: true, message: "Please enter duration" }]}
//           >
//             <Input disabled type="number" />
//           </Form.Item>

//           <Form.Item
//             name="features"
//             label="Features (comma separated)"
//             rules={[
//               { required: true, message: "Please enter at least one feature" },
//             ]}
//           >
//             <Input />
//           </Form.Item>

//           <Form.Item
//             name="roleName"
//             label="Role Name"
//             rules={[{ required: true, message: "Please select a role" }]}
//           >
//             <Select placeholder="Select a role">
//               <Option value="agent_broker">Agent Broker</Option>
//               <Option value="property_manager">Property Manager</Option>
//               <Option value="homeowner_landlord">Homeowner / Landlord</Option>
//             </Select>
//           </Form.Item>

//           {/* Single Image Upload Field */}
//           <Form.Item name="image" label="Image">
//             <Upload
//               listType="picture"
//               maxCount={1}
//               beforeUpload={() => false} // prevent automatic upload
//               fileList={fileList}
//               onChange={({ fileList }) => setFileList(fileList)}
//             >
//               <Button icon={<UploadOutlined />}>Select Image</Button>
//             </Upload>
//           </Form.Item>
//         </Form>
//       </Modal>
//     </>
//   );
// };

// export default CreatePackageModal;
import React, { useState, useEffect } from "react";
import {
  Modal,
  Form,
  Input,
  Button,
  message as antdMessage,
  Select,
  Upload,
} from "antd";
import { UploadOutlined } from "@ant-design/icons";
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
      formData.append(
        "features",
        JSON.stringify(values.features.split(",").map((f) => f.trim()))
      );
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
