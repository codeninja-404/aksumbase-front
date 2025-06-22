// import React from "react";
// import { useState, useContext, useEffect } from "react";
// import { toast } from "react-hot-toast";
// import { AuthContext } from "../../../context/AuthContext";
// import {
//   Card,
//   Form,
//   Input,
//   Button,
//   Upload,
//   Modal,
//   Descriptions,
//   Timeline,
//   Typography,
//   Row,
//   Col,
//   Avatar,
//   Alert,
// } from "antd";
// import {
//   UserOutlined,
//   EnvironmentOutlined,
//   HeartOutlined,
//   HomeOutlined,
//   PlusOutlined,
//   EditOutlined,
// } from "@ant-design/icons";
// import { apiRequest } from "../../../lib/apiRequest";

// const { Title, Text } = Typography;

// const getPreviewImage = (file) =>
//   new Promise((resolve, reject) => {
//     const reader = new FileReader();
//     reader.readAsDataURL(file);
//     reader.onload = () => resolve(reader.result);
//     reader.onerror = (error) => reject(error);
//   });

// const UserProfile = () => {
//   const { currentUser, updateUser } = useContext(AuthContext);
//   const [isEditing, setIsEditing] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [avatar, setAvatar] = useState(null);
//   const [previewUrl, setPreviewUrl] = useState(currentUser?.avatar || "");
//   const [previewOpen, setPreviewOpen] = useState(false);
//   const [previewImage, setPreviewImage] = useState("");
//   const [previewTitle, setPreviewTitle] = useState("");
//   const [fileList, setFileList] = useState([]);
//   const [form] = Form.useForm();
//   const [userProperties, setUserProperties] = useState([]);
//   const [loadingProperties, setLoadingProperties] = useState(false);

//   // Initialize fileList with current avatar
//   useEffect(() => {
//     if (currentUser?.avatar) {
//       setPreviewUrl(currentUser.avatar);
//       setFileList([
//         {
//           uid: "-1",
//           name: "avatar.png",
//           status: "done",
//           url: currentUser.avatar,
//         },
//       ]);
//     }
//   }, [currentUser?.avatar]);

//   // Handle preview URL for uploaded image
//   useEffect(() => {
//     if (avatar) {
//       getPreviewImage(avatar).then((url) => {
//         setPreviewUrl(url);
//         console.log("Preview URL created:", url);
//       });
//     }
//   }, [avatar]);

//   // Fetch user properties
//   useEffect(() => {
//     const fetchUserProperties = async () => {
//       if (!currentUser?.id) return;
//       setLoadingProperties(true);
//       try {
//         const res = await apiRequest.get(
//           `/posts/user?userId=${encodeURIComponent(currentUser.id)}`
//         );
//         setUserProperties(res.data.data || []);
//       } catch (err) {
//         setUserProperties([]);
//         console.error("Error fetching properties:", err);
//       } finally {
//         setLoadingProperties(false);
//       }
//     };
//     fetchUserProperties();
//   }, [currentUser?.id]);

//   // Handle file upload
//   const handleFileChange = ({ fileList: newFileList }) => {
//     setFileList(newFileList);
//     setError("");

//     if (newFileList.length > 0 && newFileList[0].originFileObj) {
//       const fileObj = newFileList[0].originFileObj;
//       const validTypes = ["image/jpeg", "image/png", "image/gif"];
//       const maxSize = 2 * 1024 * 1024; // 2MB

//       if (!validTypes.includes(fileObj.type)) {
//         setError("Please upload a JPG, PNG, or GIF file.");
//         setAvatar(null);
//         setPreviewUrl(currentUser?.avatar || "");
//         setFileList([]);
//         return;
//       }
//       if (fileObj.size > maxSize) {
//         setError("File size must be less than 2MB.");
//         setAvatar(null);
//         setPreviewUrl(currentUser?.avatar || "");
//         setFileList([]);
//         return;
//       }
//       setAvatar(fileObj);
//       console.log("Selected file:", fileObj.name, fileObj.type, fileObj.size);
//     } else {
//       setAvatar(null);
//       setPreviewUrl(currentUser?.avatar || "");
//     }
//   };

