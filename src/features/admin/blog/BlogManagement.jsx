// import React, { useState, useEffect } from "react";
// import {
//   Button,
//   message,
//   Form,
//   Input,
//   Upload,
//   Modal,
//   Table,
//   Space,
//   Card,
//   Alert,
//   Pagination,
//   Select,
// } from "antd";
// import { apiRequest } from "../../../lib/apiRequest";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css";
// import { Upload as UploadIcon, Pencil, Trash, Plus } from "lucide-react";
// import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
// const { Option } = Select;
// const { TextArea } = Input;
// const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

// const BlogManagement = () => {
//   const [posts, setPosts] = useState([]);
//   const [selectedPosts, setSelectedPosts] = useState([]);
//   const [isDataLoading, setIsDataLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [modalVisible, setModalVisible] = useState(false);
//   const [detailsModalVisible, setDetailsModalVisible] = useState(false);
//   const [confirmModalVisible, setConfirmModalVisible] = useState(false);
//   const [selectedPost, setSelectedPost] = useState(null);
//   const [form] = Form.useForm();
//   const [pagination, setPagination] = useState({
//     total: 0,
//     page: 1,
//     limit: PAGE_SIZE_OPTIONS[0],
//   });
//   const [search, setSearch] = useState("");

//   // Define fetchData function
//   const fetchData = async () => {
//     setIsDataLoading(true);
//     setError(null);
//     try {
//       const query = `/blog?page=${pagination.page}&limit=${pagination.limit}${
//         search ? `&search=${encodeURIComponent(search)}` : ""
//       }`;
//       const response = await apiRequest.get(query);
//       if (response.data.success) {
//         setPosts(response.data.data);
//         setPagination((prev) => ({
//           ...prev,
//           total: response.data.pagination.total || 0,
//           page: response.data.pagination.page || prev.page,
//           limit: response.data.pagination.limit || prev.limit,
//         }));
//         message.success("Blog posts loaded successfully");
//       } else {
//         setError("Failed to load blog posts");
//         setPosts([]);
//       }
//     } catch (error) {
//       setError("Error fetching blog posts");
//       console.error(error);
//     } finally {
//       setIsDataLoading(false);
//     }
//   };

//   // Fetch posts on mount and when dependencies change
//   useEffect(() => {
//     fetchData();
//   }, [pagination.page, pagination.limit, search]);

//   // Fetch post details
//   const fetchPostDetails = async (slug) => {
//     try {
//       const response = await apiRequest.get(`/blog-details/${slug}`);
//       if (response.data.success) {
//         setSelectedPost(response.data.data);
//         setDetailsModalVisible(true);
//       } else {
//         message.error("Failed to load blog post details");
//       }
//     } catch (error) {
//       message.error("Error fetching blog post details");
//       console.error(error);
//     }
//   };

//   // Open modal for edit/create
//   const openModal = (post = {}) => {
//     const initialValues = {
//       id: post.id,
//       title: post.title || "",
//       slug: post.slug || "",
//       shortDescription: post.shortDescription || "",
//       longDescription: post.longDescription || "",
//       category: post.category || "",
//       location: post.location || "",
//       isFeatured: post.isFeatured || false,
//       authorName: post.authorName || "",
//       image: post.image
//         ? [
//             {
//               uid: "-1",
//               name: "existing-image.png",
//               status: "done",
//               url: post.image,
//             },
//           ]
//         : [],
//       authorImage: post.authorImage
//         ? [
//             {
//               uid: "-2",
//               name: "existing-author-image.png",
//               status: "done",
//               url: post.authorImage,
//             },
//           ]
//         : [],
//     };
//     form.setFieldsValue(initialValues);
//     setModalVisible(true);
//   };

//   // Close modal
//   const closeModal = () => {
//     setModalVisible(false);
//     form.resetFields();
//   };

