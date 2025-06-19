// import { Button, Card, Col, Divider, List, Row, Tag, Typography } from "antd";
// import { useContext } from "react";
// import { CheckCircle } from "react-feather";
// import { useNavigate } from "react-router-dom";
// import { AuthContext } from "../../context/AuthContext";
// import handlePurchasePackage from "../../shared/hooks/handlePurchasePackage";
// import useGetRolePack from "../../shared/hooks/useGetRolePack";

// const { Title, Text, Paragraph } = Typography;

// export const LoadingCard = () => {
//   return (
//     <div className="w-full h-[360px] p-4 rounded-xl shadow animate-pulse bg-white flex flex-col justify-between">
//       <div className="space-y-4">
//         <div className="h-6 bg-gray-200 rounded w-3/4" />
//         <div className="h-4 bg-gray-200 rounded w-1/3" />
//         <div className="h-1 bg-gray-100 w-full rounded my-2" />
//         <div className="h-8 bg-gray-200 rounded w-1/2" />
//         <ul className="space-y-2 mt-4">
//           {[...Array(3)].map((_, idx) => (
//             <li key={idx} className="h-4 bg-gray-100 rounded w-5/6" />
//           ))}
//         </ul>
//       </div>
//       <div className="h-10 bg-gray-300 rounded w-full mt-6" />
//     </div>
//   );
// };

// const Advertise = () => {
//   const navigate = useNavigate();
//   const { packages, isLoading: isPlansLoading } = useGetRolePack();
//   const { currentUser } = useContext(AuthContext);

//   const adPackages = [
//     {
//       id: "listing_boost",
//       name: "Listing Boost",
//       price: 9.99,
//       duration: "7 days",
//       features: ["Top of search and maps", "Sponsored badge"],
//       type: "advertisement",
//     },
//     {
//       id: "profile_boost",
//       name: "Profile Boost",
//       price: 14.99,
//       duration: "7 days",
//       features: ["Highlighted in Agent Finder", "Sponsored badge"],
//       type: "advertisement",
//     },
//     {
//       id: "combo_boost",
//       name: "Combo Boost",
//       price: 19.99,
//       duration: "7 days",
//       features: ["Listing and profile boost", "Sponsored badge"],
//       type: "advertisement",
//     },
//   ];

//   const renderPackageCard = (pkg, isAd = false) => (
//     <Card
//       key={pkg.id}
//       hoverable
//       bordered
//       className="package-card"
//       style={{
//         height: "100%", // ensures equal height
//         display: "flex",
//         flexDirection: "column",
//         justifyContent: "space-between",
//         borderRadius: 12,
//         boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
//       }}
//       actions={[
//         <Button
//           type="primary"
//           block
//           size="large"
//           onClick={() => handlePurchasePackage(pkg.id, currentUser, navigate)}
//         >
//           Purchase Now
//         </Button>,
//       ]}
//     >
//       <div>
//         <Title level={4} style={{ marginBottom: 4 }}>
//           {pkg.name}
//         </Title>
//         <Text type="secondary">{pkg.duration}</Text>
//         <Divider style={{ margin: "12px 0" }} />
//         <Title level={2} style={{ color: "#1677ff", marginBottom: 16 }}>
//           ${pkg.price.toFixed(2)}
//           {pkg.price > 0 && (
//             <Text type="secondary" style={{ fontSize: 14, marginLeft: 4 }}>
//               {isAd ? " / 7 days" : " / mo"}
//             </Text>
//           )}
//         </Title>

//         <List
//           dataSource={pkg.features}
//           size="small"
//           renderItem={(feature) => (
//             <List.Item>
//               <CheckCircle
//                 size={16}
//                 style={{ color: "#52c41a", marginRight: 8 }}
//               />
//               <Text>{feature}</Text>
//             </List.Item>
//           )}
//         />
//       </div>

//       {!isAd && (
//         <div style={{ marginTop: 12 }}>
//           <Tag color="blue">{pkg.role.replace(/_/g, " ")}</Tag>
//         </div>
//       )}
//     </Card>
//   );

//   return (
//     <div className="sm:p-6 p-2 max-w-[1300px] mx-auto bg-white min-h-screen">
//       {/* Zillow-style Hero Heading */}
//       <div style={{ textAlign: "center", marginBottom: 40 }}>
//         <Title level={2} style={{ fontWeight: "bold", marginBottom: 16 }}>
//           Partner with AksumBase to Grow Your Business
//         </Title>
//         <Paragraph
//           style={{
//             fontSize: 16,
//             color: "#555",
//             maxWidth: 700,
//             margin: "0 auto",
//           }}
//         >
//           Reach millions of buyers, sellers and renters on the largest real
//           estate network on the web.
//         </Paragraph>
//         <Text strong style={{ fontSize: 15, color: "#1677ff" }}>
//           Select your industry to get started
//         </Text>
//       </div>