//   // Handle image preview
//   const handlePreview = async (file) => {
//     if (!file.url && !file.preview) {
//       file.preview = await getPreviewImage(file.originFileObj);
//     }
//     setPreviewImage(file.url || file.preview);
//     setPreviewOpen(true);
//     setPreviewTitle(
//       file.name ||
//         file.url?.substring(file.url.lastIndexOf("/") + 1) ||
//         "Preview"
//     );
//     console.log("Opening preview modal with URL:", file.url || file.preview);
//   };

//   const handleCancel = () => setPreviewOpen(false);

//   // Handle form submission
//   const handleSubmit = async (values) => {
//     setIsLoading(true);
//     setError("");

//     try {
//       if (!currentUser?.id) {
//         setError("User information not found. Please try logging in again.");
//         return;
//       }

//       const formDataToSend = new FormData();
//       formDataToSend.append("email", values.email);
//       formDataToSend.append("username", values.username);
//       formDataToSend.append("phone", values.phone || "");
//       formDataToSend.append("bio", values.bio || "");
//       formDataToSend.append("address", values.address || "");
//       formDataToSend.append("city", values.city || "");
//       formDataToSend.append("state", values.state || "");
//       formDataToSend.append("zipCode", values.zipCode || "");
//       if (avatar) {
//         formDataToSend.append("avatar", avatar);
//         console.log("Appending avatar to FormData:", avatar.name);
//       }

//       // Debug FormData contents
//       const formDataEntries = {};
//       for (const [key, value] of formDataToSend.entries()) {
//         formDataEntries[key] = value instanceof File ? value.name : value;
//       }
//       console.log("FormData payload:", formDataEntries);

//       const res = await apiRequest.put(
//         `/authentication/update-profile`,
//         formDataToSend,
//         {
//           headers: { "Content-Type": "multipart/form-data" },
//         }
//       );

//       if (res.data.success) {
//         const updatedUserData = {
//           ...currentUser,
//           ...res.data.data,
//           username: values.username,
//           email: values.email,
//           phone: values.phone,
//           bio: values.bio,
//           address: values.address,
//           city: values.city,
//           state: values.state,
//           zipCode: values.zipCode,
//           avatar: avatar ? URL.createObjectURL(avatar) : currentUser.avatar,
//         };
//         updateUser(updatedUserData);
//         localStorage.setItem("user", JSON.stringify(updatedUserData));
//         setIsEditing(false);
//         toast.success("Profile updated!");
//       } else {
//         setError(res.data.message || "Failed to update profile");
//       }
//     } catch (err) {
//       setError(err.response?.data?.message || "Failed to update profile");
//       console.error("Profile update error:", err);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const uploadProps = {
//     listType: "picture",
//     fileList,
//     onPreview: handlePreview,
//     onChange: handleFileChange,
//     beforeUpload: () => false,
//     maxCount: 1,
//     showUploadList: true,
//   };

//   const uploadButton = (
//     <Button className="flex flex-row items-center justify-center">
//       <PlusOutlined />
//       <div>Upload</div>
//     </Button>
//   );

//   return (
//     <div style={{ padding: "24px", minHeight: "100vh", background: "#f0f2f5" }}>
//       <Row gutter={[16, 16]}>
//         <Col xs={24}>
//           <Card>
//             <Row gutter={[16, 16]} align="middle">
//               <Col xs={24} sm={6} md={4}>
//                 <Avatar
//                   size={64}
//                   src={previewUrl}
//                   icon={<UserOutlined />}
//                   onClick={() => previewUrl && setPreviewOpen(true)}
//                   style={{ cursor: previewUrl ? "pointer" : "default" }}
//                 />
//               </Col>
//               <Col xs={24} sm={12} md={16}>
//                 <Title level={3} style={{ margin: 0 }}>
//                   {currentUser?.displayName ||
//                     currentUser?.username ||
//                     currentUser?.email?.split("@")[0] ||
//                     "Guest User"}
//                 </Title>
//                 <Text type="secondary">{currentUser?.email}</Text>
//               </Col>
//               <Col xs={24} sm={6} md={4}>
//                 <Button
//                   type="primary"
//                   icon={<EditOutlined />}
//                   onClick={() => setIsEditing(!isEditing)}
//                   block
//                 >
//                   {isEditing ? "Cancel" : "Edit Profile"}
//                 </Button>
//               </Col>
//             </Row>
//           </Card>
//         </Col>

