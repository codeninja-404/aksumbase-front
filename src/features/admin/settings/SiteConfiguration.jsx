import React, { useEffect, useState } from "react";
import {
  Form,
  Input,
  Button,
  Typography,
  Skeleton,
  Upload,
  Image,
  message,
} from "antd";
import { UploadOutlined } from "@ant-design/icons";
import apiRequest from "../../../lib/apiRequest";
import useSiteConfiguration from "../../../shared/hooks/useSiteConfiguration";

const { Title } = Typography;

function SiteConfiguration() {
  const [form] = Form.useForm();
  const { config, configId, isLoading, refetch } = useSiteConfiguration();
  const [updating, setUpdating] = useState(false);

  // Store selected files here
  const [logoFile, setLogoFile] = useState(null);
  const [faviconFile, setFaviconFile] = useState(null);

  useEffect(() => {
    if (config) {
      form.setFieldsValue(config);
      // Reset files when config changes
      setLogoFile(null);
      setFaviconFile(null);
    }
  }, [config, form]);

  const handleSubmit = async (values) => {
    setUpdating(true);

    try {
      const formData = new FormData();
      formData.append("id", configId);
      formData.append("name", values.name);
      formData.append("shortDescription", values.shortDescription);
      formData.append("longDescription", values.longDescription);
      formData.append("copyRights", values.copyRights);

      async function urlToFile(url, filename) {
        const res = await fetch(url);
        const blob = await res.blob();
        const type = blob.type || "image/png"; // fallback mime type
        return new File([blob], filename, { type });
      }

      // Logo
      if (logoFile) {
        formData.append("logo", logoFile);
      } else if (config?.logo) {
        // Convert URL to File before appending
        const fileFromUrl = await urlToFile(config.logo, "logo.png");
        formData.append("logo", fileFromUrl);
      }

      // Favicon
      if (faviconFile) {
        formData.append("favicon", faviconFile);
      } else if (config?.favicon) {
        const fileFromUrl = await urlToFile(config.favicon, "favicon.png");
        formData.append("favicon", fileFromUrl);
      }

      const response = await apiRequest.put("/site-configuration", formData);

      if (response.data.success) {
        message.success("Site configuration updated successfully");
        refetch();
      } else {
        message.error("Update failed");
      }
    } catch (error) {
      console.error("Update error:", error);
      message.error("Something went wrong");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <Title level={3}>Site Configuration</Title>

      {isLoading ? (
        <Skeleton active paragraph={{ rows: 10 }} />
      ) : (
        <Form layout="vertical" form={form} onFinish={handleSubmit}>
          <Form.Item label="Site Name" name="name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item
            label="Short Description"
            name="shortDescription"
            rules={[{ required: true }]}
          >
            <Input.TextArea rows={2} />
          </Form.Item>

          <Form.Item
            label="Long Description"
            name="longDescription"
            rules={[{ required: true }]}
          >
            <Input.TextArea rows={4} />
          </Form.Item>

          <Form.Item
            label="Copyright"
            name="copyRights"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          {/* Favicon Upload */}
          <Form.Item label="Favicon">
            {!faviconFile && config?.favicon && (
              <Image
                src={config.favicon}
                alt="Favicon"
                width={32}
                preview={true}
                height={32}
                className="mb-2"
              />
            )}

            {faviconFile && (
              <Image
                src={URL.createObjectURL(faviconFile)}
                alt="Selected Favicon"
                width={32}
                height={32}
                preview={false}
                className="mb-2"
              />
            )}

            <Upload
              accept="image/*"
              beforeUpload={(file) => {
                setFaviconFile(file);
                return false; // Prevent auto upload
              }}
              onRemove={() => setFaviconFile(null)}
              maxCount={1}
              showUploadList={false}
            >
              <Button icon={<UploadOutlined />}>Upload Favicon</Button>
            </Upload>
          </Form.Item>

          {/* Logo Upload */}
          <Form.Item label="Logo">
            {!logoFile && config?.logo && (
              <Image
                src={config.logo}
                alt="Logo"
                width={100}
                className="mb-2"
              />
            )}

            {logoFile && (
              <Image
                src={URL.createObjectURL(logoFile)}
                alt="Selected Logo"
                width={100}
                className="mb-2"
              />
            )}

            <Upload
              accept="image/*"
              beforeUpload={(file) => {
                setLogoFile(file);
                return false; // Prevent auto upload
              }}
              onRemove={() => setLogoFile(null)}
              maxCount={1}
              showUploadList={false}
            >
              <Button icon={<UploadOutlined />}>Upload Logo</Button>
            </Upload>
          </Form.Item>

          <Button type="primary" htmlType="submit" loading={updating}>
            Update Configuration
          </Button>
        </Form>
      )}
    </div>
  );
}

export default SiteConfiguration;
