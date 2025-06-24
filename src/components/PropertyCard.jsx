// import { Link } from "react-router-dom";
// import { HeartIcon } from "@heroicons/react/24/outline";
// import { HeartIcon as HeartSolidIcon } from "@heroicons/react/24/solid";
// import { useState, useEffect } from "react";
// import { toast } from "react-hot-toast";
// import apiRequest from "../lib/apiRequest";

// const PropertyCard = ({ property }) => {
//   const [isSaved, setIsSaved] = useState(false);
//   const [loading, setLoading] = useState(false);

//   // Retrieve userId from localStorage
//   const user = JSON.parse(localStorage.getItem("user") || "{}");
//   const userId = user?.id;

//   // Initialize isSaved from localStorage bookmarks
//   useEffect(() => {
//     if (!property.id) return;

//     const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");
//     setIsSaved(bookmarks.includes(property.id));
//   }, [property.id]);

//   const handleSave = async (e) => {
//     e.preventDefault();

//     if (!userId) {
//       toast.error("Please login or sign up");
//       return;
//     }

//     setLoading(true);
//     try {
//       const payload = { userId, propertyId: property.id };
//       let response;
//       const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");

//       if (!isSaved) {
//         // Add bookmark
//         response = await apiRequest.post("/property/bookmark", payload);
//         if (response.data.success) {
//           // Update localStorage
//           localStorage.setItem(
//             "bookmarks",
//             JSON.stringify([...bookmarks, property.id])
//           );
//           setIsSaved(true);
//           // if (onSave) {
//           //   onSave(property.id);
//           // }
//         } else {
//           throw new Error("Failed to add bookmark");
//         }
//       } else {
//         // Remove bookmark
//         response = await apiRequest.put("/property/bookmark", payload);
//         if (response.data.success) {
//           // Update localStorage
//           localStorage.setItem(
//             "bookmarks",
//             JSON.stringify(bookmarks.filter((id) => id !== property.id))
//           );
//           setIsSaved(false);
//           // if (onSave) {
//           //   onSave(property.id);
//           // }
//         } else {
//           throw new Error("Failed to remove bookmark");
//         }
//       }
//     } catch (err) {
//       console.error("Error handling bookmark:", err);
//       toast.error(`Failed to ${isSaved ? "remove" : "add"} bookmark`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   console.log(property);

//   // Add validation for property type
//   const propertyType = property.type === "buy" ? "For Sale" : "For Rent";
//   const priceDisplay =
//     property.type === "rent"
//       ? `$${property.price?.toLocaleString()}/mo`
//       : `$${property.price?.toLocaleString()}`;

//   return (
//     <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
//       <div className="relative">
//         <img
//           src={
//             property.images && property.images.length > 0
//               ? property.images[0].url
//               : "https://via.placeholder.com/300x200?text=No+Image"
//           }
//           alt={property.title}
//           className="h-48 w-full object-cover"
//         />

//         <button
//           onClick={handleSave}
//           className="absolute top-2 right-2 p-1.5 bg-white rounded-full shadow-sm hover:bg-gray-100"
//           disabled={loading}
//         >
//           {isSaved ? (
//             <HeartSolidIcon className="h-5 w-5 text-red-500" />
//           ) : (
//             <HeartIcon className="h-5 w-5 text-gray-400" />
//           )}
//         </button>
//         <div className="absolute bottom-0 left-0 bg-[#4C924D] text-white px-2 py-1 text-xs font-medium">
//           {propertyType}
//         </div>
//       </div>
//       <div className="p-4">
//         <h3 className="text-lg font-semibold text-[#416577] mb-1">
//           {property.title}
//         </h3>
//         <p className="text-xl font-bold text-[#4C924D] mb-2">{priceDisplay}</p>
//         <p className="text-sm text-gray-600 mb-2">{property.address}</p>
//         <div className="flex items-center text-sm text-gray-500">
//           <span className="mr-3">{property.bedrooms} bd</span>
//           <span className="mr-3">{property.bathrooms} ba</span>
//           <span>{property.size || 0} sqft</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PropertyCard;
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Card, Button, Typography, Image, Tag, message, Carousel } from "antd";
import {
  HeartOutlined,
  HeartFilled,
  LeftOutlined,
  RightOutlined,
} from "@ant-design/icons";
import apiRequest from "../lib/apiRequest";

const { Title, Text } = Typography;

