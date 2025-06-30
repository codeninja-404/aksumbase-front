import React, { useState } from "react";
import { Button, Modal, Select, message } from "antd";
import { EditOutlined } from "@ant-design/icons";
import apiRequest from "../../../lib/apiRequest";

const { Option } = Select;

export function ChangeStatusButton({ record }) {
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState("");
  const [confirmLoading, setConfirmLoading] = useState(false);

  const openModal = () => {
    setStatus("");
    setVisible(true);
  };

  console.log(record);

  const handleOk = async () => {
    if (!status) {
      message.warning("Please select a status.");
      return;
    }

    setConfirmLoading(true);
    try {
      await apiRequest.put("/user/property/update-tour-status", {
        ids: [record.id],
        status,
      });
      message.success("Tour status updated successfully!");
      setVisible(false);
      // optionally refetch table:
      // refetchTours?.();
    } catch (error) {
      console.error(error);
      message.error(
        error?.response?.data?.message || "Failed to update tour status."
      );
    } finally {
      setConfirmLoading(false);
    }
  };

  return (
    <>
      <Button type="primary" icon={<EditOutlined />} onClick={openModal}>
        Change Status
      </Button>
      <Modal
        title="Change Tour Status"
        open={visible}
        onOk={handleOk}
        confirmLoading={confirmLoading}
        onCancel={() => setVisible(false)}
        okText="Update Status"
      >
        <Select
          placeholder="Select new status"
          value={status}
          onChange={setStatus}
          style={{ width: "100%" }}
        >
          <Option value="pending">Pending</Option>
          <Option value="approved">Approved</Option>
          <Option value="rejected">Rejected</Option>
        </Select>
      </Modal>
    </>
  );
}