//   // Handle image upload
//   const handleImageUpload = ({ file, onSuccess }) => {
//     const imageUrl = URL.createObjectURL(file);
//     const currentFileList = form.getFieldValue("image") || [];
//     form.setFieldValue("image", [
//       ...currentFileList,
//       { uid: file.uid, name: file.name, status: "done", url: imageUrl },
//     ]);
//     onSuccess("ok");
//   };

//   const handleAuthorImageUpload = ({ file, onSuccess }) => {
//     const imageUrl = URL.createObjectURL(file);
//     const currentFileList = form.getFieldValue("authorImage") || [];
//     form.setFieldValue("authorImage", [
//       ...currentFileList,
//       { uid: file.uid, name: file.name, status: "done", url: imageUrl },
//     ]);
//     onSuccess("ok");
//   };

//   // Handle form submission
//   const handleSubmit = async (values) => {
//     if (!values.image?.length || !values.authorImage?.length) {
//       message.error("Image and author image are required");
//       return;
//     }
//     setConfirmModalVisible(true);
//   };

//   const handleConfirmSave = async () => {
//     setConfirmModalVisible(false);
//     const values = form.getFieldsValue();
//     try {
//       const formData = new FormData();
//       formData.append("title", values.title);
//       formData.append("slug", values.slug);
//       formData.append("shortDescription", values.shortDescription);
//       formData.append("longDescription", values.longDescription);
//       if (values.image[0]?.originFileObj)
//         formData.append("image", values.image[0].originFileObj);
//       formData.append("category", values.category);
//       formData.append("location", values.location);
//       formData.append("isFeatured", values.isFeatured);
//       formData.append("authorName", values.authorName);
//       if (values.authorImage[0]?.originFileObj)
//         formData.append("authorImage", values.authorImage[0].originFileObj);

//       if (values.id) {
//         await apiRequest.put(`/blog/${values.id}`, formData, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//         message.success("Blog post updated successfully");
//       } else {
//         await apiRequest.post("/blog", formData, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//         message.success("Blog post created successfully");
//       }
//       closeModal();
//       fetchData();
//     } catch (error) {
//       message.error(`Error ${values.id ? "updating" : "creating"} blog post`);
//       console.error(error);
//     }
//   };

//   // Handle delete
//   const handleDelete = async (id) => {
//     setConfirmModalVisible(true);
//     setSelectedPosts(id ? [id] : selectedPosts);
//   };

//   const handleConfirmDelete = async () => {
//     setConfirmModalVisible(false);
//     try {
//       await apiRequest.delete("/blog/delete", {
//         data: selectedPosts,
//       });
//       message.success("Blog post deleted successfully");
//       fetchData();
//       setSelectedPosts([]);
//     } catch (error) {
//       message.error("Error deleting blog post");
//       console.error(error);
//     }
//   };

//   // Row selection
//   const rowSelection = {
//     selectedRowKeys: selectedPosts,
//     onChange: (selectedRowKeys) => setSelectedPosts(selectedRowKeys),
//     getCheckboxProps: (record) => ({
//       disabled: !record.id,
//     }),
//   };

