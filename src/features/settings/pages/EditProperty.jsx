// import { useState, useContext, useRef, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import {
//   Form,
//   Input,
//   InputNumber,
//   Select,
//   Button,
//   Upload,
//   Card,
//   Row,
//   Col,
//   Typography,
//   Progress,
//   Space,
//   message,
//   Modal,
//   Divider,
//   notification,
// } from "antd";
// import { PlusOutlined, CheckCircleOutlined } from "@ant-design/icons";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css";
// import { toast } from "react-hot-toast";
// import { AuthContext } from "../../../context/AuthContext";
// import { apiRequest } from "../../../lib/apiRequest";
// import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
// import cn from "classnames";
// import { MapPin } from "lucide-react";

// const { Title, Text } = Typography;
// const { Option } = Select;
// const GOOGLE_MAPS_LIBRARIES = ["places"];

// // InputLocation Component (Reused from AddProperty)
// export const InputLocation = ({
//   locationName = "",
//   setLocation,
//   setCoordinates,
//   setAddressDetails,
//   className,
//   inputSize = "middle",
// }) => {
//   const [name, setName] = useState(locationName || "");
//   const autocompleteRef = useRef(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const { isLoaded, loadError } = useJsApiLoader({
//     id: "google-map-script",
//     googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
//     libraries: GOOGLE_MAPS_LIBRARIES,
//     preventGoogleFontsLoading: true,
//   });

//   useEffect(() => {
//     if (loadError) {
//       setIsLoading(false);
//       console.error("Google Maps API load error:", loadError);
//       message.error("Failed to load Google Maps API");
//     } else {
//       setIsLoading(!isLoaded);
//     }
//   }, [isLoaded, loadError]);

//   const handlePlaceChanged = () => {
//     if (autocompleteRef.current) {
//       const place = autocompleteRef.current.getPlace();

//       if (!place.geometry || !place.geometry.location) {
//         message.error("Please select a valid address from the suggestions");
//         return;
//       }

//       const location = {
//         lat: place.geometry.location.lat(),
//         lng: place.geometry.location.lng(),
//       };

//       const addressComponents = place.address_components || [];
//       let streetAddress = "";
//       let city = "";
//       let state = "";
//       let zip = "";

//       addressComponents.forEach((component) => {
//         const types = component.types;
//         if (types.includes("street_number")) {
//           streetAddress = `${component.long_name} `;
//         }
//         if (types.includes("route")) {
//           streetAddress += component.long_name;
//         }
//         if (types.includes("locality")) {
//           city = component.long_name;
//         }
//         if (types.includes("administrative_area_level_1")) {
//           state = component.short_name;
//         }
//         if (types.includes("postal_code")) {
//           zip = component.long_name;
//         }
//       });

//       setLocation(streetAddress || place.formatted_address);
//       setName(streetAddress || place.formatted_address);
//       setCoordinates(location);
//       setAddressDetails({ city, state, zip });
//     }
//   };

//   if (isLoading) return <Text>Loading...</Text>;

//   return (
//     <Autocomplete
//       onLoad={(ref) => (autocompleteRef.current = ref)}
//       onPlaceChanged={handlePlaceChanged}
//     >
//       <div className="relative">
//         <Input
//           type="text"
//           id="address"
//           size={inputSize}
//           className={cn("pl-10", className)}
//           placeholder="Search location..."
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//         />
//         <MapPin
//           className="absolute top-1/2 -translate-y-1/2 left-2 text-gray-500"
//           size={16}
//         />
//       </div>
//     </Autocomplete>
//   );
// };

// const EditProperty = ({ onCloseDrawer, slug }) => {
//   console.log(slug, "slug from EditProperty");
//   // Ensure slug is valid
//   const [form] = Form.useForm();
//   const [description, setDescription] = useState("");
//   const [fileList, setFileList] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [previewOpen, setPreviewOpen] = useState(false);
//   const [previewImage, setPreviewImage] = useState("");
//   const { currentUser } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const [fetchError, setFetchError] = useState(null);

//   // Get user ID from localStorage
//   const getUserId = () => {
//     try {
//       const userStr = localStorage.getItem("user");
//       if (userStr) {
//         const user = JSON.parse(userStr);
//         return user.id;
//       }
//       return null;
//     } catch (error) {
//       console.error("Error parsing user from localStorage:", error);
//       return null;
//     }
//   };

//   // Fetch property data
//   useEffect(() => {
//     const fetchProperty = async () => {
//       try {
//         setLoading(true);
//         const response = await apiRequest.get(`/property-details/${slug}`);
//         if (response.data && response.data.success) {
//           const property = response.data.data.property;
//           setDescription(property.description || "");

//           // Set form values based on API response
//           form.setFieldsValue({
//             title: property.title,
//             price: property.price,
//             address: property.address,
//             city: property.city,
//             state: property.state,
//             zip: property.zip,
//             latitude: property.latitude?.toString() || "0",
//             longitude: property.longitude?.toString() || "0",
//             type: property.type,
//             property: property.property, // Maps to property type
//             size: property.size,
//             bedrooms: property.bedrooms,
//             bathrooms: property.bathrooms,
//             utilities: property.utilities || "owner",
//             pet: property.pet || "allowed",
//             income: property.income || "",
//             school: property.school || 0,
//             bus: property.bus || 0,
//             restaurant: property.restaurant || 0,
//           });

