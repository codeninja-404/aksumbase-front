import React, { useState, useEffect, useContext } from "react";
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
  message as antdMessage,
} from "antd";
import { CheckCircle } from "lucide-react";
import apiRequest from "../../../lib/apiRequest";
import { AuthContext } from "../../../context/AuthContext";
import CreatePackageModal from "./CreatePackageModal";

const { Title, Text } = Typography;

const SubscriptionPackages = () => {
  const { currentUser } = useContext(AuthContext);
  const [apiPackages, setApiPackages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoading2, setIsLoading2] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [form] = Form.useForm();

  const isAdmin = currentUser?.role === "admin";

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    setIsLoading(true);
    try {
      const res = await apiRequest.get("/user/role-package-purchase");
      if (res.data?.allPackages) setApiPackages(res.data.allPackages);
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
      price: pkg.price,
      durationDays: pkg.durationDays,
      features: pkg.features?.join(", "),
      roleName: pkg.roleName,
      id: pkg.id,
    });
    setModalVisible(true);
  };

  const handleModalOk = async (id) => {
    setIsLoading2(true);
    try {
      const values = form.getFieldsValue();
      const payload = {
        name: values.name,
        price: parseFloat(values.price),
        durationDays: parseInt(values.durationDays),
        features: values.features.split(",").map((f) => f.trim()),
        roleName: values.roleName,
        id: id,
      };

      const res = await apiRequest.put(`role-package`, payload);
      if (res.data.data) {
        antdMessage.success("Package updated successfully");
        setModalVisible(false);
        setSelectedPackage(null);
        form.resetFields();
        fetchPackages();
        setIsLoading2(false);
      }
    } catch (err) {
      antdMessage.error("Update failed");
      setIsLoading2(false);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-[1400px] mx-auto sm:p-4">
        <div className="flex justify-between items-center flex-wrap">
          <Title
            level={3}
            className="!text-xl sm:!text-2xl md:!text-3xl font-semibold mb-6"
          >
            Admin Subscription Packages
          </Title>
          <Button disabled>Loading...</Button>
        </div>
        <Row gutter={[24, 24]}>
          {[1, 2, 3].map((n) => (
            <Col xs={24} sm={12} lg={8} key={n}>
              <Card className="h-full animate-pulse">
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-5"></div>
                <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
                <Divider />
                <div className="space-y-2">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="h-4 bg-gray-200 rounded w-full"
                    ></div>
                  ))}
                </div>
                <div className="mt-4 h-6 bg-gray-200 rounded w-24"></div>
                {isAdmin && (
                  <div className="mt-4 h-8 bg-gray-300 rounded"></div>
                )}
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto sm:p-4">
      <div className="flex justify-between items-center flex-wrap mb-3">
        <Title
          level={3}
          className="!text-xl sm:!text-2xl md:!text-3xl  font-semibold mb-6"
        >
          Admin Subscription Packages
        </Title>
        <CreatePackageModal fetchPackages={fetchPackages} />
      </div>
      <Row gutter={[24, 24]}>
        {apiPackages.map((pkg) => (
          <Col xs={24} sm={12} lg={8} key={pkg.id}>
            <Card bordered className="h-full">
              <Title level={4}>{pkg.name}</Title>
              <Text type="secondary">{pkg.durationDays} days</Text>
              <Title level={2} style={{ marginTop: 12 }}>
                ${pkg.price.toFixed(2)}
              </Title>
              <Divider />
              <List
                size="small"
                dataSource={pkg.features}
                renderItem={(item) => (
                  <List.Item>
                    <CheckCircle size={14} style={{ color: "#52c41a" }} />{" "}
                    {item}
                  </List.Item>
                )}
              />
              {pkg?.roleName && (
                <div style={{ marginTop: 12 }}>
                  <Tag
                    color="blue"
                    style={{
                      borderRadius: 4,
                      padding: "3px 6px",
                      fontWeight: 500,
                      fontSize: 12,
                    }}
                  >
                    {pkg.roleName.replace(/_/g, " ")}
                  </Tag>
                </div>
              )}
              {isAdmin && (
                <Button
                  block
                  className="mt-4"
                  onClick={() => openEditModal(pkg)}
                  type="primary"
                >
                  Update
                </Button>
              )}
            </Card>
          </Col>
        ))}
      </Row>

      <Modal
        title={`Update Package: ${selectedPackage?.name || ""}`}
        open={modalVisible}
        onOk={() => handleModalOk(selectedPackage.id)}
        onCancel={() => {
          setModalVisible(false);
          setSelectedPackage(null);
          form.resetFields();
        }}
        okText="Update"
        cancelText="Cancel"
        confirmLoading={isLoading2}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Package Name"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
          <Form.Item name="price" label="Price" rules={[{ required: true }]}>
            <Input type="number" />
          </Form.Item>
          <Form.Item
            name="durationDays"
            label="Duration Days"
            rules={[{ required: true }]}
          >
            <Input type="number" />
          </Form.Item>
          <Form.Item name="features" label="Features (comma separated)">
            <Input />
          </Form.Item>
          <Form.Item name="roleName" label="Role Name">
            <Input readOnly />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default SubscriptionPackages;
