import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../context/AuthContext";
import apiRequest from "../../../lib/apiRequest";
import { List, Typography, Button, message, Modal } from "antd";

const { Title, Paragraph } = Typography;

function Newsletters() {
  const { currentUser } = useContext(AuthContext);
  const [newsletters, setNewsletters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [unsubscribingId, setUnsubscribingId] = useState(null);

  useEffect(() => {
    async function fetchNewsletters() {
      try {
        setLoading(true);
        setError(null);
        const response = await apiRequest(`/newsletters/${currentUser.id}`);
        const data = response.data;

        if (!data.success) {
          setError(data.message || "Failed to load newsletters");
          setNewsletters([]);
        } else {
          setNewsletters(data.data);

          // increment openRate here:
          if (data.data?.length > 0) {
            const ids = data.data.map((n) => n.id);
            await incrementOpenRate(ids);
          }
        }
      } catch {
        setError("Failed to load newsletters");
        setNewsletters([]);
      } finally {
        setLoading(false);
      }
    }

    if (currentUser?.id) fetchNewsletters();
  }, [currentUser?.id]);

  async function incrementOpenRate(ids) {
    if (!ids || ids.length === 0) return;

    try {
      await apiRequest.post("/newsletters/increment-open", {
        newsletterIds: ids,
      });
      console.log("Open rates incremented!");
    } catch (error) {
      console.error("Failed to increment open rates", error);
    }
  }

  async function handleCardClick(newsletterId) {
    try {
      await apiRequest.post("/newsletters/increment-click", {
        id: newsletterId,
      });
    } catch (err) {
      console.log(err);
    }
  }

  async function handleUnsubscribe(newsletterId) {
    Modal.confirm({
      title: "Unsubscribe Confirmation",
      content: "Are you sure you want to unsubscribe from this newsletter?",
      okText: "Yes, Unsubscribe",
      okType: "danger",
      cancelText: "Cancel",
      onOk: async () => {
        try {
          setUnsubscribingId(newsletterId);
          const response = await apiRequest.put(
            "/user/newsletters-unsubscribe",
            {
              email: currentUser.email,
              id: newsletterId,
            }
          );
          const data = response.data;
          if (data.success) {
            setNewsletters((prev) => prev.filter((n) => n.id !== newsletterId));
            message.success("Successfully unsubscribed.");
          } else {
            message.error(data.message || "Failed to unsubscribe");
          }
        } catch {
          message.error("Failed to unsubscribe. Please try again.");
        } finally {
          setUnsubscribingId(null);
        }
      },
    });
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="border rounded-lg p-6 shadow animate-pulse bg-white"
          >
            <div className="h-6 bg-gray-300 rounded w-1/3 mb-3"></div>
            <div className="h-4 bg-gray-300 rounded w-1/2 mb-4"></div>
            <div className="h-20 bg-gray-300 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-red-600 text-center">
        Error: {error}
      </div>
    );
  }

  if (newsletters.length === 0) {
    return (
      <p className="max-w-4xl mx-auto p-6 text-center text-gray-600">
        No newsletters to show.
      </p>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow">
      <Title level={2} className="mb-8 text-center">
        Your Newsletters
      </Title>

      <List
        itemLayout="vertical"
        size="large"
        dataSource={newsletters}
        renderItem={({ id, title, subject, content }) => (
          <List.Item
            key={id}
            onClick={() => handleCardClick(id)}
            actions={[
              <Button
                danger
                disabled={unsubscribingId === id}
                loading={unsubscribingId === id}
                onClick={() => handleUnsubscribe(id)}
                className="min-w-[120px]"
              >
                Unsubscribe
              </Button>,
            ]}
            className="border rounded-lg p-6 mb-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <List.Item.Meta
              title={<Title level={4}>{title}</Title>}
              description={<Paragraph italic>{subject}</Paragraph>}
            />
            <div
              className="prose max-w-none mt-4 text-gray-800"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          </List.Item>
        )}
      />
    </div>
  );
}

export default Newsletters;