//           // Set images from response
//           if (property.images && Array.isArray(property.images)) {
//             const images = property.images.map((img, index) => ({
//               uid: `-img-${index}`,
//               name: `image-${index}.jpg`,
//               status: "done",
//               url: img.url,
//             }));
//             setFileList(images);
//           }
//         } else {
//           setFetchError("Property not found");
//         }
//       } catch (err) {
//         console.error("Error fetching property:", err);
//         setFetchError("Failed to load property details");
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (slug) {
//       fetchProperty();
//     } else {
//       setFetchError("Invalid property ID");
//       setLoading(false);
//     }
//   }, [slug, form]);

//   // Convert file to base64
//   const getBase64 = (file) =>
//     new Promise((resolve, reject) => {
//       const reader = new FileReader();
//       reader.readAsDataURL(file);
//       reader.onload = () => resolve(reader.result);
//       reader.onerror = (error) => reject(error);
//     });

//   const handlePreview = async (file) => {
//     if (!file.url && !file.preview) {
//       file.preview = await getBase64(file.originFileObj);
//     }
//     setPreviewImage(file.url || file.preview);
//     setPreviewOpen(true);
//   };

//   const handleUploadChange = ({ fileList: newFileList }) => {
//     setFileList(newFileList);
//   };

//   const beforeUpload = (file) => {
//     const isImage = file.type.startsWith("image/");
//     if (!isImage) {
//       message.error("You can only upload image files!");
//       return false;
//     }
//     const isLt10M = file.size / 1024 / 1024 < 10;
//     if (!isLt10M) {
//       message.error("Image must be smaller than 10MB!");
//       return false;
//     }
//     return false; // Prevent automatic upload
//   };

//   const validateRequiredFields = (values) => {
//     const userId = getUserId();

//     const requiredFields = {
//       title: values.title,
//       type: values.type,
//       property: values.property,
//       price: values.price,
//       bedrooms: values.bedrooms,
//       bathrooms: values.bathrooms,
//       size: values.size,
//       description: description,
//       userId: userId,
//       address: values.address,
//       city: values.city,
//       state: values.state,
//       zip: values.zip,
//     };

//     const missingFields = [];

//     Object.keys(requiredFields).forEach((field) => {
//       const value = requiredFields[field];
//       if (!value || value === "" || value === null || value === undefined) {
//         missingFields.push(field);
//       }
//     });

//     return { isValid: missingFields.length === 0, missingFields, userId };
//   };

//   const handleSubmit = async (values) => {
//     if (!currentUser) {
//       toast.error("Please login to update a property");
//       return;
//     }

//     // Validate required fields
//     const validation = validateRequiredFields(values);

//     if (!validation.isValid) {
//       const fieldNames = validation.missingFields
//         .map((field) => {
//           switch (field) {
//             case "userId":
//               return "User authentication";
//             case "bedrooms":
//               return "Bedrooms";
//             case "bathrooms":
//               return "Bathrooms";
//             case "property":
//               return "Property Type";
//             default:
//               return field.charAt(0).toUpperCase() + field.slice(1);
//           }
//         })
//         .join(", ");

//       message.error(`Please fill in all required fields: ${fieldNames}`);
//       return;
//     }

//     if (fileList.length === 0) {
//       message.error("Please upload at least one image");
//       return;
//     }

//     try {
//       setLoading(true);

//       notification.open({
//         message: "Confirm Listing Update",
//         description: "Are you sure you want to update this property listing?",
//         btn: (
//           <Space>
//             <Button
//               onClick={() => {
//                 notification.destroy();
//                 setLoading(false);
//               }}
//             >
//               Cancel
//             </Button>
//             <Button
//               type="primary"
//               onClick={async () => {
//                 notification.destroy();
//                 await submitProperty(values, validation.userId);
//               }}
//             >
//               Confirm
//             </Button>
//           </Space>
//         ),
//         duration: 0,
//       });
//     } catch (error) {
//       console.error("Error initiating submission:", error);
//       notification.error({
//         message: "Error",
//         description: "Failed to initiate property listing update",
//       });
//       setLoading(false);
//     }
//   };

//   const submitProperty = async (values, userId) => {
//     try {
//       // Create FormData
//       const formData = new FormData();

//       // Add form fields
//       Object.keys(values).forEach((key) => {
//         if (values[key] !== undefined && values[key] !== null) {
//           formData.append(key, values[key]);
//         }
//       });

//       // Add required fields
//       formData.append("description", description);
//       formData.append("userId", userId);

//       // Add new images as binary data
//       fileList.forEach((file, index) => {
//         if (file.originFileObj) {
//           formData.append(`images`, file.originFileObj);
//         }
//       });

//       // Add existing image URLs to retain them
//       const existingImages = fileList
//         .filter((file) => file.url && !file.originFileObj)
//         .map((file) => file.url);
//       if (existingImages.length > 0) {
//         formData.append("existingImages", JSON.stringify(existingImages));
//       }

//       // Update property via API
//       await apiRequest.put(`/property/${slug}`, formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//       });

//       notification.success({
//         message: "Success",
//         description: "Property listing updated successfully!",
//       });
//       form.resetFields();
//       setFileList([]);
//       setDescription("");
//       onCloseDrawer();
//     } catch (error) {
//       console.error("Error updating property:", error);
//       notification.error({
//         message: "Error",
//         description: "Failed to update property listing",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const setLocation = (address) => {
//     form.setFieldsValue({ address });
//   };

//   const setCoordinates = ({ lat, lng }) => {
//     form.setFieldsValue({
//       latitude: lat.toString(),
//       longitude: lng.toString(),
//     });
//   };

//   const setAddressDetails = ({ city, state, zip }) => {
//     form.setFieldsValue({ city, state, zip });
//   };

//   const uploadButton = (
//     <div>
//       <PlusOutlined />
//       <div style={{ marginTop: 8 }}>Upload</div>
//     </div>
//   );

//   // Quill modules configuration
//   const modules = {
//     toolbar: [
//       [{ header: [1, 2, 3, 4, 5, 6, false] }],
//       ["bold", "italic", "underline", "strike"],
//       [{ list: "ordered" }, { list: "bullet" }],
//       [{ color: [] }, { background: [] }],
//     ],
//   };

//   const formats = [
//     "header",
//     "bold",
//     "italic",
//     "underline",
//     "strike",
//     "color",
//     "background",
//     "list",
//     "bullet",
//     "link",
//     "image",
//   ];

//   if (fetchError) {
//     return (
//       <div style={{ padding: "24px", textAlign: "center" }}>
//         <Text type="danger">{fetchError}</Text>
//       </div>
//     );
//   }

//   return (
//     <div
//       style={{
//         backgroundColor: "#f5f5f5",
//         minHeight: "100vh",
//         padding: "24px 0",
//       }}
//     >
//       <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 24px" }}>
//         <Card style={{ borderRadius: "12px", overflow: "hidden" }}>
//           <div
//             style={{
//               background:
//                 "linear-gradient(90deg, rgba(30, 73, 140, 0.1) 0%, rgba(140, 180, 212, 0.1) 100%)",
//               padding: "24px",
//               borderBottom: "1px solid #f0f0f0",
//             }}
//           >
//             <Title level={2} style={{ color: "#1e498c", margin: 0 }}>
//               Edit Property Listing
//             </Title>
//             <Text style={{ color: "#2e261d" }}>
//               Update the details below to edit your property listing
//             </Text>
//           </div>

//           <Row gutter={0}>
//             {/* Form Section */}
//             <Col xs={24} lg={16}>
//               <div style={{ padding: "24px" }}>
//                 {/* Progress indicator */}
//                 <div style={{ marginBottom: "32px" }}>
//                   <Row justify="space-between" style={{ marginBottom: "8px" }}>
//                     <Text strong style={{ color: "#1e498c", fontSize: "12px" }}>
//                       Basic Info
//                     </Text>
//                     <Text style={{ color: "#2e261d", fontSize: "12px" }}>
//                       Details
//                     </Text>
//                     <Text style={{ color: "#2e261d", fontSize: "12px" }}>
//                       Images
//                     </Text>
//                     <Text style={{ color: "#2e261d", fontSize: "12px" }}>
//                       Review
//                     </Text>
//                   </Row>
//                   <Progress
//                     percent={25}
//                     showInfo={false}
//                     strokeColor="#1e498c"
//                     trailColor="rgba(140, 180, 212, 0.2)"
//                   />
//                 </div>

//                 <Form form={form} layout="vertical" onFinish={handleSubmit}>
//                   {/* Basic Information */}
//                   <div style={{ marginBottom: "32px" }}>
//                     <Space align="center" style={{ marginBottom: "24px" }}>
//                       <div
//                         style={{
//                           width: "32px",
//                           height: "32px",
//                           borderRadius: "50%",
//                           backgroundColor: "#1e498c",
//                           color: "white",
//                           display: "flex",
//                           alignItems: "center",
//                           justifyContent: "center",
//                           fontWeight: "bold",
//                         }}
//                       >
//                         1
//                       </div>
//                       <Title level={4} style={{ color: "#1e498c", margin: 0 }}>
//                         Basic Information
//                       </Title>
//                     </Space>

//                     <div style={{ marginLeft: "44px" }}>
//                       <Row gutter={16}>
//                         <Col xs={24} md={12}>
//                           <Form.Item
//                             label={
//                               <span>
//                                 Property Title{" "}
//                                 <span style={{ color: "red" }}>*</span>
//                               </span>
//                             }
//                             name="title"
//                             rules={[
//                               {
//                                 required: true,
//                                 message: "Please enter property title",
//                               },
//                             ]}
//                           >
//                             <Input
//                               placeholder="Enter property title"
//                               size="large"
//                             />
//                           </Form.Item>
//                         </Col>
//                         <Col xs={24} md={12}>
//                           <Form.Item
//                             label={
//                               <span>
//                                 Price <span style={{ color: "red" }}>*</span>
//                               </span>
//                             }
//                             name="price"
//                             rules={[
//                               { required: true, message: "Please enter price" },
//                             ]}
//                           >
//                             <InputNumber
//                               placeholder="0"
//                               prefix="$"
//                               style={{ width: "100%" }}
//                               size="large"
//                               min={0}
//                               formatter={(value) =>
//                                 `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
//                               }
//                               parser={(value) =>
//                                 value.replace(/\$\s?|(,*)/g, "")
//                               }
//                             />
//                           </Form.Item>
//                         </Col>
//                       </Row>
//                     </div>
//                   </div>

//                   {/* Location */}
//                   <div style={{ marginBottom: "32px" }}>
//                     <Space align="center" style={{ marginBottom: "24px" }}>
//                       <div
//                         style={{
//                           width: "32px",
//                           height: "32px",
//                           borderRadius: "50%",
//                           backgroundColor: "#1e498c",
//                           color: "white",
//                           display: "flex",
//                           alignItems: "center",
//                           justifyContent: "center",
//                           fontWeight: "bold",
//                         }}
//                       >
//                         2
//                       </div>
//                       <Title level={4} style={{ color: "#1e498c", margin: 0 }}>
//                         Location
//                       </Title>
//                     </Space>

//                     <div style={{ marginLeft: "44px" }}>
//                       <Row gutter={16}>
//                         <Col xs={24} md={8}>
//                           <Form.Item
//                             label={
//                               <span>
//                                 Address <span style={{ color: "red" }}>*</span>
//                               </span>
//                             }
//                             name="address"
//                             rules={[
//                               {
//                                 required: true,
//                                 message: "Please select a valid address",
//                               },
//                             ]}
//                           >
//                             <InputLocation
//                               locationName={form.getFieldValue("address") || ""}
//                               setLocation={setLocation}
//                               setCoordinates={setCoordinates}
//                               setAddressDetails={setAddressDetails}
//                             />
//                           </Form.Item>
//                         </Col>
//                         <Col xs={24} md={8}>
//                           <Form.Item
//                             label={
//                               <span>
//                                 City <span style={{ color: "red" }}>*</span>
//                               </span>
//                             }
//                             name="city"
//                             rules={[
//                               { required: true, message: "Please enter city" },
//                             ]}
//                           >
//                             <Input placeholder="City name" size="large" />
//                           </Form.Item>
//                         </Col>
//                         <Col xs={24} md={8}>
//                           <Form.Item
//                             label={
//                               <span>
//                                 State <span style={{ color: "red" }}>*</span>
//                               </span>
//                             }
//                             name="state"
//                             rules={[
//                               { required: true, message: "Please enter state" },
//                             ]}
//                           >
//                             <Input placeholder="State name" size="large" />
//                           </Form.Item>
//                         </Col>
//                         <Col xs={24} md={8}>
//                           <Form.Item
//                             label={
//                               <span>
//                                 Zip Code <span style={{ color: "red" }}>*</span>
//                               </span>
//                             }
//                             name="zip"
//                             rules={[
//                               {
//                                 required: true,
//                                 message: "Please enter zip code",
//                               },
//                             ]}
//                           >
//                             <Input placeholder="Zip Code" size="large" />
//                           </Form.Item>
//                         </Col>
//                         <Col xs={24} md={8}>
//                           <Form.Item label="Latitude" name="latitude">
//                             <Input placeholder="0" size="large" readOnly />
//                           </Form.Item>
//                         </Col>
//                         <Col xs={24} md={8}>
//                           <Form.Item label="Longitude" name="longitude">
//                             <Input placeholder="0" size="large" readOnly />
//                           </Form.Item>
//                         </Col>
//                       </Row>
//                     </div>
//                   </div>

//                   {/* Property Details */}
//                   <div style={{ marginBottom: "32px" }}>
//                     <Space align="center" style={{ marginBottom: "24px" }}>
//                       <div
//                         style={{
//                           width: "32px",
//                           height: "32px",
//                           borderRadius: "50%",
//                           backgroundColor: "#1e498c",
//                           color: "white",
//                           display: "flex",
//                           alignItems: "center",
//                           justifyContent: "center",
//                           fontWeight: "bold",
//                         }}
//                       >
//                         3
//                       </div>
//                       <Title level={4} style={{ color: "#1e498c", margin: 0 }}>
//                         Property Details
//                       </Title>
//                     </Space>

//                     <div style={{ marginLeft: "44px" }}>
//                       <Row gutter={16}>
//                         <Col xs={24} md={8}>
//                           <Form.Item
//                             label={
//                               <span>
//                                 Listing Type{" "}
//                                 <span style={{ color: "red" }}>*</span>
//                               </span>
//                             }
//                             name="type"
//                             rules={[
//                               {
//                                 required: true,
//                                 message: "Please select listing type",
//                               },
//                             ]}
//                           >
//                             <Select size="large">
//                               <Option value="rent">For Rent</Option>
//                               <Option value="buy">For Sale</Option>
//                             </Select>
//                           </Form.Item>
//                         </Col>
//                         <Col xs={24} md={8}>
//                           <Form.Item
//                             label={
//                               <span>
//                                 Property Type{" "}
//                                 <span style={{ color: "red" }}>*</span>
//                               </span>
//                             }
//                             name="property"
//                             rules={[
//                               {
//                                 required: true,
//                                 message: "Please select property type",
//                               },
//                             ]}
//                           >
//                             <Select size="large">
//                               <Option value="apartment">Apartment</Option>
//                               <Option value="house">House</Option>
//                               <Option value="condo">Condo</Option>
//                               <Option value="land">Land</Option>
//                               <Option value="townhome">Townhome</Option>
//                               <Option value="multiFamily">Multi-Family</Option>
//                               <Option value="duplex">Duplex</Option>
//                               <Option value="room">Room</Option>
//                             </Select>
//                           </Form.Item>
//                         </Col>
//                         <Col xs={24} md={8}>
//                           <Form.Item
//                             label={
//                               <span>
//                                 Size (sqft){" "}
//                                 <span style={{ color: "red" }}>*</span>
//                               </span>
//                             }
//                             name="size"
//                             rules={[
//                               { required: true, message: "Please enter size" },
//                             ]}
//                           >
//                             <InputNumber
//                               placeholder="0"
//                               style={{ width: "100%" }}
//                               size="large"
//                               min={0}
//                             />
//                           </Form.Item>
//                         </Col>
//                         <Col xs={24} md={8}>
//                           <Form.Item
//                             label={
//                               <span>
//                                 Bedrooms <span style={{ color: "red" }}>*</span>
//                               </span>
//                             }
//                             name="bedrooms"
//                             rules={[
//                               {
//                                 required: true,
//                                 message: "Please enter bedrooms",
//                               },
//                             ]}
//                           >
//                             <InputNumber
//                               placeholder="1"
//                               style={{ width: "100%" }}
//                               size="large"
//                               min={1}
//                             />
//                           </Form.Item>
//                         </Col>
//                         <Col xs={24} md={8}>
//                           <Form.Item
//                             label={
//                               <span>
//                                 Bathrooms{" "}
//                                 <span style={{ color: "red" }}>*</span>
//                               </span>
//                             }
//                             name="bathrooms"
//                             rules={[
//                               {
//                                 required: true,
//                                 message: "Please enter bathrooms",
//                               },
//                             ]}
//                           >
//                             <InputNumber
//                               placeholder="1"
//                               style={{ width: "100%" }}
//                               size="large"
//                               min={1}
//                             />
//                           </Form.Item>
//                         </Col>
//                       </Row>
//                     </div>
//                   </div>

//                   {/* Additional Details */}
//                   <div style={{ marginBottom: "32px" }}>
//                     <Space align="center" style={{ marginBottom: "24px" }}>
//                       <div
//                         style={{
//                           width: "32px",
//                           height: "32px",
//                           borderRadius: "50%",
//                           backgroundColor: "#1e498c",
//                           color: "white",
//                           display: "flex",
//                           alignItems: "center",
//                           justifyContent: "center",
//                           fontWeight: "bold",
//                         }}
//                       >
//                         4
//                       </div>
//                       <Title level={4} style={{ color: "#1e498c", margin: 0 }}>
//                         Additional Details
//                       </Title>
//                     </Space>

//                     <div style={{ marginLeft: "44px" }}>
//                       <Form.Item
//                         label={
//                           <span>
//                             Description <span style={{ color: "red" }}>*</span>
//                           </span>
//                         }
//                       >
//                         <ReactQuill
//                           value={description}
//                           onChange={setDescription}
//                           theme="snow"
//                           modules={modules}
//                           formats={formats}
//                           placeholder="Write your description here..."
//                           style={{ height: "200px", marginBottom: "50px" }}
//                         />
//                       </Form.Item>

//                       <Row gutter={16} style={{ marginTop: "50px" }}>
//                         <Col xs={24} md={12}>
//                           <Form.Item label="Utilities Policy" name="utilities">
//                             <Select size="large">
//                               <Option value="owner">
//                                 Owner is responsible
//                               </Option>
//                               <Option value="tenant">
//                                 Tenant is responsible
//                               </Option>
//                               <Option value="shared">Shared</Option>
//                             </Select>
//                           </Form.Item>
//                         </Col>
//                         <Col xs={24} md={12}>
//                           <Form.Item label="Pet Policy" name="pet">
//                             <Select size="large">
//                               <Option value="allowed">Allowed</Option>
//                               <Option value="not-allowed">Not Allowed</Option>
//                             </Select>
//                           </Form.Item>
//                         </Col>
//                         <Col xs={24} md={12}>
//                           <Form.Item label="Income Policy" name="income">
//                             <Input
//                               placeholder="e.g. 3x monthly rent required"
//                               size="large"
//                             />
//                           </Form.Item>
//                         </Col>
//                         <Col xs={24} md={12}>
//                           <Form.Item
//                             label="Distance to School (miles)"
//                             name="school"
//                           >
//                             <InputNumber
//                               placeholder="0.0"
//                               style={{ width: "100%" }}
//                               size="large"
//                               min={0}
//                               step={0.1}
//                             />
//                           </Form.Item>
//                         </Col>
//                         <Col xs={24} md={12}>
//                           <Form.Item
//                             label="Distance to Bus Stop (miles)"
//                             name="bus"
//                           >
//                             <InputNumber
//                               placeholder="0.0"
//                               style={{ width: "100%" }}
//                               size="large"
//                               min={0}
//                               step={0.1}
//                             />
//                           </Form.Item>
//                         </Col>
//                         <Col xs={24} md={12}>
//                           <Form.Item
//                             label="Distance to Restaurant (miles)"
//                             name="restaurant"
//                           >
//                             <InputNumber
//                               placeholder="0.0"
//                               style={{ width: "100%" }}
//                               size="large"
//                               min={0}
//                               step={0.1}
//                             />
//                           </Form.Item>
//                         </Col>
//                       </Row>
//                     </div>
//                   </div>

//                   {/* Tips Section */}
//                   <Card
//                     style={{
//                       backgroundColor: "rgba(201, 145, 51, 0.1)",
//                       border: "1px solid rgba(201, 145, 51, 0.3)",
//                       marginBottom: "32px",
//                     }}
//                   >
//                     <Title
//                       level={5}
//                       style={{ color: "#1e498c", marginBottom: "12px" }}
//                     >
//                       Tips for a great listing
//                     </Title>
//                     <Space direction="vertical" size="small">
//                       <Space align="start">
//                         <CheckCircleOutlined
//                           style={{ color: "#c99133", marginTop: "2px" }}
//                         />
//                         <Text style={{ fontSize: "12px", color: "#2e261d" }}>
//                           Include high-quality photos from multiple angles
//                         </Text>
//                       </Space>
//                       <Space align="start">
//                         <CheckCircleOutlined
//                           style={{ color: "#c99133", marginTop: "2px" }}
//                         />
//                         <Text style={{ fontSize: "12px", color: "#2e261d" }}>
//                           Be detailed and honest in your description
//                         </Text>
//                       </Space>
//                       <Space align="start">
//                         <CheckCircleOutlined
//                           style={{ color: "#c99133", marginTop: "2px" }}
//                         />
//                         <Text style={{ fontSize: "12px", color: "#2e261d" }}>
//                           Highlight unique features and nearby amenities
//                         </Text>
//                       </Space>
//                       <Space align="start">
//                         <CheckCircleOutlined
//                           style={{ color: "#c99133", marginTop: "2px" }}
//                         />
//                         <Text style={{ fontSize: "12px", color: "#2e261d" }}>
//                           Provide accurate measurements and distances
//                         </Text>
//                       </Space>
//                     </Space>
//                   </Card>

//                   {/* Form Actions */}
//                   <Divider />
//                   <Row justify="end" gutter={16}>
//                     <Col>
//                       <Button size="large" onClick={() => onCloseDrawer()}>
//                         Cancel
//                       </Button>
//                     </Col>
//                     <Col>
//                       <Button
//                         type="primary"
//                         size="large"
//                         htmlType="submit"
//                         loading={loading}
//                         style={{
//                           backgroundColor: "#1e498c",
//                           borderColor: "#1e498c",
//                         }}
//                       >
//                         {loading ? "Updating..." : "Update Listing"}
//                       </Button>
//                     </Col>
//                   </Row>
//                 </Form>
//               </div>
//             </Col>

//             {/* Image Upload Section */}
//             <Col xs={24} lg={8}>
//               <div
//                 style={{
//                   backgroundColor: "#fafafa",
//                   padding: "24px",
//                   borderLeft: "1px solid #f0f0f0",
//                   minHeight: "100%",
//                 }}
//               >
//                 <div style={{ position: "sticky", top: "24px" }}>
//                   <Space align="center" style={{ marginBottom: "24px" }}>
//                     <div
//                       style={{
//                         width: "32px",
//                         height: "32px",
//                         borderRadius: "50%",
//                         backgroundColor: "#1e498c",
//                         color: "white",
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         fontWeight: "bold",
//                       }}
//                     >
//                       5
//                     </div>
//                     <Title level={4} style={{ color: "#1e498c", margin: 0 }}>
//                       Property Images
//                     </Title>
//                   </Space>

//                   <Card style={{ marginBottom: "24px" }}>
//                     <Row
//                       justify="space-between"
//                       align="middle"
//                       style={{ marginBottom: "16px" }}
//                     >
//                       <Text strong>
//                         Images ({fileList.length}/10){" "}
//                         <span style={{ color: "red" }}>*</span>
//                       </Text>
//                       {fileList.length > 0 && (
//                         <Button
//                           type="link"
//                           size="small"
//                           danger
//                           onClick={() => setFileList([])}
//                         >
//                           Clear all
//                         </Button>
//                       )}
//                     </Row>

//                     <Upload
//                       listType="picture-card"
//                       fileList={fileList}
//                       onPreview={handlePreview}
//                       onChange={handleUploadChange}
//                       beforeUpload={beforeUpload}
//                       multiple
//                       accept="image/*"
//                     >
//                       {fileList.length >= 10 ? null : uploadButton}
//                     </Upload>

//                     <Text
//                       style={{
//                         fontSize: "12px",
//                         color: "#666",
//                         marginTop: "8px",
//                         display: "block",
//                       }}
//                     >
//                       Upload high-quality images of your property. You can
//                       upload multiple images (max 10).
//                     </Text>
//                   </Card>

//                   <Card
//                     style={{
//                       backgroundColor: "rgba(225, 197, 33, 0.1)",
//                       border: "1px solid rgba(225, 197, 33, 0.3)",
//                     }}
//                   >
//                     <Title
//                       level={5}
//                       style={{ color: "#416577", marginBottom: "12px" }}
//                     >
//                       Image Upload Tips
//                     </Title>
//                     <Space direction="vertical" size="small">
//                       <Space align="start">
//                         <CheckCircleOutlined
//                           style={{ color: "#4C924D", marginTop: "2px" }}
//                         />
//                         <Text style={{ fontSize: "12px", color: "#666" }}>
//                           Include high-quality photos from multiple angles
//                         </Text>
//                       </Space>
//                       <Space align="start">
//                         <CheckCircleOutlined
//                           style={{ color: "#4C924D", marginTop: "2px" }}
//                         />
//                         <Text style={{ fontSize: "12px", color: "#666" }}>
//                           Show both interior and exterior views
//                         </Text>
//                       </Space>
//                       <Space align="start">
//                         <CheckCircleOutlined
//                           style={{ color: "#4C924D", marginTop: "2px" }}
//                         />
//                         <Text style={{ fontSize: "12px", color: "#666" }}>
//                           Highlight unique features and amenities
//                         </Text>
//                       </Space>
//                       <Space align="start">
//                         <CheckCircleOutlined
//                           style={{ color: "#4C924D", marginTop: "2px" }}
//                         />
//                         <Text style={{ fontSize: "12px", color: "#666" }}>
//                           Ensure good lighting and clear images
//                         </Text>
//                       </Space>
//                     </Space>
//                   </Card>
//                 </div>
//               </div>
//             </Col>
//           </Row>
//         </Card>
//       </div>

//       {/* Image Preview Modal */}
//       <Modal
//         open={previewOpen}
//         title="Image Preview"
//         footer={null}
//         onCancel={() => setPreviewOpen(false)}
//       >
//         <img
//           alt="preview"
//           style={{ width: "100%" }}
//           src={previewImage || "/placeholder.svg"}
//         />
//       </Modal>
//     </div>
//   );
// };

// export default EditProperty;
import { useState, useContext, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Form,
  Input,
  InputNumber,
  Select,
  Button,
  Upload,
  Card,
  Row,
  Col,
  Typography,
  Progress,
  Space,
  message,
  Modal,
  Divider,
  notification,
} from "antd";
import { PlusOutlined, CheckCircleOutlined } from "@ant-design/icons";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { toast } from "react-hot-toast";
import { AuthContext } from "../../../context/AuthContext";
import { apiRequest } from "../../../lib/apiRequest";
import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
import cn from "classnames";
import { MapPin } from "lucide-react";

const { Title, Text } = Typography;
const { Option } = Select;
const GOOGLE_MAPS_LIBRARIES = ["places"];

// InputLocation Component
export const InputLocation = ({
  locationName = "",
  setLocation,
  setCoordinates,
  setAddressDetails,
  className,
  inputSize = "middle",
}) => {
  const [name, setName] = useState(locationName);
  const autocompleteRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const { isLoaded, loadError } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: GOOGLE_MAPS_LIBRARIES,
    preventGoogleFontsLoading: true,
  });

  useEffect(() => {
    setName(locationName);
  }, [locationName]);

  useEffect(() => {
    if (loadError) {
      setIsLoading(false);
      console.error("Google Maps API load error:", loadError);
      message.error("Failed to load Google Maps API");
    } else {
      setIsLoading(!isLoaded);
    }
  }, [isLoaded, loadError]);

  const handlePlaceChanged = () => {
    if (autocompleteRef.current) {
      const place = autocompleteRef.current.getPlace();

      if (!place.geometry || !place.geometry.location) {
        message.error("Please select a valid address from the suggestions");
        return;
      }

      const location = {
        lat: place.geometry.location.lat(),
        lng: place.geometry.location.lng(),
      };

      const addressComponents = place.address_components || [];
      let streetAddress = "";
      let city = "";
      let state = "";
      let zip = "";

      addressComponents.forEach((component) => {
        const types = component.types;
        if (types.includes("street_number")) {
          streetAddress = `${component.long_name} `;
        }
        if (types.includes("route")) {
          streetAddress += component.long_name;
        }
        if (types.includes("locality")) {
          city = component.long_name;
        }
        if (types.includes("administrative_area_level_1")) {
          state = component.short_name;
        }
        if (types.includes("postal_code")) {
          zip = component.long_name;
        }
      });

      setLocation(streetAddress || place.formatted_address);
      setName(streetAddress || place.formatted_address);
      setCoordinates(location);
      setAddressDetails({ city, state, zip });
    }
  };

  if (isLoading) return <Text>Loading...</Text>;

  return (
    <Autocomplete
      onLoad={(ref) => (autocompleteRef.current = ref)}
      onPlaceChanged={handlePlaceChanged}
    >
      <div className="relative">
        <Input
          type="text"
          id="address"
          size={inputSize}
          className={cn("pl-10", className)}
          placeholder="Search location..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <MapPin
          className="absolute top-1/2 -translate-y-1/2 left-2 text-gray-500"
          size={16}
        />
      </div>
    </Autocomplete>
  );
};

