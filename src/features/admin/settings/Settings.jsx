// // import React, { useState, useEffect, useContext } from "react";
// // import {
// //   User,
// //   Settings2,
// //   Bell,
// //   Lock,
// //   Globe,
// //   CreditCard,
// //   Image,
// //   Mail,
// // } from "lucide-react";
// // import { AuthContext } from "../../../context/AuthContext";
// // import { toast } from "react-hot-toast";
// // import { apiRequest } from "../../../lib/apiRequest";
// // import {
// //   Form,
// //   Input,
// //   Button,
// //   Upload,
// //   Select,
// //   Checkbox,
// //   Card,
// //   Tabs,
// //   Row,
// //   Col,
// //   Space,
// //   Typography,
// //   Skeleton,
// // } from "antd";
// // import { UploadOutlined } from "@ant-design/icons";

// // const { Title, Text } = Typography;
// // const { TabPane } = Tabs;
// // const { Option } = Select;

// // const Settings = () => {
// //   const { currentUser, updateUser } = useContext(AuthContext);
// //   const [activeTab, setActiveTab] = useState("profile");
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [isProfileLoading, setIsProfileLoading] = useState(true);
// //   const [isEmailConfigLoading, setIsEmailConfigLoading] = useState(true);
// //   const [selectedFile, setSelectedFile] = useState(null);
// //   const [previewUrl, setPreviewUrl] = useState("");
// //   const [profileForm] = Form.useForm();
// //   const [passwordForm] = Form.useForm();
// //   const [billingForm] = Form.useForm();
// //   const [notificationForm] = Form.useForm();
// //   const [emailConfigForm] = Form.useForm();
// //   console.log(currentUser);
// //   const tabs = [
// //     { id: "profile", name: "Profile", icon: User },
// //     { id: "account", name: "Account", icon: Settings2 },
// //     { id: "notifications", name: "Notifications", icon: Bell },
// //     { id: "security", name: "Security", icon: Lock },
// //     { id: "preferences", name: "Preferences", icon: Globe },
// //     { id: "stripe", name: "Stripe Config", icon: CreditCard },
// //     { id: "email", name: "Email Config", icon: Mail },
// //   ];

// //   const [profileData, setProfileData] = useState({
// //     username: "",
// //     email: "",
// //     phone: "",
// //     role: "",
// //     department: "",
// //     bio: "",
// //     avatar: "",
// //   });

// //   useEffect(() => {
// //     const fetchProfileData = async () => {
// //       try {
// //         setIsProfileLoading(true);
// //         if (currentUser) {
// //           const response = await apiRequest.get(
// //             `/authentication/user-profile/${currentUser.email}`
// //           );
// //           if (response?.data?.success) {
// //             const userData = response.data.payload || {
// //               username: currentUser?.username || "",
// //               email: currentUser?.email || "",
// //               phone: currentUser?.phone || "",
// //               role: currentUser?.role || "User",
// //               department: currentUser?.department || "",
// //               bio: currentUser?.bio || "",
// //               avatar: currentUser?.avatar || "",
// //             };
// //             setProfileData(userData);
// //             setPreviewUrl(userData.avatar || "");
// //             profileForm.setFieldsValue(userData);
// //           }
// //         }
// //       } catch (error) {
// //         toast.error("Failed to load profile data");
// //       } finally {
// //         setIsProfileLoading(false);
// //       }
// //     };

// //     fetchProfileData();
// //   }, [currentUser, profileForm]);

// //   useEffect(() => {
// //     const fetchEmailConfig = async () => {
// //       try {
// //         setIsEmailConfigLoading(true);
// //         const response = await apiRequest.get("/email-configuration");
// //         if (response?.data?.success) {
// //           const emailConfig = response.data.payload[0];
// //           emailConfigForm.setFieldsValue({
// //             emailMailer: emailConfig.emailMailer,
// //             emailHost: emailConfig.emailHost,
// //             emailPort: emailConfig.emailPort,
// //             emailUserName: emailConfig.emailUserName,
// //             emailPassword: "", // Password not set for security
// //             emailEncryption: emailConfig.emailEncryption,
// //             emailFromName: emailConfig.emailFromName,
// //             emailAddress: emailConfig.emailAddress,
// //           });
// //         }
// //       } catch (error) {
// //         toast.error("Failed to load email configuration");
// //       } finally {
// //         setIsEmailConfigLoading(false);
// //       }
// //     };

// //     if (activeTab === "email") {
// //       fetchEmailConfig();
// //     }
// //   }, [activeTab, emailConfigForm]);

// //   const handleFileChange = (info) => {
// //     const file = info.file.originFileObj;
// //     if (file) {
// //       setSelectedFile(file);
// //       setPreviewUrl(URL.createObjectURL(file));
// //     }
// //   };

// //   const handleProfileUpdate = async (values) => {
// //     setIsLoading(true);
// //     try {
// //       const formDataToSend = new FormData();
// //       formDataToSend.append("email", values.email);
// //       formDataToSend.append("username", values.username);
// //       formDataToSend.append("phone", values.phone);
// //       formDataToSend.append("bio", values.bio);
// //       if (selectedFile) {
// //         formDataToSend.append("avatar", selectedFile);
// //       }

// //       const res = await apiRequest.put(
// //         "/authentication/update-profile",
// //         formDataToSend,
// //         {
// //           headers: { "Content-Type": "multipart/form-data" },
// //         }
// //       );