//   // Table columns
//   const columns = [
//     {
//       title: "SL",
//       dataIndex: "id",
//       key: "id",
//       render: (text, record, index) => (
//         <span className="text-sm text-[#416577]">
//           {(pagination.page - 1) * pagination.limit + index + 1}
//         </span>
//       ),
//     },
//     {
//       title: "Image",
//       dataIndex: "image",
//       key: "image",
//       render: (image) => (
//         <img
//           src={image}
//           alt="Blog"
//           style={{ width: 50, height: 50, objectFit: "cover", borderRadius: 4 }}
//           className="text-sm text-[#416577]"
//         />
//       ),
//     },
//     {
//       title: "Title",
//       dataIndex: "title",
//       key: "title",
//       render: (text) => <span className="text-sm text-[#416577]">{text}</span>,
//     },
//     {
//       title: "Category",
//       dataIndex: "category",
//       key: "category",
//       render: (text) => <span className="text-sm text-[#416577]">{text}</span>,
//     },
//     {
//       title: "Author",
//       dataIndex: "authorName",
//       key: "authorName",
//       render: (text) => <span className="text-sm text-[#416577]">{text}</span>,
//     },
//     {
//       title: "Featured",
//       dataIndex: "isFeatured",
//       key: "isFeatured",
//       render: (text) => (
//         <span className="text-sm text-[#416577]">{text ? "Yes" : "No"}</span>
//       ),
//     },
//     {
//       title: "Actions",
//       key: "actions",
//       render: (_, record) => (
//         <Space size="small">
//           <Button
//             type="text"
//             icon={<Pencil size={16} className="text-[#E1C521]" />}
//             onClick={() => openModal(record)}
//             className="hover:text-[#E1C521]/80"
//           />
//           <Button
//             type="text"
//             icon={<Trash size={16} className="text-[#FF4D4F]" />}
//             onClick={() => handleDelete(record.id)}
//             className="hover:text-[#FF4D4F]/80"
//           />
//         </Space>
//       ),
//     },
//   ];

//   // Pagination handler
//   const handlePageChange = (page, pageSize) => {
//     setPagination((prev) => ({ ...prev, page, limit: pageSize }));
//   };

//   // Render content
//   const renderContent = () => {
//     if (isDataLoading) {
//       return (
//         <Card className="flex justify-center items-center h-64">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1677ff]"></div>
//         </Card>
//       );
//     }
//     if (error) {
//       return <Alert message={error} type="error" showIcon className="m-4" />;
//     }
//     return (
//       <>
//         <Card bordered={false} className="shadow-sm">
//           <div className="px-3 py-3">
//             <h3 className="text-base font-medium text-[#416577]">Blog Posts</h3>
//           </div>
//           <Table
//             columns={columns}
//             dataSource={posts}
//             rowKey="id"
//             rowSelection={rowSelection}
//             pagination={false}
//             size="small"
//             bordered
//             className="border-[#416577]/20"
//           />
//         </Card>
//         <Card bordered={false} className="shadow-sm">
//           <div className="flex justify-between items-center">
//             <Space>
//               <span className="text-sm text-[#416577]/60">Show</span>
//               <Select
//                 value={pagination.limit}
//                 onChange={(value) => handlePageChange(1, value)}
//                 size="small"
//                 style={{ width: 80 }}
//               >
//                 {PAGE_SIZE_OPTIONS.map((size) => (
//                   <Option key={size} value={size}>
//                     {size}
//                   </Option>
//                 ))}
//               </Select>
//               <span className="text-sm text-[#416577]/60">entries</span>
//             </Space>
//             <Pagination
//               current={pagination.page}
//               pageSize={pagination.limit}
//               total={pagination.total}
//               onChange={handlePageChange}
//               showSizeChanger={false}
//               size="small"
//               showTotal={(total, range) =>
//                 `Page ${range[0]}-${range[1]} of ${total}`
//               }
//               style={{ color: "#416577" }}
//             />
//           </div>
//         </Card>
//       </>
//     );
//   };