const EditProperty = ({ onCloseDrawer, slug }) => {
  const [form] = Form.useForm();
  const [description, setDescription] = useState("");
  const [fileList, setFileList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const { currentUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [fetchError, setFetchError] = useState(null);
  const [propertyId, setPropertyId] = useState(null);

  // Get user ID from localStorage
  const getUserId = () => {
    try {
      const userStr = localStorage.getItem("user");
      if (userStr) {
        const user = JSON.parse(userStr);
        return user.id;
      }
      return null;
    } catch (error) {
      console.error("Error parsing user from localStorage:", error);
      return null;
    }
  };

  // Fetch property data
  useEffect(() => {
    const fetchProperty = async () => {
      try {
        setLoading(true);
        const response = await apiRequest.get(`/property-details/${slug}`);
        if (response.data && response.data.success) {
          const property = response.data.data.property;
          setPropertyId(property.id); // Store the property ID for update
          setDescription(property.description || "");

          // Set form values based on API response
          form.setFieldsValue({
            title: property.title,
            price: property.price,
            address: property.address,
            city: property.city,
            state: property.state,
            zip: property.zip,
            latitude: property.latitude?.toString() || "0",
            longitude: property.longitude?.toString() || "0",
            type: property.type,
            property: property.property,
            size: property.size,
            bedrooms: property.bedrooms,
            bathrooms: property.bathrooms,
            utilities: property.utilities || "owner",
            pet: property.pet || "allowed",
            income: property.income || "",
            school: property.school || 0,
            bus: property.bus || 0,
            restaurant: property.restaurant || 0,
          });

          // Set images from response
          if (property.images && Array.isArray(property.images)) {
            const images = property.images.map((img, index) => ({
              uid: `-img-${index}`,
              name: `image-${index}.jpg`,
              status: "done",
              url: img.url,
            }));
            setFileList(images);
          }
        } else {
          setFetchError("Property not found");
        }
      } catch (err) {
        console.error("Error fetching property:", err);
        setFetchError("Failed to load property details");
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchProperty();
    } else {
      setFetchError("Invalid property slug");
      setLoading(false);
    }
  }, [slug, form]);

  // Convert file to base64
  const getBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  const handlePreview = async (file) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj);
    }
    setPreviewImage(file.url || file.preview);
    setPreviewOpen(true);
  };

  const handleUploadChange = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const beforeUpload = (file) => {
    const isImage = file.type.startsWith("image/");
    if (!isImage) {
      message.error("You can only upload image files!");
      return false;
    }
    const isLt10M = file.size / 1024 / 1024 < 10;
    if (!isLt10M) {
      message.error("Image must be smaller than 10MB!");
      return false;
    }
    return false; // Prevent automatic upload
  };

  const validateRequiredFields = (values) => {
    const userId = getUserId();

    const requiredFields = {
      title: values.title,
      type: values.type,
      property: values.property,
      price: values.price,
      bedrooms: values.bedrooms,
      bathrooms: values.bathrooms,
      size: values.size,
      description: description,
      userId: userId,
      address: values.address,
      city: values.city,
      state: values.state,
      zip: values.zip,
    };

    const missingFields = [];

    Object.keys(requiredFields).forEach((field) => {
      const value = requiredFields[field];
      if (!value || value === "" || value === null || value === undefined) {
        missingFields.push(field);
      }
    });

    return { isValid: missingFields.length === 0, missingFields, userId };
  };

  const handleSubmit = async (values) => {
    if (!currentUser) {
      toast.error("Please login to update a property");
      return;
    }

    // Validate required fields
    const validation = validateRequiredFields(values);

    if (!validation.isValid) {
      const fieldNames = validation.missingFields
        .map((field) => {
          switch (field) {
            case "userId":
              return "User authentication";
            case "bedrooms":
              return "Bedrooms";
            case "bathrooms":
              return "Bathrooms";
            case "property":
              return "Property Type";
            default:
              return field.charAt(0).toUpperCase() + field.slice(1);
          }
        })
        .join(", ");

      message.error(`Please fill in all required fields: ${fieldNames}`);
      return;
    }

    if (fileList.length === 0) {
      message.error("Please upload at least one image");
      return;
    }

    try {
      setLoading(true);

      notification.open({
        message: "Confirm Listing Update",
        description: "Are you sure you want to update this property listing?",
        btn: (
          <Space>
            <Button
              onClick={() => {
                notification.destroy();
                setLoading(false);
              }}
            >
              Cancel
            </Button>
            <Button
              type="primary"
              onClick={async () => {
                notification.destroy();
                await submitProperty(values, validation.userId);
              }}
            >
              Confirm
            </Button>
          </Space>
        ),
        duration: 0,
      });
    } catch (error) {
      console.error("Error initiating submission:", error);
      notification.error({
        message: "Error",
        description: "Failed to initiate property listing update",
      });
      setLoading(false);
    }
  };

  const submitProperty = async (values, userId) => {
    try {
      // Create FormData
      const formData = new FormData();

      // Add form fields
      Object.keys(values).forEach((key) => {
        if (values[key] !== undefined && values[key] !== null) {
          formData.append(key, values[key]);
        }
      });

      // Add required fields
      formData.append("description", description);
      formData.append("userId", userId);
      formData.append("id", propertyId);

      // Add new images as array
      fileList.forEach((file, index) => {
        if (file.originFileObj) {
          formData.append(`images`, file.originFileObj);
        }
      });

      // Update property via API
      await apiRequest.put(`/property`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      notification.success({
        message: "Success",
        description: "Property listing updated successfully!",
      });
      form.resetFields();
      setFileList([]);
      setDescription("");
      onCloseDrawer();
    } catch (error) {
      console.error("Error updating property:", error);
      notification.error({
        message: "Error",
        description: "Failed to update property listing",
      });
    } finally {
      setLoading(false);
    }
  };

  const setLocation = (address) => {
    form.setFieldsValue({ address });
  };

  const setCoordinates = ({ lat, lng }) => {
    form.setFieldsValue({
      latitude: lat.toString(),
      longitude: lng.toString(),
    });
  };

  const setAddressDetails = ({ city, state, zip }) => {
    form.setFieldsValue({ city, state, zip });
  };

  const uploadButton = (
    <div>
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>Upload</div>
    </div>
  );

  // Quill modules configuration
  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, 4, 5, 6, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      [{ color: [] }, { background: [] }],
    ],
  };

  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "color",
    "background",
    "list",
    "bullet",
    "link",
    "image",
  ];

  if (fetchError) {
    return (
      <div style={{ padding: "24px", textAlign: "center" }}>
        <Text type="danger">{fetchError}</Text>
      </div>
    );
  }

  return (
    <div
      style={{
        backgroundColor: "#f5f5f5",
        minHeight: "100vh",
        padding: "24px 0",
      }}
    >
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 24px" }}>
        <Card style={{ borderRadius: "12px", overflow: "hidden" }}>
          <div
            style={{
              background:
                "linear-gradient(90deg, rgba(30, 73, 140, 0.1) 0%, rgba(140, 180, 212, 0.1) 100%)",
              padding: "24px",
              borderBottom: "1px solid #f0f0f0",
            }}
          >
            <Title level={2} style={{ color: "#1e498c", margin: 0 }}>
              Edit Property Listing
            </Title>
            <Text style={{ color: "#2e261d" }}>
              Update the details below to edit your property listing
            </Text>
          </div>

          <Row gutter={0}>
            {/* Form Section */}
            <Col xs={24} lg={16}>
              <div style={{ padding: "24px" }}>
                {/* Progress indicator */}
                <div style={{ marginBottom: "32px" }}>
                  <Row justify="space-between" style={{ marginBottom: "8px" }}>
                    <Text strong style={{ color: "#1e498c", fontSize: "12px" }}>
                      Basic Info
                    </Text>
                    <Text style={{ color: "#2e261d", fontSize: "12px" }}>
                      Details
                    </Text>
                    <Text style={{ color: "#2e261d", fontSize: "12px" }}>
                      Images
                    </Text>
                    <Text style={{ color: "#2e261d", fontSize: "12px" }}>
                      Review
                    </Text>
                  </Row>
                  <Progress
                    percent={25}
                    showInfo={false}
                    strokeColor="#1e498c"
                    trailColor="rgba(140, 180, 212, 0.2)"
                  />
                </div>

                <Form form={form} layout="vertical" onFinish={handleSubmit}>
                  {/* Basic Information */}
                  <div style={{ marginBottom: "32px" }}>
                    <Space align="center" style={{ marginBottom: "24px" }}>
                      <div
                        style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          backgroundColor: "#1e498c",
                          color: "white",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: "bold",
                        }}
                      >
                        1
                      </div>
                      <Title level={4} style={{ color: "#1e498c", margin: 0 }}>
                        Basic Information
                      </Title>
                    </Space>

                    <div style={{ marginLeft: "44px" }}>
                      <Row gutter={16}>
                        <Col xs={24} md={12}>
                          <Form.Item
                            label={
                              <span>
                                Property Title{" "}
                                <span style={{ color: "red" }}>*</span>
                              </span>
                            }
                            name="title"
                            rules={[
                              {
                                required: true,
                                message: "Please enter property title",
                              },
                            ]}
                          >
                            <Input
                              placeholder="Enter property title"
                              size="large"
                            />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                          <Form.Item
                            label={
                              <span>
                                Price <span style={{ color: "red" }}>*</span>
                              </span>
                            }
                            name="price"
                            rules={[
                              { required: true, message: "Please enter price" },
                            ]}
                          >
                            <InputNumber
                              placeholder="0"
                              prefix="$"
                              style={{ width: "100%" }}
                              size="large"
                              min={0}
                              formatter={(value) =>
                                `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                              }
                              parser={(value) =>
                                value.replace(/\$\s?|(,*)/g, "")
                              }
                            />
                          </Form.Item>
                        </Col>
                      </Row>
                    </div>
                  </div>

                  {/* Location */}
                  <div style={{ marginBottom: "32px" }}>
                    <Space align="center" style={{ marginBottom: "24px" }}>
                      <div
                        style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          backgroundColor: "#1e498c",
                          color: "white",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: "bold",
                        }}
                      >
                        2
                      </div>
                      <Title level={4} style={{ color: "#1e498c", margin: 0 }}>
                        Location
                      </Title>
                    </Space>

                    <div style={{ marginLeft: "44px" }}>
                      <Row gutter={16}>
                        <Col xs={24} md={8}>
                          <Form.Item
                            label={
                              <span>
                                Address <span style={{ color: "red" }}>*</span>
                              </span>
                            }
                            name="address"
                            rules={[
                              {
                                required: true,
                                message: "Please select a valid address",
                              },
                            ]}
                          >
                            <InputLocation
                              locationName={form.getFieldValue("address") || ""}
                              setLocation={setLocation}
                              setCoordinates={setCoordinates}
                              setAddressDetails={setAddressDetails}
                            />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={8}>
                          <Form.Item
                            label={
                              <span>
                                City <span style={{ color: "red" }}>*</span>
                              </span>
                            }
                            name="city"
                            rules={[
                              { required: true, message: "Please enter city" },
                            ]}
                          >
                            <Input placeholder="City name" size="large" />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={8}>
                          <Form.Item
                            label={
                              <span>
                                State <span style={{ color: "red" }}>*</span>
                              </span>
                            }
                            name="state"
                            rules={[
                              { required: true, message: "Please enter state" },
                            ]}
                          >
                            <Input placeholder="State name" size="large" />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={8}>
                          <Form.Item
                            label={
                              <span>
                                Zip Code <span style={{ color: "red" }}>*</span>
                              </span>
                            }
                            name="zip"
                            rules={[
                              {
                                required: true,
                                message: "Please enter zip code",
                              },
                            ]}
                          >
                            <Input placeholder="Zip Code" size="large" />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={8}>
                          <Form.Item label="Latitude" name="latitude">
                            <Input placeholder="0" size="large" readOnly />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={8}>
                          <Form.Item label="Longitude" name="longitude">
                            <Input placeholder="0" size="large" readOnly />
                          </Form.Item>
                        </Col>
                      </Row>
                    </div>
                  </div>

                  {/* Property Details */}
                  <div style={{ marginBottom: "32px" }}>
                    <Space align="center" style={{ marginBottom: "24px" }}>
                      <div
                        style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          backgroundColor: "#1e498c",
                          color: "white",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: "bold",
                        }}
                      >
                        3
                      </div>
                      <Title level={4} style={{ color: "#1e498c", margin: 0 }}>
                        Property Details
                      </Title>
                    </Space>

                    <div style={{ marginLeft: "44px" }}>
                      <Row gutter={16}>
                        <Col xs={24} md={8}>
                          <Form.Item
                            label={
                              <span>
                                Listing Type{" "}
                                <span style={{ color: "red" }}>*</span>
                              </span>
                            }
                            name="type"
                            rules={[
                              {
                                required: true,
                                message: "Please select listing type",
                              },
                            ]}
                          >
                            <Select size="large">
                              <Option value="rent">For Rent</Option>
                              <Option value="buy">For Sale</Option>
                            </Select>
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={8}>
                          <Form.Item
                            label={
                              <span>
                                Property Type{" "}
                                <span style={{ color: "red" }}>*</span>
                              </span>
                            }
                            name="property"
                            rules={[
                              {
                                required: true,
                                message: "Please select property type",
                              },
                            ]}
                          >
                            <Select size="large">
                              <Option value="apartment">Apartment</Option>
                              <Option value="house">House</Option>
                              <Option value="condo">Condo</Option>
                              <Option value="land">Land</Option>
                              <Option value="townhome">Townhome</Option>
                              <Option value="multiFamily">Multi-Family</Option>
                              <Option value="duplex">Duplex</Option>
                              <Option value="room">Room</Option>
                            </Select>
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={8}>
                          <Form.Item
                            label={
                              <span>
                                Size (sqft){" "}
                                <span style={{ color: "red" }}>*</span>
                              </span>
                            }
                            name="size"
                            rules={[
                              { required: true, message: "Please enter size" },
                            ]}
                          >
                            <InputNumber
                              placeholder="0"
                              style={{ width: "100%" }}
                              size="large"
                              min={0}
                            />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={8}>
                          <Form.Item
                            label={
                              <span>
                                Bedrooms <span style={{ color: "red" }}>*</span>
                              </span>
                            }
                            name="bedrooms"
                            rules={[
                              {
                                required: true,
                                message: "Please enter bedrooms",
                              },
                            ]}
                          >
                            <InputNumber
                              placeholder="1"
                              style={{ width: "100%" }}
                              size="large"
                              min={1}
                            />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={8}>
                          <Form.Item
                            label={
                              <span>
                                Bathrooms{" "}
                                <span style={{ color: "red" }}>*</span>
                              </span>
                            }
                            name="bathrooms"
                            rules={[
                              {
                                required: true,
                                message: "Please enter bathrooms",
                              },
                            ]}
                          >
                            <InputNumber
                              placeholder="1"
                              style={{ width: "100%" }}
                              size="large"
                              min={1}
                            />
                          </Form.Item>
                        </Col>
                      </Row>
                    </div>
                  </div>

                  {/* Additional Details */}
                  <div style={{ marginBottom: "32px" }}>
                    <Space align="center" style={{ marginBottom: "24px" }}>
                      <div
                        style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          backgroundColor: "#1e498c",
                          color: "white",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: "bold",
                        }}
                      >
                        4
                      </div>
                      <Title level={4} style={{ color: "#1e498c", margin: 0 }}>
                        Additional Details
                      </Title>
                    </Space>

                    <div style={{ marginLeft: "44px" }}>
                      <Form.Item
                        label={
                          <span>
                            Description <span style={{ color: "red" }}>*</span>
                          </span>
                        }
                      >
                        <ReactQuill
                          value={description}
                          onChange={setDescription}
                          theme="snow"
                          modules={modules}
                          formats={formats}
                          placeholder="Write your description here..."
                          style={{ height: "200px", marginBottom: "50px" }}
                        />
                      </Form.Item>

                      <Row gutter={16} style={{ marginTop: "50px" }}>
                        <Col xs={24} md={12}>
                          <Form.Item label="Utilities Policy" name="utilities">
                            <Select size="large">
                              <Option value="owner">
                                Owner is responsible
                              </Option>
                              <Option value="tenant">
                                Tenant is responsible
                              </Option>
                              <Option value="shared">Shared</Option>
                            </Select>
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                          <Form.Item label="Pet Policy" name="pet">
                            <Select size="large">
                              <Option value="allowed">Allowed</Option>
                              <Option value="not-allowed">Not Allowed</Option>
                            </Select>
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                          <Form.Item label="Income Policy" name="income">
                            <Input
                              placeholder="e.g. 3x monthly rent required"
                              size="large"
                            />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                          <Form.Item
                            label="Distance to School (miles)"
                            name="school"
                          >
                            <InputNumber
                              placeholder="0.0"
                              style={{ width: "100%" }}
                              size="large"
                              min={0}
                              step={0.1}
                            />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                          <Form.Item
                            label="Distance to Bus Stop (miles)"
                            name="bus"
                          >
                            <InputNumber
                              placeholder="0.0"
                              style={{ width: "100%" }}
                              size="large"
                              min={0}
                              step={0.1}
                            />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                          <Form.Item
                            label="Distance to Restaurant (miles)"
                            name="restaurant"
                          >
                            <InputNumber
                              placeholder="0.0"
                              style={{ width: "100%" }}
                              size="large"
                              min={0}
                              step={0.1}
                            />
                          </Form.Item>
                        </Col>
                      </Row>
                    </div>
                  </div>

                  {/* Tips Section */}
                  <Card
                    style={{
                      backgroundColor: "rgba(201, 145, 51, 0.1)",
                      border: "1px solid rgba(201, 145, 51, 0.3)",
                      marginBottom: "32px",
                    }}
                  >
                    <Title
                      level={5}
                      style={{ color: "#1e498c", marginBottom: "12px" }}
                    >
                      Tips for a great listing
                    </Title>
                    <Space direction="vertical" size="small">
                      <Space align="start">
                        <CheckCircleOutlined
                          style={{ color: "#c99133", marginTop: "2px" }}
                        />
                        <Text style={{ fontSize: "12px", color: "#2e261d" }}>
                          Include high-quality photos from multiple angles
                        </Text>
                      </Space>
                      <Space align="start">
                        <CheckCircleOutlined
                          style={{ color: "#c99133", marginTop: "2px" }}
                        />
                        <Text style={{ fontSize: "12px", color: "#2e261d" }}>
                          Be detailed and honest in your description
                        </Text>
                      </Space>
                      <Space align="start">
                        <CheckCircleOutlined
                          style={{ color: "#c99133", marginTop: "2px" }}
                        />
                        <Text style={{ fontSize: "12px", color: "#2e261d" }}>
                          Highlight unique features and nearby amenities
                        </Text>
                      </Space>
                      <Space align="start">
                        <CheckCircleOutlined
                          style={{ color: "#c99133", marginTop: "2px" }}
                        />
                        <Text style={{ fontSize: "12px", color: "#2e261d" }}>
                          Provide accurate measurements and distances
                        </Text>
                      </Space>
                    </Space>
                  </Card>

                  {/* Form Actions */}
                  <Divider />
                  <Row justify="end" gutter={16}>
                    <Col>
                      <Button size="large" onClick={() => onCloseDrawer()}>
                        Cancel
                      </Button>
                    </Col>
                    <Col>
                      <Button
                        type="primary"
                        size="large"
                        htmlType="submit"
                        loading={loading}
                        style={{
                          backgroundColor: "#1e498c",
                          borderColor: "#1e498c",
                        }}
                      >
                        {loading ? "Updating..." : "Update Listing"}
                      </Button>
                    </Col>
                  </Row>
                </Form>
              </div>
            </Col>

            {/* Image Upload Section */}
            <Col xs={24} lg={8}>
              <div
                style={{
                  backgroundColor: "#fafafa",
                  padding: "24px",
                  borderLeft: "1px solid #f0f0f0",
                  minHeight: "100%",
                }}
              >
                <div style={{ position: "sticky", top: "24px" }}>
                  <Space align="center" style={{ marginBottom: "24px" }}>
                    <div
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        backgroundColor: "#1e498c",
                        color: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: "bold",
                      }}
                    >
                      5
                    </div>
                    <Title level={4} style={{ color: "#1e498c", margin: 0 }}>
                      Property Images
                    </Title>
                  </Space>

                  <Card style={{ marginBottom: "24px" }}>
                    <Row
                      justify="space-between"
                      align="middle"
                      style={{ marginBottom: "16px" }}
                    >
                      <Text strong>
                        Images ({fileList.length}/10){" "}
                        <span style={{ color: "red" }}>*</span>
                      </Text>
                      {fileList.length > 0 && (
                        <Button
                          type="link"
                          size="small"
                          danger
                          onClick={() => setFileList([])}
                        >
                          Clear all
                        </Button>
                      )}
                    </Row>

                    <Upload
                      listType="picture-card"
                      fileList={fileList}
                      onPreview={handlePreview}
                      onChange={handleUploadChange}
                      beforeUpload={beforeUpload}
                      multiple
                      accept="image/*"
                    >
                      {fileList.length >= 10 ? null : uploadButton}
                    </Upload>

                    <Text
                      style={{
                        fontSize: "12px",
                        color: "#666",
                        marginTop: "8px",
                        display: "block",
                      }}
                    >
                      Upload high-quality images of your property. You can
                      upload multiple images (max 10).
                    </Text>
                  </Card>

                  <Card
                    style={{
                      backgroundColor: "rgba(225, 197, 33, 0.1)",
                      border: "1px solid rgba(225, 197, 33, 0.3)",
                    }}
                  >
                    <Title
                      level={5}
                      style={{ color: "#416577", marginBottom: "12px" }}
                    >
                      Image Upload Tips
                    </Title>
                    <Space direction="vertical" size="small">
                      <Space align="start">
                        <CheckCircleOutlined
                          style={{ color: "#4C924D", marginTop: "2px" }}
                        />
                        <Text style={{ fontSize: "12px", color: "#666" }}>
                          Include high-quality photos from multiple angles
                        </Text>
                      </Space>
                      <Space align="start">
                        <CheckCircleOutlined
                          style={{ color: "#4C924D", marginTop: "2px" }}
                        />
                        <Text style={{ fontSize: "12px", color: "#666" }}>
                          Show both interior and exterior views
                        </Text>
                      </Space>
                      <Space align="start">
                        <CheckCircleOutlined
                          style={{ color: "#4C924D", marginTop: "2px" }}
                        />
                        <Text style={{ fontSize: "12px", color: "#666" }}>
                          Highlight unique features and amenities
                        </Text>
                      </Space>
                      <Space align="start">
                        <CheckCircleOutlined
                          style={{ color: "#4C924D", marginTop: "2px" }}
                        />
                        <Text style={{ fontSize: "12px", color: "#666" }}>
                          Ensure good lighting and clear images
                        </Text>
                      </Space>
                    </Space>
                  </Card>
                </div>
              </div>
            </Col>
          </Row>
        </Card>
      </div>

      {/* Image Preview Modal */}
      <Modal
        open={previewOpen}
        title="Image Preview"
        footer={null}
        onCancel={() => setPreviewOpen(false)}
      >
        <img
          alt="preview"
          style={{ width: "100%" }}
          src={previewImage || "/placeholder.svg"}
        />
      </Modal>
    </div>
  );
};

export default EditProperty;