// //       updateUser(res.data);
// //       toast.success("Profile updated successfully");
// //     } catch (error) {
// //       toast.error(error.response?.data?.message || "Failed to update profile");
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   const handlePasswordUpdate = async (values) => {
// //     setIsLoading(true);
// //     try {
// //       const { currentPassword, newPassword, confirmPassword } = values;
// //       if (newPassword !== confirmPassword) {
// //         throw new Error("New passwords do not match");
// //       }

// //       await apiRequest.put("/authentication/change-password", {
// //         currentPassword,
// //         newPassword,
// //       });
// //       toast.success("Password updated successfully");
// //       passwordForm.resetFields();
// //     } catch (error) {
// //       toast.error(error.response?.data?.message || "Failed to update password");
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   const handleBillingUpdate = async (values) => {
// //     setIsLoading(true);
// //     try {
// //       const billingData = {
// //         cardNumber: values.cardNumber,
// //         expiryDate: values.expiryDate,
// //         cvc: values.cvc,
// //         billingAddress: values.billingAddress,
// //         cardHolderName: values.cardHolderName,
// //         country: values.country,
// //       };

// //       await updateUser({ billing: billingData });
// //       toast.success("Billing information updated successfully");
// //       billingForm.resetFields();
// //     } catch (error) {
// //       toast.error(error.message || "Failed to update billing information");
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   const handleNotificationUpdate = async (values) => {
// //     setIsLoading(true);
// //     try {
// //       const notificationData = {
// //         emailNotifications: values.emailNotifications || false,
// //         pushNotifications: values.pushNotifications || false,
// //         marketingEmails: values.marketingEmails || false,
// //         emailFrequency: values.emailFrequency || "daily",
// //       };

// //       await updateUser({ notifications: notificationData });
// //       toast.success("Notification preferences updated successfully");
// //     } catch (error) {
// //       toast.error(error.message || "Failed to update notification preferences");
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   const handleEmailConfigUpdate = async (values) => {
// //     setIsLoading(true);
// //     try {
// //       const emailConfigData = {
// //         emailMailer: values.emailMailer,
// //         emailHost: values.emailHost,
// //         emailPort: values.emailPort,
// //         emailUserName: values.emailUserName,
// //         emailPassword: values.emailPassword,
// //         emailEncryption: values.emailEncryption,
// //         emailFromName: values.emailFromName,
// //         emailAddress: values.emailAddress,
// //       };

// //       await apiRequest.put("/email-configuration", emailConfigData);
// //       toast.success("Email configuration updated successfully");
// //       emailConfigForm.resetFields(["emailPassword"]);
// //     } catch (error) {
// //       toast.error(
// //         error.response?.data?.message || "Failed to update email configuration"
// //       );
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   return (
// //     <div style={{ padding: "24px" }}>
// //       <Title level={2}>Settings</Title>

// //       <Tabs
// //         activeKey={activeTab}
// //         onChange={setActiveTab}
// //         tabBarStyle={{
// //           borderBottom: "2px solid #e8e8e8",
// //           marginBottom: "24px",
// //         }}
// //       >
// //         {tabs.map((tab) => (
// //           <TabPane
// //             key={tab.id}
// //             tab={
// //               <Space>
// //                 <tab.icon size={20} />
// //                 {tab.name}
// //               </Space>
// //             }
// //           />
// //         ))}
// //       </Tabs>

// //       {activeTab === "profile" && (
// //         <Card>
// //           <Title level={4}>Profile Information</Title>
// //           {isProfileLoading ? (
// //             <Skeleton active paragraph={{ rows: 6 }} />
// //           ) : (
// //             <Form
// //               form={profileForm}
// //               layout="vertical"
// //               onFinish={handleProfileUpdate}
// //             >
// //               <Row gutter={16} align="middle">
// //                 <Col span={24}>
// //                   <Space>
// //                     {previewUrl ? (
// //                       <img
// //                         src={previewUrl}
// //                         alt="Avatar"
// //                         style={{
// //                           width: 64,
// //                           height: 64,
// //                           borderRadius: "50%",
// //                           objectFit: "cover",
// //                         }}
// //                       />
// //                     ) : (
// //                       <User size={64} color="#d1d5db" />
// //                     )}
// //                     <div>
// //                       <Upload
// //                         accept="image/*"
// //                         showUploadList={false}
// //                         beforeUpload={() => false}
// //                         onChange={handleFileChange}
// //                       >
// //                         <Button icon={<UploadOutlined />}>Change Photo</Button>
// //                       </Upload>
// //                       <Text
// //                         type="secondary"
// //                         style={{ fontSize: 12, marginTop: 8, display: "block" }}
// //                       >
// //                         JPG, PNG or GIF (max. 2MB)
// //                       </Text>
// //                     </div>
// //                   </Space>
// //                 </Col>
// //               </Row>
// //               <Row gutter={16} style={{ marginTop: 24 }}>
// //                 <Col span={12}>
// //                   <Form.Item label="Username" name="username">
// //                     <Input
// //                       disabled
// //                       value={
// //                         currentUser?.displayName ||
// //                         currentUser?.username ||
// //                         currentUser?.email?.split("@")[0] ||
// //                         "Guest User"
// //                       }
// //                     />
// //                   </Form.Item>
// //                 </Col>
// //                 <Col span={12}>
// //                   <Form.Item label="Email" name="email">
// //                     <Input disabled />
// //                   </Form.Item>
// //                 </Col>
// //                 <Col span={12}>
// //                   <Form.Item label="Phone" name="phone">
// //                     <Input />
// //                   </Form.Item>
// //                 </Col>
// //                 <Col span={12}>
// //                   <Form.Item label="Role" name="role">
// //                     <Input disabled />
// //                   </Form.Item>
// //                 </Col>
// //                 <Col span={24}>
// //                   <Form.Item label="Bio" name="bio">
// //                     <Input.TextArea rows={3} />
// //                   </Form.Item>
// //                 </Col>
// //               </Row>
// //               <Form.Item>
// //                 <Button type="primary" htmlType="submit" loading={isLoading}>
// //                   {isLoading ? "Saving..." : "Save Changes"}
// //                 </Button>
// //               </Form.Item>
// //             </Form>
// //           )}
// //         </Card>
// //       )}

// //       {activeTab === "account" && (
// //         <Card>
// //           <Title level={4}>Account Settings</Title>
// //           <Form layout="vertical">
// //             <Form.Item label="Language">
// //               <Select defaultValue="English">
// //                 <Option value="English">English</Option>
// //                 <Option value="Spanish">Spanish</Option>
// //                 <Option value="French">French</Option>
// //                 <Option value="Italian">Italian</Option>
// //                 <Option value="German">German</Option>
// //               </Select>
// //             </Form.Item>
// //             <Form.Item label="Timezone">
// //               <Select defaultValue="UTC">
// //                 <Option value="UTC">UTC</Option>
// //                 <Option value="EST">EST</Option>
// //                 <Option value="PST">PST</Option>
// //               </Select>
// //             </Form.Item>
// //             <Form.Item label="Date Format">
// //               <Select defaultValue="MM/DD/YYYY">
// //                 <Option value="MM/DD/YYYY">MM/DD/YYYY</Option>
// //                 <Option value="DD/MM/YYYY">DD/MM/YYYY</Option>
// //                 <Option value="YYYY-MM-DD">YYYY-MM-DD</Option>
// //               </Select>
// //             </Form.Item>
// //           </Form>
// //         </Card>
// //       )}

// //       {activeTab === "notifications" && (
// //         <Card>
// //           <Title level={4}>Notification Preferences</Title>
// //           <Form
// //             form={notificationForm}
// //             layout="vertical"
// //             onFinish={handleNotificationUpdate}
// //           >
// //             <Form.Item name="emailNotifications" valuePropName="checked">
// //               <Checkbox>
// //                 <Space direction="vertical">
// //                   <Text strong>Email Notifications</Text>
// //                   <Text type="secondary">
// //                     Receive email notifications for important updates
// //                   </Text>
// //                 </Space>
// //               </Checkbox>
// //             </Form.Item>
// //             <Form.Item name="pushNotifications" valuePropName="checked">
// //               <Checkbox>
// //                 <Space direction="vertical">
// //                   <Text strong>Push Notifications</Text>
// //                   <Text type="secondary">
// //                     Receive push notifications for real-time updates
// //                   </Text>
// //                 </Space>
// //               </Checkbox>
// //             </Form.Item>
// //             <Form.Item name="marketingEmails" valuePropName="checked">
// //               <Checkbox>
// //                 <Space direction="vertical">
// //                   <Text strong>Marketing Emails</Text>
// //                   <Text type="secondary">
// //                     Receive marketing and promotional emails
// //                   </Text>
// //                 </Space>
// //               </Checkbox>
// //             </Form.Item>
// //             <Form.Item label="Email Frequency" name="emailFrequency">
// //               <Select defaultValue="daily">
// //                 <Option value="instant">Instant</Option>
// //                 <Option value="daily">Daily Digest</Option>
// //                 <Option value="weekly">Weekly Summary</Option>
// //               </Select>
// //             </Form.Item>
// //             <Form.Item>
// //               <Button type="primary" htmlType="submit" loading={isLoading}>
// //                 {isLoading ? "Updating..." : "Update Preferences"}
// //               </Button>
// //             </Form.Item>
// //           </Form>
// //         </Card>
// //       )}

// //       {activeTab === "security" && (
// //         <Card>
// //           <Title level={4}>Security Settings</Title>
// //           <Form
// //             form={passwordForm}
// //             layout="vertical"
// //             onFinish={handlePasswordUpdate}
// //           >
// //             <Form.Item
// //               label="Current Password"
// //               name="currentPassword"
// //               rules={[{ required: true }]}
// //             >
// //               <Input.Password />
// //             </Form.Item>
// //             <Form.Item
// //               label="New Password"
// //               name="newPassword"
// //               rules={[{ required: true, min: 8 }]}
// //             >
// //               <Input.Password />
// //             </Form.Item>
// //             <Form.Item
// //               label="Confirm New Password"
// //               name="confirmPassword"
// //               rules={[{ required: true, min: 8 }]}
// //             >
// //               <Input.Password />
// //             </Form.Item>
// //             <Form.Item name="twoFactor" valuePropName="checked">
// //               <Checkbox>
// //                 <Space direction="vertical">
// //                   <Text strong>Two-Factor Authentication</Text>
// //                   <Text type="secondary">
// //                     Add an extra layer of security to your account
// //                   </Text>
// //                 </Space>
// //               </Checkbox>
// //             </Form.Item>
// //             <Form.Item>
// //               <Button type="primary" htmlType="submit" loading={isLoading}>
// //                 {isLoading ? "Updating..." : "Update Password"}
// //               </Button>
// //             </Form.Item>
// //           </Form>
// //         </Card>
// //       )}

// //       {activeTab === "preferences" && (
// //         <Card>
// //           <Title level={4}>Preferences</Title>
// //           <Form layout="vertical">
// //             <Form.Item label="Theme">
// //               <Select defaultValue="Light">
// //                 <Option value="Light">Light</Option>
// //                 <Option value="Dark">Dark</Option>
// //                 <Option value="System">System</Option>
// //               </Select>
// //             </Form.Item>
// //             <Form.Item label="Font Size">
// //               <Select defaultValue="Medium">
// //                 <Option value="Small">Small</Option>
// //                 <Option value="Medium">Medium</Option>
// //                 <Option value="Large">Large</Option>
// //               </Select>
// //             </Form.Item>
// //             <Form.Item name="compactView" valuePropName="checked">
// //               <Checkbox>
// //                 <Space direction="vertical">
// //                   <Text strong>Compact View</Text>
// //                   <Text type="secondary">
// //                     Use a more compact layout for better space utilization
// //                   </Text>
// //                 </Space>
// //               </Checkbox>
// //             </Form.Item>
// //           </Form>
// //         </Card>
// //       )}

// //       {activeTab === "stripe" && (
// //         <Card>
// //           <Title level={4}>Stripe Configuration</Title>
// //           <Form
// //             form={billingForm}
// //             layout="vertical"
// //             onFinish={handleBillingUpdate}
// //           >
// //             <Form.Item
// //               label="Card Holder Name"
// //               name="cardHolderName"
// //               rules={[{ required: true }]}
// //             >
// //               <Input />
// //             </Form.Item>
// //             <Form.Item
// //               label="Card Number"
// //               name="cardNumber"
// //               rules={[{ required: true }]}
// //             >
// //               <Input placeholder="**** **** **** ****" />
// //             </Form.Item>
// //             <Row gutter={16}>
// //               <Col span={12}>
// //                 <Form.Item
// //                   label="Expiry Date"
// //                   name="expiryDate"
// //                   rules={[{ required: true }]}
// //                 >
// //                   <Input placeholder="MM/YY" />
// //                 </Form.Item>
// //               </Col>
// //               <Col span={12}>
// //                 <Form.Item label="CVC" name="cvc" rules={[{ required: true }]}>
// //                   <Input placeholder="***" />
// //                 </Form.Item>
// //               </Col>
// //             </Row>
// //             <Form.Item
// //               label="Billing Address"
// //               name="billingAddress"
// //               rules={[{ required: true }]}
// //             >
// //               <Input.TextArea rows={3} />
// //             </Form.Item>
// //             <Form.Item
// //               label="Country"
// //               name="country"
// //               rules={[{ required: true }]}
// //             >
// //               <Select placeholder="Select country">
// //                 <Option value="USA">United States</Option>
// //                 <Option value="UK">United Kingdom</Option>
// //                 <Option value="Canada">Canada</Option>
// //                 <Option value="Australia">Australia</Option>
// //               </Select>
// //             </Form.Item>
// //             <Form.Item>
// //               <Button type="primary" htmlType="submit" loading={isLoading}>
// //                 {isLoading ? "Updating..." : "Update Payment Method"}
// //               </Button>
// //             </Form.Item>
// //           </Form>
// //         </Card>
// //       )}

// //       {activeTab === "email" && (
// //         <Card>
// //           <Title level={4}>Email Configuration</Title>
// //           {isEmailConfigLoading ? (
// //             <Skeleton active paragraph={{ rows: 6 }} />
// //           ) : (
// //             <Form
// //               form={emailConfigForm}
// //               layout="vertical"
// //               onFinish={handleEmailConfigUpdate}
// //             >
// //               <Form.Item
// //                 label="Email Mailer"
// //                 name="emailMailer"
// //                 rules={[
// //                   { required: true, message: "Please enter email mailer" },
// //                 ]}
// //               >
// //                 <Select placeholder="Select mailer">
// //                   <Option value="smtp">SMTP</Option>
// //                   <Option value="sendmail">Sendmail</Option>
// //                   <Option value="mailgun">Mailgun</Option>
// //                 </Select>
// //               </Form.Item>
// //               <Form.Item
// //                 label="SMTP Host"
// //                 name="emailHost"
// //                 rules={[{ required: true, message: "Please enter SMTP host" }]}
// //               >
// //                 <Input placeholder="smtp.example.com" />
// //               </Form.Item>
// //               <Form.Item
// //                 label="SMTP Port"
// //                 name="emailPort"
// //                 rules={[{ required: true, message: "Please enter SMTP port" }]}
// //               >
// //                 <Input placeholder="587" />
// //               </Form.Item>
// //               <Form.Item
// //                 label="SMTP Username"
// //                 name="emailUserName"
// //                 rules={[
// //                   { required: true, message: "Please enter SMTP username" },
// //                 ]}
// //               >
// //                 <Input />
// //               </Form.Item>
// //               <Form.Item
// //                 label="SMTP Password"
// //                 name="emailPassword"
// //                 rules={[{ message: "Please enter SMTP password" }]}
// //               >
// //                 <Input.Password placeholder="Enter new password if changing" />
// //               </Form.Item>
// //               <Form.Item
// //                 label="Encryption"
// //                 name="emailEncryption"
// //                 rules={[
// //                   { required: true, message: "Please select encryption type" },
// //                 ]}
// //               >
// //                 <Select placeholder="Select encryption">
// //                   <Option value="ssl">SSL</Option>
// //                   <Option value="tls">TLS</Option>
// //                   <Option value="none">None</Option>
// //                 </Select>
// //               </Form.Item>
// //               <Form.Item
// //                 label="From Name"
// //                 name="emailFromName"
// //                 rules={[{ required: true, message: "Please enter from name" }]}
// //               >
// //                 <Input placeholder="Your App Name" />
// //               </Form.Item>
// //               <Form.Item
// //                 label="From Email Address"
// //                 name="emailAddress"
// //                 rules={[
// //                   {
// //                     required: true,
// //                     type: "email",
// //                     message: "Please enter a valid email address",
// //                   },
// //                 ]}
// //               >
// //                 <Input placeholder="noreply@example.com" />
// //               </Form.Item>
// //               <Form.Item>
// //                 <Button type="primary" htmlType="submit" loading={isLoading}>
// //                   {isLoading ? "Updating..." : "Update Email Configuration"}
// //                 </Button>
// //               </Form.Item>
// //             </Form>
// //           )}
// //         </Card>
// //       )}
// //     </div>
// //   );
// // };

// // export default Settings;
// "use client";

// import { useState, useEffect, useContext } from "react";
// import {
//   User,
//   Settings2,
//   Bell,
//   Lock,
//   Globe,
//   CreditCard,
//   Mail,
// } from "lucide-react";
// import { AuthContext } from "../../../context/AuthContext";
// import { toast } from "react-hot-toast";
// import { apiRequest } from "../../../lib/apiRequest";
// import {
//   Form,
//   Input,
//   Button,
//   Upload,
//   Select,
//   Checkbox,
//   Card,
//   Tabs,
//   Row,
//   Col,
//   Space,
//   Typography,
//   Skeleton,
// } from "antd";
// import { PlusOutlined } from "@ant-design/icons";

// const { Title, Text } = Typography;
// const { TabPane } = Tabs;
// const { Option } = Select;

// const getBase64 = (file) => {
//   return new Promise((resolve, reject) => {
//     const reader = new FileReader();
//     reader.readAsDataURL(file);
//     reader.onload = () => resolve(reader.result);
//     reader.onerror = (error) => reject(error);
//   });
// };

// const Settings = () => {
//   const { currentUser, updateUser } = useContext(AuthContext);
//   const [activeTab, setActiveTab] = useState("profile");
//   const [isLoading, setIsLoading] = useState(false);
//   const [isProfileLoading, setIsProfileLoading] = useState(true);
//   const [isEmailConfigLoading, setIsEmailConfigLoading] = useState(true);
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [previewUrl, setPreviewUrl] = useState("");
//   const [emailConfigId, setEmailConfigId] = useState(null);
//   const [profileForm] = Form.useForm();
//   const [passwordForm] = Form.useForm();
//   const [billingForm] = Form.useForm();
//   const [notificationForm] = Form.useForm();
//   const [emailConfigForm] = Form.useForm();
//   const [fileList, setFileList] = useState([]);
//   const [previewOpen, setPreviewOpen] = useState(false);
//   const [previewImage, setPreviewImage] = useState("");
//   const [previewTitle, setPreviewTitle] = useState("");

//   const tabs = [
//     { id: "profile", name: "Profile", icon: User },
//     { id: "account", name: "Account", icon: Settings2 },
//     { id: "notifications", name: "Notifications", icon: Bell },
//     { id: "security", name: "Security", icon: Lock },
//     { id: "preferences", name: "Preferences", icon: Globe },
//     { id: "stripe", name: "Stripe Config", icon: CreditCard },
//     { id: "email", name: "Email Config", icon: Mail },
//   ];

//   const [profileData, setProfileData] = useState({
//     username: "",
//     email: "",
//     phone: "",
//     role: "",
//     department: "",
//     bio: "",
//     avatar: "",
//   });

//   useEffect(() => {
//     const fetchProfileData = async () => {
//       try {
//         setIsProfileLoading(true);
//         if (currentUser) {
//           const response = await apiRequest.get(
//             `/authentication/user-profile/${currentUser.email}`
//           );
//           if (response?.data?.success) {
//             const userData = response.data.payload || {
//               username: currentUser?.username || "",
//               email: currentUser?.email || "",
//               phone: currentUser?.phone || "",
//               role: currentUser?.role || "User",
//               department: currentUser?.department || "",
//               bio: currentUser?.bio || "",
//               avatar: currentUser?.avatar || "",
//             };
//             setProfileData(userData);

//             // Set avatar preview if exists
//             if (userData.avatar) {
//               setPreviewUrl(userData.avatar);
//               setFileList([
//                 {
//                   uid: "-1",
//                   name: "avatar.png",
//                   status: "done",
//                   url: userData.avatar,
//                 },
//               ]);
//             }

//             profileForm.setFieldsValue(userData);
//           }
//         }
//       } catch (error) {
//         toast.error("Failed to load profile data");
//       } finally {
//         setIsProfileLoading(false);
//       }
//     };

//     fetchProfileData();
//   }, [currentUser, profileForm]);

//   useEffect(() => {
//     const fetchEmailConfig = async () => {
//       try {
//         setIsEmailConfigLoading(true);
//         const response = await apiRequest.get("/email-configuration");
//         if (response?.data?.success) {
//           const emailConfig = response.data.payload[0];
//           // Store the email config ID for later use in updates
//           setEmailConfigId(emailConfig.id);
//           emailConfigForm.setFieldsValue({
//             emailMailer: emailConfig.emailMailer,
//             emailHost: emailConfig.emailHost,
//             emailPort: emailConfig.emailPort,
//             emailUserName: emailConfig.emailUserName,
//             emailPassword: "", // Password not set for security
//             emailEncryption: emailConfig.emailEncryption,
//             emailFromName: emailConfig.emailFromName,
//             emailAddress: emailConfig.emailAddress,
//           });
//         }
//       } catch (error) {
//         toast.error("Failed to load email configuration");
//       } finally {
//         setIsEmailConfigLoading(false);
//       }
//     };

//     if (activeTab === "email") {
//       fetchEmailConfig();
//     }
//   }, [activeTab, emailConfigForm]);

//   const handlePreview = async (file) => {
//     if (!file.url && !file.preview) {
//       file.preview = await getBase64(file.originFileObj);
//     }
//     setPreviewImage(file.url || file.preview);
//     setPreviewOpen(true);
//     setPreviewTitle(
//       file.name || file.url.substring(file.url.lastIndexOf("/") + 1)
//     );
//   };

//   const handleCancel = () => setPreviewOpen(false);

//   const handleFileChange = ({ fileList: newFileList }) => {
//     setFileList(newFileList);

//     if (newFileList.length > 0 && newFileList[0].originFileObj) {
//       setSelectedFile(newFileList[0].originFileObj);
//       // Create a preview URL for the selected file
//       getBase64(newFileList[0].originFileObj).then((url) => {
//         setPreviewUrl(url);
//       });
//     } else {
//       setSelectedFile(null);
//       setPreviewUrl(profileData.avatar || "");
//     }
//   };

//   const uploadButton = (
//     <div>
//       <PlusOutlined />
//       <div style={{ marginTop: 8 }}>Upload</div>
//     </div>
//   );

//   const handleProfileUpdate = async (values) => {
//     setIsLoading(true);
//     try {
//       const formDataToSend = new FormData();
//       formDataToSend.append("email", values.email);
//       formDataToSend.append("username", values.username);
//       formDataToSend.append("phone", values.phone);
//       formDataToSend.append("bio", values.bio);

//       // Only append avatar if a new file is selected
//       if (selectedFile) {
//         formDataToSend.append("avatar", selectedFile);
//       }

//       const res = await apiRequest.put(
//         "/authentication/update-profile",
//         formDataToSend,
//         {
//           headers: { "Content-Type": "multipart/form-data" },
//         }
//       );

//       updateUser(res.data);
//       toast.success("Profile updated successfully");
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Failed to update profile");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handlePasswordUpdate = async (values) => {
//     setIsLoading(true);
//     try {
//       const { currentPassword, newPassword, confirmPassword } = values;
//       if (newPassword !== confirmPassword) {
//         throw new Error("New passwords do not match");
//       }

//       // Updated payload format
//       await apiRequest.put("/authentication/change-password", {
//         email: currentUser.email,
//         oldPassword: currentPassword,
//         newPassword: newPassword,
//         passwordConfirmation: confirmPassword,
//       });

//       toast.success("Password updated successfully");
//       passwordForm.resetFields();
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Failed to update password");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleBillingUpdate = async (values) => {
//     setIsLoading(true);
//     try {
//       const billingData = {
//         cardNumber: values.cardNumber,
//         expiryDate: values.expiryDate,
//         cvc: values.cvc,
//         billingAddress: values.billingAddress,
//         cardHolderName: values.cardHolderName,
//         country: values.country,
//       };

//       await updateUser({ billing: billingData });
//       toast.success("Billing information updated successfully");
//       billingForm.resetFields();
//     } catch (error) {
//       toast.error(error.message || "Failed to update billing information");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleNotificationUpdate = async (values) => {
//     setIsLoading(true);
//     try {
//       const notificationData = {
//         emailNotifications: values.emailNotifications || false,
//         pushNotifications: values.pushNotifications || false,
//         marketingEmails: values.marketingEmails || false,
//         emailFrequency: values.emailFrequency || "daily",
//       };

//       await updateUser({ notifications: notificationData });
//       toast.success("Notification preferences updated successfully");
//     } catch (error) {
//       toast.error(error.message || "Failed to update notification preferences");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleEmailConfigUpdate = async (values) => {
//     setIsLoading(true);
//     try {
//       const emailConfigData = {
//         id: emailConfigId, // Include the ID for the update
//         emailMailer: values.emailMailer,
//         emailHost: values.emailHost,
//         emailPort: values.emailPort,
//         emailUserName: values.emailUserName,
//         emailPassword: values.emailPassword,
//         emailEncryption: values.emailEncryption,
//         emailFromName: values.emailFromName,
//         emailAddress: values.emailAddress,
//       };

//       await apiRequest.put("/email-configuration", emailConfigData);
//       toast.success("Email configuration updated successfully");
//       emailConfigForm.resetFields(["emailPassword"]);
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message || "Failed to update email configuration"
//       );
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div style={{ padding: "24px" }}>
//       <Title level={2}>Settings</Title>

//       <Tabs
//         activeKey={activeTab}
//         onChange={setActiveTab}
//         tabBarStyle={{
//           borderBottom: "2px solid #e8e8e8",
//           marginBottom: "24px",
//         }}
//       >
//         {tabs.map((tab) => (
//           <TabPane
//             key={tab.id}
//             tab={
//               <Space>
//                 <tab.icon size={20} />
//                 {tab.name}
//               </Space>
//             }
//           />
//         ))}
//       </Tabs>

//       {activeTab === "profile" && (
//         <Card>
//           <Title level={4}>Profile Information</Title>
//           {isProfileLoading ? (
//             <Skeleton active paragraph={{ rows: 6 }} />
//           ) : (
//             <Form
//               form={profileForm}
//               layout="vertical"
//               onFinish={handleProfileUpdate}
//             >
//               <Row gutter={16} align="middle">
//                 <Col span={24}>
//                   <Form.Item label="Avatar">
//                     <Upload
//                       listType="picture-card"
//                       fileList={fileList}
//                       onPreview={handlePreview}
//                       onChange={handleFileChange}
//                       beforeUpload={() => false}
//                       maxCount={1}
//                     >
//                       {fileList.length >= 1 ? null : uploadButton}
//                     </Upload>
//                     <Upload.Modal
//                       open={previewOpen}
//                       title={previewTitle}
//                       footer={null}
//                       onCancel={handleCancel}
//                     >
//                       <img
//                         alt="avatar"
//                         style={{ width: "100%" }}
//                         src={previewImage || "/placeholder.svg"}
//                       />
//                     </Upload.Modal>
//                     <Text
//                       type="secondary"
//                       style={{ fontSize: 12, display: "block" }}
//                     >
//                       JPG, PNG or GIF (max. 2MB)
//                     </Text>
//                   </Form.Item>
//                 </Col>
//               </Row>
//               <Row gutter={16}>
//                 <Col span={12}>
//                   <Form.Item label="Username" name="username">
//                     <Input />
//                   </Form.Item>
//                 </Col>
//                 <Col span={12}>
//                   <Form.Item label="Email" name="email">
//                     <Input disabled />
//                   </Form.Item>
//                 </Col>
//                 <Col span={12}>
//                   <Form.Item label="Phone" name="phone">
//                     <Input />
//                   </Form.Item>
//                 </Col>
//                 <Col span={12}>
//                   <Form.Item label="Role" name="role">
//                     <Input disabled />
//                   </Form.Item>
//                 </Col>
//                 <Col span={24}>
//                   <Form.Item label="Bio" name="bio">
//                     <Input.TextArea rows={3} />
//                   </Form.Item>
//                 </Col>
//               </Row>
//               <Form.Item>
//                 <Button type="primary" htmlType="submit" loading={isLoading}>
//                   {isLoading ? "Saving..." : "Save Changes"}
//                 </Button>
//               </Form.Item>
//             </Form>
//           )}
//         </Card>
//       )}

//       {activeTab === "account" && (
//         <Card>
//           <Title level={4}>Account Settings</Title>
//           <Form layout="vertical">
//             <Form.Item label="Language">
//               <Select defaultValue="English">
//                 <Option value="English">English</Option>
//                 <Option value="Spanish">Spanish</Option>
//                 <Option value="French">French</Option>
//                 <Option value="Italian">Italian</Option>
//                 <Option value="German">German</Option>
//               </Select>
//             </Form.Item>
//             <Form.Item label="Timezone">
//               <Select defaultValue="UTC">
//                 <Option value="UTC">UTC</Option>
//                 <Option value="EST">EST</Option>
//                 <Option value="PST">PST</Option>
//               </Select>
//             </Form.Item>
//             <Form.Item label="Date Format">
//               <Select defaultValue="MM/DD/YYYY">
//                 <Option value="MM/DD/YYYY">MM/DD/YYYY</Option>
//                 <Option value="DD/MM/YYYY">DD/MM/YYYY</Option>
//                 <Option value="YYYY-MM-DD">YYYY-MM-DD</Option>
//               </Select>
//             </Form.Item>
//           </Form>
//         </Card>
//       )}

//       {activeTab === "notifications" && (
//         <Card>
//           <Title level={4}>Notification Preferences</Title>
//           <Form
//             form={notificationForm}
//             layout="vertical"
//             onFinish={handleNotificationUpdate}
//           >
//             <Form.Item name="emailNotifications" valuePropName="checked">
//               <Checkbox>
//                 <Space direction="vertical">
//                   <Text strong>Email Notifications</Text>
//                   <Text type="secondary">
//                     Receive email notifications for important updates
//                   </Text>
//                 </Space>
//               </Checkbox>
//             </Form.Item>
//             <Form.Item name="pushNotifications" valuePropName="checked">
//               <Checkbox>
//                 <Space direction="vertical">
//                   <Text strong>Push Notifications</Text>
//                   <Text type="secondary">
//                     Receive push notifications for real-time updates
//                   </Text>
//                 </Space>
//               </Checkbox>
//             </Form.Item>
//             <Form.Item name="marketingEmails" valuePropName="checked">
//               <Checkbox>
//                 <Space direction="vertical">
//                   <Text strong>Marketing Emails</Text>
//                   <Text type="secondary">
//                     Receive marketing and promotional emails
//                   </Text>
//                 </Space>
//               </Checkbox>
//             </Form.Item>
//             <Form.Item label="Email Frequency" name="emailFrequency">
//               <Select defaultValue="daily">
//                 <Option value="instant">Instant</Option>
//                 <Option value="daily">Daily Digest</Option>
//                 <Option value="weekly">Weekly Summary</Option>
//               </Select>
//             </Form.Item>
//             <Form.Item>
//               <Button type="primary" htmlType="submit" loading={isLoading}>
//                 {isLoading ? "Updating..." : "Update Preferences"}
//               </Button>
//             </Form.Item>
//           </Form>
//         </Card>
//       )}

//       {activeTab === "security" && (
//         <Card>
//           <Title level={4}>Security Settings</Title>
//           <Form
//             form={passwordForm}
//             layout="vertical"
//             onFinish={handlePasswordUpdate}
//           >
//             <Form.Item
//               label="Current Password"
//               name="currentPassword"
//               rules={[{ required: true }]}
//             >
//               <Input.Password />
//             </Form.Item>
//             <Form.Item
//               label="New Password"
//               name="newPassword"
//               rules={[{ required: true, min: 8 }]}
//             >
//               <Input.Password />
//             </Form.Item>
//             <Form.Item
//               label="Confirm New Password"
//               name="confirmPassword"
//               rules={[{ required: true, min: 8 }]}
//             >
//               <Input.Password />
//             </Form.Item>
//             <Form.Item name="twoFactor" valuePropName="checked">
//               <Checkbox>
//                 <Space direction="vertical">
//                   <Text strong>Two-Factor Authentication</Text>
//                   <Text type="secondary">
//                     Add an extra layer of security to your account
//                   </Text>
//                 </Space>
//               </Checkbox>
//             </Form.Item>
//             <Form.Item>
//               <Button type="primary" htmlType="submit" loading={isLoading}>
//                 {isLoading ? "Updating..." : "Update Password"}
//               </Button>
//             </Form.Item>
//           </Form>
//         </Card>
//       )}

//       {activeTab === "preferences" && (
//         <Card>
//           <Title level={4}>Preferences</Title>
//           <Form layout="vertical">
//             <Form.Item label="Theme">
//               <Select defaultValue="Light">
//                 <Option value="Light">Light</Option>
//                 <Option value="Dark">Dark</Option>
//                 <Option value="System">System</Option>
//               </Select>
//             </Form.Item>
//             <Form.Item label="Font Size">
//               <Select defaultValue="Medium">
//                 <Option value="Small">Small</Option>
//                 <Option value="Medium">Medium</Option>
//                 <Option value="Large">Large</Option>
//               </Select>
//             </Form.Item>
//             <Form.Item name="compactView" valuePropName="checked">
//               <Checkbox>
//                 <Space direction="vertical">
//                   <Text strong>Compact View</Text>
//                   <Text type="secondary">
//                     Use a more compact layout for better space utilization
//                   </Text>
//                 </Space>
//               </Checkbox>
//             </Form.Item>
//           </Form>
//         </Card>
//       )}

//       {activeTab === "stripe" && (
//         <Card>
//           <Title level={4}>Stripe Configuration</Title>
//           <Form
//             form={billingForm}
//             layout="vertical"
//             onFinish={handleBillingUpdate}
//           >
//             <Form.Item
//               label="Card Holder Name"
//               name="cardHolderName"
//               rules={[{ required: true }]}
//             >
//               <Input />
//             </Form.Item>
//             <Form.Item
//               label="Card Number"
//               name="cardNumber"
//               rules={[{ required: true }]}
//             >
//               <Input placeholder="**** **** **** ****" />
//             </Form.Item>
//             <Row gutter={16}>
//               <Col span={12}>
//                 <Form.Item
//                   label="Expiry Date"
//                   name="expiryDate"
//                   rules={[{ required: true }]}
//                 >
//                   <Input placeholder="MM/YY" />
//                 </Form.Item>
//               </Col>
//               <Col span={12}>
//                 <Form.Item label="CVC" name="cvc" rules={[{ required: true }]}>
//                   <Input placeholder="***" />
//                 </Form.Item>
//               </Col>
//             </Row>
//             <Form.Item
//               label="Billing Address"
//               name="billingAddress"
//               rules={[{ required: true }]}
//             >
//               <Input.TextArea rows={3} />
//             </Form.Item>
//             <Form.Item
//               label="Country"
//               name="country"
//               rules={[{ required: true }]}
//             >
//               <Select placeholder="Select country">
//                 <Option value="USA">United States</Option>
//                 <Option value="UK">United Kingdom</Option>
//                 <Option value="Canada">Canada</Option>
//                 <Option value="Australia">Australia</Option>
//               </Select>
//             </Form.Item>
//             <Form.Item>
//               <Button type="primary" htmlType="submit" loading={isLoading}>
//                 {isLoading ? "Updating..." : "Update Payment Method"}
//               </Button>
//             </Form.Item>
//           </Form>
//         </Card>
//       )}

//       {activeTab === "email" && (
//         <Card>
//           <Title level={4}>Email Configuration</Title>
//           {isEmailConfigLoading ? (
//             <Skeleton active paragraph={{ rows: 6 }} />
//           ) : (
//             <Form
//               form={emailConfigForm}
//               layout="vertical"
//               onFinish={handleEmailConfigUpdate}
//             >
//               <Form.Item
//                 label="Email Mailer"
//                 name="emailMailer"
//                 rules={[
//                   { required: true, message: "Please enter email mailer" },
//                 ]}
//               >
//                 <Select placeholder="Select mailer">
//                   <Option value="smtp">SMTP</Option>
//                   <Option value="sendmail">Sendmail</Option>
//                   <Option value="mailgun">Mailgun</Option>
//                 </Select>
//               </Form.Item>
//               <Form.Item
//                 label="SMTP Host"
//                 name="emailHost"
//                 rules={[{ required: true, message: "Please enter SMTP host" }]}
//               >
//                 <Input placeholder="smtp.example.com" />
//               </Form.Item>
//               <Form.Item
//                 label="SMTP Port"
//                 name="emailPort"
//                 rules={[{ required: true, message: "Please enter SMTP port" }]}
//               >
//                 <Input placeholder="587" />
//               </Form.Item>
//               <Form.Item
//                 label="SMTP Username"
//                 name="emailUserName"
//                 rules={[
//                   { required: true, message: "Please enter SMTP username" },
//                 ]}
//               >
//                 <Input />
//               </Form.Item>
//               <Form.Item
//                 label="SMTP Password"
//                 name="emailPassword"
//                 rules={[{ message: "Please enter SMTP password" }]}
//               >
//                 <Input.Password placeholder="Enter new password if changing" />
//               </Form.Item>
//               <Form.Item
//                 label="Encryption"
//                 name="emailEncryption"
//                 rules={[
//                   { required: true, message: "Please select encryption type" },
//                 ]}
//               >
//                 <Select placeholder="Select encryption">
//                   <Option value="ssl">SSL</Option>
//                   <Option value="tls">TLS</Option>
//                   <Option value="none">None</Option>
//                 </Select>
//               </Form.Item>
//               <Form.Item
//                 label="From Name"
//                 name="emailFromName"
//                 rules={[{ required: true, message: "Please enter from name" }]}
//               >
//                 <Input placeholder="Your App Name" />
//               </Form.Item>
//               <Form.Item
//                 label="From Email Address"
//                 name="emailAddress"
//                 rules={[
//                   {
//                     required: true,
//                     type: "email",
//                     message: "Please enter a valid email address",
//                   },
//                 ]}
//               >
//                 <Input placeholder="noreply@example.com" />
//               </Form.Item>
//               <Form.Item>
//                 <Button type="primary" htmlType="submit" loading={isLoading}>
//                   {isLoading ? "Updating..." : "Update Email Configuration"}
//                 </Button>
//               </Form.Item>
//             </Form>
//           )}
//         </Card>
//       )}
//     </div>
//   );
// };

// export default Settings;
"use client";

import { useState, useEffect, useContext } from "react";
import {
  User,
  Settings2,
  Bell,
  Lock,
  Globe,
  CreditCard,
  Mail,
} from "lucide-react";
import { AuthContext } from "../../../context/AuthContext";
import { toast } from "react-hot-toast";
import { apiRequest } from "../../../lib/apiRequest";
import {
  Form,
  Input,
  Button,
  Upload,
  Select,
  Checkbox,
  Card,
  Tabs,
  Row,
  Col,
  Space,
  Typography,
  Skeleton,
  Modal,
  Alert,
  Steps,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;
const { TabPane } = Tabs;
const { Option } = Select;
const { Step } = Steps;

const getBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};

const Settings = () => {
  const { currentUser, updateUser } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState("profile");
  const [isLoading, setIsLoading] = useState(false);
  const [isProfileLoading, setIsProfileLoading] = useState(true);
  const [isEmailConfigLoading, setIsEmailConfigLoading] = useState(true);
  const [isTwoFactorLoading, setIsTwoFactorLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [emailConfigId, setEmailConfigId] = useState(null);
  const [profileForm] = Form.useForm();
  const [passwordForm] = Form.useForm();
  const [billingForm] = Form.useForm();
  const [notificationForm] = Form.useForm();
  const [emailConfigForm] = Form.useForm();
  const [twoFactorForm] = Form.useForm();
  const [fileList, setFileList] = useState([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [previewTitle, setPreviewTitle] = useState("");
  const [twoFactorModalVisible, setTwoFactorModalVisible] = useState(false);
  const [twoFactorStep, setTwoFactorStep] = useState(0);
  const [profileData, setProfileData] = useState({
    id: "",
    username: "",
    email: "",
    phone: "",
    role: "",
    bio: "",
    avatar: "",
    avatarPublicId: "",
    isAdmin: false,
    status: "",
    isTwoFactorEnabled: false,
  });

  const tabs = [
    { id: "profile", name: "Profile", icon: User },
    { id: "account", name: "Account", icon: Settings2 },
    { id: "notifications", name: "Notifications", icon: Bell },
    { id: "security", name: "Security", icon: Lock },
    { id: "preferences", name: "Preferences", icon: Globe },
    { id: "stripe", name: "Stripe Config", icon: CreditCard },
    { id: "email", name: "Email Config", icon: Mail },
  ];

  const fetchProfileData = async () => {
    try {
      setIsProfileLoading(true);
      if (currentUser) {
        const response = await apiRequest.get(
          `/authentication/user-profile/${currentUser.email}`
        );
        if (response?.data?.success) {
          const userData = response.data.payload;
          setProfileData(userData);

          // Set avatar preview if exists
          if (userData.avatar) {
            setPreviewUrl(userData.avatar);
            setFileList([
              {
                uid: "-1",
                name: "avatar.png",
                status: "done",
                url: userData.avatar,
              },
            ]);
          } else {
            setFileList([]);
          }

          // Set form values
          profileForm.setFieldsValue({
            id: userData.id,
            username: userData.username,
            email: userData.email,
            phone: userData.phone,
            role: userData.role,
            bio: userData.bio,
          });
        }
      }
    } catch (error) {
      toast.error("Failed to load profile data");
      console.error("Profile data fetch error:", error);
    } finally {
      setIsProfileLoading(false);
    }
  };

  useEffect(() => {
    fetchProfileData();
  }, [currentUser, profileForm]);

  useEffect(() => {
    const fetchEmailConfig = async () => {
      try {
        setIsEmailConfigLoading(true);
        const response = await apiRequest.get("/email-configuration");
        if (response?.data?.success) {
          const emailConfig = response.data.payload[0];
          // Store the email config ID for later use in updates
          setEmailConfigId(emailConfig.id);
          emailConfigForm.setFieldsValue({
            emailMailer: emailConfig.emailMailer,
            emailHost: emailConfig.emailHost,
            emailPort: emailConfig.emailPort,
            emailUserName: emailConfig.emailUserName,
            emailPassword: "", // Password not set for security
            emailEncryption: emailConfig.emailEncryption,
            emailFromName: emailConfig.emailFromName,
            emailAddress: emailConfig.emailAddress,
          });
        }
      } catch (error) {
        toast.error("Failed to load email configuration");
        console.error("Email config fetch error:", error);
      } finally {
        setIsEmailConfigLoading(false);
      }
    };

    if (activeTab === "email") {
      fetchEmailConfig();
    }
  }, [activeTab, emailConfigForm]);

  const handlePreview = async (file) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj);
    }
    setPreviewImage(file.url || file.preview);
    setPreviewOpen(true);
    setPreviewTitle(
      file.name ||
        file.url?.substring(file.url.lastIndexOf("/") + 1) ||
        "Preview"
    );
  };

  const handleCancel = () => setPreviewOpen(false);

  const handleFileChange = ({ fileList: newFileList }) => {
    setFileList(newFileList);

    if (newFileList.length > 0 && newFileList[0].originFileObj) {
      setSelectedFile(newFileList[0].originFileObj);
      // Create a preview URL for the selected file
      getBase64(newFileList[0].originFileObj).then((url) => {
        setPreviewUrl(url);
      });
    } else {
      setSelectedFile(null);
      setPreviewUrl(profileData.avatar || "");
    }
  };

  const uploadButton = (
    <div>
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>Upload</div>
    </div>
  );

  const handleProfileUpdate = async (values) => {
    setIsLoading(true);
    try {
      const formDataToSend = new FormData();
      formDataToSend.append("email", values.email);
      formDataToSend.append("username", values.username);
      formDataToSend.append("phone", values.phone);
      formDataToSend.append("bio", values.bio);

      // Only append avatar if a new file is selected
      if (selectedFile) {
        formDataToSend.append("avatar", selectedFile);
      }

      const res = await apiRequest.put(
        "/authentication/update-profile",
        formDataToSend,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      if (res.data.success) {
        updateUser(res.data.payload);
        toast.success("Profile updated successfully");
      } else {
        throw new Error(res.data.message || "Failed to update profile");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Failed to update profile"
      );
      console.error("Profile update error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordUpdate = async (values) => {
    setIsLoading(true);
    try {
      const { currentPassword, newPassword, confirmPassword } = values;
      if (newPassword !== confirmPassword) {
        throw new Error("New passwords do not match");
      }

      // Updated payload format
      await apiRequest.put("/authentication/change-password", {
        email: currentUser.email,
        oldPassword: currentPassword,
        newPassword: newPassword,
        passwordConfirmation: confirmPassword,
      });

      toast.success("Password updated successfully");
      passwordForm.resetFields();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Failed to update password"
      );
      console.error("Password update error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBillingUpdate = async (values) => {
    setIsLoading(true);
    try {
      const billingData = {
        cardNumber: values.cardNumber,
        expiryDate: values.expiryDate,
        cvc: values.cvc,
        billingAddress: values.billingAddress,
        cardHolderName: values.cardHolderName,
        country: values.country,
      };

      await updateUser({ billing: billingData });
      toast.success("Billing information updated successfully");
      billingForm.resetFields();
    } catch (error) {
      toast.error(error.message || "Failed to update billing information");
      console.error("Billing update error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNotificationUpdate = async (values) => {
    setIsLoading(true);
    try {
      const notificationData = {
        emailNotifications: values.emailNotifications || false,
        pushNotifications: values.pushNotifications || false,
        marketingEmails: values.marketingEmails || false,
        emailFrequency: values.emailFrequency || "daily",
      };

      await updateUser({ notifications: notificationData });
      toast.success("Notification preferences updated successfully");
    } catch (error) {
      toast.error(error.message || "Failed to update notification preferences");
      console.error("Notification update error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailConfigUpdate = async (values) => {
    setIsLoading(true);
    try {
      const emailConfigData = {
        id: emailConfigId, // Include the ID for the update
        emailMailer: values.emailMailer,
        emailHost: values.emailHost,
        emailPort: values.emailPort,
        emailUserName: values.emailUserName,
        emailPassword: values.emailPassword,
        emailEncryption: values.emailEncryption,
        emailFromName: values.emailFromName,
        emailAddress: values.emailAddress,
      };

      await apiRequest.put("/email-configuration", emailConfigData);
      toast.success("Email configuration updated successfully");
      emailConfigForm.resetFields(["emailPassword"]);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update email configuration"
      );
      console.error("Email config update error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Two-factor authentication handlers
  const handleSetupTwoFactor = async () => {
    setIsTwoFactorLoading(true);
    try {
      await apiRequest.post("/authentication/setup-2fa", {
        email: profileData.email,
      });
      toast.success("OTP sent to your email");
      setTwoFactorStep(1);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to setup two-factor authentication"
      );
      console.error("2FA setup error:", error);
    } finally {
      setIsTwoFactorLoading(false);
    }
  };

  const handleVerifyTwoFactor = async (values) => {
    setIsTwoFactorLoading(true);
    try {
      await apiRequest.post("/authentication/verify-2fa", {
        email: profileData.email,
        otp: values.otp,
      });
      toast.success("Two-factor authentication enabled successfully");
      setTwoFactorModalVisible(false);
      setTwoFactorStep(0);
      twoFactorForm.resetFields();

      // Update profile data to reflect 2FA status
      await fetchProfileData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to verify OTP");
      console.error("2FA verification error:", error);
    } finally {
      setIsTwoFactorLoading(false);
    }
  };

  const handleDisableTwoFactor = async () => {
    setIsTwoFactorLoading(true);
    try {
      await apiRequest.post("/authentication/remove-2fa", {
        email: profileData.email,
      });
      toast.success("Two-factor authentication disabled successfully");

      // Update profile data to reflect 2FA status
      await fetchProfileData();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to disable two-factor authentication"
      );
      console.error("2FA disable error:", error);
    } finally {
      setIsTwoFactorLoading(false);
    }
  };

  const handleTwoFactorModalCancel = () => {
    setTwoFactorModalVisible(false);
    setTwoFactorStep(0);
    twoFactorForm.resetFields();
  };

  const handleTwoFactorToggle = (checked) => {
    if (checked) {
      setTwoFactorModalVisible(true);
    } else if (profileData.isTwoFactorEnabled) {
      Modal.confirm({
        title: "Disable Two-Factor Authentication",
        content:
          "Are you sure you want to disable two-factor authentication? This will reduce the security of your account.",
        okText: "Disable",
        okType: "danger",
        cancelText: "Cancel",
        onOk: handleDisableTwoFactor,
      });
    }
  };

  return (
    <div style={{ padding: "24px" }}>
      <Title level={2}>Settings</Title>

      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        tabBarStyle={{
          borderBottom: "2px solid #e8e8e8",
          marginBottom: "24px",
        }}
      >
        {tabs.map((tab) => (
          <TabPane
            key={tab.id}
            tab={
              <Space>
                <tab.icon size={20} />
                {tab.name}
              </Space>
            }
          />
        ))}
      </Tabs>

      {activeTab === "profile" && (
        <Card>
          <Title level={4}>Profile Information</Title>
          {isProfileLoading ? (
            <Skeleton active paragraph={{ rows: 6 }} />
          ) : (
            <Form
              form={profileForm}
              layout="vertical"
              onFinish={handleProfileUpdate}
            >
              <Form.Item name="id" hidden>
                <Input />
              </Form.Item>

              <Row gutter={16} align="middle">
                <Col span={24}>
                  <Form.Item label="Avatar">
                    <Upload
                      listType="picture-card"
                      fileList={fileList}
                      onPreview={handlePreview}
                      onChange={handleFileChange}
                      beforeUpload={() => false}
                      maxCount={1}
                    >
                      {fileList.length >= 1 ? null : uploadButton}
                    </Upload>
                    <Modal
                      open={previewOpen}
                      title={previewTitle}
                      footer={null}
                      onCancel={handleCancel}
                    >
                      <img
                        alt="avatar"
                        style={{ width: "100%" }}
                        src={previewImage || "/placeholder.svg"}
                      />
                    </Modal>
                    <Text
                      type="secondary"
                      style={{ fontSize: 12, display: "block" }}
                    >
                      JPG, PNG or GIF (max. 2MB)
                    </Text>
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    label="Username"
                    name="username"
                    rules={[
                      { required: true, message: "Please enter your username" },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={12}>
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
                <Col span={12}>
                  <Form.Item label="Phone" name="phone">
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Role" name="role">
                    <Input disabled />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item label="Bio" name="bio">
                    <Input.TextArea rows={3} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Status">
                    <Input value={profileData.status} disabled />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Two-Factor Authentication">
                    <Input
                      value={
                        profileData.isTwoFactorEnabled ? "Enabled" : "Disabled"
                      }
                      disabled
                    />
                  </Form.Item>
                </Col>
              </Row>
              <Form.Item>
                <Button type="primary" htmlType="submit" loading={isLoading}>
                  {isLoading ? "Saving..." : "Save Changes"}
                </Button>
              </Form.Item>
            </Form>
          )}
        </Card>
      )}

      {activeTab === "account" && (
        <Card>
          <Title level={4}>Account Settings</Title>
          <Form layout="vertical">
            <Form.Item label="Language">
              <Select defaultValue="English">
                <Option value="English">English</Option>
                <Option value="Spanish">Spanish</Option>
                <Option value="French">French</Option>
                <Option value="Italian">Italian</Option>
                <Option value="German">German</Option>
              </Select>
            </Form.Item>
            <Form.Item label="Timezone">
              <Select defaultValue="UTC">
                <Option value="UTC">UTC</Option>
                <Option value="EST">EST</Option>
                <Option value="PST">PST</Option>
              </Select>
            </Form.Item>
            <Form.Item label="Date Format">
              <Select defaultValue="MM/DD/YYYY">
                <Option value="MM/DD/YYYY">MM/DD/YYYY</Option>
                <Option value="DD/MM/YYYY">DD/MM/YYYY</Option>
                <Option value="YYYY-MM-DD">YYYY-MM-DD</Option>
              </Select>
            </Form.Item>
          </Form>
        </Card>
      )}

      {activeTab === "notifications" && (
        <Card>
          <Title level={4}>Notification Preferences</Title>
          <Form
            form={notificationForm}
            layout="vertical"
            onFinish={handleNotificationUpdate}
          >
            <Form.Item name="emailNotifications" valuePropName="checked">
              <Checkbox>
                <Space direction="vertical">
                  <Text strong>Email Notifications</Text>
                  <Text type="secondary">
                    Receive email notifications for important updates
                  </Text>
                </Space>
              </Checkbox>
            </Form.Item>
            <Form.Item name="pushNotifications" valuePropName="checked">
              <Checkbox>
                <Space direction="vertical">
                  <Text strong>Push Notifications</Text>
                  <Text type="secondary">
                    Receive push notifications for real-time updates
                  </Text>
                </Space>
              </Checkbox>
            </Form.Item>
            <Form.Item name="marketingEmails" valuePropName="checked">
              <Checkbox>
                <Space direction="vertical">
                  <Text strong>Marketing Emails</Text>
                  <Text type="secondary">
                    Receive marketing and promotional emails
                  </Text>
                </Space>
              </Checkbox>
            </Form.Item>
            <Form.Item label="Email Frequency" name="emailFrequency">
              <Select defaultValue="daily">
                <Option value="instant">Instant</Option>
                <Option value="daily">Daily Digest</Option>
                <Option value="weekly">Weekly Summary</Option>
              </Select>
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" loading={isLoading}>
                {isLoading ? "Updating..." : "Update Preferences"}
              </Button>
            </Form.Item>
          </Form>
        </Card>
      )}

      {activeTab === "security" && (
        <Card>
          <Title level={4}>Security Settings</Title>

          {/* Two-Factor Authentication Section */}
          <Card
            type="inner"
            title="Two-Factor Authentication"
            style={{ marginBottom: 24 }}
          >
            <Space direction="vertical" style={{ width: "100%" }}>
              <Text>
                Two-factor authentication adds an extra layer of security to
                your account by requiring more than just a password to sign in.
              </Text>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: 16,
                }}
              >
                <Text strong>
                  Status:{" "}
                  {profileData.isTwoFactorEnabled ? "Enabled" : "Disabled"}
                </Text>
                <Checkbox
                  checked={profileData.isTwoFactorEnabled}
                  onChange={(e) => handleTwoFactorToggle(e.target.checked)}
                  disabled={isTwoFactorLoading}
                >
                  {profileData.isTwoFactorEnabled ? "Enabled" : "Enable"}
                </Checkbox>
              </div>
            </Space>
          </Card>

          {/* Password Change Section */}
          <Card type="inner" title="Change Password">
            <Form
              form={passwordForm}
              layout="vertical"
              onFinish={handlePasswordUpdate}
            >
              <Form.Item
                label="Current Password"
                name="currentPassword"
                rules={[
                  {
                    required: true,
                    message: "Please enter your current password",
                  },
                ]}
              >
                <Input.Password />
              </Form.Item>
              <Form.Item
                label="New Password"
                name="newPassword"
                rules={[
                  {
                    required: true,
                    min: 8,
                    message: "Password must be at least 8 characters",
                  },
                ]}
              >
                <Input.Password />
              </Form.Item>
              <Form.Item
                label="Confirm New Password"
                name="confirmPassword"
                rules={[
                  {
                    required: true,
                    message: "Please confirm your new password",
                  },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue("newPassword") === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(
                        new Error("The two passwords do not match")
                      );
                    },
                  }),
                ]}
              >
                <Input.Password />
              </Form.Item>
              <Form.Item>
                <Button type="primary" htmlType="submit" loading={isLoading}>
                  {isLoading ? "Updating..." : "Update Password"}
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Card>
      )}

      {activeTab === "preferences" && (
        <Card>
          <Title level={4}>Preferences</Title>
          <Form layout="vertical">
            <Form.Item label="Theme">
              <Select defaultValue="Light">
                <Option value="Light">Light</Option>
                <Option value="Dark">Dark</Option>
                <Option value="System">System</Option>
              </Select>
            </Form.Item>
            <Form.Item label="Font Size">
              <Select defaultValue="Medium">
                <Option value="Small">Small</Option>
                <Option value="Medium">Medium</Option>
                <Option value="Large">Large</Option>
              </Select>
            </Form.Item>
            <Form.Item name="compactView" valuePropName="checked">
              <Checkbox>
                <Space direction="vertical">
                  <Text strong>Compact View</Text>
                  <Text type="secondary">
                    Use a more compact layout for better space utilization
                  </Text>
                </Space>
              </Checkbox>
            </Form.Item>
          </Form>
        </Card>
      )}

      {activeTab === "stripe" && (
        <Card>
          <Title level={4}>Stripe Configuration</Title>
          <Form
            form={billingForm}
            layout="vertical"
            onFinish={handleBillingUpdate}
          >
            <Form.Item
              label="Card Holder Name"
              name="cardHolderName"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              label="Card Number"
              name="cardNumber"
              rules={[{ required: true }]}
            >
              <Input placeholder="**** **** **** ****" />
            </Form.Item>
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  label="Expiry Date"
                  name="expiryDate"
                  rules={[{ required: true }]}
                >
                  <Input placeholder="MM/YY" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="CVC" name="cvc" rules={[{ required: true }]}>
                  <Input placeholder="***" />
                </Form.Item>
              </Col>
            </Row>
            <Form.Item
              label="Billing Address"
              name="billingAddress"
              rules={[{ required: true }]}
            >
              <Input.TextArea rows={3} />
            </Form.Item>
            <Form.Item
              label="Country"
              name="country"
              rules={[{ required: true }]}
            >
              <Select placeholder="Select country">
                <Option value="USA">United States</Option>
                <Option value="UK">United Kingdom</Option>
                <Option value="Canada">Canada</Option>
                <Option value="Australia">Australia</Option>
              </Select>
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" loading={isLoading}>
                {isLoading ? "Updating..." : "Update Payment Method"}
              </Button>
            </Form.Item>
          </Form>
        </Card>
      )}

      {activeTab === "email" && (
        <Card>
          <Title level={4}>Email Configuration</Title>
          {isEmailConfigLoading ? (
            <Skeleton active paragraph={{ rows: 6 }} />
          ) : (
            <Form
              form={emailConfigForm}
              layout="vertical"
              onFinish={handleEmailConfigUpdate}
            >
              <Form.Item
                label="Email Mailer"
                name="emailMailer"
                rules={[
                  { required: true, message: "Please enter email mailer" },
                ]}
              >
                <Select placeholder="Select mailer">
                  <Option value="smtp">SMTP</Option>
                  <Option value="sendmail">Sendmail</Option>
                  <Option value="mailgun">Mailgun</Option>
                </Select>
              </Form.Item>
              <Form.Item
                label="SMTP Host"
                name="emailHost"
                rules={[{ required: true, message: "Please enter SMTP host" }]}
              >
                <Input placeholder="smtp.example.com" />
              </Form.Item>
              <Form.Item
                label="SMTP Port"
                name="emailPort"
                rules={[{ required: true, message: "Please enter SMTP port" }]}
              >
                <Input placeholder="587" />
              </Form.Item>
              <Form.Item
                label="SMTP Username"
                name="emailUserName"
                rules={[
                  { required: true, message: "Please enter SMTP username" },
                ]}
              >
                <Input />
              </Form.Item>
              <Form.Item
                label="SMTP Password"
                name="emailPassword"
                rules={[{ message: "Please enter SMTP password" }]}
              >
                <Input.Password placeholder="Enter new password if changing" />
              </Form.Item>
              <Form.Item
                label="Encryption"
                name="emailEncryption"
                rules={[
                  { required: true, message: "Please select encryption type" },
                ]}
              >
                <Select placeholder="Select encryption">
                  <Option value="ssl">SSL</Option>
                  <Option value="tls">TLS</Option>
                  <Option value="none">None</Option>
                </Select>
              </Form.Item>
              <Form.Item
                label="From Name"
                name="emailFromName"
                rules={[{ required: true, message: "Please enter from name" }]}
              >
                <Input placeholder="Your App Name" />
              </Form.Item>
              <Form.Item
                label="From Email Address"
                name="emailAddress"
                rules={[
                  {
                    required: true,
                    type: "email",
                    message: "Please enter a valid email address",
                  },
                ]}
              >
                <Input placeholder="noreply@example.com" />
              </Form.Item>
              <Form.Item>
                <Button type="primary" htmlType="submit" loading={isLoading}>
                  {isLoading ? "Updating..." : "Update Email Configuration"}
                </Button>
              </Form.Item>
            </Form>
          )}
        </Card>
      )}

      {/* Two-Factor Authentication Modal */}
      <Modal
        title="Setup Two-Factor Authentication"
        open={twoFactorModalVisible}
        onCancel={handleTwoFactorModalCancel}
        footer={null}
        width={500}
      >
        <div style={{ marginBottom: 24 }}>
          <Steps current={twoFactorStep} style={{ marginBottom: 24 }}>
            <Step title="Setup" description="Send OTP" />
            <Step title="Verify" description="Enter OTP" />
          </Steps>

          {twoFactorStep === 0 && (
            <div>
              <Alert
                message="Two-Factor Authentication"
                description="We will send a one-time password (OTP) to your email. You'll need to enter this OTP to complete the setup."
                type="info"
                showIcon
                style={{ marginBottom: 16 }}
              />
              <Button
                type="primary"
                onClick={handleSetupTwoFactor}
                loading={isTwoFactorLoading}
                block
              >
                Send OTP to Email
              </Button>
            </div>
          )}

          {twoFactorStep === 1 && (
            <Form
              form={twoFactorForm}
              layout="vertical"
              onFinish={handleVerifyTwoFactor}
            >
              <Alert
                message="OTP Sent"
                description={`We've sent a one-time password to ${profileData.email}. Please check your email and enter the OTP below.`}
                type="success"
                showIcon
                style={{ marginBottom: 16 }}
              />
              <Form.Item
                label="Enter OTP"
                name="otp"
                rules={[
                  { required: true, message: "Please enter the OTP" },
                  { len: 6, message: "OTP must be 6 digits" },
                ]}
              >
                <Input placeholder="Enter 6-digit OTP" maxLength={6} />
              </Form.Item>
              <Form.Item>
                <Space
                  style={{ width: "100%", justifyContent: "space-between" }}
                >
                  <Button
                    onClick={() => handleSetupTwoFactor()}
                    disabled={isTwoFactorLoading}
                  >
                    Resend OTP
                  </Button>
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={isTwoFactorLoading}
                  >
                    Verify OTP
                  </Button>
                </Space>
              </Form.Item>
            </Form>
          )}
        </div>
      </Modal>
    </div>
  );
};

export default Settings;