//       {/* Subscription Section */}
//       <Row gutter={[24, 24]}>
//         <Col span={24}>
//           <Title level={3} style={{ marginBottom: 20 }}>
//             Subscription Packages
//           </Title>
//           <Row gutter={[24, 24]}>
//             {isPlansLoading
//               ? Array(3)
//                   .fill(null)
//                   .map((_, i) => (
//                     <Col xs={24} sm={12} lg={8} key={i}>
//                       <LoadingCard />
//                     </Col>
//                   ))
//               : packages?.map((pkg) => (
//                   <Col xs={24} sm={12} lg={8} key={pkg.id}>
//                     {renderPackageCard(pkg)}
//                   </Col>
//                 ))}
//           </Row>
//         </Col>

//         {/* Advertisement Section */}
//         <Col span={24} style={{ marginTop: 48 }}>
//           <Title level={3} style={{ marginBottom: 20 }}>
//             Advertisement Packages
//           </Title>
//           <Row gutter={[24, 24]}>
//             {adPackages.map((pkg) => (
//               <Col xs={24} sm={12} lg={8} key={pkg.id}>
//                 {renderPackageCard(pkg, true)}
//               </Col>
//             ))}
//           </Row>
//         </Col>
//       </Row>
//     </div>
//   );
// };

// export default Advertise;

import {
  Button,
  Card,
  Col,
  Divider,
  Form,
  Input,
  List,
  Modal,
  Row,
  Tag,
  Typography,
  Upload,
  message as antdMessage,
} from "antd";
import { CheckCircle, UploadCloud } from "lucide-react";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import apiRequest from "../../lib/apiRequest";
import useGetRolePack from "../../shared/hooks/useGetRolePack";

const { Title, Text, Paragraph } = Typography;

export const LoadingCard = () => {
  return (
    <div className="w-full h-[360px] p-4 rounded-xl shadow animate-pulse bg-white flex flex-col justify-between">
      <div className="space-y-4">
        <div className="h-6 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-1/3" />
        <div className="h-1 bg-gray-100 w-full rounded my-2" />
        <div className="h-8 bg-gray-200 rounded w-1/2" />
        <ul className="space-y-2 mt-4">
          {[...Array(3)].map((_, idx) => (
            <li key={idx} className="h-4 bg-gray-100 rounded w-5/6" />
          ))}
        </ul>
      </div>
      <div className="h-10 bg-gray-300 rounded w-full mt-6" />
    </div>
  );
};

