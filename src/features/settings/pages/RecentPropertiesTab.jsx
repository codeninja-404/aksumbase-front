import React, { useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Skeleton, Empty, Carousel, Button, Typography, Card } from "antd";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";

import apiRequest from "../../../lib/apiRequest";
import { AuthContext } from "../../../context/AuthContext";
import PropertyCard from "../../../components/PropertyCard";

const { Title, Text } = Typography;

function RecentPropertiesTab() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useContext(AuthContext);
  const carouselRef = useRef(null);

  useEffect(() => {
    const fetchViewedProperties = async () => {
      try {
        if (!currentUser?.id) return;
        const res = await apiRequest.get(
          `/property/recent-views/${currentUser.id}`
        );
        if (res.data.success) {
          setProperties(res.data.data || []);
        }
      } catch (err) {
        console.error("Error fetching recent views:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchViewedProperties();
  }, [currentUser?.id]);

  if (loading) return <Skeleton active paragraph={{ rows: 6 }} />;

  if (properties.length === 0) {
    return <Empty description="No recently viewed properties found." />;
  }

  return (
    <div className="">
      <Title level={4}>Recently Viewed Properties</Title>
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
          {properties.map((viewed) => (
            <div key={viewed?.property?.id} className="!px-2">
              <Link
                to={`/property/${viewed?.property?.slug}`}
                className="group transform hover:-translate-y-1 transition-transform duration-300"
              >
                <PropertyCard property={viewed?.property} />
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
    </div>
  );
}

export default RecentPropertiesTab;
