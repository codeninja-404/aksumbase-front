import {
  message as antdMessage,
  Button,
  Card,
  Col,
  Divider,
  Form,
  Input,
  List,
  Modal,
  Row,
  Skeleton,
  Tag,
  Typography,
} from "antd";
import { CheckCircle } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../context/AuthContext";
import apiRequest from "../../../lib/apiRequest";
import CreatePackageModal from "./CreatePackageModal";

const { Title, Text } = Typography;

const SubscriptionPackages = () => {
  const { currentUser } = useContext(AuthContext);
  const [apiPackages, setApiPackages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [form] = Form.useForm();

  const isAdmin =
    currentUser?.role === "admin" || currentUser?.role === "super_admin";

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
    try {
      await form.validateFields();
      setIsUpdating(true);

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
      }
    } catch (err) {
      antdMessage.error("Update failed");
    } finally {
      setIsUpdating(false);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-[1400px] mx-auto p-6">
        <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
          <Title level={3} className="text-gray-800">
            Admin Role Packages
          </Title>
          <Button type="primary" loading disabled>
            Loading Packages...
          </Button>
        </div>
        <Row gutter={[24, 24]}>
          {[1, 2, 3].map((n) => (
            <Col xs={24} sm={12} lg={8} key={n}>
              <Card
                className="rounded-lg shadow-md"
                bodyStyle={{ padding: 24 }}
              >
                <Skeleton active paragraph={{ rows: 6 }} />
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto p-6">
      <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
        <Title level={3} className="text-gray-900 font-semibold">
          Admin Role Packages
        </Title>
        <CreatePackageModal fetchPackages={fetchPackages} />
      </div>

      {apiPackages.length === 0 ? (
        <Text type="secondary" className="text-center block mt-12">
          No role packages available.
        </Text>
      ) : (
        <Row gutter={[24, 24]}>
          {apiPackages.map((pkg) => (
            <Col xs={24} sm={12} lg={8} key={pkg.id}>
              <Card
                bordered={false}
                className="h-full rounded-lg shadow hover:shadow-lg transition-shadow duration-300 flex flex-col p-5 h-fit"
                bodyStyle={{ flexGrow: 1 }}
              >
                <Title level={4} className="mb-1 text-indigo-700 capitalize">
                  {pkg.name}
                </Title>
                <Text type="secondary" className="mb-3 font-medium">
                  {pkg.durationDays} days access
                </Text>
                <Title level={2} className="mb-4 text-indigo-600">
                  ${pkg.price.toFixed(2)}
                </Title>
                <Divider className="my-2" />
                <List
                  size="small"
                  dataSource={pkg.features}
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
                {pkg?.roleName && (
                  <Tag
                    color="purple"
                    className="uppercase tracking-wider font-semibold mb-4"
                    style={{
                      borderRadius: 6,
                      padding: "4px 10px",
                      fontSize: 12,
                    }}
                  >
                    {pkg.roleName.replace(/_/g, " ")}
                  </Tag>
                )}
                {isAdmin && (
                  <Button
                    type="primary"
                    block
                    onClick={() => openEditModal(pkg)}
                    className="mt-auto"
                  >
                    Update Package
                  </Button>
                )}
              </Card>
            </Col>
          ))}
        </Row>
      )}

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
        confirmLoading={isUpdating}
        centered
        destroyOnClose
        width={480}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Package Name"
            rules={[{ required: true, message: "Please enter package name" }]}
          >
            <Input placeholder="Enter package name" />
          </Form.Item>
          <Form.Item
            name="price"
            label="Price ($)"
            rules={[{ required: true, message: "Please enter price" }]}
          >
            <Input
              type="number"
              min={0}
              step={0.01}
              placeholder="Enter price in USD"
            />
          </Form.Item>
          <Form.Item
            name="durationDays"
            label="Duration (days)"
            rules={[{ required: true, message: "Please enter duration" }]}
          >
            <Input type="number" min={1} placeholder="Number of days" />
          </Form.Item>
          <Form.Item
            name="features"
            label="Features (comma separated)"
            rules={[
              {
                required: true,
                message: "Please enter at least one feature",
              },
            ]}
          >
            <Input placeholder="Feature1, Feature2, Feature3" />
          </Form.Item>
          <Form.Item name="roleName" label="Role Name">
            <Input readOnly disabled />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default SubscriptionPackages;
