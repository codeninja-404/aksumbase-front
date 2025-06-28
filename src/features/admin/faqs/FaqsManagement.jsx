import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { useLoadScript } from "@react-google-maps/api";
import {
  Alert,
  Button,
  Card,
  Form,
  Input,
  message,
  Modal,
  Pagination,
  Select,
  Space,
  Table,
} from "antd";
import { Pencil, Plus, Trash } from "lucide-react";
import { useEffect, useState } from "react";
import "react-quill/dist/quill.snow.css";
import { apiRequest } from "../../../lib/apiRequest";
const { Option } = Select;
const { TextArea } = Input;
const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

const FaqsManagement = () => {
  const [posts, setPosts] = useState([]);
  const [selectedPosts, setSelectedPosts] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [detailsModalVisible, setDetailsModalVisible] = useState(false);
  const [confirmModalVisible, setConfirmModalVisible] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [currentId, setCurrentId] = useState(null);
  const [form] = Form.useForm();
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: PAGE_SIZE_OPTIONS[0],
  });
  const [search, setSearch] = useState("");

  // Google Maps API setup
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: ["places"],
  });

  // Define fetchData function
  const fetchData = async () => {
    setIsDataLoading(true);
    setError(null);
    try {
      const query = `/faqs?page=${pagination.page}&limit=${pagination.limit}${
        search ? `&search=${encodeURIComponent(search)}` : ""
      }`;
      const response = await apiRequest.get(query);
      if (response.data.success) {
        setPosts(response.data.data);
        setPagination((prev) => ({
          ...prev,
          total: response.data.pagination.total || 0,
          page: response.data.pagination.page || prev.page,
          limit: response.data.pagination.limit || prev.limit,
        }));
        message.success("Faqs loaded successfully");
      } else {
        setError("Failed to load faqs");
        setPosts([]);
      }
    } catch (error) {
      setError("Error fetching faqs");
      console.error(error);
    } finally {
      setIsDataLoading(false);
    }
  };

  // Fetch posts on mount and when dependencies change
  useEffect(() => {
    fetchData();
  }, [pagination.page, pagination.limit, search]);

  // Open modal for edit/create
  const openModal = (post = {}) => {
    setCurrentId(post.id);
    const initialValues = {
      id: post.id,
      question: post.question || "",
      answer: post.answer || "",
    };
    form.setFieldsValue(initialValues);
    setModalVisible(true);
  };

  // Close modal
  const closeModal = () => {
    setModalVisible(false);
    form.resetFields();
  };

  // Handle form submission
  const handleSubmit = async (values) => {
    setConfirmModalVisible(true);
  };

  const handleConfirmSave = async () => {
    setConfirmModalVisible(false);
    const values = form.getFieldsValue();

    try {
      const formData = new FormData();
      formData.append("question", values.question);
      formData.append("answer", values.answer);
      formData.append("id", values.id || currentId);

      if (values.id || currentId) {
        // ✅ If ID exists — it's an update
        await apiRequest.put(`/faqs`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        message.success("Faqs updated successfully");
      } else {
        // ✅ Otherwise, it's a new FAQ
        await apiRequest.post("/faqs", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        message.success("Faqs created successfully");
      }

      closeModal();
      fetchData();
    } catch (error) {
      message.error(`Error ${values.id ? "updating" : "creating"} faqs`);
      console.error(error);
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    setConfirmModalVisible(true);
    setSelectedPosts(id ? [id] : selectedPosts);
  };

  const handleConfirmDelete = async () => {
    setConfirmModalVisible(false);
    try {
      await apiRequest.delete("/faqs/delete", {
        data: selectedPosts,
      });
      message.success("Faqs deleted successfully");
      fetchData();
      setSelectedPosts([]);
    } catch (error) {
      message.error("Error deleting faqs");
      console.error(error);
    }
  };

  // Row selection
  const rowSelection = {
    selectedRowKeys: selectedPosts,
    onChange: (selectedRowKeys) => setSelectedPosts(selectedRowKeys),
    getCheckboxProps: (record) => ({
      disabled: !record.id,
    }),
  };

  // Table columns
  const columns = [
    {
      title: "SL",
      dataIndex: "id",
      key: "id",
      render: (text, record, index) => (
        <span className="text-sm text-[#416577]">
          {(pagination.page - 1) * pagination.limit + index + 1}
        </span>
      ),
    },

    {
      title: "Question",
      dataIndex: "question",
      key: "question",
      render: (text) => <span className="text-sm text-[#416577]">{text}</span>,
    },
    {
      title: "Answer",
      dataIndex: "answer",
      key: "answer",
      render: (text) => <span className="text-sm text-[#416577]">{text}</span>,
    },

    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space size="small">
          <Button
            type="text"
            icon={<Pencil size={16} className="text-[#E1C521]" />}
            onClick={() => openModal(record)}
            className="hover:text-[#E1C521]/80"
          />
          <Button
            type="text"
            icon={<Trash size={16} className="text-[#FF4D4F]" />}
            onClick={() => handleDelete(record.id)}
            className="hover:text-[#FF4D4F]/80"
          />
        </Space>
      ),
    },
  ];

  // Pagination handler
  const handlePageChange = (page, pageSize) => {
    setPagination((prev) => ({ ...prev, page, limit: pageSize }));
  };

  // Render content
  const renderContent = () => {
    if (isDataLoading) {
      return (
        <Card className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1677ff]"></div>
        </Card>
      );
    }
    if (error) {
      return <Alert message={error} type="error" showIcon className="m-4" />;
    }
    return (
      <>
        <Card bordered={false} className="shadow-sm">
          <div className="px-3 py-3">
            <h3 className="text-base font-medium text-[#416577]">Faqs</h3>
          </div>
          <div style={{ overflowX: "auto" }}>
            <Table
              columns={columns}
              dataSource={posts}
              rowKey="id"
              rowSelection={rowSelection}
              pagination={false}
              size="small"
              bordered
              className="border-[#416577]/20"
            />
          </div>
        </Card>
        <Card bordered={false} className="shadow-sm">
          <div className="flex justify-between items-center">
            <Space>
              <span className="text-sm text-[#416577]/60">Show</span>
              <Select
                value={pagination.limit}
                onChange={(value) => handlePageChange(1, value)}
                size="small"
                style={{ width: 80 }}
              >
                {PAGE_SIZE_OPTIONS.map((size) => (
                  <Option key={size} value={size}>
                    {size}
                  </Option>
                ))}
              </Select>
              <span className="text-sm text-[#416577]/60">entries</span>
            </Space>
            <Pagination
              current={pagination.page}
              pageSize={pagination.limit}
              total={pagination.total}
              onChange={handlePageChange}
              showSizeChanger={false}
              size="small"
              showTotal={(total, range) =>
                `Page ${range[0]}-${range[1]} of ${total}`
              }
              style={{ color: "#416577" }}
            />
          </div>
        </Card>
      </>
    );
  };

  return (
    <div className="p-3 space-y-3">
      <Card bordered={false} className="shadow-sm">
        <Space>
          <Button
            type="primary"
            onClick={fetchData}
            loading={isDataLoading}
            style={{ backgroundColor: "#1677ff", borderColor: "#1677ff" }}
          >
            Refresh Faqs
          </Button>
          <Button type="default" onClick={() => openModal()}>
            <Plus size={16} className="mr-1" /> Add New
          </Button>
          {selectedPosts.length > 0 && (
            <Button type="default" danger onClick={() => handleDelete()}>
              <Trash size={16} className="mr-1" /> Delete Selected (
              {selectedPosts.length})
            </Button>
          )}
          <Input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPagination((prev) => ({ ...prev, page: 1 }));
            }}
            placeholder="Search posts..."
            className="w-2/3 border-[#41657733] rounded-md focus:ring-[#1677ff] focus:border-[#1677ff]"
            prefix={
              <MagnifyingGlassIcon size={16} className="text-[#416577]/60" />
            }
          />
        </Space>
      </Card>
      {renderContent()}
      <Modal
        title={form.getFieldValue("id") ? "Edit Faqs" : "Create Faqs"}
        open={modalVisible}
        onCancel={closeModal}
        footer={null}
        width={500}
      >
        <Form
          form={form}
          layout="vertical"
          size="small"
          onFinish={handleSubmit}
          className="space-y-4 p-4 "
        >
          <Form.Item
            name="question"
            label="Question"
            rules={[{ required: true, message: "Please enter a question" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="answer"
            label="Answer"
            rules={[{ required: true, message: "Please enter a answer" }]}
          >
            <Input.TextArea rows={5}></Input.TextArea>
          </Form.Item>
          {/* <Form.Item
            name="longDescription"
            label="Long Description"
            rules={[
              { required: true, message: "Please enter a long description" },
            ]}
          >
            <ReactQuill className="min-h-[120px]" />
          </Form.Item> */}

          <div className="flex justify-end ">
            <Form.Item>
              <Space size="small">
                <Button onClick={closeModal}>Cancel</Button>
                <Button
                  type="primary"
                  htmlType="submit"
                  style={{ backgroundColor: "#1677ff", borderColor: "#1677ff" }}
                >
                  {form.getFieldValue("id") ? "Update" : "Create"}
                </Button>
              </Space>
            </Form.Item>
          </div>
        </Form>
      </Modal>
      <Modal
        title={selectedPost?.title}
        open={detailsModalVisible}
        onCancel={() => setDetailsModalVisible(false)}
        footer={null}
        width={800}
      >
        <div className="space-y-3">
          {/* <div
            className="prose"
            dangerouslySetInnerHTML={{ __html: selectedPost?.longDescription }}
          /> */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#416577]/60">
            <p>
              <strong>Question:</strong> {selectedPost?.question}
            </p>
            <p>
              <strong>Answer:</strong> {selectedPost?.answer}
            </p>
          </div>
        </div>
      </Modal>
      <Modal
        title="Confirmation"
        open={confirmModalVisible}
        onOk={
          selectedPosts.length > 0 ? handleConfirmDelete : handleConfirmSave
        }
        onCancel={() => setConfirmModalVisible(false)}
        okText="Yes"
        cancelText="No"
        okButtonProps={{
          style: { backgroundColor: "#1677ff", borderColor: "#1677ff" },
        }}
        cancelButtonProps={{
          style: { backgroundColor: "#fff", borderColor: "#d9d9d9" },
        }}
      >
        <p>
          {selectedPosts.length > 0
            ? "Are you sure you want to delete selected faqs?"
            : form.getFieldValue("id")
            ? "Are you sure you want to update this faqs?"
            : "Are you sure you want to create this faqs?"}
        </p>
      </Modal>
    </div>
  );
};

export default FaqsManagement;
