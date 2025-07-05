// import React from "react";
// import {
//   message as antdMessage,
//   Button,
//   Card,
//   Form,
//   Image,
//   Input,
//   List,
//   Modal,
//   Pagination,
//   Select,
//   Space,
//   Table,
//   Tag,
//   Typography,
//   Upload,
// } from "antd";
// import { CheckCircle, Eye, Edit } from "lucide-react";
// import { UploadOutlined } from "@ant-design/icons";
// import { useContext, useEffect, useState } from "react";
// import { AuthContext } from "../../../context/AuthContext";
// import apiRequest from "../../../lib/apiRequest";
// import CreatePackageModal from "./CreatePackageModal";

// const { Title, Text } = Typography;
// const { Option } = Select;

// const SubscriptionPackages = () => {
//   const { currentUser } = useContext(AuthContext);
//   const [apiPackages, setApiPackages] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [isUpdating, setIsUpdating] = useState(false);
//   const [modalVisible, setModalVisible] = useState(false);
//   const [viewModalVisible, setViewModalVisible] = useState(false);
//   const [selectedPackage, setSelectedPackage] = useState(null);
//   const [fileList, setFileList] = useState([]);
//   const [form] = Form.useForm();
//   const [pagination, setPagination] = useState({
//     total: 0,
//     page: 1,
//     limit: 10,
//   });
//   const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

//   const isAdmin =
//     currentUser?.role === "admin" || currentUser?.role === "super_admin";

//   useEffect(() => {
//     fetchPackages();
//   }, [pagination.page, pagination.limit]);

//   const fetchPackages = async () => {
//     setIsLoading(true);
//     try {
//       const res = await apiRequest.get("/admin/role-package");
//       if (res.data.data) {
//         setApiPackages(res.data.data);
//         setPagination((prev) => ({
//           ...prev,
//           total: res.data.data.length, // Client-side pagination
//         }));
//       }
//     } catch (err) {
//       antdMessage.error("Failed to fetch packages.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const openEditModal = (pkg) => {
//     setSelectedPackage(pkg);
//     form.setFieldsValue({
//       name: pkg.name,
//       price: pkg.price,
//       durationDays: pkg.durationDays,
//       features: pkg.features?.join(", "),
//       roleName: pkg.roleName,
//       status: pkg.status,
//       image: pkg.image,
//     });
//     if (pkg.image) {
//       setFileList([
//         {
//           uid: "-1",
//           name: "existing-image.jpg",
//           status: "done",
//           url: pkg.image,
//         },
//       ]);
//     } else {
//       setFileList([]);
//     }
//     setModalVisible(true);
//   };

//   const openViewModal = (pkg) => {
//     setSelectedPackage(pkg);
//     setViewModalVisible(true);
//   };

//   const handleModalOk = async () => {
//     try {
//       await form.validateFields();
//       setIsUpdating(true);

//       const values = form.getFieldsValue();

//       // Prepare FormData
//       const formData = new FormData();
//       formData.append("name", values.name);
//       formData.append("price", parseFloat(values.price));
//       formData.append("durationDays", parseInt(values.durationDays));
//       formData.append(
//         "features",
//         JSON.stringify(values.features.split(",").map((f) => f.trim()))
//       );
//       formData.append("roleName", values.roleName);
//       formData.append("status", values.status);
//       formData.append("id", selectedPackage.id);

//       // Attach image if selected
//       if (fileList.length > 0) {
//         formData.append("image", fileList[0].originFileObj);
//       }

//       // Make API call
//       const res = await apiRequest.put(`/role-package`, formData);

//       console.log(res.data);

//       if (res.data?.data) {
//         antdMessage.success("Package updated successfully");
//         setModalVisible(false);
//         setSelectedPackage(null);
//         form.resetFields();
//         setFileList([]);
//         fetchPackages();
//       }
//     } catch (err) {
//       antdMessage.error("Update failed");
//     } finally {
//       setIsUpdating(false);
//     }
//   };

