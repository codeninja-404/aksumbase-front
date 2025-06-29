import { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs } from "swiper/modules";
import { Card } from "antd";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";

const Slider = ({ images }) => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const mainSwiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const imageList =
    Array.isArray(images) && images.length > 0
      ? images
      : ["https://via.placeholder.com/800x600?text=No+Image+Available"];

  const handlePrev = () => mainSwiperRef.current?.swiper.slidePrev();
  const handleNext = () => mainSwiperRef.current?.swiper.slideNext();

  return (
    <div className="slider-container">
      <div className="flex flex-col lg:flex-row gap-3">
        {/* Main Slider */}
        <div className="main-slider-wrapper">
          <Card className="main-card">
            <Swiper
              ref={mainSwiperRef}
              modules={[Navigation, Thumbs]}
              thumbs={{ swiper: thumbsSwiper }}
              onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
              className="main-swiper"
            >
              {imageList.map((image, index) => (
                <SwiperSlide key={index}>
                  <div className="image-container">
                    <img
                      src={image}
                      alt={`Slide ${index + 1}`}
                      className="main-image"
                      onError={(e) =>
                        (e.target.src =
                          "https://via.placeholder.com/800x600?text=Image+Failed")
                      }
                    />
                    <div className="image-overlay" />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <div className="main-navigation">
              <button onClick={handlePrev} className="nav-button">
                <LeftOutlined />
              </button>
              <button onClick={handleNext} className="nav-button">
                <RightOutlined />
              </button>
            </div>
          </Card>
        </div>

        {/* Thumbnail Slider */}
        <Card>
          <div className="thumbnail-slider-wrapper overflow-hidden">
            <Swiper
              onSwiper={setThumbsSwiper}
              modules={[Thumbs]}
              spaceBetween={8}
              slidesPerView={3}
              direction="horizontal"
              breakpoints={{
                1024: {
                  direction: "vertical",
                  slidesPerView: "auto",
                  spaceBetween: 6,
                },
              }}
              freeMode={true}
              watchSlidesProgress
              className="thumbnail-swiper"
            >
              {imageList.map((image, index) => (
                <SwiperSlide key={index} className="thumbnail-slide">
                  <div
                    className={`thumbnail-container ${
                      activeIndex === index ? "active-thumbnail" : ""
                    }`}
                    onClick={() => mainSwiperRef.current?.swiper.slideTo(index)}
                  >
                    <img
                      src={image}
                      alt={`Thumbnail ${index + 1}`}
                      className="thumbnail-image"
                      onError={(e) =>
                        (e.target.src =
                          "https://via.placeholder.com/80x60?text=Thumbnail+Failed")
                      }
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </Card>
      </div>

      <style jsx global>{`
        .slider-container {
          position: relative;
          margin-bottom: 1.5rem;
        }

        .main-slider-wrapper {
          width: 100%;
          position: relative;
        }

        .main-card {
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          border: none;
        }

        .image-container {
          width: 100%;
          height: 300px;
          position: relative;
        }

        @media (min-width: 768px) {
          .image-container {
            height: 400px;
          }
        }

        @media (min-width: 1024px) {
          .image-container {
            height: 500px;
          }
          .main-slider-wrapper {
            width: calc(100% - 132px);
          }
        }

        .main-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.3), transparent);
        }

        .main-navigation {
          position: absolute;
          bottom: 16px;
          right: 16px;
          z-index: 10;
          display: flex;
          gap: 8px;
        }

        .nav-button {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.9);
          border-radius: 50%;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
          transition: all 0.2s ease;
          border: none;
          cursor: pointer;
        }

        .nav-button:hover {
          background: white;
          transform: scale(1.05);
        }

        .thumbnail-slider-wrapper {
          width: 100%;
        }

        @media (min-width: 1024px) {
          .thumbnail-slider-wrapper {
            width: 120px;
            height: 500px;
            margin-top: 0;
          }
        }

        .thumbnail-swiper {
          padding: 2px;
        }

        .thumbnail-slide {
          width: 100px !important;
          height: 80px !important;
          opacity: 0.85;
          transition: all 0.2s ease;
        }

        @media (min-width: 1024px) {
          .thumbnail-slide {
            width: 100% !important;
            height: 100px !important;
            margin-bottom: 6px !important;
          }
        }

        .thumbnail-slide:hover {
          opacity: 1;
        }

        .thumbnail-container {
          width: 100%;
          height: 100%;
          border-radius: 6px;
          overflow: hidden;
          cursor: pointer;
          border: 2px solid transparent;
          transition: all 0.2s ease;
        }

        .thumbnail-container:hover {
          border-color: rgba(59, 130, 246, 0.5);
        }

        .active-thumbnail {
          border-color: #3b82f6 !important;
          opacity: 1;
          transform: scale(1.02);
          box-shadow: 0 2px 8px rgba(59, 130, 246, 0.3);
        }

        .thumbnail-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* Custom scrollbar for thumbnails */
        .thumbnail-swiper::-webkit-scrollbar {
          width: 4px;
          height: 4px;
        }
        .thumbnail-swiper::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        .thumbnail-swiper::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 2px;
        }
      `}</style>
    </div>
  );
};

export default Slider;
