import { useState, useEffect } from "react";
import { apiRequest } from "../../../lib/apiRequest";
import { toast } from "react-hot-toast";
import Swal from "sweetalert2";

import {
  Card,
  Tabs,
  Form,
  Input,
  Button,
  Modal,
  Skeleton,
  Upload,
  Checkbox,
} from "antd";
import { CheckIcon, CreditCardIcon, UploadCloud } from "lucide-react";
import { Cog6ToothIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
// import "./NodeComponent.css"; // For custom styles

const { TabPane } = Tabs;

const NodeComponent = () => {
  const [activeTab, setActiveTab] = useState("email");
  const [activeCmsTab, setActiveCmsTab] = useState("general");
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [form] = Form.useForm();
  const [settings, setSettings] = useState({
    email: {
      smtpHost: "",
      smtpPort: "",
      smtpUsername: "",
      smtpPassword: "",
    },
    payment: {
      stripeApiKey: "",
      paypalClientId: "",
    },
    cms: {
      general: {
        siteTitle: "",
        siteLogo: "",
        logoFile: null,
      },
      seo: {
        metaTitle: "",
        metaDescription: "",
      },
      social: {
        twitterApiKey: "",
        facebookAppId: "",
      },
    },
  });

  // Fetch settings
  useEffect(() => {
    const fetchSettings = async () => {
      setIsLoading(true);
      try {
        const [emailRes, paymentRes, cmsRes] = await Promise.all([
          apiRequest.get("/settings/email"),
          apiRequest.get("/settings/payment"),
          apiRequest.get("/settings/cms"),
        ]);

        if (
          emailRes.data.success &&
          paymentRes.data.success &&
          cmsRes.data.success
        ) {
          setSettings({
            email: emailRes.data.data || settings.email,
            payment: paymentRes.data.data || settings.payment,
            cms: cmsRes.data.data || settings.cms,
          });
        } else {
          toast.error("Failed to load settings.");
        }
      } catch (error) {
        console.error("Error fetching settings:", error);
        toast.error("Failed to load settings. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchSettings();
  }, []);

  // Handle modal open/close
  const openModal = (type) => {
    setModalType(type);
    setShowModal(true);
    form.setFieldsValue(
      type === "email"
        ? settings.email
        : type === "payment"
        ? settings.payment
        : type === "cms-general"
        ? settings.cms.general
        : type === "cms-seo"
        ? settings.cms.seo
        : settings.cms.social
    );
  };

  const closeModal = () => {
    setShowModal(false);
    setModalType("");
    form.resetFields();
    setSettings((prev) => ({
      ...prev,
      cms: {
        ...prev.cms,
        general: { ...prev.cms.general, logoFile: null },
      },
    }));
  };

  // Handle logo upload
  const handleLogoUpload = ({ file }) => {
    setSettings((prev) => ({
      ...prev,
      cms: {
        ...prev.cms,
        general: {
          ...prev.cms.general,
          logoFile: file,
          siteLogo: URL.createObjectURL(file),
        },
      },
    }));
  };

  // Handle save
  const handleSave = async (values) => {
    let data, endpoint, config;

    if (modalType === "email") {
      data = values;
      endpoint = "/settings/email";
    } else if (modalType === "payment") {
      if (!values.stripeApiKey && !values.paypalClientId) {
        toast.error("At least one payment gateway key is required.");
        return;
      }
      data = values;
      endpoint = "/settings/payment";
    } else if (modalType === "cms-general") {
      const formData = new FormData();
      formData.append("siteTitle", values.siteTitle);
      if (settings.cms.general.logoFile) {
        formData.append("siteLogo", settings.cms.general.logoFile);
      }
      data = formData;
      endpoint = "/settings/cms/general";
      config = { headers: { "Content-Type": "multipart/form-data" } };
    } else if (modalType === "cms-seo") {
      data = values;
      endpoint = "/settings/cms/seo";
    } else if (modalType === "cms-social") {
      if (!values.twitterApiKey && !values.facebookAppId) {
        toast.error("At least one social media key is required.");
        return;
      }
      data = values;
      endpoint = "/settings/cms/social";
    }

    const confirm = await Swal.fire({
      title: "Save settings?",
      text: "Are you sure you want to save these changes?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, save",
    });

    if (confirm.isConfirmed) {
      try {
        await apiRequest.post(endpoint, data, config || {});
        toast.success("Settings saved successfully.");
        closeModal();
        // Refresh settings
        const [emailRes, paymentRes, cmsRes] = await Promise.all([
          apiRequest.get("/settings/email"),
          apiRequest.get("/settings/payment"),
          apiRequest.get("/settings/cms"),
        ]);
        if (
          emailRes.data.success &&
          paymentRes.data.success &&
          cmsRes.data.success
        ) {
          setSettings({
            email: emailRes.data.data || settings.email,
            payment: paymentRes.data.data || settings.payment,
            cms: cmsRes.data.data || settings.cms,
          });
        }
      } catch (error) {
        toast.error("Failed to save settings.");
      }
    }
  };

  // Render Email Config Form
  const EmailConfigForm = () => (
    <Form layout="vertical" disabled={true}>
      <Form.Item label="SMTP Host" name="smtpHost">
        <Input value={settings.email.smtpHost} readOnly />
      </Form.Item>
      <Form.Item label="SMTP Port" name="smtpPort">
        <Input value={settings.email.smtpPort} readOnly />
      </Form.Item>
      <Form.Item label="SMTP Username" name="smtpUsername">
        <Input value={settings.email.smtpUsername} readOnly />
      </Form.Item>
      <Form.Item label="SMTP Password" name="smtpPassword">
        <Input.Password value={settings.email.smtpPassword} readOnly />
      </Form.Item>
      <Button
        icon={<CheckIcon className="h-5 w-5" />}
        className="gradient-button-teal"
        onClick={() => openModal("email")}
      >
        Edit Email Config
      </Button>
    </Form>
  );

  // Render Payment Config Form
  const PaymentConfigForm = () => (
    <Form layout="vertical" disabled={true}>
      <Form.Item label="Stripe API Key" name="stripeApiKey">
        <Input value={settings.payment.stripeApiKey} readOnly />
      </Form.Item>
      <Form.Item label="PayPal Client ID" name="paypalClientId">
        <Input value={settings.payment.paypalClientId} readOnly />
      </Form.Item>
      <Button
        icon={<CheckIcon className="h-5 w-5" />}
        className="gradient-button-teal"
        onClick={() => openModal("payment")}
      >
        Edit Payment Config
      </Button>
    </Form>
  );

  // Render CMS General Settings Form
  const CmsGeneralForm = () => (
    <Form layout="vertical" disabled={true}>
      <Form.Item label="Site Title" name="siteTitle">
        <Input value={settings.cms.general.siteTitle} readOnly />
      </Form.Item>
      <Form.Item label="Site Logo">
        {settings.cms.general.siteLogo && (
          <img
            src={settings.cms.general.siteLogo}
            alt="Site Logo"
            className="logo-preview"
          />
        )}
      </Form.Item>
      <Button
        icon={<CheckIcon className="h-5 w-5" />}
        className="gradient-button-teal"
        onClick={() => openModal("cms-general")}
      >
        Edit General Settings
      </Button>
    </Form>
  );

  // Render CMS SEO Settings Form
  const CmsSeoForm = () => (
    <Form layout="vertical" disabled={true}>
      <Form.Item label="Meta Title" name="metaTitle">
        <Input value={settings.cms.seo.metaTitle} readOnly />
      </Form.Item>
      <Form.Item label="Meta Description" name="metaDescription">
        <Input.TextArea value={settings.cms.seo.metaDescription} readOnly />
      </Form.Item>
      <Button
        icon={<CheckIcon className="h-5 w-5" />}
        className="gradient-button-teal"
        onClick={() => openModal("cms-seo")}
      >
        Edit SEO Settings
      </Button>
    </Form>
  );

  // Render CMS Social Settings Form
  const CmsSocialForm = () => (
    <Form layout="vertical" disabled={true}>
      <Form.Item label="Twitter API Key" name="twitterApiKey">
        <Input value={settings.cms.social.twitterApiKey} readOnly />
      </Form.Item>
      <Form.Item label="Facebook App ID" name="facebookAppId">
        <Input value={settings.cms.social.facebookAppId} readOnly />
      </Form.Item>
      <Button
        icon={<CheckIcon className="h-5 w-5" />}
        className="gradient-button-teal"
        onClick={() => openModal("cms-social")}
      >
        Edit Social Settings
      </Button>
    </Form>
  );

  return (
    <div className="p-4 sm:p-6 bg-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Main Settings Card */}
        <Card className="custom-card mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Cog6ToothIcon className="h-7 w-7 text-teal-600" />
            <h2 className="text-3xl font-semibold text-teal-600">Settings</h2>
          </div>
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            className="custom-tabs"
          >
            <TabPane
              tab={
                <span className="flex items-center gap-2">
                  <EnvelopeIcon className="h-5 w-5" />
                  Email Config
                </span>
              }
              key="email"
            >
              {isLoading ? <Skeleton active /> : <EmailConfigForm />}
            </TabPane>
            <TabPane
              tab={
                <span className="flex items-center gap-2">
                  <CreditCardIcon className="h-5 w-5" />
                  Payment
                </span>
              }
              key="payment"
            >
              {isLoading ? <Skeleton active /> : <PaymentConfigForm />}
            </TabPane>
          </Tabs>
        </Card>

        {/* CMS Settings Card */}
        <Card className="custom-card">
          <div className="flex items-center gap-3 mb-6">
            <Cog6ToothIcon className="h-7 w-7 text-teal-600" />
            <h2 className="text-3xl font-semibold text-teal-600">
              CMS Settings
            </h2>
          </div>
          <Tabs
            activeKey={activeCmsTab}
            onChange={setActiveCmsTab}
            className="custom-tabs"
          >
            <TabPane tab="General" key="general">
              {isLoading ? <Skeleton active /> : <CmsGeneralForm />}
            </TabPane>
            <TabPane tab="SEO" key="seo">
              {isLoading ? <Skeleton active /> : <CmsSeoForm />}
            </TabPane>
            <TabPane tab="Social Media" key="social">
              {isLoading ? <Skeleton active /> : <CmsSocialForm />}
            </TabPane>
          </Tabs>
        </Card>
      </div>

      {/* Edit Modal */}
      <Modal
        visible={showModal}
        onCancel={closeModal}
        footer={null}
        width={800}
        className="custom-modal"
        title={
          <h3 className="text-2xl font-semibold text-teal-600">
            Edit {modalType.replace("cms-", "").replace("-", " ")} Settings
          </h3>
        }
      >
        <Form form={form} layout="vertical" onFinish={handleSave}>
          {modalType === "email" && (
            <>
              <Form.Item
                label="SMTP Host"
                name="smtpHost"
                rules={[{ required: true, message: "SMTP Host is required" }]}
              >
                <Input placeholder="smtp.example.com" />
              </Form.Item>
              <Form.Item
                label="SMTP Port"
                name="smtpPort"
                rules={[{ required: true, message: "SMTP Port is required" }]}
              >
                <Input placeholder="587" />
              </Form.Item>
              <Form.Item
                label="SMTP Username"
                name="smtpUsername"
                rules={[
                  { required: true, message: "SMTP Username is required" },
                ]}
              >
                <Input placeholder="username" />
              </Form.Item>
              <Form.Item
                label="SMTP Password"
                name="smtpPassword"
                rules={[
                  { required: true, message: "SMTP Password is required" },
                ]}
              >
                <Input.Password placeholder="********" />
              </Form.Item>
            </>
          )}
          {modalType === "payment" && (
            <>
              <Form.Item label="Stripe API Key" name="stripeApiKey">
                <Input placeholder="sk_test_..." />
              </Form.Item>
              <Form.Item label="PayPal Client ID" name="paypalClientId">
                <Input placeholder="client-id-..." />
              </Form.Item>
            </>
          )}
          {modalType === "cms-general" && (
            <>
              <Form.Item
                label="Site Title"
                name="siteTitle"
                rules={[{ required: true, message: "Site Title is required" }]}
              >
                <Input placeholder="My Site" />
              </Form.Item>
              <Form.Item label="Site Logo" name="siteLogo">
                <Upload
                  beforeUpload={() => false}
                  onChange={handleLogoUpload}
                  showUploadList={false}
                >
                  <Button icon={<UploadCloud />}>Upload Logo</Button>
                </Upload>
                {settings.cms.general.siteLogo && (
                  <img
                    src={settings.cms.general.siteLogo}
                    alt="Site Logo"
                    className="logo-preview mt-2"
                  />
                )}
              </Form.Item>
            </>
          )}
          {modalType === "cms-seo" && (
            <>
              <Form.Item
                label="Meta Title"
                name="metaTitle"
                rules={[{ required: true, message: "Meta Title is required" }]}
              >
                <Input placeholder="Site Meta Title" />
              </Form.Item>
              <Form.Item
                label="Meta Description"
                name="metaDescription"
                rules={[
                  { required: true, message: "Meta Description is required" },
                ]}
              >
                <Input.TextArea placeholder="Site meta description" rows={3} />
              </Form.Item>
            </>
          )}
          {modalType === "cms-social" && (
            <>
              <Form.Item label="Twitter API Key" name="twitterApiKey">
                <Input placeholder="twitter-api-key" />
              </Form.Item>
              <Form.Item label="Facebook App ID" name="facebookAppId">
                <Input placeholder="facebook-app-id" />
              </Form.Item>
            </>
          )}
          <div className="flex justify-end gap-2">
            <Button className="gradient-button-gray" onClick={closeModal}>
              Cancel
            </Button>
            <Button
              type="primary"
              htmlType="submit"
              icon={<CheckIcon className="h-5 w-5" />}
              className="gradient-button-teal"
            >
              Save
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default NodeComponent;