//   const columns = [
//     {
//       title: "Image",
//       dataIndex: "image",
//       key: "image",
//       render: (text) => (
//         <Image
//           preview
//           src={text || "https://via.placeholder.com/50"}
//           alt="Package"
//           className="w-12 !h-12 rounded object-cover"
//         />
//       ),
//       width: 80,
//     },
//     {
//       title: "Package Name",
//       dataIndex: "name",
//       key: "name",
//       render: (name) => (
//         <span className="text-sm font-medium text-[#416577] capitalize">
//           {name}
//         </span>
//       ),
//     },
//     {
//       title: "Role",
//       dataIndex: "roleName",
//       key: "roleName",
//       render: (roleName) => (
//         <Tag
//           color="purple"
//           className="uppercase tracking-wider font-semibold"
//           style={{ borderRadius: 6, padding: "4px 10px", fontSize: 12 }}
//         >
//           {roleName.replace(/_/g, " ")}
//         </Tag>
//       ),
//     },
//     {
//       title: "Price",
//       dataIndex: "price",
//       key: "price",
//       render: (price) => (
//         <span className="text-sm text-[#416577]/60">${price.toFixed(2)}</span>
//       ),
//     },
//     {
//       title: "Duration",
//       dataIndex: "durationDays",
//       key: "durationDays",
//       render: (durationDays) => (
//         <span className="text-sm text-[#416577]/60">{durationDays} days</span>
//       ),
//     },

//     {
//       title: "Created At",
//       dataIndex: "createdAt",
//       key: "createdAt",
//       render: (date) => (
//         <span className="text-sm text-[#416577]/60">
//           {new Date(date).toLocaleDateString()}
//         </span>
//       ),
//     },
//     {
//       title: "Actions",
//       key: "actions",
//       render: (_, record) => (
//         <Space size="small">
//           <Button
//             type="text"
//             icon={<Eye size={16} className="text-[#416577]" />}
//             onClick={() => openViewModal(record)}
//             title="View"
//             className="hover:text-[#416577]/80"
//           />
//           {isAdmin && (
//             <Button
//               type="text"
//               icon={<Edit size={16} className="text-[#416577]" />}
//               onClick={() => openEditModal(record)}
//               title="Update"
//               className="hover:text-[#416577]/80"
//             />
//           )}
//         </Space>
//       ),
//     },
//   ];

//   if (isLoading) {
//     return (
//       <div className="p-3 space-y-3">
//         <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
//           <Title level={3} className="text-gray-800">
//             Admin Role Packages
//           </Title>
//           <Button type="primary" loading disabled>
//             Loading Packages...
//           </Button>
//         </div>
//         <div className="flex justify-center items-center h-[calc(100vh-12rem)]">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1677ff]"></div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="p-3 space-y-3">
//       <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
//         <Title level={3} className="text-gray-900 font-semibold">
//           Admin Role Packages
//         </Title>
//         <CreatePackageModal fetchPackages={fetchPackages} />
//       </div>

//       {apiPackages.length === 0 ? (
//         <Card className="shadow-sm">
//           <Text type="secondary" className="text-center block py-8">
//             No role packages available.
//           </Text>
//         </Card>
//       ) : (
//         <>
//           <Card className="shadow-sm">
//             <div className="px-3 py-3">
//               <h3 className="text-base font-medium text-[#416577]">
//                 Role Packages
//               </h3>
//             </div>
//             <Table
//               columns={columns}
//               dataSource={apiPackages}
//               rowKey="id"
//               pagination={false}
//               size="small"
//               bordered
//               className="border-[#416577]/20"
//               headerStyle={{ backgroundColor: "#4165770d" }}
//               loading={isLoading}
//               scroll={{ x: "max-content" }}
//               style={{ borderRadius: 6, overflow: "hidden" }}
//             />
//           </Card>