const PropertyCard = ({ property }) => {
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  // Retrieve userId from localStorage
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userId = user?.id;

  // Initialize isSaved from localStorage bookmarks
  useEffect(() => {
    if (!property?.id) return;

    const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");
    setIsSaved(bookmarks.includes(property.id));
  }, [property?.id]);

  const handleSave = async (e) => {
    e.preventDefault();

    if (!userId) {
      message.error("Please login or sign up!", 1.5);
      return;
    }

    setLoading(true);
    try {
      const payload = { userId, propertyId: property.id };
      const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");

      if (!isSaved) {
        // Add bookmark
        const response = await apiRequest.post("/property/bookmark", payload);
        if (response.data.success) {
          localStorage.setItem(
            "bookmarks",
            JSON.stringify([...bookmarks, property.id])
          );
          setIsSaved(true);
          message.success("Bookmark added!", 1.5);
        } else {
          throw new Error("Failed to add bookmark");
        }
      } else {
        // Remove bookmark
        const response = await apiRequest.put("/property/bookmark", payload);
        if (response.data.success) {
          localStorage.setItem(
            "bookmarks",
            JSON.stringify(bookmarks.filter((id) => id !== property.id))
          );
          setIsSaved(false);
          message.success("Bookmark removed!", 1.5);
        } else {
          throw new Error("Failed to remove bookmark");
        }
      }
    } catch (err) {
      console.error("Bookmark error:", err);
      message.error(`Failed to ${isSaved ? "remove" : "add"} bookmark!`, 1.5);
    } finally {
      setLoading(false);
    }
  };

  // Validate property type and price
  const propertyType = property?.type === "buy" ? "For Sale" : "For Rent";
  const priceDisplay = property?.price
    ? property.type === "rent"
      ? `$${property.price.toLocaleString()}/mo`
      : `$${property.price.toLocaleString()}`
    : "Price not available";

  // Custom arrow components for carousel
  const PrevArrow = ({ onClick }) => (
    <Button
      icon={<LeftOutlined />}
      shape="circle"
      onClick={onClick}
      style={{
        position: "absolute",
        left: "12px",
        top: "50%",
        transform: "translateY(-50%)",
        background: "rgba(255, 255, 255, 0.9)",
        border: "none",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        zIndex: 10,
      }}
      className="hover:bg-gray-100 transition-colors duration-200"
    />
  );

  const NextArrow = ({ onClick }) => (
    <Button
      icon={<RightOutlined />}
      shape="circle"
      onClick={onClick}
      style={{
        position: "absolute",
        right: "12px",
        top: "50%",
        transform: "translateY(-50%)",
        background: "rgba(255, 255, 255, 0.9)",
        border: "none",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        zIndex: 10,
      }}
      className="hover:bg-gray-100 transition-colors duration-200"
    />
  );

  return (
    <Card
      hoverable
      className="rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl"
      style={{ width: "100%", maxWidth: "350px", margin: "auto" }}
      cover={
        <div className="relative !w-full">
          <Carousel
            arrows
            prevArrow={<PrevArrow />}
            nextArrow={<NextArrow />}
            dots={{ className: "custom-dots" }}
            className="rounded-t-lg"
            style={{ height: "200px", width: "100%" }}
          >
            {property?.images?.length > 0 ? (
              property.images.map((image, index) => (
                <div key={index}>
                  <div style={{ width: "100%", height: "200px" }}>
                    <Image
                      src={image?.url}
                      alt={`Property Image ${index + 1}`}
                      preview={false}
                      fallback="https://via.placeholder.com/300x200?text=Fallback+Image"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        borderTopLeftRadius: "8px",
                        borderTopRightRadius: "8px",
                      }}
                    />
                  </div>
                </div>
              ))
            ) : (
              <div>
                <Image
                  src="https://via.placeholder.com/300x200?text=No+Image"
                  alt="No Image Available"
                  height={200}
                  style={{
                    width: "100%",
                    objectFit: "cover",
                    borderTopLeftRadius: "8px",
                    borderTopRightRadius: "8px",
                  }}
                  preview={false}
                />
              </div>
            )}
          </Carousel>
          <Button
            onClick={handleSave}
            icon={
              <div className="flex items-center justify-center">
                {isSaved ? (
                  <HeartFilled style={{ color: "#ff4d4f", fontSize: "14px" }} />
                ) : (
                  <HeartOutlined
                    style={{ color: "#595959", fontSize: "14px" }}
                  />
                )}
              </div>
            }
            shape="circle"
            loading={loading}
            disabled={loading}
            style={{
              position: "absolute",
              top: "12px",
              right: "12px",
              background: "rgba(255, 255, 255, 0.9)",
              border: "none",
              boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
              zIndex: 10,
            }}
            className="hover:bg-gray-100 transition-colors duration-200"
          />
          <Tag
            color="green"
            style={{
              position: "absolute",
              bottom: "8px",
              left: "8px",
              fontSize: "12px",
              fontWeight: "500",
              padding: "2px 8px",
              borderRadius: "4px",
              zIndex: 10,
            }}
          >
            {propertyType}
          </Tag>
        </div>
      }
    >
      <div className="mt-2">
        <Title
          level={5}
          style={{ color: "#416577", margin: "0 0 8px 0", fontSize: "18px" }}
          className="truncate"
        >
          {property?.title || "Untitled Property"}
        </Title>
        <Text
          strong
          style={{
            color: "#4C924D",
            display: "block",
            marginBottom: "8px",
            fontSize: "18px",
          }}
        >
          {priceDisplay}
        </Text>
        <Text
          style={{
            color: "#595959",
            display: "block",
            marginBottom: "12px",
            fontSize: "14px",
          }}
          className="truncate"
        >
          {property?.address || "Address not available"}
        </Text>
        <div className="flex space-x-3 text-sm" style={{ color: "#595959" }}>
          <span className="flex items-center">
            <span className="mr-1">{property?.bedrooms || 0}</span> bd
          </span>
          <span className="flex items-center">
            <span className="mr-1">{property?.bathrooms || 0}</span> ba
          </span>
          <span className="flex items-center">
            <span className="mr-1">{property?.size || 0}</span> sqft
          </span>
        </div>
      </div>
    </Card>
  );
};

export default PropertyCard;
