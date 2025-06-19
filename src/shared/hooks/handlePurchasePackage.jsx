// import { message } from "antd";
// import apiRequest from "../../lib/apiRequest";

// const handlePurchasePackage = async (packageId, currentUser, navigate) => {
//   if (!currentUser || !currentUser.id) {
//     message.error("Please log in to make a purchase.");
//     navigate("/login");
//     return;
//   }

//   const purchaseData = {
//     userId: currentUser.id,
//     rolePackageId: packageId,
//   };

//   try {
//     const response = await apiRequest.post("/purchase", purchaseData);
//     console.log(response);
//     message.success(`Successfully purchased the role package.`);
//   } catch (error) {
//     console.error("Purchase error:", error);
//     message.error(
//       error?.response?.data?.error?.toString() ||
//         "Failed to complete the purchase. Please try again."
//     );
//   }
// };

// export default handlePurchasePackage;

import { UploadOutlined } from "@ant-design/icons";
import { Form, Input, Modal, Upload, message as antdMessage } from "antd";
import apiRequest from "../../lib/apiRequest";

const handlePurchasePackage = (packageId, currentUser, navigate) => {
  if (!currentUser || !currentUser.id) {
    antdMessage.error("Please log in to make a purchase.");
    navigate("/login");
    return;
  }

  // Open modal with custom fields
  const [form] = Form.useForm();

  const handleOk = async () => {
    try {
      const values = await form.validateFields();

      const formData = new FormData();
      formData.append("rolePackageId", packageId);
      formData.append("message", values.message);
      formData.append("passport", values.passport);
      formData.append("image", values.image.file.originFileObj);

      const res = await apiRequest.post("/purchase", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      antdMessage.success("Successfully purchased the role package.");
      Modal.destroyAll();
    } catch (error) {
      console.error("Purchase error:", error);
      antdMessage.error(
        error?.response?.data?.error?.toString() ||
          "Failed to complete the purchase. Please try again."
      );
    }
  };

  Modal.confirm({
    title: "Complete Your Purchase",
    content: (
      <Form form={form} layout="vertical">
        <Form.Item
          name="message"
          label="Message"
          rules={[{ required: true, message: "Message is required" }]}
        >
          <Input.TextArea rows={3} />
        </Form.Item>

        <Form.Item
          name="passport"
          label="Passport Number"
          rules={[{ required: true, message: "Passport number is required" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="image"
          label="Upload Passport Image"
          valuePropName="file"
          getValueFromEvent={(e) => e}
          rules={[{ required: true, message: "Image is required" }]}
        >
          <Upload beforeUpload={() => false} maxCount={1}>
            <button className="ant-btn ant-btn-default">
              <UploadOutlined /> Select Image
            </button>
          </Upload>
        </Form.Item>
      </Form>
    ),
    onOk: handleOk,
    onCancel: () => Modal.destroyAll(),
    okText: "Submit",
    cancelText: "Cancel",
  });
};

export default handlePurchasePackage;