//           <Card className="shadow-sm">
//             <div className="flex justify-between items-center">
//               <Space>
//                 <span className="text-sm text-[#416577]/60">Show</span>
//                 <Select
//                   value={pagination.limit}
//                   onChange={(value) =>
//                     setPagination((prev) => ({
//                       ...prev,
//                       page: 1,
//                       limit: value,
//                     }))
//                   }
//                   size="small"
//                   style={{ width: 80 }}
//                 >
//                   {PAGE_SIZE_OPTIONS.map((size) => (
//                     <Option key={size} value={size}>
//                       {size}
//                     </Option>
//                   ))}
//                 </Select>
//                 <span className="text-sm text-[#416577]/60">entries</span>
//               </Space>
//               <Pagination
//                 current={pagination.page}
//                 pageSize={pagination.limit}
//                 total={pagination.total}
//                 onChange={(page, pageSize) =>
//                   setPagination((prev) => ({ ...prev, page, limit: pageSize }))
//                 }
//                 showSizeChanger={false}
//                 size="small"
//                 showTotal={(total, range) =>
//                   `Page ${range[0]}-${range[1]} of ${total}`
//                 }
//                 style={{ color: "#416577" }}
//               />
//             </div>
//           </Card>
//         </>
//       )}

//       <Modal
//         title={`Update Package: ${selectedPackage?.name || ""}`}
//         open={modalVisible}
//         onOk={() => handleModalOk(fileList)}
//         onCancel={() => {
//           setModalVisible(false);
//           form.resetFields();
//           setFileList([]);
//         }}
//         okText="Update"
//         cancelText="Cancel"
//         confirmLoading={isUpdating}
//         centered
//         destroyOnClose
//         width={480}
//       >
//         <Form form={form} layout="vertical">
//           <Form.Item
//             name="name"
//             label="Package Name"
//             rules={[{ required: true, message: "Please enter package name" }]}
//           >
//             <Input placeholder="Enter package name" />
//           </Form.Item>
//           <Form.Item
//             name="price"
//             label="Price ($)"
//             rules={[{ required: true, message: "Please enter price" }]}
//           >
//             <Input
//               type="number"
//               min={0}
//               step={0.01}
//               placeholder="Enter price in USD"
//             />
//           </Form.Item>
//           <Form.Item
//             name="durationDays"
//             label="Duration (days)"
//             rules={[{ required: true, message: "Please enter duration" }]}
//           >
//             <Input
//               disabled
//               type="number"
//               min={1}
//               placeholder="Number of days"
//             />
//           </Form.Item>
//           <Form.Item
//             name="limits"
//             label="Listing limit"
//             rules={[{ required: true, message: "Please enter listing limit" }]}
//           >
//             <Input placeholder="Listing Limit" />
//           </Form.Item>
//           <Form.Item
//             name="features"
//             label="Features (comma separated)"
//             rules={[
//               { required: true, message: "Please enter at least one feature" },
//             ]}
//           >
//             <Input placeholder="Feature1, Feature2, Feature3" />
//           </Form.Item>
//           <Form.Item name="roleName" label="Role Name">
//             <Input readOnly disabled />
//           </Form.Item>

//           {/* Status field */}
//           <Form.Item
//             name="status"
//             label="Status"
//             rules={[{ required: true, message: "Please select a status" }]}
//           >
//             <Select placeholder="Select status">
//               <Option value="active">Active</Option>
//               <Option value="inactive">Inactive</Option>
//             </Select>
//           </Form.Item>

//           {/* Single Image Upload Field */}
//           <Form.Item name="image" label="Image">
//             <Upload
//               listType="picture"
//               maxCount={1}
//               beforeUpload={() => false}
//               fileList={fileList}
//               onChange={({ fileList }) => setFileList(fileList)}
//             >
//               <Button icon={<UploadOutlined />}>Select Image</Button>
//             </Upload>
//           </Form.Item>
//         </Form>
//       </Modal>