//   return (
//     <div className="p-3 space-y-3">
//       <Card bordered={false} className="shadow-sm">
//         <Space>
//           <Button
//             type="primary"
//             onClick={fetchData}
//             loading={isDataLoading}
//             style={{ backgroundColor: "#1677ff", borderColor: "#1677ff" }}
//           >
//             Refresh Blog Posts
//           </Button>
//           <Button type="default" onClick={() => openModal()}>
//             <Plus size={16} className="mr-1" /> Add New
//           </Button>
//           {selectedPosts.length > 0 && (
//             <Button type="default" danger onClick={() => handleDelete()}>
//               <Trash size={16} className="mr-1" /> Delete Selected (
//               {selectedPosts.length})
//             </Button>
//           )}
//           <Input
//             value={search}
//             onChange={(e) => {
//               setSearch(e.target.value);
//               setPagination((prev) => ({ ...prev, page: 1 }));
//             }}
//             placeholder="Search posts..."
//             className="w-2/3 border-[#41657733] rounded-md focus:ring-[#1677ff] focus:border-[#1677ff]"
//             prefix={
//               <MagnifyingGlassIcon size={16} className="text-[#416577]/60" />
//             }
//           />
//         </Space>
//       </Card>
//       {renderContent()}
//       <Modal
//         title={form.getFieldValue("id") ? "Edit Blog Post" : "Create Blog Post"}
//         open={modalVisible}
//         onCancel={closeModal}
//         footer={null}
//         width={700}
//       >
//         <Form form={form} layout="vertical" onFinish={handleSubmit}>
//           <Form.Item
//             name="title"
//             label="Title"
//             rules={[{ required: true, message: "Please enter a title" }]}
//           >
//             <Input
//               onChange={(e) => {
//                 const slug = e.target.value
//                   .toLowerCase()
//                   .replace(/\s+/g, "-")
//                   .replace(/[^a-z0-9-]/g, "");
//                 form.setFieldsValue({ slug });
//               }}
//             />
//           </Form.Item>
//           <Form.Item name="slug" label="Slug">
//             <Input disabled />
//           </Form.Item>
//           <Form.Item name="shortDescription" label="Short Description">
//             <TextArea rows={2} />
//           </Form.Item>
//           <Form.Item
//             name="longDescription"
//             label="Long Description"
//             rules={[
//               { required: true, message: "Please enter a long description" },
//             ]}
//           >
//             <ReactQuill className="min-h-[150px]" />
//           </Form.Item>
//           <Form.Item
//             name="image"
//             label="Image"
//             valuePropName="fileList"
//             getValueFromEvent={(e) => {
//               if (Array.isArray(e)) {
//                 return e;
//               }
//               return e && e.fileList;
//             }}
//             rules={[{ required: true, message: "Please upload an image" }]}
//           >
//             <Upload
//               listType="picture-card"
//               showUploadList={{ showPreviewIcon: true, showRemoveIcon: true }}
//               customRequest={handleImageUpload}
//               maxCount={1}
//               beforeUpload={() => false}
//               onChange={(info) => {
//                 form.setFieldValue("image", info.fileList);
//               }}
//             >
//               <UploadIcon size={16} className="text-[#416577]" />
//             </Upload>
//           </Form.Item>
//           <Form.Item name="category" label="Category">
//             <Input />
//           </Form.Item>
//           <Form.Item name="location" label="Location">
//             <Input />
//           </Form.Item>
//           <Form.Item
//             name="isFeatured"
//             label="Featured Post"
//             valuePropName="checked"
//           >
//             <Input type="checkbox" />
//           </Form.Item>
//           <Form.Item name="authorName" label="Author Name">
//             <Input />
//           </Form.Item>
//           <Form.Item
//             name="authorImage"
//             label="Author Image"
//             valuePropName="fileList"
//             getValueFromEvent={(e) => {
//               if (Array.isArray(e)) {
//                 return e;
//               }
//               return e && e.fileList;
//             }}
//             rules={[
//               { required: true, message: "Please upload an author image" },
//             ]}
//           >
//             <Upload
//               listType="picture-card"
//               showUploadList={{ showPreviewIcon: true, showRemoveIcon: true }}
//               customRequest={handleAuthorImageUpload}
//               maxCount={1}
//               beforeUpload={() => false}
//               onChange={(info) => {
//                 form.setFieldValue("authorImage", info.fileList);
//               }}
//             >
//               <UploadIcon size={16} className="text-[#416577]" />
//             </Upload>
//           </Form.Item>
//           <Form.Item>
//             <Space>
//               <Button onClick={closeModal}>Cancel</Button>
//               <Button
//                 type="primary"
//                 htmlType="submit"
//                 style={{ backgroundColor: "#1677ff", borderColor: "#1677ff" }}
//               >
//                 {form.getFieldValue("id") ? "Update" : "Create"}
//               </Button>
//             </Space>
//           </Form.Item>
//         </Form>
//       </Modal>
//       <Modal
//         title={selectedPost?.title}
//         open={detailsModalVisible}
//         onCancel={() => setDetailsModalVisible(false)}
//         footer={null}
//         width={800}
//       >
//         <div className="space-y-3">
//           <img
//             src={selectedPost?.image}
//             alt={selectedPost?.title}
//             className="w-full h-56 object-cover rounded-md"
//           />
//           <div
//             className="prose"
//             dangerouslySetInnerHTML={{ __html: selectedPost?.longDescription }}
//           />
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#416577]/60">
//             <p>
//               <strong>Category:</strong> {selectedPost?.category}
//             </p>
//             <p>
//               <strong>Location:</strong> {selectedPost?.location}
//             </p>
//             <p>
//               <strong>Author:</strong> {selectedPost?.authorName}
//             </p>
//             <p>
//               <strong>Featured:</strong>{" "}
//               {selectedPost?.isFeatured ? "Yes" : "No"}
//             </p>
//             <p>
//               <strong>Views:</strong> {selectedPost?.views}
//             </p>
//             <p>
//               <strong>Created:</strong>{" "}
//               {new Date(selectedPost?.createdAt).toLocaleString()}
//             </p>
//             <p>
//               <strong>Updated:</strong>{" "}
//               {new Date(selectedPost?.updatedAt).toLocaleString()}
//             </p>
//           </div>
//           <div className="flex items-center gap-2">
//             <img
//               src={selectedPost?.authorImage}
//               alt={selectedPost?.authorName}
//               className="h-8 w-8 rounded-full border"
//             />
//             <p className="text-sm text-[#416577]/60">
//               By {selectedPost?.authorName}
//             </p>
//           </div>
//         </div>
//       </Modal>
//       <Modal
//         title="Confirmation"
//         open={confirmModalVisible}
//         onOk={
//           selectedPosts.length > 0 ? handleConfirmDelete : handleConfirmSave
//         }
//         onCancel={() => setConfirmModalVisible(false)}
//         okText="Yes"
//         cancelText="No"
//         okButtonProps={{
//           style: { backgroundColor: "#1677ff", borderColor: "#1677ff" },
//         }}
//         cancelButtonProps={{
//           style: { backgroundColor: "#fff", borderColor: "#d9d9d9" },
//         }}
//       >
//         <p>
//           {selectedPosts.length > 0
//             ? "Are you sure you want to delete selected blog posts?"
//             : form.getFieldValue("id")
//             ? "Are you sure you want to update this blog post?"
//             : "Are you sure you want to create this blog post?"}
//         </p>
//       </Modal>
//     </div>
//   );
// };