//         <Col xs={24}>
//           <Card title="Profile Information">
//             {isEditing ? (
//               <Form
//                 form={form}
//                 layout="vertical"
//                 onFinish={handleSubmit}
//                 initialValues={{
//                   username:
//                     currentUser?.displayName ||
//                     currentUser?.username ||
//                     currentUser?.email?.split("@")[0] ||
//                     "Guest User",
//                   email: currentUser?.email,
//                   phone: currentUser?.phone || "",
//                   bio: currentUser?.bio || "",
//                   address: currentUser?.address || "",
//                   city: currentUser?.city || "",
//                   state: currentUser?.state || "",
//                   zipCode: currentUser?.zipCode || "",
//                 }}
//               >
//                 <Row gutter={[16, 16]}>
//                   <Col xs={24} md={12}>
//                     <Form.Item label="Avatar">
//                       <Upload {...uploadProps}>
//                         {fileList.length >= 1 ? null : uploadButton}
//                       </Upload>
//                       <Modal
//                         open={previewOpen}
//                         title={previewTitle || "Profile Picture Preview"}
//                         footer={null}
//                         onCancel={handleCancel}
//                       >
//                         <img
//                           alt="avatar"
//                           style={{ width: "100%" }}
//                           src={previewImage || previewUrl}
//                         />
//                       </Modal>
//                       <Text
//                         type="secondary"
//                         style={{ fontSize: 12, display: "block" }}
//                       >
//                         JPG, PNG, or GIF (max. 2MB)
//                       </Text>
//                     </Form.Item>
//                   </Col>
//                   <Col xs={24} md={12}>
//                     <Row gutter={[16, 16]}>
//                       <Col xs={24} sm={12}>
//                         <Form.Item
//                           label="Username"
//                           name="username"
//                           rules={[
//                             {
//                               required: true,
//                               message: "Please enter your username",
//                             },
//                           ]}
//                         >
//                           <Input />
//                         </Form.Item>
//                       </Col>
//                       <Col xs={24} sm={12}>
//                         <Form.Item
//                           label="Email"
//                           name="email"
//                           rules={[
//                             {
//                               required: true,
//                               type: "email",
//                               message: "Please enter a valid email",
//                             },
//                           ]}
//                         >
//                           <Input disabled />
//                         </Form.Item>
//                       </Col>
//                       <Col xs={24} sm={12}>
//                         <Form.Item label="Phone" name="phone">
//                           <Input />
//                         </Form.Item>
//                       </Col>
//                       <Col xs={24} sm={12}>
//                         <Form.Item label="Address" name="address">
//                           <Input />
//                         </Form.Item>
//                       </Col>
//                       <Col xs={24} sm={12}>
//                         <Form.Item label="City" name="city">
//                           <Input />
//                         </Form.Item>
//                       </Col>
//                       <Col xs={24} sm={12}>
//                         <Form.Item label="State" name="state">
//                           <Input />
//                         </Form.Item>
//                       </Col>
//                       <Col xs={24} sm={12}>
//                         <Form.Item label="Zip Code" name="zipCode">
//                           <Input />
//                         </Form.Item>
//                       </Col>
//                       <Col xs={24}>
//                         <Form.Item label="Bio" name="bio">
//                           <Input.TextArea rows={3} />
//                         </Form.Item>
//                       </Col>
//                     </Row>
//                   </Col>
//                 </Row>

//                 {error && (
//                   <Alert
//                     message={error}
//                     type="error"
//                     showIcon
//                     style={{ marginBottom: 16 }}
//                   />
//                 )}