//       <Modal
//         title={selectedPackage?.name}
//         open={viewModalVisible}
//         onCancel={() => {
//           setViewModalVisible(false);
//           setSelectedPackage(null);
//         }}
//         footer={[
//           <Button
//             key="close"
//             onClick={() => {
//               setViewModalVisible(false);
//               setSelectedPackage(null);
//             }}
//           >
//             Close
//           </Button>,
//         ]}
//         centered
//         destroyOnClose
//         width={480}
//       >
//         <div>
//           <img
//             src={selectedPackage?.image}
//             alt={selectedPackage?.name}
//             className="w-full h-40 object-cover rounded mb-4"
//           />

//           <Title level={4} className="mb-1 text-indigo-700 capitalize">
//             {selectedPackage?.name}
//           </Title>

//           <Text type="secondary" className="mb-3 font-medium">
//             {selectedPackage?.durationDays} days access
//           </Text>

//           <Title level={2} className="mb-4 text-indigo-600">
//             ${selectedPackage?.price?.toFixed(2)}
//           </Title>

//           <List
//             size="small"
//             dataSource={selectedPackage?.features}
//             renderItem={(item) => (
//               <List.Item className="pl-1 border-0">
//                 <CheckCircle
//                   size={16}
//                   className="text-green-500 mr-2 flex-shrink-0"
//                 />
//                 <span>{item}</span>
//               </List.Item>
//             )}
//             className="mb-4"
//           />

//           <div className="flex gap-2 flex-wrap">
//             {selectedPackage?.roleName && (
//               <Tag
//                 color="purple"
//                 className="uppercase tracking-wider font-semibold mb-2"
//                 style={{ borderRadius: 6, padding: "4px 10px", fontSize: 12 }}
//               >
//                 {selectedPackage?.roleName.replace(/_/g, " ")}
//               </Tag>
//             )}

//             {selectedPackage?.status && (
//               <Tag
//                 color={selectedPackage.status === "active" ? "green" : "red"}
//                 className="uppercase tracking-wider font-semibold mb-2"
//                 style={{ borderRadius: 6, padding: "4px 10px", fontSize: 12 }}
//               >
//                 {selectedPackage.status}
//               </Tag>
//             )}
//           </div>
//         </div>
//       </Modal>
//     </div>
//   );
// };

// export default SubscriptionPackages;
import React from "react";
import {
  message as antdMessage,
  Button,
  Card,
  Form,
  Image,
  Input,
  List,
  Modal,
  Pagination,
  Select,
  Space,
  Table,
  Tag,
  Typography,
  Upload,
} from "antd";
import { CheckCircle, Eye, Edit } from "lucide-react";
import { UploadOutlined } from "@ant-design/icons";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../context/AuthContext";
import apiRequest from "../../../lib/apiRequest";
import CreatePackageModal from "./CreatePackageModal";

const { Title, Text } = Typography;
const { Option } = Select;

