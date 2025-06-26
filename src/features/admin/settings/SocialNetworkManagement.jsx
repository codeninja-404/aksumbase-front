import React, { useEffect, useState } from "react";
import { Form, Input, Button, Skeleton, Typography, message } from "antd";
import useSocialNetwork from "../../../shared/hooks/useSocialNetwork";
import apiRequest from "../../../lib/apiRequest";

const { Title } = Typography;

function SocialNetworkManagement() {
  const [form] = Form.useForm();
  const { socialLinks, socialId, isLoading, refetch } = useSocialNetwork();
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (socialLinks) {
      form.setFieldsValue(socialLinks);
    }
  }, [socialLinks, form]);

  const handleSubmit = async (values) => {
    setUpdating(true);
    try {
      const response = await apiRequest.put("/social-network", {
        ...values,
        id: socialId,
      });

      if (response.data.success) {
        message.success("Social links updated successfully");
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
    <div className="p-4 max-w-4xl mx-auto">
      <Title level={3}>Social Network Management</Title>

      {isLoading ? (
        <Skeleton active paragraph={{ rows: 12 }} />
      ) : (
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item label="Facebook" name="facebookLink">
            <Input />
          </Form.Item>
          <Form.Item label="Twitter" name="twitterLink">
            <Input />
          </Form.Item>
          <Form.Item label="LinkedIn" name="linkedinLink">
            <Input />
          </Form.Item>
          <Form.Item label="Instagram" name="instagramLink">
            <Input />
          </Form.Item>
          <Form.Item label="YouTube" name="youtubeLink">
            <Input />
          </Form.Item>
          <Form.Item label="Dribbble" name="dribbleLink">
            <Input />
          </Form.Item>
          <Form.Item label="WhatsApp Number" name="whatsappNumber">
            <Input />
          </Form.Item>
          <Form.Item label="Telegram" name="telegramLink">
            <Input />
          </Form.Item>
          <Form.Item label="Snapchat" name="snapchatLink">
            <Input />
          </Form.Item>
          <Form.Item label="TikTok" name="tiktokLink">
            <Input />
          </Form.Item>
          <Form.Item label="Threads" name="threadsLink">
            <Input />
          </Form.Item>
          <Form.Item label="Pinterest" name="pinterestLink">
            <Input />
          </Form.Item>
          <Form.Item label="Reddit" name="redditLink">
            <Input />
          </Form.Item>
          <Form.Item label="GitHub" name="githubLink">
            <Input />
          </Form.Item>
          <Form.Item label="Website" name="websiteLink">
            <Input />
          </Form.Item>

          <Button type="primary" htmlType="submit" loading={updating}>
            Update Social Links
          </Button>
        </Form>
      )}
    </div>
  );
}

export default SocialNetworkManagement;