//                 <Form.Item>
//                   <Button
//                     type="primary"
//                     htmlType="submit"
//                     loading={isLoading}
//                     size="large"
//                   >
//                     {isLoading ? "Saving..." : "Save Changes"}
//                   </Button>
//                 </Form.Item>
//               </Form>
//             ) : (
//               <Descriptions column={{ xs: 1, sm: 2 }} bordered>
//                 <Descriptions.Item label="Username">
//                   {currentUser?.displayName ||
//                     currentUser?.username ||
//                     currentUser?.email?.split("@")[0] ||
//                     "Guest User"}
//                 </Descriptions.Item>
//                 <Descriptions.Item label="Email">
//                   {currentUser?.email || "Not provided"}
//                 </Descriptions.Item>
//                 <Descriptions.Item label="Phone">
//                   {currentUser?.phone || "Not provided"}
//                 </Descriptions.Item>
//                 <Descriptions.Item label="Address">
//                   {currentUser?.address || "Not provided"}
//                 </Descriptions.Item>
//                 <Descriptions.Item label="City">
//                   {currentUser?.city || "Not provided"}
//                 </Descriptions.Item>
//                 <Descriptions.Item label="State">
//                   {currentUser?.state || "Not provided"}
//                 </Descriptions.Item>
//                 <Descriptions.Item label="Zip Code">
//                   {currentUser?.zipCode || "Not provided"}
//                 </Descriptions.Item>
//                 <Descriptions.Item label="Bio">
//                   {currentUser?.bio || "Not provided"}
//                 </Descriptions.Item>
//               </Descriptions>
//             )}
//           </Card>
//         </Col>

//         <Col xs={24}>
//           <Card title="Recent Activity">
//             <Timeline>
//               <Timeline.Item
//                 dot={<EnvironmentOutlined style={{ fontSize: 16 }} />}
//                 color="blue"
//               >
//                 <Text strong>Viewed Property</Text>
//                 <br />
//                 <Text type="secondary">3 days ago</Text>
//               </Timeline.Item>
//               <Timeline.Item
//                 dot={<HeartOutlined style={{ fontSize: 16 }} />}
//                 color="green"
//               >
//                 <Text strong>Saved Property</Text>
//                 <br />
//                 <Text type="secondary">1 week ago</Text>
//               </Timeline.Item>
//               <Timeline.Item
//                 dot={<HomeOutlined style={{ fontSize: 16 }} />}
//                 color="orange"
//               >
//                 <Text strong>Listed Property</Text>
//                 <br />
//                 <Text type="secondary">2 weeks ago</Text>
//               </Timeline.Item>
//             </Timeline>
//           </Card>
//         </Col>

//         <Modal
//           open={previewOpen}
//           title={previewTitle || "Profile Picture Preview"}
//           footer={null}
//           onCancel={handleCancel}
//         >
//           <img
//             alt="avatar"
//             style={{ width: "100%" }}
//             src={previewImage || previewUrl}
//           />
//         </Modal>
//       </Row>
//     </div>
//   );
// };

// export default UserProfile;
import React from "react";
import { useState, useContext, useEffect } from "react";
import { toast } from "react-hot-toast";
import { AuthContext } from "../../../context/AuthContext";
import {
  Card,
  Form,
  Input,
  Button,
  Upload,
  Modal,
  Descriptions,
  Timeline,
  Typography,
  Row,
  Col,
  Avatar,
  Alert,
} from "antd";
import {
  UserOutlined,
  HeartOutlined,
  PlusOutlined,
  EditOutlined,
} from "@ant-design/icons";
import { apiRequest } from "../../../lib/apiRequest";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

// Extend dayjs with relativeTime plugin
dayjs.extend(relativeTime);

const { Title, Text } = Typography;

const getPreviewImage = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });

const UserProfile = () => {
  const { currentUser, updateUser } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [avatar, setAvatar] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(currentUser?.avatar || "");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [previewTitle, setPreviewTitle] = useState("");
  const [fileList, setFileList] = useState([]);
  const [form] = Form.useForm();
  const [userProperties, setUserProperties] = useState([]);
  const [loadingProperties, setLoadingProperties] = useState(false);
  const [recentActivity, setRecentActivity] = useState([]);
  const [loadingActivity, setLoadingActivity] = useState(false);

  // Initialize fileList with current avatar
  useEffect(() => {
    if (currentUser?.avatar) {
      setPreviewUrl(currentUser.avatar);
      setFileList([
        {
          uid: "-1",
          name: "avatar.png",
          status: "done",
          url: currentUser.avatar,
        },
      ]);
    }
  }, [currentUser?.avatar]);

  // Handle preview URL for uploaded image
  useEffect(() => {
    if (avatar) {
      getPreviewImage(avatar).then((url) => {
        setPreviewUrl(url);
        console.log("Preview URL created:", url);
      });
    }
  }, [avatar]);

  // Fetch user properties
  useEffect(() => {
    const fetchUserProperties = async () => {
      if (!currentUser?.id) return;
      setLoadingProperties(true);
      try {
        const res = await apiRequest.get(
          `/posts/user?userId=${encodeURIComponent(currentUser.id)}`
        );
        setUserProperties(res.data.data || []);
      } catch (err) {
        setUserProperties([]);
        console.error("Error fetching properties:", err);
      } finally {
        setLoadingProperties(false);
      }
    };
    fetchUserProperties();
  }, [currentUser?.id]);

  // Fetch recent activity
  useEffect(() => {
    const fetchRecentActivity = async () => {
      if (!currentUser?.id) return;
      setLoadingActivity(true);
      try {
        const res = await apiRequest.get(`/user/recent-activity`);
        if (res.data.success) {
          setRecentActivity(res.data.data.bookmarks || []);
        } else {
          setRecentActivity([]);
          toast.error(res.data.message || "Failed to fetch recent activity");
        }
      } catch (err) {
        setRecentActivity([]);
        console.error("Error fetching recent activity:", err);
        toast.error("Failed to fetch recent activity");
      } finally {
        setLoadingActivity(false);
      }
    };
    fetchRecentActivity();
  }, [currentUser?.id]);

  // Handle file upload
  const handleFileChange = ({ fileList: newFileList }) => {
    setFileList(newFileList);
    setError("");

    if (newFileList.length > 0 && newFileList[0].originFileObj) {
      const fileObj = newFileList[0].originFileObj;
      const validTypes = ["image/jpeg", "image/png", "image/gif"];
      const maxSize = 2 * 1024 * 1024; // 2MB

      if (!validTypes.includes(fileObj.type)) {
        setError("Please upload a JPG, PNG, or GIF file.");
        setAvatar(null);
        setPreviewUrl(currentUser?.avatar || "");
        setFileList([]);
        return;
      }
      if (fileObj.size > maxSize) {
        setError("File size must be less than 2MB.");
        setAvatar(null);
        setPreviewUrl(currentUser?.avatar || "");
        setFileList([]);
        return;
      }
      setAvatar(fileObj);
      console.log("Selected file:", fileObj.name, fileObj.type, fileObj.size);
    } else {
      setAvatar(null);
      setPreviewUrl(currentUser?.avatar || "");
    }
  };

  // Handle image preview
  const handlePreview = async (file) => {
    if (!file.url && !file.preview) {
      file.preview = await getPreviewImage(file.originFileObj);
    }
    setPreviewImage(file.url || file.preview);
    setPreviewOpen(true);
    setPreviewTitle(
      file.name ||
        file.url?.substring(file.url.lastIndexOf("/") + 1) ||
        "Preview"
    );
    console.log("Opening preview modal with URL:", file.url || file.preview);
  };

  const handleCancel = () => setPreviewOpen(false);

  // Handle form submission
  const handleSubmit = async (values) => {
    setIsLoading(true);
    setError("");

    try {
      if (!currentUser?.id) {
        setError("User information not found. Please try logging in again.");
        return;
      }

      const formDataToSend = new FormData();
      formDataToSend.append("email", values.email);
      formDataToSend.append("username", values.username);
      formDataToSend.append("phone", values.phone || "");
      formDataToSend.append("bio", values.bio || "");
      formDataToSend.append("address", values.address || "");
      formDataToSend.append("city", values.city || "");
      formDataToSend.append("state", values.state || "");
      formDataToSend.append("zipCode", values.zipCode || "");
      if (avatar) {
        formDataToSend.append("avatar", avatar);
        console.log("Appending avatar to FormData:", avatar.name);
      }

      // Debug FormData contents
      const formDataEntries = {};
      for (const [key, value] of formDataToSend.entries()) {
        formDataEntries[key] = value instanceof File ? value.name : value;
      }
      console.log("FormData payload:", formDataEntries);

      const res = await apiRequest.put(
        `/authentication/update-profile`,
        formDataToSend,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      if (res.data.success) {
        const updatedUserData = {
          ...currentUser,
          ...res.data.data,
          username: values.username,
          email: values.email,
          phone: values.phone,
          bio: values.bio,
          address: values.address,
          city: values.city,
          state: values.state,
          zipCode: values.zipCode,
          avatar: avatar ? URL.createObjectURL(avatar) : currentUser.avatar,
        };
        updateUser(updatedUserData);
        localStorage.setItem("user", JSON.stringify(updatedUserData));
        setIsEditing(false);
        toast.success("Profile updated!");
      } else {
        setError(res.data.message || "Failed to update profile");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile");
      console.error("Profile update error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const uploadProps = {
    listType: "picture",
    fileList,
    onPreview: handlePreview,
    onChange: handleFileChange,
    beforeUpload: () => false,
    maxCount: 1,
    showUploadList: true,
  };

  const uploadButton = (
    <Button className="flex flex-row items-center justify-center">
      <PlusOutlined />
      <div>Upload</div>
    </Button>
  );

  return (
    <div style={{ padding: "24px", minHeight: "100vh", background: "#f0f2f5" }}>
      <Row gutter={[16, 16]}>
        <Col xs={24}>
          <Card>
            <Row gutter={[16, 16]} align="middle">
              <Col xs={24} sm={6} md={4}>
                <Avatar
                  size={64}
                  src={previewUrl}
                  icon={<UserOutlined />}
                  onClick={() => previewUrl && setPreviewOpen(true)}
                  style={{ cursor: previewUrl ? "pointer" : "default" }}
                />
              </Col>
              <Col xs={24} sm={12} md={16}>
                <Title level={3} style={{ margin: 0 }}>
                  {currentUser?.displayName ||
                    currentUser?.username ||
                    currentUser?.email?.split("@")[0] ||
                    "Guest User"}
                </Title>
                <Text type="secondary">{currentUser?.email}</Text>
              </Col>
              <Col xs={24} sm={6} md={4}>
                <Button
                  type="primary"
                  icon={<EditOutlined />}
                  onClick={() => setIsEditing(!isEditing)}
                  block
                >
                  {isEditing ? "Cancel" : "Edit Profile"}
                </Button>
              </Col>
            </Row>
          </Card>
        </Col>

        <Col xs={24}>
          <Card title="Profile Information">
            {isEditing ? (
              <Form
                form={form}
                layout="vertical"
                onFinish={handleSubmit}
                initialValues={{
                  username:
                    currentUser?.displayName ||
                    currentUser?.username ||
                    currentUser?.email?.split("@")[0] ||
                    "Guest User",
                  email: currentUser?.email,
                  phone: currentUser?.phone || "",
                  bio: currentUser?.bio || "",
                  address: currentUser?.address || "",
                  city: currentUser?.city || "",
                  state: currentUser?.state || "",
                  zipCode: currentUser?.zipCode || "",
                }}
              >
                <Row gutter={[16, 16]}>
                  <Col xs={24} md={12}>
                    <Form.Item label="Avatar">
                      <Upload {...uploadProps}>
                        {fileList.length >= 1 ? null : uploadButton}
                      </Upload>
                      <Modal
                        open={previewOpen}
                        title={previewTitle || "Profile Picture Preview"}
                        footer={null}
                        onCancel={handleCancel}
                      >
                        <img
                          alt="avatar"
                          style={{ width: "100%" }}
                          src={previewImage || previewUrl}
                        />
                      </Modal>
                      <Text
                        type="secondary"
                        style={{ fontSize: 12, display: "block" }}
                      >
                        JPG, PNG, or GIF (max. 2MB)
                      </Text>
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Row gutter={[16, 16]}>
                      <Col xs={24} sm={12}>
                        <Form.Item
                          label="Username"
                          name="username"
                          rules={[
                            {
                              required: true,
                              message: "Please enter your username",
                            },
                          ]}
                        >
                          <Input />
                        </Form.Item>
                      </Col>
                      <Col xs={24} sm={12}>
                        <Form.Item
                          label="Email"
                          name="email"
                          rules={[
                            {
                              required: true,
                              type: "email",
                              message: "Please enter a valid email",
                            },
                          ]}
                        >
                          <Input disabled />
                        </Form.Item>
                      </Col>
                      <Col xs={24} sm={12}>
                        <Form.Item label="Phone" name="phone">
                          <Input />
                        </Form.Item>
                      </Col>
                      <Col xs={24} sm={12}>
                        <Form.Item label="Address" name="address">
                          <Input />
                        </Form.Item>
                      </Col>
                      <Col xs={24} sm={12}>
                        <Form.Item label="City" name="city">
                          <Input />
                        </Form.Item>
                      </Col>
                      <Col xs={24} sm={12}>
                        <Form.Item label="State" name="state">
                          <Input />
                        </Form.Item>
                      </Col>
                      <Col xs={24} sm={12}>
                        <Form.Item label="Zip Code" name="zipCode">
                          <Input />
                        </Form.Item>
                      </Col>
                      <Col xs={24}>
                        <Form.Item label="Bio" name="bio">
                          <Input.TextArea rows={3} />
                        </Form.Item>
                      </Col>
                    </Row>
                  </Col>
                </Row>

                {error && (
                  <Alert
                    message={error}
                    type="error"
                    showIcon
                    style={{ marginBottom: 16 }}
                  />
                )}

                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={isLoading}
                    size="large"
                  >
                    {isLoading ? "Saving..." : "Save Changes"}
                  </Button>
                </Form.Item>
              </Form>
            ) : (
              <Descriptions column={{ xs: 1, sm: 2 }} bordered>
                <Descriptions.Item label="Username">
                  {currentUser?.displayName ||
                    currentUser?.username ||
                    currentUser?.email?.split("@")[0] ||
                    "Guest User"}
                </Descriptions.Item>
                <Descriptions.Item label="Email">
                  {currentUser?.email || "Not provided"}
                </Descriptions.Item>
                <Descriptions.Item label="Phone">
                  {currentUser?.phone || "Not provided"}
                </Descriptions.Item>
                <Descriptions.Item label="Address">
                  {currentUser?.address || "Not provided"}
                </Descriptions.Item>
                <Descriptions.Item label="City">
                  {currentUser?.city || "Not provided"}
                </Descriptions.Item>
                <Descriptions.Item label="State">
                  {currentUser?.state || "Not provided"}
                </Descriptions.Item>
                <Descriptions.Item label="Zip Code">
                  {currentUser?.zipCode || "Not provided"}
                </Descriptions.Item>
                <Descriptions.Item label="Bio">
                  {currentUser?.bio || "Not provided"}
                </Descriptions.Item>
              </Descriptions>
            )}
          </Card>
        </Col>

        <Col xs={24}>
          <Card title="Recent Activity">
            {loadingActivity ? (
              <Text type="secondary">Loading recent activity...</Text>
            ) : recentActivity.length === 0 ? (
              <Text type="secondary">No recent activity found.</Text>
            ) : (
              <Timeline>
                {recentActivity.map((activity) => (
                  <Timeline.Item
                    key={activity.id}
                    dot={<HeartOutlined style={{ fontSize: 16 }} />}
                    color="green"
                  >
                    <Text strong>Bookmarked "{activity.property.title}"</Text>
                    <br />
                    <Text type="secondary">
                      {dayjs(activity.createdAt).fromNow()}
                    </Text>
                  </Timeline.Item>
                ))}
              </Timeline>
            )}
          </Card>
        </Col>

        <Modal
          open={previewOpen}
          title={previewTitle || "Profile Picture Preview"}
          footer={null}
          onCancel={handleCancel}
        >
          <img
            alt="avatar"
            style={{ width: "100%" }}
            src={previewImage || previewUrl}
          />
        </Modal>
      </Row>
    </div>
  );
};

export default UserProfile;