const SubscriptionPackages = () => {
  const { currentUser } = useContext(AuthContext);
  const [apiPackages, setApiPackages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [fileList, setFileList] = useState([]);
  const [form] = Form.useForm();
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
  });
  const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

  const isAdmin =
    currentUser?.role === "admin" || currentUser?.role === "super_admin";

  useEffect(() => {
    fetchPackages();
  }, [pagination.page, pagination.limit]);

  const fetchPackages = async () => {
    setIsLoading(true);
    try {
      const res = await apiRequest.get(
        `/admin/role-package?skip=${
          (pagination.page - 1) * pagination.limit
        }&limit=${pagination.limit}`
      );
      if (res.data.success && res.data.data) {
        setApiPackages(res.data.data);
        setPagination((prev) => ({
          ...prev,
          total: res.data.pagination.total,
        }));
      }
    } catch (err) {
      antdMessage.error("Failed to fetch packages.");
    } finally {
      setIsLoading(false);
    }
  };

  const openEditModal = (pkg) => {
    setSelectedPackage(pkg);
    form.setFieldsValue({
      name: pkg.name,
      singleListingPrice: pkg.singleListingPrice,
      listingLimit: pkg.listingLimit,
      totalPrice: pkg.totalPrice,
      durationDays: pkg.durationDays,
      features: pkg.features?.join(", "),
      roleName: pkg.roleName,
      status: pkg.status,
    });
    if (pkg.image) {
      setFileList([
        {
          uid: "-1",
          name: "existing-image.jpg",
          status: "done",
          url: pkg.image,
        },
      ]);
    } else {
      setFileList([]);
    }
    setModalVisible(true);
  };

  const openViewModal = (pkg) => {
    setSelectedPackage(pkg);
    setViewModalVisible(true);
  };

  const handleModalOk = async () => {
    try {
      await form.validateFields();
      setIsUpdating(true);

      const values = form.getFieldsValue();

      // Prepare FormData
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append(
        "singleListingPrice",
        parseFloat(values.singleListingPrice)
      );
      formData.append("listingLimit", parseInt(values.listingLimit));
      formData.append("totalPrice", parseFloat(values.totalPrice));
      formData.append("durationDays", 30); // Fixed at 30
      formData.append(
        "features",
        JSON.stringify(values.features.split(",").map((f) => f.trim()))
      );
      formData.append("roleName", values.roleName);
      formData.append("status", values.status);
      formData.append("id", selectedPackage.id);

      // Attach image if selected
      if (fileList.length > 0 && fileList[0].originFileObj) {
        formData.append("image", fileList[0].originFileObj);
      }

      // Make API call
      const res = await apiRequest.put(`/role-package`, formData);

      if (res.data?.data) {
        antdMessage.success("Package updated successfully");
        setModalVisible(false);
        setSelectedPackage(null);
        form.resetFields();
        setFileList([]);
        fetchPackages();
      }
    } catch (err) {
      antdMessage.error("Update failed");
    } finally {
      setIsUpdating(false);
    }
  };

  const columns = [
    {
      title: "Image",
      dataIndex: "image",
      key: "image",
      render: (text) => (
        <Image
          preview
          src={text || "https://via.placeholder.com/50"}
          alt="Package"
          className="w-12 !h-12 rounded object-cover"
        />
      ),
      width: 80,
    },
    {
      title: "Package Name",
      dataIndex: "name",
      key: "name",
      render: (name) => (
        <span className="text-sm font-medium text-[#416577] capitalize">
          {name}
        </span>
      ),
    },
    {
      title: "Role",
      dataIndex: "roleName",
      key: "roleName",
      render: (roleName) => (
        <Tag
          color="purple"
          className="uppercase tracking-wider font-semibold"
          style={{ borderRadius: 6, padding: "4px 10px", fontSize: 12 }}
        >
          {roleName.replace(/_/g, " ")}
        </Tag>
      ),
    },
    {
      title: "Single Listing Price",
      dataIndex: "singleListingPrice",
      key: "singleListingPrice",
      render: (singleListingPrice) => (
        <span className="text-sm text-[#416577]/60">
          ${singleListingPrice.toFixed(2)}
        </span>
      ),
    },
    {
      title: "Listing Limit",
      dataIndex: "listingLimit",
      key: "listingLimit",
      render: (listingLimit) => (
        <span className="text-sm text-[#416577]/60">{listingLimit}</span>
      ),
    },
    {
      title: "Total Price",
      dataIndex: "totalPrice",
      key: "totalPrice",
      render: (totalPrice) => (
        <span className="text-sm text-[#416577]/60">
          ${totalPrice.toFixed(2)}
        </span>
      ),
    },
    {
      title: "Duration",
      dataIndex: "durationDays",
      key: "durationDays",
      render: (durationDays) => (
        <span className="text-sm text-[#416577]/60">{durationDays} days</span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag
          color={status === "active" ? "green" : "red"}
          className="uppercase tracking-wider font-semibold mb-2"
          style={{ borderRadius: 6, padding: "4px 10px", fontSize: 12 }}
        >
          {status}
        </Tag>
      ),
    },
    {
      title: "Created At",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => (
        <span className="text-sm text-[#416577]/60">
          {new Date(date).toLocaleDateString()}
        </span>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space size="small">
          <Button
            // type="text"
            variant="outlined"
            icon={<Eye size={16} className="text-[#416577]" />}
            onClick={() => openViewModal(record)}
            title="View"
            className="hover:text-[#416577]/80"
          />
          {isAdmin && (
            <Button
              // type="text"
              variant="outlined"
              icon={<Edit size={16} className="text-[#416577]" />}
              onClick={() => openEditModal(record)}
              title="Update"
              className="hover:text-[#416577]/80"
            />
          )}
        </Space>
      ),
    },
  ];

  if (isLoading) {
    return (
      <div className="p-3 space-y-3">
        <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
          <Title level={3} className="text-gray-800">
            Admin Role Packages
          </Title>
          <Button type="primary" loading disabled>
            Loading Packages...
          </Button>
        </div>
        <div className="flex justify-center items-center h-[calc(100vh-12rem)]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1677ff]"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-3 space-y-3">
      <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
        <Title level={3} className="text-gray-900 font-semibold">
          Admin Role Packages
        </Title>
        <CreatePackageModal fetchPackages={fetchPackages} />
      </div>

      {apiPackages.length === 0 ? (
        <Card className="shadow-sm">
          <Text type="secondary" className="text-center block py-8">
            No role packages available.
          </Text>
        </Card>
      ) : (
        <>
          <Card className="shadow-sm">
            <div className="px-3 py-3">
              <h3 className="text-base font-medium text-[#416577]">
                Role Packages
              </h3>
            </div>
            <Table
              columns={columns}
              dataSource={apiPackages}
              rowKey="id"
              pagination={false}
              size="small"
              bordered
              className="border-[#416577]/20"
              headerStyle={{ backgroundColor: "#4165770d" }}
              loading={isLoading}
              scroll={{ x: "max-content" }}
              style={{ borderRadius: 6, overflow: "hidden" }}
            />
          </Card>

          <Card className="shadow-sm">
            <div className="flex justify-between items-center">
              <Space>
                <span className="text-sm text-[#416577]/60">Show</span>
                <Select
                  value={pagination.limit}
                  onChange={(value) =>
                    setPagination((prev) => ({
                      ...prev,
                      page: 1,
                      limit: value,
                    }))
                  }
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
                onChange={(page, pageSize) =>
                  setPagination((prev) => ({ ...prev, page, limit: pageSize }))
                }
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
      )}

      <Modal
        title={`Update Package: ${selectedPackage?.name || ""}`}
        open={modalVisible}
        onOk={handleModalOk}
        onCancel={() => {
          setModalVisible(false);
          form.resetFields();
          setFileList([]);
        }}
        okText="Update"
        cancelText="Cancel"
        confirmLoading={isUpdating}
        centered
        destroyOnClose
        width={480}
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
            <Input placeholder="Enter package name" />
          </Form.Item>
          <Form.Item
            name="singleListingPrice"
            label="Single Listing Price ($)"
            rules={[
              { required: true, message: "Please enter single listing price" },
            ]}
          >
            <Input
              type="number"
              min={0}
              step={0.01}
              placeholder="Enter price per listing in USD"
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
              min={1}
              placeholder="Enter listing limit"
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
            label="Total Price ($)"
            rules={[{ required: true, message: "Total price is required" }]}
          >
            <Input
              type="number"
              step={0.01}
              placeholder="Calculated total price"
              disabled
            />
          </Form.Item>
          <Form.Item
            name="durationDays"
            label="Duration (days)"
            rules={[
              { required: true, message: "Duration is fixed at 30 days" },
            ]}
          >
            <Input
              type="number"
              value={30}
              disabled
              placeholder="Fixed at 30 days"
            />
          </Form.Item>
          <Form.Item
            name="features"
            label="Features (comma separated)"
            rules={[
              { required: true, message: "Please enter at least one feature" },
            ]}
          >
            <Input placeholder="Feature1, Feature2, Feature3" />
          </Form.Item>
          <Form.Item
            name="roleName"
            label="Role Name"
            rules={[{ required: true, message: "Please select a role" }]}
          >
            <Select placeholder="Select a role" disabled>
              <Option value="agent_broker">Agent Broker</Option>
              <Option value="property_manager">Property Manager</Option>
              <Option value="homeowner_landlord">Homeowner / Landlord</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="status"
            label="Status"
            rules={[{ required: true, message: "Please select a status" }]}
          >
            <Select placeholder="Select status">
              <Option value="active">Active</Option>
              <Option value="inactive">Inactive</Option>
            </Select>
          </Form.Item>
          <Form.Item name="image" label="Image">
            <Upload
              listType="picture"
              maxCount={1}
              beforeUpload={() => false}
              fileList={fileList}
              onChange={({ fileList }) => setFileList(fileList)}
            >
              <Button icon={<UploadOutlined />}>Select Image</Button>
            </Upload>
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title={selectedPackage?.name}
        open={viewModalVisible}
        onCancel={() => {
          setViewModalVisible(false);
          setSelectedPackage(null);
        }}
        footer={[
          <Button
            key="close"
            onClick={() => {
              setViewModalVisible(false);
              setSelectedPackage(null);
            }}
          >
            Close
          </Button>,
        ]}
        centered
        destroyOnClose
        width={480}
      >
        <div>
          <img
            src={selectedPackage?.image}
            alt={selectedPackage?.name}
            className="w-full h-40 object-cover rounded mb-4"
          />

          <Title level={4} className="mb-1 text-indigo-700 capitalize">
            {selectedPackage?.name}
          </Title>

          <Text type="secondary" className="mb-1 font-medium">
            {selectedPackage?.durationDays} days access
          </Text>

          <Text type="secondary" className="mb-1 block">
            Single Listing Price: $
            {selectedPackage?.singleListingPrice?.toFixed(2)}
          </Text>
          <Text type="secondary" className="mb-1 block">
            Listing Limit: {selectedPackage?.listingLimit}
          </Text>
          <Title level={4} className="mb-4 text-indigo-600">
            Total Price: ${selectedPackage?.totalPrice?.toFixed(2)}
          </Title>

          <List
            size="small"
            dataSource={selectedPackage?.features}
            renderItem={(item) => (
              <List.Item className="pl-1 border-0">
                <CheckCircle
                  size={16}
                  className="text-green-500 mr-2 flex-shrink-0"
                />
                <span>{item}</span>
              </List.Item>
            )}
            className="mb-4"
          />

          <div className="flex gap-2 flex-wrap">
            {selectedPackage?.roleName && (
              <Tag
                color="purple"
                className="uppercase tracking-wider font-semibold mb-2"
                style={{ borderRadius: 6, padding: "4px 10px", fontSize: 12 }}
              >
                {selectedPackage?.roleName.replace(/_/g, " ")}
              </Tag>
            )}

            {selectedPackage?.status && (
              <Tag
                color={selectedPackage.status === "active" ? "green" : "red"}
                className="uppercase tracking-wider font-semibold mb-2"
                style={{ borderRadius: 6, padding: "4px 10px", fontSize: 12 }}
              >
                {selectedPackage.status}
              </Tag>
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default SubscriptionPackages;
