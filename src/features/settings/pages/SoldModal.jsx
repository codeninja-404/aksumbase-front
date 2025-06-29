// import React, { useEffect } from "react";
// import { Form, Input, Modal, message } from "antd";

// const SoldModal = ({ id, open, onClose, onSubmit }) => {
//   const [form] = Form.useForm();

//   useEffect(() => {
//     if (open) {
//       form.setFieldsValue({ id });
//     } else {
//       form.resetFields();
//     }
//   }, [open, id, form]);

//   const handleOk = async () => {
//     try {
//       const values = await form.validateFields();
//       // You can call an API here or use onSubmit prop
//       onSubmit(values);
//       message.success("Property marked as sold!");
//       onClose();
//     } catch (error) {
//       console.log("Validation Failed:", error);
//     }
//   };

//   return (
//     <Modal
//       title="Mark Property as Sold"
//       open={open}
//       onCancel={onClose}
//       onOk={handleOk}
//       okText="Mark as Sold"
//       destroyOnClose
//     >
//       <Form layout="vertical" form={form}>
//         <Form.Item name="id" label="Property ID">
//           <Input disabled />
//         </Form.Item>

//         <Form.Item
//           name="soldPrice"
//           label="Sold Price"
//           rules={[{ required: true, message: "Sold price is required" }]}
//         >
//           <Input type="number" placeholder="Enter sold price" />
//         </Form.Item>

//         <Form.Item name="soldFeedback" label="Feedback (Optional)">
//           <Input.TextArea rows={3} placeholder="Enter feedback (optional)" />
//         </Form.Item>
//       </Form>
//     </Modal>
//   );
// };

// export default SoldModal;
import React, { useEffect } from "react";
import { Form, Input, Modal, message } from "antd";
import apiRequest from "../../../lib/apiRequest";

const SoldModal = ({ id, open, onClose, onSold }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (open) {
      form.resetFields();
    }
  }, [open, form]);

  const handleOk = async () => {
    try {
      const { soldPrice, soldFeedback } = await form.validateFields();

      await apiRequest.put("/user/property/update-sold", {
        id,
        soldPrice,
        soldFeedback,
      });

      message.success("Property marked as sold!");
      onSold?.({ id, soldPrice, soldFeedback });
      onClose();
    } catch (error) {
      console.error("Error updating sold status:", error);
      message.error(
        error?.response?.data?.message || "Failed to mark as sold."
      );
    }
  };

  return (
    <Modal
      title="Mark Property as Sold"
      open={open}
      onCancel={onClose}
      onOk={handleOk}
      okText="Mark as Sold"
      destroyOnClose
    >
      <Form layout="vertical" form={form}>
        <Form.Item
          name="soldPrice"
          label="Sold Price"
          rules={[{ required: true, message: "Sold price is required" }]}
        >
          <Input type="number" placeholder="Enter sold price" />
        </Form.Item>

        <Form.Item name="soldFeedback" label="Feedback (Optional)">
          <Input.TextArea rows={3} placeholder="Enter feedback (optional)" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default SoldModal;
