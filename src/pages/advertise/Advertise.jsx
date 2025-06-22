import {
  Button,
  Card,
  Col,
  Divider,
  Form,
  List,
  Modal,
  Row,
  Tag,
  Tooltip,
  Typography,
  message as antdMessage,
  Badge,
} from "antd";
import { CheckCircle, Info } from "lucide-react";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import apiRequest from "../../lib/apiRequest";
import useGetRolePack from "../../shared/hooks/useGetRolePack";

const { Title, Text, Paragraph } = Typography;

export const LoadingCard = () => {
  return (
    <div className="w-full h-[360px] p-4 rounded-xl shadow animate-pulse bg-white flex flex-col justify-between">
      <div className="space-y-3">
        <div className="h-6 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-1/3" />
        <div className="h-1 bg-gray-100 w-full rounded my-2" />
        <div className="h-8 bg-gray-200 rounded w-1/2" />
        <ul className="space-y-2 mt-3">
          {[...Array(3)].map((_, idx) => (
            <li key={idx} className="h-4 bg-gray-100 rounded w-5/6" />
          ))}
        </ul>
      </div>
      <div className="h-10 bg-gray-300 rounded-lg w-full mt-4" />
    </div>
  );
};

const Advertise = () => {
  const navigate = useNavigate();
  const {
    packages: apiPackages,
    isLoading: isPlansLoading,
    error,
  } = useGetRolePack();
  const { currentUser } = useContext(AuthContext);
  const [modalVisible, setModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [form] = Form.useForm();

  // Map API response to package format with defensive checks
  const packages = Array.isArray(apiPackages?.allPackages)
    ? apiPackages.allPackages.map((pkg) => ({
        id: pkg.id,
        name: pkg.name,
        role: pkg.roleName,
        price: pkg.price,
        duration: `${pkg.durationDays} days`,
        features: Array.isArray(pkg.features) ? pkg.features : [],
        type: "subscription",
      }))
    : [];

  // Get active subscription and package
  const activeSubscription =
    apiPackages?.userPurchase?.isActive &&
    apiPackages?.userPurchase?.rolePackageId
      ? {
          packageId: apiPackages.userPurchase.rolePackageId,
          status: "active",
        }
      : null;

  const activePackage = activeSubscription
    ? packages.find((pkg) => pkg.id === activeSubscription.packageId) || null
    : null;

  // Calculate currentRole after packages is defined
  const currentRole =
    currentUser?.role ||
    (activeSubscription && packages.length > 0
      ? packages.find((p) => p.id === activeSubscription.packageId)?.role ||
        "user"
      : "user");

  const adPackages = [
    {
      id: "listing_boost",
      name: "Listing Boost",
      price: 9.99,
      duration: "7 days",
      features: [
        "Top placement in search results and maps",
        "Premium sponsored badge",
        "Enhanced listing visibility",
      ],
      type: "advertisement",
    },
    {
      id: "profile_boost",
      name: "Profile Boost",
      price: 14.99,
      duration: "7 days",
      features: [
        "Highlighted in Agent Finder",
        "Premium sponsored badge",
        "Priority profile placement",
      ],
      type: "advertisement",
    },
    {
      id: "combo_boost",
      name: "Combo Boost",
      price: 19.99,
      duration: "7 days",
      features: [
        "Combined listing and profile boost",
        "Premium sponsored badge",
        "Maximum visibility package",
      ],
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
    setIsPurchasing(true);
    try {
      const formData = new FormData();
      formData.append("rolePackageId", selectedPackage.id);

      const res = await apiRequest.post("/purchase-intent", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        window.location.href = res.data.url;
        antdMessage.success("Redirecting to payment...");
        setModalVisible(false);
        setSelectedPackage(null);
        form.resetFields();
      }
    } catch (error) {
      console.error("Purchase error:", error);
      antdMessage.error(
        error?.response?.data?.error?.toString() ||
          "Failed to complete the purchase. Please try again."
      );
    } finally {
      setIsPurchasing(false);
    }
  };

  const openDeleteModal = () => {
    if (!currentUser || !currentUser.id) {
      antdMessage.error("Please log in to manage your subscription.");
      navigate("/login");
      return;
    }
    setDeleteModalVisible(true);
  };

  const handleDeleteSubscription = async () => {
    setIsDeleting(true);
    try {
      const res = await apiRequest.delete(
        `/subscription/${apiPackages?.userPurchase?.id}`
      );
      if (res.data.success) {
        antdMessage.success("Subscription deleted successfully.");
        setDeleteModalVisible(false);
        window.location.reload(); // Refresh to update UI
      }
    } catch (error) {
      console.error("Delete subscription error:", error);
      antdMessage.error(
        error?.response?.data?.error?.toString() ||
          "Failed to delete subscription. Please try again."
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const renderPackageCard = (pkg, isAd = false, isActive = false) => (
    <Card
      key={pkg.id}
      hoverable={!isActive}
      bordered={false}
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        borderRadius: 10,
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        background: "#ffffff",
        transition: isActive
          ? "none"
          : "transform 0.2s ease, box-shadow 0.2s ease",
        padding: "16px",
      }}
      className={`package-card ${
        isActive ? "" : "hover:-translate-y-1 hover:shadow-lg"
      }`}
    >
      <div style={{ position: "relative" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 8,
          }}
        >
          <Title
            level={4}
            style={{ margin: 0, fontWeight: 600, color: "#1a1a1a" }}
          >
            {pkg.name}
          </Title>
          <Tooltip
            title={isAd ? "Advertisement Package" : "Subscription Package"}
          >
            <Info size={14} style={{ color: "#8c8c8c" }} />
          </Tooltip>
        </div>
        {isActive && (
          <Badge
            status="success"
            text="Active"
            style={{ position: "absolute", top: 0, right: 0, fontSize: 12 }}
          />
        )}
        <Text
          type="secondary"
          style={{ fontSize: 13, display: "block", marginBottom: 8 }}
        >
          {pkg.duration}
        </Text>
        <Divider style={{ margin: "8px 0", borderColor: "#e8e8e8" }} />
        <Title
          level={2}
          style={{
            color: "#1677ff",
            margin: "0 0 12px 0",
            fontWeight: 700,
            fontSize: 24,
          }}
        >
          ${pkg.price.toFixed(2)}
          {pkg.price > 0 && (
            <Text type="secondary" style={{ fontSize: 13, marginLeft: 6 }}>
              {isAd ? " / 7 days" : " / mo"}
            </Text>
          )}
        </Title>

        <List
          dataSource={pkg.features}
          size="small"
          renderItem={(feature) => (
            <List.Item style={{ padding: "6px 0", border: "none" }}>
              <CheckCircle
                size={16}
                style={{ color: "#52c41a", marginRight: 8, flexShrink: 0 }}
              />
              <Text style={{ fontSize: 14, color: "#262626" }}>{feature}</Text>
            </List.Item>
          )}
        />
      </div>

      <div style={{ marginTop: 16 }}>
        {isActive ? (
          <Button
            type="danger"
            block
            size="large"
            loading={isDeleting}
            disabled={isDeleting}
            onClick={openDeleteModal}
            style={{
              borderRadius: 6,
              padding: "6px 12px",
              fontWeight: 500,
              fontSize: 15,
              height: 40,
              background: isDeleting ? "#d9d9d9" : "#ff4d4f",
              border: "none",
              transition: "all 0.2s ease",
            }}
            className="hover:scale-[1.02] hover:shadow-sm"
          >
            Delete Subscription
          </Button>
        ) : (
          <Button
            type="primary"
            block
            size="large"
            loading={isPurchasing}
            disabled={isPurchasing}
            onClick={() => openPurchaseModal(pkg)}
            style={{
              borderRadius: 6,
              padding: "6px 12px",
              fontWeight: 500,
              fontSize: 15,
              height: 40,
              background: isPurchasing ? "#d9d9d9" : "#1677ff",
              border: "none",
              transition: "all 0.2s ease",
            }}
            className="hover:scale-[1.02] hover:shadow-sm"
          >
            Purchase Now
          </Button>
        )}
      </div>

      {!isAd && pkg.role && (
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
            {pkg.role.replace(/_/g, " ")}
          </Tag>
        </div>
      )}
    </Card>
  );

  // Handle error state from the hook
  if (error) {
    return (
      <div className="sm:p-8 p-4 max-w-[1400px] mx-auto bg-gray-50 min-h-screen">
        <Title level={2} style={{ color: "#ff4d4f", textAlign: "center" }}>
          Error Loading Packages
        </Title>
        <Paragraph style={{ textAlign: "center", color: "#595959" }}>
          Unable to load subscription packages. Please try again later or
          contact support.
        </Paragraph>
      </div>
    );
  }

  return (
    <div className="sm:p-8 p-4 max-w-[1400px] mx-auto bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div
        style={{
          textAlign: "center",
          marginBottom: 48,
          padding: "32px 16px",
          background: "linear-gradient(145deg, #f0f5ff, #e6f0ff)",
          borderRadius: 16,
        }}
      >
        <Title
          level={2}
          style={{ fontWeight: 800, marginBottom: 16, color: "#1a1a1a" }}
        >
          Grow Your Business with AksumBase
        </Title>
        <Paragraph
          style={{
            fontSize: 17,
            color: "#4b4b4b",
            maxWidth: 800,
            margin: "0 auto 16px",
            lineHeight: 1.6,
          }}
        >
          Connect with millions of buyers, sellers, and renters on the largest
          real estate network on the web. Choose a plan that suits your needs
          and start growing today.
        </Paragraph>
        <Text strong style={{ fontSize: 16, color: "#1677ff" }}>
          Select a package to get started
        </Text>
      </div>

      {/* Subscription Section */}
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <Title
            level={3}
            style={{ marginBottom: 20, fontWeight: 700, color: "#1a1a1a" }}
          >
            {activePackage
              ? "Your Active Subscription"
              : "Subscription Packages"}
          </Title>
          <Row gutter={[24, 24]}>
            {isPlansLoading ? (
              Array(3)
                .fill(null)
                .map((_, i) => (
                  <Col xs={24} sm={12} lg={8} key={i}>
                    <LoadingCard />
                  </Col>
                ))
            ) : activePackage ? (
              <Col xs={24} sm={12} lg={8}>
                {renderPackageCard(activePackage, false, true)}
              </Col>
            ) : packages.length === 0 ? (
              <Col span={24}>
                <Paragraph style={{ textAlign: "center", color: "#595959" }}>
                  No subscription packages available at the moment.
                </Paragraph>
              </Col>
            ) : (
              packages.map((pkg) => (
                <Col xs={24} sm={12} lg={8} key={pkg.id}>
                  {renderPackageCard(pkg)}
                </Col>
              ))
            )}
          </Row>
        </Col>

        {/* Advertisement Section */}
        <Col span={24} style={{ marginTop: 48 }}>
          <Title
            level={3}
            style={{ marginBottom: 20, fontWeight: 700, color: "#1a1a1a" }}
          >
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
        title={`Purchase ${selectedPackage?.name || ""}`}
        open={modalVisible}
        onOk={handleModalOk}
        onCancel={() => {
          setModalVisible(false);
          form.resetFields();
          setSelectedPackage(null);
        }}
        okText="Proceed to Payment"
        cancelText="Cancel"
        confirmLoading={isPurchasing}
        okButtonProps={{
          style: { borderRadius: 6, padding: "6px 12px", fontWeight: 500 },
        }}
        cancelButtonProps={{
          style: { borderRadius: 6, padding: "6px 12px" },
        }}
      >
        <div style={{ marginBottom: 20 }}>
          <Paragraph style={{ fontSize: 16, color: "#262626" }}>
            Confirm your purchase of <strong>{selectedPackage?.name}</strong>{" "}
            for <strong>${selectedPackage?.price?.toFixed(2)}</strong>
            {selectedPackage?.type === "advertisement" ? " / 7 days" : " / mo"}.
          </Paragraph>
          <Paragraph style={{ fontSize: 14, color: "#595959" }}>
            You'll be redirected to our secure payment processor to complete the
            transaction.
          </Paragraph>
        </div>
      </Modal>

      {/* Delete Subscription Modal */}
      <Modal
        title="Delete Subscription"
        open={deleteModalVisible}
        onOk={handleDeleteSubscription}
        onCancel={() => setDeleteModalVisible(false)}
        okText="Confirm Delete"
        cancelText="Cancel"
        confirmLoading={isDeleting}
        okButtonProps={{
          style: {
            borderRadius: 6,
            padding: "6px 12px",
            fontWeight: 500,
            background: "#ff4d4f",
            border: "none",
          },
        }}
        cancelButtonProps={{
          style: { borderRadius: 6, padding: "6px 12px" },
        }}
      >
        <div style={{ marginBottom: 20 }}>
          <Paragraph style={{ fontSize: 16, color: "#262626" }}>
            Are you sure you want to delete your active subscription (
            <strong>{activePackage?.name}</strong>)?
          </Paragraph>
          <Paragraph style={{ fontSize: 14, color: "#595959" }}>
            This action cannot be undone, and your subscription benefits will
            end immediately.
          </Paragraph>
        </div>
      </Modal>
    </div>
  );
};

export default Advertise;