// export default BlogManagement;
import React, { useState, useEffect } from "react";
import {
  Button,
  message,
  Form,
  Input,
  Upload,
  Modal,
  Table,
  Space,
  Card,
  Alert,
  Pagination,
  Select,
  AutoComplete,
  Checkbox,
} from "antd";
import { apiRequest } from "../../../lib/apiRequest";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { Upload as UploadIcon, Pencil, Trash, Plus } from "lucide-react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import usePlacesAutocomplete, {
  getGeocode,
  getLatLng,
} from "use-places-autocomplete";
import { useLoadScript } from "@react-google-maps/api";
const { Option } = Select;
const { TextArea } = Input;
const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

const BlogManagement = () => {
  const [posts, setPosts] = useState([]);
  const [selectedPosts, setSelectedPosts] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [detailsModalVisible, setDetailsModalVisible] = useState(false);
  const [confirmModalVisible, setConfirmModalVisible] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [currentId, setCurrentId] = useState(null);
  const [updateLoading, setUpdateLoading] = useState(false);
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
      const query = `/blog?page=${pagination.page}&limit=${pagination.limit}${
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
        message.success("Blog posts loaded successfully");
      } else {
        setError("Failed to load blog posts");
        setPosts([]);
      }
    } catch (error) {
      setError("Error fetching blog posts");
      console.error(error);
    } finally {
      setIsDataLoading(false);
    }
  };

  // Fetch posts on mount and when dependencies change
  useEffect(() => {
    fetchData();
  }, [pagination.page, pagination.limit, search]);

  // Fetch post details
  const fetchPostDetails = async (slug) => {
    try {
      const response = await apiRequest.get(`/blog-details/${slug}`);
      if (response.data.success) {
        setSelectedPost(response.data.data);
        setDetailsModalVisible(true);
      } else {
        message.error("Failed to load blog post details");
      }
    } catch (error) {
      message.error("Error fetching blog post details");
      console.error(error);
    }
  };

  // Open modal for edit/create
  const openModal = (post = {}) => {
    setCurrentId(post.id);
    const initialValues = {
      id: post.id,
      title: post.title || "",
      slug: post.slug || "",
      shortDescription: post.shortDescription || "",
      longDescription: post.longDescription || "",
      category: post.category || "",
      location: post.location || "",
      isFeatured: post.isFeatured || false,
      authorName: post.authorName || "",
      authorImage: post.authorImage || "",
      image: post.image
        ? [
            {
              uid: "-1",
              name: "existing-image.png",
              status: "done",
              url: post.image,
            },
          ]
        : [],
      authorImage: post.authorImage
        ? [
            {
              uid: "-2",
              name: "existing-author-image.png",
              status: "done",
              url: post.authorImage,
            },
          ]
        : [],
    };
    form.setFieldsValue(initialValues);
    setModalVisible(true);
  };

  // Close modal
  const closeModal = () => {
    setModalVisible(false);
    form.resetFields();
  };

  // Handle image upload
  const handleImageUpload = ({ file, onSuccess }) => {
    const imageUrl = URL.createObjectURL(file);
    const currentFileList = form.getFieldValue("image") || [];
    form.setFieldValue("image", [
      ...currentFileList,
      { uid: file.uid, name: file.name, status: "done", url: imageUrl },
    ]);
    onSuccess("ok");
  };

  const handleAuthorImageUpload = ({ file, onSuccess }) => {
    const imageUrl = URL.createObjectURL(file);
    const currentFileList = form.getFieldValue("authorImage") || [];
    form.setFieldValue("authorImage", [
      ...currentFileList,
      { uid: file.uid, name: file.name, status: "done", url: imageUrl },
    ]);
    onSuccess("ok");
  };

  // Handle form submission
  const handleSubmit = async (values) => {
    if (!values.image?.length || !values.authorImage?.length) {
      message.error("Image and author image are required");
      return;
    }
    setConfirmModalVisible(true);
  };

  const urlToFile = async (url, filename) => {
    const response = await fetch(url);
    const blob = await response.blob();
    const ext = blob.type.split("/")[1]; // e.g. "jpeg", "png"
    return new File([blob], filename || `file.${ext}`, { type: blob.type });
  };

  const handleConfirmSave = async () => {
    setConfirmModalVisible(false);
    const values = form.getFieldsValue();
    try {
      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("id", values.id || currentId);
      formData.append("slug", values.slug);
      formData.append("shortDescription", values.shortDescription);
      formData.append("longDescription", values.longDescription);
      if (values.image?.[0]) {
        if (values.image[0].originFileObj) {
          formData.append("image", values.image[0].originFileObj);
        } else if (values.image[0].url) {
          const file = await urlToFile(
            values.image[0].url,
            values.image[0].name
          );
          formData.append("image", file);
        }
      }
      formData.append("category", values.category);
      formData.append("location", values.location);
      formData.append("isFeatured", values.isFeatured);
      formData.append("authorName", values.authorName);
      if (values.authorImage?.[0]) {
        if (values.authorImage[0].originFileObj) {
          formData.append("authorImage", values.authorImage[0].originFileObj);
        } else if (values.authorImage[0].url) {
          const file = await urlToFile(
            values.authorImage[0].url,
            values.authorImage[0].name
          );
          formData.append("authorImage", file);
        }
      }

      if (values.id || currentId) {
        setUpdateLoading(true);
        await apiRequest.put(`/blog`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        message.success("Blog post updated successfully");
        setUpdateLoading(false);
      } else {
        setUpdateLoading(true);
        await apiRequest.post("/blog", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        message.success("Blog post created successfully");
        setUpdateLoading(false);
      }
      closeModal();
      fetchData();
    } catch (error) {
      message.error(`Error ${values.id ? "updating" : "creating"} blog post`);
      console.error(error);
      setUpdateLoading(false);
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
      await apiRequest.delete("/blog/delete", {
        data: selectedPosts,
      });
      message.success("Blog post deleted successfully");
      fetchData();
      setSelectedPosts([]);
    } catch (error) {
      message.error("Error deleting blog post");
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
      title: "Image",
      dataIndex: "image",
      key: "image",
      render: (image) => (
        <img
          src={image}
          alt="Blog"
          style={{ width: 50, height: 50, objectFit: "cover", borderRadius: 4 }}
          className="text-sm text-[#416577]"
        />
      ),
    },
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      render: (text) => <span className="text-sm text-[#416577]">{text}</span>,
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
      render: (text) => <span className="text-sm text-[#416577]">{text}</span>,
    },
    {
      title: "Author",
      dataIndex: "authorName",
      key: "authorName",
      render: (text) => <span className="text-sm text-[#416577]">{text}</span>,
    },
    {
      title: "Featured",
      dataIndex: "isFeatured",
      key: "isFeatured",
      render: (text) => (
        <span className="text-sm text-[#416577]">{text ? "Yes" : "No"}</span>
      ),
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
            <h3 className="text-base font-medium text-[#416577]">Blog Posts</h3>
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

  // Location Autocomplete
  const {
    value: locationValue,
    setValue: setLocationValue,
    suggestions: { data },
    clearSuggestions,
  } = usePlacesAutocomplete({
    requestOptions: {
      componentRestrictions: { country: "ch" }, // Optional: Restrict to a country
      types: ["address"], // Optional: Restrict to address types
    },
    debounce: 300,
  });

  const handleLocationSelect = async (selectedValue) => {
    setLocationValue(selectedValue, false);
    clearSuggestions();
    try {
      const results = await getGeocode({ address: selectedValue });
      const { lat, lng } = await getLatLng(results[0]);
      form.setFieldsValue({
        location: `${selectedValue} (Lat: ${lat}, Lng: ${lng})`,
      });
    } catch (error) {
      message.error("Error fetching location details");
      console.error(error);
    }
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
            Refresh Blog Posts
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
        title={form.getFieldValue("id") ? "Edit Blog Post" : "Create Blog Post"}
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
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              name="title"
              label="Title (unique)"
              rules={[{ required: true, message: "Please enter a title" }]}
            >
              <Input
                onChange={(e) => {
                  const slug = e.target.value
                    .toLowerCase()
                    .replace(/\s+/g, "-")
                    .replace(/[^a-z0-9-]/g, "");
                  form.setFieldsValue({ slug });
                }}
              />
            </Form.Item>
            <Form.Item name="slug" label="Slug (unique)">
              <Input disabled />
            </Form.Item>
          </div>
          <Form.Item name="shortDescription" label="Short Description">
            <TextArea rows={1} style={{ minHeight: 40 }} />
          </Form.Item>
          <Form.Item
            name="longDescription"
            label="Long Description"
            rules={[
              { required: true, message: "Please enter a long description" },
            ]}
          >
            <ReactQuill className="min-h-[120px]" />
          </Form.Item>
          <Form.Item
            name="image"
            label="Image"
            valuePropName="fileList"
            getValueFromEvent={(e) => {
              if (Array.isArray(e)) {
                return e;
              }
              return e && e.fileList;
            }}
            rules={[{ required: true, message: "Please upload an image" }]}
          >
            <Upload
              listType="picture-card"
              showUploadList={{ showPreviewIcon: true, showRemoveIcon: true }}
              customRequest={handleImageUpload}
              maxCount={1}
              beforeUpload={() => false}
              onChange={(info) => {
                form.setFieldValue("image", info.fileList);
              }}
            >
              <UploadIcon size={16} className="text-[#416577]" />
            </Upload>
          </Form.Item>
          <div className="grid grid-cols-2 gap-4">
            <Form.Item name="category" label="Category">
              <Input />
            </Form.Item>
            <Form.Item
              name="location"
              label="Location"
              rules={[{ required: true, message: "Please select a location" }]}
            >
              {isLoaded ? (
                <AutoComplete
                  value={locationValue}
                  options={data.map((suggestion) => ({
                    value: suggestion.description,
                  }))}
                  onSelect={handleLocationSelect}
                  onChange={(val) => setLocationValue(val)}
                  placeholder="Search for a location"
                  style={{ width: "100%" }}
                />
              ) : (
                <Input placeholder="Loading location search..." disabled />
              )}
            </Form.Item>

            <Form.Item name="authorName" label="Author Name">
              <Input />
            </Form.Item>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              name="isFeatured"
              label="Featured Post"
              valuePropName="checked"
            >
              <Checkbox />
            </Form.Item>
            <Form.Item
              name="authorImage"
              label="Author Image"
              valuePropName="fileList"
              getValueFromEvent={(e) => {
                if (Array.isArray(e)) {
                  return e;
                }
                return e && e.fileList;
              }}
              rules={[
                { required: true, message: "Please upload an author image" },
              ]}
            >
              <Upload
                listType="picture-card"
                showUploadList={{ showPreviewIcon: true, showRemoveIcon: true }}
                customRequest={handleAuthorImageUpload}
                maxCount={1}
                beforeUpload={() => false}
                onChange={(info) => {
                  form.setFieldValue("authorImage", info.fileList);
                }}
              >
                <UploadIcon size={16} className="text-[#416577]" />
              </Upload>
            </Form.Item>
          </div>

          <div className="flex justify-end ">
            <Form.Item>
              <Space size="small">
                <Button onClick={closeModal}>Cancel</Button>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={updateLoading}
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
          <img
            src={selectedPost?.image}
            alt={selectedPost?.title}
            className="w-full h-56 object-cover rounded-md"
          />
          <div
            className="prose"
            dangerouslySetInnerHTML={{ __html: selectedPost?.longDescription }}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#416577]/60">
            <p>
              <strong>Category:</strong> {selectedPost?.category}
            </p>
            <p>
              <strong>Location:</strong> {selectedPost?.location}
            </p>
            <p>
              <strong>Author:</strong> {selectedPost?.authorName}
            </p>
            <p>
              <strong>Featured:</strong>{" "}
              {selectedPost?.isFeatured ? "Yes" : "No"}
            </p>
            <p>
              <strong>Views:</strong> {selectedPost?.views}
            </p>
            <p>
              <strong>Created:</strong>{" "}
              {new Date(selectedPost?.createdAt).toLocaleString()}
            </p>
            <p>
              <strong>Updated:</strong>{" "}
              {new Date(selectedPost?.updatedAt).toLocaleString()}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <img
              src={selectedPost?.authorImage}
              alt={selectedPost?.authorName}
              className="h-8 w-8 rounded-full border"
            />
            <p className="text-sm text-[#416577]/60">
              By {selectedPost?.authorName}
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
            ? "Are you sure you want to delete selected blog posts?"
            : form.getFieldValue("id")
            ? "Are you sure you want to update this blog post?"
            : "Are you sure you want to create this blog post?"}
        </p>
      </Modal>
    </div>
  );
};

export default BlogManagement;
