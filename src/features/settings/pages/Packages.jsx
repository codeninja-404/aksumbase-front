import { CheckCircleOutlined, InfoCircleOutlined } from "@ant-design/icons";
import {
  message as antdMessage,
  Badge,
  Button,
  Card,
  Col,
  Divider,
  Form,
  List,
  Modal,
  Row,
  Tooltip,
  Typography,
} from "antd";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext";
import apiRequest from "../../../lib/apiRequest";

const { Title, Text, Paragraph } = Typography;

// Countdown function
const getCountdown = (endDate) => {
  if (!endDate) return "N/A";
  const now = new Date();
  const expiry = new Date(endDate);
  const diffTime = expiry - now;
  if (diffTime <= 0) return "Expired";
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return `${diffDays} days`;
};

// Loading Card Component
const LoadingCard = () => (
  <div className="w-full h-[360px] p-4 rounded-lg bg-white border border-[#E0E0E0] animate-pulse flex flex-col justify-between">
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

const Packages = () => {
  const navigate = useNavigate();
  const { currentUser } = useContext(AuthContext);
  const [apiPackages, setApiPackages] = useState(null);
  const [userPurchaseData, setUserPurchaseData] = useState(null);
  const [isPlansLoading, setIsPlansLoading] = useState(false);
  const [error, setError] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalRenewVisible, setModalRenewVisible] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [form] = Form.useForm();
  console.log(userPurchaseData, "userPurchaseData");
  // Fetch data from /user/role-package-purchase
  useEffect(() => {
    const fetchPackagesData = async () => {
      if (!currentUser?.id) return;
      try {
        setIsPlansLoading(true);
        const res = await apiRequest.get(
          `/user/role-package-purchase?userId=${encodeURIComponent(
            currentUser.id
          )}`
        );
        if (res.data.success) {
          setApiPackages(res.data);
          setUserPurchaseData(res.data.userPurchase);
        } else {
          throw new Error(res.data.message || "Failed to fetch packages");
        }
      } catch (err) {
        setError(err);
        setApiPackages(null);
        console.error("Error fetching packages:", err);
      } finally {
        setIsPlansLoading(false);
      }
    };

    fetchPackagesData();
  }, [currentUser?.id]);

  // Map API packages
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

  // Map active subscription
  const activeSubscription = apiPackages?.userPurchase
    ? {
        id: apiPackages.userPurchase.id,
        packageId: apiPackages.userPurchase.rolePackageId,
        type: "subscription",
        isActive: apiPackages.userPurchase.isActive,
        price: apiPackages.rolePackage?.price,
        roleName: apiPackages.rolePackage?.roleName,
        durationDays: apiPackages.rolePackage?.durationDays,
        startDate: apiPackages.userPurchase.startDate,
        endDate: apiPackages.userPurchase.endDate,
        amount: apiPackages.userPurchase.transaction?.amount,
        currency: apiPackages.userPurchase.transaction?.currency,
        paymentMethod: apiPackages.userPurchase.transaction?.method,
        transactionStatus: apiPackages.userPurchase.transaction?.status,
        invoiceUrl: apiPackages.userPurchase.transaction?.invoiceUrl,
      }
    : null;

  // Determine if subscription packages should be shown
  const showSubscriptionPackages =
    !apiPackages?.userPurchase?.isActive ||
    apiPackages?.userPurchase?.isExpired;

  // Static advertisement packages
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

  // const openRenewPurchaseModal = (pkg) => {
  //   if (!currentUser || !currentUser.id) {
  //     antdMessage.error("Please log in to make a purchase.");
  //     navigate("/login");
  //     return;
  //   }
  //   setSelectedPackage(pkg);
  //   setModalRenewVisible(true);
  // };

  const openRenewPurchaseModal = (pkg) => {
    if (!currentUser || !currentUser.id) {
      antdMessage.error("Please log in to make a purchase.");
      navigate("/login");
      return;
    }
    // Ensure the selectedPackage has the correct rolePackageId and price
    setSelectedPackage({
      id: pkg.rolePackageId, // Use rolePackageId from userPurchase
      name: pkg.rolePackage?.name || "Unknown Package",
      price: pkg.rolePackage?.price || 0, // Use price from rolePackage
    });
    setModalRenewVisible(true);
  };
  const handleRenewModalOk = async () => {
    setIsPurchasing(true);
    try {
      const formData = new FormData();
      formData.append("rolePackageId", selectedPackage.id);

      const res = await apiRequest.post(
        "/user/role-renew-purchase-intent",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      if (res.data.success) {
        window.location.href = res.data.url;
        antdMessage.success("Redirecting to payment...");
        setModalRenewVisible(false);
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

  const renderPackageCard = (pkg, isAd = false, isActive = false) => (
    <Card
      key={pkg.id}
      hoverable={!isActive}
      bordered={true}
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        borderRadius: "6px",
        border: "1px solid #E0E0E0",
        padding: 16,
        background: "#FFFFFF",
      }}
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
            style={{ margin: 0, fontWeight: 600, color: "#2C3E50" }}
            className="capitalize"
          >
            {pkg.name}
          </Title>
          <InfoCircleOutlined style={{ fontSize: 14, color: "#7F8C8D" }} />
        </div>
        {isActive && (
          <Badge
            status="success"
            text="Active"
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              fontSize: 12,
              color: "#52C41A",
            }}
          />
        )}
        <Text
          type="secondary"
          style={{
            fontSize: 13,
            display: "block",
            marginBottom: 8,
            color: "#7F8C8D",
          }}
        >
          {pkg.duration}
        </Text>
        <Divider style={{ margin: "8px 0", borderColor: "#E0E0E0" }} />
        <Title
          level={2}
          style={{
            color: "#005EFF",
            margin: "0 0 12px 0",
            fontWeight: 700,
            fontSize: 24,
          }}
        >
          ${pkg.price.toFixed(2)}
          {pkg.price > 0 && (
            <Text
              type="secondary"
              style={{ fontSize: 13, marginLeft: 6, color: "#7F8C8D" }}
            >
              {isAd ? " / 7 days" : " / mo"}
            </Text>
          )}
        </Title>
        <List
          dataSource={pkg.features}
          size="small"
          renderItem={(feature) => (
            <List.Item style={{ padding: "6px 0", border: "none" }}>
              <CheckCircleOutlined
                style={{ color: "#52C41A", marginRight: 8, fontSize: 14 }}
              />
              <Text style={{ fontSize: 13, color: "#333333" }}>{feature}</Text>
            </List.Item>
          )}
        />
      </div>
      <div style={{ marginTop: 16 }}>
        <Button
          type="primary"
          block
          size="middle"
          loading={isPurchasing}
          disabled={
            isPurchasing || (isActive && !apiPackages?.userPurchase?.isExpired)
          }
          onClick={() => openPurchaseModal(pkg)}
          style={{
            borderRadius: 6,
            padding: "6px 12px",
            fontWeight: 500,
            fontSize: 13,
            height: 36,
            backgroundColor: "#005EFF",
            borderColor: "#005EFF",
            color: "#FFFFFF",
          }}
          className="hover:bg-[#52C41A] hover:border-[#52C41A]"
        >
          {isActive && apiPackages?.userPurchase?.isExpired
            ? "Renew Now"
            : "Purchase Now"}
        </Button>
      </div>
    </Card>
  );

  if (error) {
    return (
      <div className="py-12 max-w-6xl mx-auto">
        <Title level={2} style={{ color: "#2C3E50", textAlign: "center" }}>
          Error Loading Packages
        </Title>
        <Paragraph style={{ textAlign: "center", color: "#7F8C8D" }}>
          Unable to load subscription packages: {error.message}. Please try
          again later or contact support.
        </Paragraph>
      </div>
    );
  }

  return (
    <div className=" max-w-6xl mx-auto">
      {/* Hero Section */}
      <div
        style={{
          textAlign: "center",
          marginBottom: 32,
          padding: "32px 16px",
          background: "linear-gradient(145deg, #E6F0FA, #F0FAF0)",
          borderRadius: 6,
        }}
      >
        <Title
          level={1}
          style={{ fontWeight: 600, marginBottom: 12, color: "#2C3E50" }}
        >
          Grow Your Business with AksumBase
        </Title>
        <Paragraph
          style={{
            fontSize: 16,
            color: "#7F8C8D",
            maxWidth: 800,
            margin: "0 auto 16px",
            lineHeight: 1.6,
          }}
        >
          Connect with millions of buyers, sellers, and renters on the largest
          real estate network on the web. Choose a plan that suits your needs
          and start growing today.
        </Paragraph>
        <Text style={{ fontSize: 16, color: "#005EFF" }}>
          Select a package to get started
        </Text>
      </div>

      {/* Active Subscription Section */}
      <Row gutter={[24, 24]} justify="center">
        <Col xs={24}>
          <Card
            title="Active Subscription"
            style={{
              borderRadius: 6,
              border: "1px solid #E0E0E0",
              padding: 16,
              backgroundColor: "#FFFFFF",
            }}
            headStyle={{ fontSize: 16, color: "#2C3E50", padding: "8px 12px" }}
            bodyStyle={{ padding: 12 }}
          >
            {isPlansLoading ? (
              <Text style={{ fontSize: 13, color: "#7F8C8D" }}>Loading...</Text>
            ) : userPurchaseData ? (
              <Card
                bordered
                style={{
                  height: "100%",
                  borderRadius: 6,
                  padding: 16,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  background: "#FFFFFF",
                  border: "1px solid #E0E0E0",
                }}
              >
                <div>
                  {/* Header */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Title
                      level={5}
                      style={{ margin: 0, fontWeight: 600, color: "#2C3E50" }}
                      className="capitalize"
                    >
                      {userPurchaseData?.rolePackage?.name || "No Package"}
                    </Title>
                    <Tooltip title="Package Info">
                      <InfoCircleOutlined
                        style={{ fontSize: 16, color: "#7F8C8D" }}
                      />
                    </Tooltip>
                  </div>

                  {/* Status Badge */}
                  <div className="mt-1 mb-2">
                    {userPurchaseData?.isActive ? (
                      <Badge status="success" text="Active" />
                    ) : userPurchaseData?.isExpired ? (
                      <Badge status="error" text="Expired" />
                    ) : (
                      <Badge status="warning" text="Pending Approval" />
                    )}
                  </div>

                  {/* Duration */}
                  <Text type="secondary" style={{ fontSize: 13 }}>
                    Duration: {userPurchaseData?.rolePackage?.durationDays || 0}{" "}
                    Days
                  </Text>

                  <Divider
                    style={{ margin: "12px 0", borderColor: "#E0E0E0" }}
                  />

                  {/* Pricing */}
                  <Title
                    level={3}
                    style={{ color: "#005EFF", marginBottom: 12 }}
                  >
                    $
                    {userPurchaseData?.rolePackage?.price?.toFixed(2) || "0.00"}
                  </Title>

                  {/* Features */}
                  <List
                    dataSource={userPurchaseData?.rolePackage?.features || []}
                    size="small"
                    renderItem={(feature) => (
                      <List.Item style={{ padding: "6px 0", border: "none" }}>
                        <CheckCircleOutlined
                          style={{
                            color: "#52C41A",
                            marginRight: 8,
                            fontSize: 14,
                          }}
                        />
                        <Text style={{ fontSize: 13, color: "#333" }}>
                          {feature}
                        </Text>
                      </List.Item>
                    )}
                  />

                  {/* Invoice */}
                  {/* {userPurchaseData?.transactions?.[0]?.invoiceUrl && (
                    <Text
                      type="secondary"
                      style={{ fontSize: 13, display: "block", marginTop: 8 }}
                    >
                      <a
                        href={userPurchaseData.transactions[0].invoiceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "#005EFF" }}
                      >
                        View Invoice
                      </a>
                    </Text>
                  )} */}
                </div>

                {/* CTA Button */}
                <div style={{ marginTop: 16 }}>
                  {userPurchaseData?.isActive ? (
                    <Button
                      type="primary"
                      block
                      style={{
                        height: 38,
                        borderRadius: 6,
                        fontWeight: 500,
                        backgroundColor: "#52C41A",
                        borderColor: "#52C41A",
                      }}
                    >
                      Active Package
                    </Button>
                  ) : userPurchaseData?.isExpired ? (
                    <Button
                      type="primary"
                      block
                      onClick={() => openRenewPurchaseModal(userPurchaseData)}
                      style={{
                        height: 38,
                        borderRadius: 6,
                        fontWeight: 500,
                        backgroundColor: "#E91E63",
                        borderColor: "#E91E63",
                      }}
                    >
                      Renew Subscription
                    </Button>
                  ) : (
                    <Button
                      block
                      disabled
                      style={{
                        height: 38,
                        borderRadius: 6,
                        fontWeight: 500,
                        backgroundColor: "#FFA500",
                        borderColor: "#FFA500",
                        color: "#fff",
                      }}
                    >
                      Pending Approval
                    </Button>
                  )}
                </div>
              </Card>
            ) : (
              <Text style={{ fontSize: 13, color: "#7F8C8D" }}>
                No active subscriptions found.
              </Text>
            )}
          </Card>
        </Col>

        {/* Subscription Packages Section */}
        {showSubscriptionPackages && (
          <Col xs={24} style={{ marginTop: 32 }}>
            <Title
              level={2}
              style={{
                textAlign: "center",
                color: "#2C3E50",
                marginBottom: 32,
              }}
            >
              Subscription Packages
            </Title>
            <Row gutter={[16, 16]} justify="center">
              {isPlansLoading ? (
                Array(3)
                  .fill(null)
                  .map((_, i) => (
                    <Col xs={24} sm={12} lg={8} key={i}>
                      <LoadingCard />
                    </Col>
                  ))
              ) : packages.length === 0 ? (
                <Col span={24}>
                  <Paragraph style={{ textAlign: "center", color: "#7F8C8D" }}>
                    No subscription packages available at the moment.
                  </Paragraph>
                </Col>
              ) : (
                packages.map((pkg) => (
                  <Col xs={24} sm={12} lg={8} key={pkg.id}>
                    {renderPackageCard(
                      pkg,
                      false,
                      pkg.id === activeSubscription?.packageId
                    )}
                  </Col>
                ))
              )}
            </Row>
          </Col>
        )}

        {/* Advertisement Packages Section */}
        {/* <Col xs={24} style={{ marginTop: 32 }}>
          <Title
            level={2}
            style={{ textAlign: "center", color: "#2C3E50", marginBottom: 32 }}
          >
            Advertisement Packages
          </Title>
          <Row gutter={[16, 16]} justify="center">
            {adPackages.map((pkg) => (
              <Col xs={24} sm={12} lg={8} key={pkg.id}>
                {renderPackageCard(pkg, true)}
              </Col>
            ))}
          </Row>
        </Col> */}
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
          style: {
            borderRadius: 6,
            backgroundColor: "#005EFF",
            borderColor: "#005EFF",
            color: "#FFFFFF",
          },
        }}
        cancelButtonProps={{ style: { borderRadius: 6 } }}
      >
        <div style={{ marginBottom: 20 }}>
          <Paragraph style={{ fontSize: 16, color: "#2C3E50" }}>
            Confirm your purchase of <strong>{selectedPackage?.name}</strong>{" "}
            for <strong>${selectedPackage?.price?.toFixed(2)}</strong>
            {selectedPackage?.type === "advertisement" ? " / 7 days" : " / mo"}.
          </Paragraph>
          <Paragraph style={{ fontSize: 13, color: "#7F8C8D" }}>
            You'll be redirected to our secure payment processor to complete the
            transaction.
          </Paragraph>
        </div>
      </Modal>

      {/* Renew Purchase Modal */}
      {/* <Modal
        title={`Renew ${selectedPackage?.name || ""}`}
        open={modalRenewVisible}
        onOk={handleRenewModalOk}
        onCancel={() => {
          setModalRenewVisible(false);
          form.resetFields();
          setSelectedPackage(null);
        }}
        okText="Proceed to Payment"
        cancelText="Cancel"
        confirmLoading={isPurchasing}
        okButtonProps={{
          style: {
            borderRadius: 6,
            backgroundColor: "#005EFF",
            borderColor: "#005EFF",
            color: "#FFFFFF",
          },
        }}
        cancelButtonProps={{ style: { borderRadius: 6 } }}
      >
        <div style={{ marginBottom: 20 }}>
          <Paragraph style={{ fontSize: 16, color: "#2C3E50" }}>
            Confirm your renew purchase of{" "}
            <strong>{selectedPackage?.name}</strong> for{" "}
            <strong>${selectedPackage?.price?.toFixed(2)}</strong>.
          </Paragraph>
          <Paragraph style={{ fontSize: 13, color: "#7F8C8D" }}>
            You'll be redirected to our secure payment processor to complete the
            transaction.
          </Paragraph>
        </div>
      </Modal> */}

      <Modal
        title={`Renew ${selectedPackage?.name || ""}`}
        open={modalRenewVisible}
        onOk={handleRenewModalOk}
        onCancel={() => {
          setModalRenewVisible(false);
          form.resetFields();
          setSelectedPackage(null);
        }}
        okText="Proceed to Payment"
        cancelText="Cancel"
        confirmLoading={isPurchasing}
        okButtonProps={{
          style: {
            borderRadius: 6,
            backgroundColor: "#005EFF",
            borderColor: "#005EFF",
            color: "#FFFFFF",
          },
        }}
        cancelButtonProps={{ style: { borderRadius: 6 } }}
      >
        <div style={{ marginBottom: 20 }}>
          <Paragraph style={{ fontSize: 16, color: "#2C3E50" }}>
            Confirm your renewal of <strong>{selectedPackage?.name}</strong> for{" "}
            <strong>${selectedPackage?.price?.toFixed(2)}</strong>.
          </Paragraph>
          <Paragraph style={{ fontSize: 13, color: "#7F8C8D" }}>
            You'll be redirected to our secure payment processor to complete the
            transaction.
          </Paragraph>
        </div>
      </Modal>
    </div>
  );
};

export default Packages;