const Advertise = () => {
  const navigate = useNavigate();
  const { packages, isLoading: isPlansLoading } = useGetRolePack();
  const { currentUser } = useContext(AuthContext);

  // Modal state
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [form] = Form.useForm();

  const adPackages = [
    {
      id: "listing_boost",
      name: "Listing Boost",
      price: 9.99,
      duration: "7 days",
      features: ["Top of search and maps", "Sponsored badge"],
      type: "advertisement",
    },
    {
      id: "profile_boost",
      name: "Profile Boost",
      price: 14.99,
      duration: "7 days",
      features: ["Highlighted in Agent Finder", "Sponsored badge"],
      type: "advertisement",
    },
    {
      id: "combo_boost",
      name: "Combo Boost",
      price: 19.99,
      duration: "7 days",
      features: ["Listing and profile boost", "Sponsored badge"],
      type: "advertisement",
    },
  ];

  const openPurchaseModal = (pkg) => {
    if (!currentUser || !currentUser.id) {
      antdMessage.error("Please log in to make a purchase.");
      navigate("/login");
      return;
    }
    setSelectedPackage(pkg);
    setModalVisible(true);
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();

      const formData = new FormData();
      formData.append("rolePackageId", selectedPackage.id);
      formData.append("message", values.message);
      formData.append("image", values.image[0].originFileObj);

      await apiRequest.post("/purchase", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      antdMessage.success("Successfully purchased the role package.");
      setModalVisible(false);
      form.resetFields();
      setSelectedPackage(null);
    } catch (error) {
      console.error("Purchase error:", error);
      antdMessage.error(
        error?.response?.data?.error?.toString() ||
          "Failed to complete the purchase. Please try again."
      );
    }
  };

  const renderPackageCard = (pkg, isAd = false) => (
    <Card
      key={pkg.id}
      hoverable
      bordered
      className="package-card"
      style={{
        height: "100%", // ensures equal height
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        borderRadius: 12,
        boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
      }}
      actions={[
        <Button
          type="primary"
          block
          size="large"
          onClick={() => openPurchaseModal(pkg)}
        >
          Purchase Now
        </Button>,
      ]}
    >
      <div>
        <Title level={4} style={{ marginBottom: 4 }}>
          {pkg.name}
        </Title>
        <Text type="secondary">{pkg.duration}</Text>
        <Divider style={{ margin: "12px 0" }} />
        <Title level={2} style={{ color: "#1677ff", marginBottom: 16 }}>
          ${pkg.price.toFixed(2)}
          {pkg.price > 0 && (
            <Text type="secondary" style={{ fontSize: 14, marginLeft: 4 }}>
              {isAd ? " / 7 days" : " / mo"}
            </Text>
          )}
        </Title>

        <List
          dataSource={pkg.features}
          size="small"
          renderItem={(feature) => (
            <List.Item>
              <CheckCircle
                size={16}
                style={{ color: "#52c41a", marginRight: 8 }}
              />
              <Text>{feature}</Text>
            </List.Item>
          )}
        />
      </div>

      {!isAd && (
        <div style={{ marginTop: 12 }}>
          <Tag color="blue">{pkg.role?.replace(/_/g, " ")}</Tag>
        </div>
      )}
    </Card>
  );

  return (
    <div className="sm:p-6 p-2 max-w-[1300px] mx-auto bg-white min-h-screen">
      {/* Zillow-style Hero Heading */}
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <Title level={2} style={{ fontWeight: "bold", marginBottom: 16 }}>
          Partner with AksumBase to Grow Your Business
        </Title>
        <Paragraph
          style={{
            fontSize: 16,
            color: "#555",
            maxWidth: 700,
            margin: "0 auto",
          }}
        >
          Reach millions of buyers, sellers and renters on the largest real
          estate network on the web.
        </Paragraph>
        <Text strong style={{ fontSize: 15, color: "#1677ff" }}>
          Select your industry to get started
        </Text>
      </div>

      {/* Subscription Section */}
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <Title level={3} style={{ marginBottom: 20 }}>
            Subscription Packages
          </Title>
          <Row gutter={[24, 24]}>
            {isPlansLoading
              ? Array(3)
                  .fill(null)
                  .map((_, i) => (
                    <Col xs={24} sm={12} lg={8} key={i}>
                      <LoadingCard />
                    </Col>
                  ))
              : packages?.map((pkg) => (
                  <Col xs={24} sm={12} lg={8} key={pkg.id}>
                    {renderPackageCard(pkg)}
                  </Col>
                ))}
          </Row>
        </Col>

        {/* Advertisement Section */}
        <Col span={24} style={{ marginTop: 48 }}>
          <Title level={3} style={{ marginBottom: 20 }}>
            Advertisement Packages
          </Title>
          <Row gutter={[24, 24]}>
            {adPackages.map((pkg) => (
              <Col xs={24} sm={12} lg={8} key={pkg.id}>
                {renderPackageCard(pkg, true)}
              </Col>
            ))}
          </Row>
        </Col>
      </Row>

      {/* Purchase Modal */}
      <Modal
        title={`Purchase: ${selectedPackage?.name || ""}`}
        visible={modalVisible}
        onOk={handleModalOk}
        onCancel={() => {
          setModalVisible(false);
          form.resetFields();
          setSelectedPackage(null);
        }}
        okText="Submit"
        cancelText="Cancel"
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="message"
            label="Message"
            rules={[{ required: true, message: "Message is required" }]}
          >
            <Input.TextArea rows={3} />
          </Form.Item>

          {/* <Form.Item
            name="passport"
            label="Passport Number"
            rules={[{ required: true, message: "Passport number is required" }]}
          >
            <Input />
          </Form.Item> */}

          <Form.Item
            name="image"
            label="Upload Passport Image"
            valuePropName="fileList"
            getValueFromEvent={(e) => (Array.isArray(e) ? e : e && e.fileList)}
            rules={[{ required: true, message: "Image is required" }]}
          >
            <Upload beforeUpload={() => false} maxCount={1} accept="image/*">
              <Button icon={<UploadCloud />}>Select Image</Button>
            </Upload>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Advertise;
