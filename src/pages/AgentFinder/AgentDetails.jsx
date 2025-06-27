import React, { useContext, useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Row,
  Col,
  Card,
  Typography,
  Spin,
  Carousel,
  Button,
  Rate,
  Tooltip,
  Popconfirm,
  message,
} from "antd";
import apiRequest from "../../lib/apiRequest";
import PropertyCard from "../../components/PropertyCard";
import { DeleteOutlined, LeftOutlined, RightOutlined } from "@ant-design/icons";
import AgentReview from "./AgentReview";
import { AuthContext } from "../../context/AuthContext";
import EditComment from "./EditComment";
import { Trash2 } from "lucide-react";

const { Title, Text } = Typography;

const AgentDetails = () => {
  const carouselRef = useRef(null);
  const { id: agentId } = useParams();
  const [agent, setAgent] = useState(null);
  const [properties, setProperties] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const { currentUser } = useContext(AuthContext);

  const fetchAgentDetails = async () => {
    try {
      setLoading(true);
      const agentRes = await apiRequest.get(`user/user-profile/${agentId}`);

      if (agentRes.data.success) {
        setAgent(agentRes.data.data);
        setProperties(agentRes.data.data.listingProperties);
        setReviews(agentRes.data.data.reviews);
      }
    } catch (err) {
      console.error("Error fetching agent details:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (agentId) fetchAgentDetails();
  }, [agentId]);

  const handleDelete = async (id) => {
    try {
      const res = await apiRequest.delete(`/user/review/${id}`);

      if (res.data.message) {
        message.success("Review deleted successfully!");
        fetchAgentDetails();
      }
    } catch (err) {
      console.error(err);
      message.error(err.response?.data?.error || "Failed to delete review.");
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto py-8 px-4">
        <Row gutter={[24, 24]}>
          {/* Left Column: Profile & Review Form Loading */}
          <Col xs={24} md={8}>
            <Card bordered className="w-full animate-pulse">
              <div className="flex flex-col items-center text-center">
                <div className="rounded-full bg-gray-300 w-24 h-24 mb-4" />
                <div className="h-4 bg-gray-300 rounded w-2/3 mb-2" />
                <div className="h-3 bg-gray-200 rounded w-1/2 mb-2" />
                <div className="h-3 bg-gray-200 rounded w-1/2 mb-1" />
                <div className="h-3 bg-gray-200 rounded w-1/3" />
              </div>
            </Card>
            <div className="mt-4 animate-pulse">
              <div className="h-10 bg-gray-300 rounded w-full" />
            </div>
          </Col>

          {/* Right Column: Property Carousel & Reviews Loading */}
          <Col xs={24} md={16}>
            <div className="animate-pulse">
              <div className="h-6 bg-gray-300 rounded w-40 mb-4" />

              {/* Carousel placeholder */}
              <div className="flex space-x-4 overflow-hidden">
                {[1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-1/2 h-48 bg-gray-200 rounded p-4 flex-shrink-0"
                  />
                ))}
              </div>

              {/* Comments section */}
              <div className="mt-6">
                <div className="h-5 bg-gray-300 rounded w-32 mb-4" />
                <div className="space-y-4">
                  {[1, 2].map((i) => (
                    <Card key={i} className="p-4 animate-pulse">
                      <Row gutter={16}>
                        <Col flex="40px">
                          <div className="w-10 h-10 bg-gray-300 rounded-full" />
                        </Col>
                        <Col flex="auto">
                          <div className="space-y-2">
                            <div className="h-4 bg-gray-300 w-1/4 rounded" />
                            <div className="h-3 bg-gray-200 w-1/2 rounded" />
                            <div className="h-4 bg-gray-200 w-3/4 rounded" />
                          </div>
                        </Col>
                      </Row>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4">
      <Row gutter={[24, 24]}>
        {/* Left Column: Profile + Review + Comments */}
        <Col xs={24} md={8}>
          <Card bordered className="w-full">
            <div className="flex flex-col items-center text-center">
              <img
                src={agent?.avatar || "/public/User-Profile-PNG-Free-Image.png"}
                alt={agent?.username}
                className="rounded-full w-24 h-24 object-cover mb-4"
              />
              <Title level={4}>{agent?.username || "Unknown Agent"}</Title>
              <Text type="secondary">{agent?.email}</Text>
              <Text style={{ display: "block", marginTop: 8 }}>
                Phone: {agent?.phone || "N/A"}
              </Text>
              <Text>City: {agent?.city || "Unknown"}</Text>

              {/* Rating and review info */}
              <div className="mt-4">
                <Rate
                  disabled
                  allowHalf
                  defaultValue={parseFloat(agent?.averageRating) || 0}
                  style={{ fontSize: 16 }}
                />
                <Text className="ml-2 text-sm text-gray-600">
                  ({agent?.totalReviews || 0} reviews)
                </Text>
              </div>
            </div>
          </Card>

          {/* Add Review */}
          <div className="mt-4">
            <AgentReview
              targetUserId={agent?.id}
              onReviewSubmit={fetchAgentDetails}
            />
          </div>
        </Col>

        {/* Right Column: Properties */}
        <Col xs={24} md={16}>
          <Title level={4}>Agent's Properties</Title>

          {properties?.length > 0 ? (
            <>
              <div className="relative">
                <Carousel
                  dots={false}
                  arrows={false}
                  infinite={false}
                  slidesToShow={2}
                  slidesToScroll={1}
                  ref={carouselRef}
                  responsive={[
                    {
                      breakpoint: 768,
                      settings: {
                        slidesToShow: 1,
                      },
                    },
                  ]}
                >
                  {properties.map((property) => (
                    <div key={property.id} className="!px-2">
                      <Link
                        key={property.id}
                        to={`/property/${property.slug}`}
                        className="group transform hover:-translate-y-1 transition-transform duration-300"
                      >
                        <PropertyCard property={property} />
                      </Link>
                    </div>
                  ))}
                </Carousel>

                {/* Custom Navigation Buttons */}
                <Button
                  shape="circle"
                  icon={<LeftOutlined />}
                  onClick={() => carouselRef.current?.prev()}
                  className="absolute left-[-8px] top-1/2 transform -translate-y-1/2 z-10"
                />
                <Button
                  shape="circle"
                  icon={<RightOutlined />}
                  onClick={() => carouselRef.current?.next()}
                  className="absolute right-[-8px] top-1/2 transform -translate-y-1/2 z-10"
                />
              </div>
            </>
          ) : (
            <Card>
              <Text>No properties available for this agent.</Text>
            </Card>
          )}

          {/* Comments */}
          <div className="mt-6">
            <Title level={5}>User Comments</Title>
            {reviews?.length > 0 ? (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <Card key={review.id} className="shadow-sm">
                    <Row gutter={16}>
                      <Col flex="40px">
                        <div className="w-10 h-10 rounded-full object-cover overflow-hidden">
                          <img
                            src={
                              review.reviewer.avatar ||
                              "/public/User-Profile-PNG-Free-Image.png"
                            }
                            alt={review.reviewer.username}
                            className=" rounded-full object-cover"
                          />
                        </div>
                      </Col>
                      <Col flex="auto">
                        <div className="flex flex-col">
                          <div className="flex items-center justify-between">
                            <Text strong>{review.reviewer.username}</Text>

                            <Rate
                              disabled
                              allowHalf
                              defaultValue={review.rating}
                              className="text-sm"
                            />
                          </div>

                          <div className="flex justify-between items-end">
                            <div className="flex flex-col">
                              <Text type="secondary" className="text-xs mt-1">
                                {new Date(
                                  review.createdAt
                                ).toLocaleDateString()}
                              </Text>
                              <Text className="mt-2">{review.comment}</Text>
                            </div>
                            <div className="flex gap-3">
                              {currentUser?.id === review?.targetUserId ||
                                (currentUser?.id === review?.reviewerId && (
                                  <EditComment
                                    refetch={fetchAgentDetails}
                                    review={review}
                                  />
                                ))}
                              {currentUser?.id === review?.targetUserId ||
                                (currentUser?.id === review?.reviewerId && (
                                  <Tooltip title="Delete Review">
                                    <Popconfirm
                                      title="Are you sure you want to delete this review?"
                                      onConfirm={() => handleDelete(review.id)}
                                      okText="Yes"
                                      cancelText="No"
                                    >
                                      <Button
                                        danger
                                        size="small"
                                        icon={<Trash2 size={15} />}
                                      />
                                    </Popconfirm>
                                  </Tooltip>
                                ))}
                            </div>
                          </div>
                        </div>
                      </Col>
                    </Row>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <Text type="secondary">No reviews yet.</Text>
              </Card>
            )}
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default AgentDetails;
