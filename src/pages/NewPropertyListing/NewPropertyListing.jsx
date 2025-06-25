// import { useState, useContext, useRef, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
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
// import { AuthContext } from "../../context/AuthContext";
// import { apiRequest } from "../../lib/apiRequest";
// import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
// import cn from "classnames";
// import { LocateIcon, MapPin } from "lucide-react";
// const { Title, Text, Paragraph } = Typography;
// const { Option } = Select;
// const { TextArea } = Input;

// const GOOGLE_MAPS_LIBRARIES = ["places"];

// // InputLocation Component
// const InputLocation = ({
//   locationName = "",
//   setLocation,
//   setCoordinates,
//   setAddressDetails,
//   className,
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

// const NewPropertyListing = () => {
//   const [form] = Form.useForm();
//   const [description, setDescription] = useState("");
//   const [fileList, setFileList] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [previewOpen, setPreviewOpen] = useState(false);
//   const [previewImage, setPreviewImage] = useState("");
//   const { currentUser } = useContext(AuthContext);
//   const navigate = useNavigate();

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
//       toast.error("Please login to create a property");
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
//         message: "Confirm Listing Creation",
//         description: "Are you sure you want to create this property listing?",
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
//         description: "Failed to initiate property listing creation",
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

//       // Add images as binary data
//       fileList.forEach((file, index) => {
//         if (file.originFileObj) {
//           formData.append("images", file.originFileObj);
//         }
//       });

//       await apiRequest.post("/property", formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//       });

//       notification.success({
//         message: "Success",
//         description: "Property listing created successfully!",
//       });
//       navigate("/");
//     } catch (error) {
//       console.error("Error creating post:", error);
//       notification.error({
//         message: "Error",
//         description: "Failed to create property listing",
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
//               Create New Property Listing
//             </Title>
//             <Text style={{ color: "#2e261d" }}>
//               Fill in the details below to list your property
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

//                 <Form
//                   form={form}
//                   layout="vertical"
//                   onFinish={handleSubmit}
//                   initialValues={{
//                     type: "buy",
//                     property: "house",
//                     bedrooms: 1,
//                     bathrooms: 1,
//                     size: 0,
//                     latitude: "0",
//                     longitude: "0",
//                     utilities: "owner",
//                     pet: "allowed",
//                   }}
//                 >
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
//                       <Button size="large" onClick={() => navigate(-1)}>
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
//                         {loading ? "Creating..." : "Create Listing"}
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

// export default NewPropertyListing;
"use client";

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
  Steps,
  Space,
  message,
  Modal,
  Divider,
  notification,
  Alert,
  Descriptions,
} from "antd";
import {
  PlusOutlined,
  CheckCircleOutlined,
  HomeOutlined,
  EnvironmentOutlined,
  AppstoreOutlined,
  FileTextOutlined,
  CameraOutlined,
  EyeOutlined,
  LeftOutlined,
  RightOutlined,
} from "@ant-design/icons";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { AuthContext } from "../../context/AuthContext";
import { apiRequest } from "../../lib/apiRequest";
import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
import cn from "classnames";
import { MapPin } from "lucide-react";

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { TextArea } = Input;
const { Step } = Steps;

const GOOGLE_MAPS_LIBRARIES = ["places"];

// InputLocation Component - keeping original functionality
const InputLocation = ({
  locationName = "",
  setLocation,
  setCoordinates,
  setAddressDetails,
  className,
  inputSize = "middle",
  value,
  onChange,
}) => {
  const [name, setName] = useState(locationName || value || "");
  const autocompleteRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);

  const { isLoaded, loadError } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: GOOGLE_MAPS_LIBRARIES,
    preventGoogleFontsLoading: true,
  });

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

      const finalAddress = streetAddress || place.formatted_address;
      setLocation(finalAddress);
      setName(finalAddress);
      setCoordinates(location);
      setAddressDetails({ city, state, zip });
      onChange && onChange(finalAddress);
    }
  };

  const handleInputChange = (e) => {
    const newValue = e.target.value;
    setName(newValue);
    onChange && onChange(newValue);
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
          onChange={handleInputChange}
        />
        <MapPin
          className="absolute top-1/2 -translate-y-1/2 left-2 text-gray-500"
          size={16}
        />
      </div>
    </Autocomplete>
  );
};

const NewPropertyListing = () => {
  const [form] = Form.useForm();
  const [currentStep, setCurrentStep] = useState(0);
  const [description, setDescription] = useState("");
  const [fileList, setFileList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const { currentUser } = useContext(AuthContext);
  const navigate = useNavigate();

  // Check if user is logged in on component mount
  useEffect(() => {
    const checkUserAuth = () => {
      try {
        const userStr = localStorage.getItem("user");
        if (!userStr) {
          message.error("Please login to create a property listing");
          navigate("/login");
          return;
        }

        const user = JSON.parse(userStr);
        if (!user.id) {
          message.error("Invalid user session. Please login again.");
          navigate("/login");
          return;
        }
      } catch (error) {
        console.error("Error checking user authentication:", error);
        message.error("Authentication error. Please login again.");
        navigate("/login");
      }
    };

    checkUserAuth();
  }, [navigate]);

  // Get user ID from localStorage - keeping original functionality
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

  // Get user data from localStorage
  const getUserData = () => {
    try {
      const userStr = localStorage.getItem("user");
      if (userStr) {
        return JSON.parse(userStr);
      }
      return null;
    } catch (error) {
      console.error("Error parsing user from localStorage:", error);
      return null;
    }
  };

  // Convert file to base64 - keeping original functionality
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

  // Original validation logic preserved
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

  const validateCurrentStep = () => {
    switch (currentStep) {
      case 0: // Basic Info
        if (
          !form.getFieldValue("title") ||
          !form.getFieldValue("price") ||
          !form.getFieldValue("type") ||
          !form.getFieldValue("property")
        ) {
          message.error(
            "Please fill in all required fields in Basic Information"
          );
          return false;
        }
        break;
      case 1: // Location
        if (
          !form.getFieldValue("address") ||
          !form.getFieldValue("city") ||
          !form.getFieldValue("state") ||
          !form.getFieldValue("zip")
        ) {
          message.error("Please fill in all required fields in Location");
          return false;
        }
        break;
      case 2: // Specifications
        if (
          !form.getFieldValue("size") ||
          !form.getFieldValue("bedrooms") ||
          !form.getFieldValue("bathrooms")
        ) {
          message.error("Please fill in all required fields in Specifications");
          return false;
        }
        break;
      case 3: // Details
        if (!description.trim()) {
          message.error("Please provide a description");
          return false;
        }
        break;
      case 4: // Images
        if (fileList.length === 0) {
          message.error("Please upload at least one image");
          return false;
        }
        break;
    }
    return true;
  };

  const nextStep = () => {
    if (validateCurrentStep()) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    setCurrentStep(currentStep - 1);
  };

  // Original submit logic preserved with redirect to /settings
  const handleSubmit = async () => {
    const userData = getUserData();
    if (!userData) {
      message.error("Please login to create a property");
      navigate("/login");
      return;
    }

    // Get all form values properly using individual field getters
    const completeValues = {
      title: form.getFieldValue("title"),
      price: form.getFieldValue("price"),
      type: form.getFieldValue("type"),
      property: form.getFieldValue("property"),
      address: form.getFieldValue("address"),
      city: form.getFieldValue("city"),
      state: form.getFieldValue("state"),
      zip: form.getFieldValue("zip"),
      latitude: form.getFieldValue("latitude"),
      longitude: form.getFieldValue("longitude"),
      size: form.getFieldValue("size"),
      bedrooms: form.getFieldValue("bedrooms"),
      bathrooms: form.getFieldValue("bathrooms"),
      utilities: form.getFieldValue("utilities"),
      pet: form.getFieldValue("pet"),
      income: form.getFieldValue("income"),
      school: form.getFieldValue("school"),
      bus: form.getFieldValue("bus"),
      restaurant: form.getFieldValue("restaurant"),
      description: description,
    };

    console.log("Form values for validation:", completeValues); // Debug log

    // Validate required fields using original logic
    const validation = validateRequiredFields(completeValues);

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
        message: "Confirm Listing Creation",
        description: "Are you sure you want to create this property listing?",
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
                await submitProperty(completeValues, validation.userId);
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
        description: "Failed to initiate property listing creation",
      });
      setLoading(false);
    }
  };

  // Original submit property logic preserved with redirect to /settings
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

      // Add images as binary data
      fileList.forEach((file, index) => {
        if (file.originFileObj) {
          formData.append("images", file.originFileObj);
        }
      });

      await apiRequest.post("/property", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      notification.success({
        message: "Success",
        description: "Property listing created successfully!",
      });

      // Redirect to /settings page
      navigate("/settings");
    } catch (error) {
      console.error("Error creating post:", error);
      notification.error({
        message: "Error",
        description: "Failed to create property listing",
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

  // Quill modules configuration - keeping original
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

  const steps = [
    {
      title: "Basic Info",
      icon: <HomeOutlined />,
      description: "Property title, price, and type",
    },
    {
      title: "Location",
      icon: <EnvironmentOutlined />,
      description: "Address and location details",
    },
    {
      title: "Specifications",
      icon: <AppstoreOutlined />,
      description: "Size, bedrooms, and bathrooms",
    },
    {
      title: "Details",
      icon: <FileTextOutlined />,
      description: "Description and policies",
    },
    {
      title: "Images",
      icon: <CameraOutlined />,
      description: "Property photos",
    },
    {
      title: "Preview",
      icon: <EyeOutlined />,
      description: "Review and submit",
    },
  ];

  const renderStepContent = () => {
    const values = form.getFieldsValue();

    switch (currentStep) {
      case 0: // Basic Information
        return (
          <div>
            <Row gutter={16}>
              <Col xs={24} md={12}>
                <Form.Item
                  label={
                    <span>
                      Property Title <span style={{ color: "red" }}>*</span>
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
                  <Input placeholder="Enter property title" size="large" />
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
                  rules={[{ required: true, message: "Please enter price" }]}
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
                    parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col xs={24} md={12}>
                <Form.Item
                  label={
                    <span>
                      Listing Type <span style={{ color: "red" }}>*</span>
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
              <Col xs={24} md={12}>
                <Form.Item
                  label={
                    <span>
                      Property Type <span style={{ color: "red" }}>*</span>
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
            </Row>
          </div>
        );

      case 1: // Location
        return (
          <div>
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
                  rules={[{ required: true, message: "Please enter city" }]}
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
                  rules={[{ required: true, message: "Please enter state" }]}
                >
                  <Input placeholder="State name" size="large" />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={16}>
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
        );

      case 2: // Specifications
        return (
          <div>
            <Row gutter={16}>
              <Col xs={24} md={8}>
                <Form.Item
                  label={
                    <span>
                      Size (sqft) <span style={{ color: "red" }}>*</span>
                    </span>
                  }
                  name="size"
                  rules={[{ required: true, message: "Please enter size" }]}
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
                      Bathrooms <span style={{ color: "red" }}>*</span>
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
        );

      case 3: // Details
        return (
          <div>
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
                    <Option value="owner">Owner is responsible</Option>
                    <Option value="tenant">Tenant is responsible</Option>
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
                <Form.Item label="Distance to School (miles)" name="school">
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
                <Form.Item label="Distance to Bus Stop (miles)" name="bus">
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
        );

      case 4: // Images
        return (
          <div>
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
              Upload high-quality images of your property. You can upload
              multiple images (max 10).
            </Text>

            <Alert
              message="Image Upload Tips"
              description={
                <ul style={{ margin: 0, paddingLeft: "20px" }}>
                  <li>Include high-quality photos from multiple angles</li>
                  <li>Show both interior and exterior views</li>
                  <li>Highlight unique features and amenities</li>
                  <li>Ensure good lighting and clear images</li>
                </ul>
              }
              type="info"
              showIcon
              style={{ marginTop: "16px" }}
            />
          </div>
        );

      case 5: // Preview
        return (
          <div>
            <Alert
              message="Review Your Listing"
              description="Please review all information before submitting your property listing."
              type="info"
              showIcon
              style={{ marginBottom: "24px" }}
            />

            <Space direction="vertical" size="large" style={{ width: "100%" }}>
              <Card title="Basic Information" size="small">
                <Descriptions column={2} size="small">
                  <Descriptions.Item label="Title">
                    {form.getFieldValue("title") || "Not provided"}
                  </Descriptions.Item>
                  <Descriptions.Item label="Price">
                    ${form.getFieldValue("price") || "0"}
                  </Descriptions.Item>
                  <Descriptions.Item label="Listing Type">
                    {form.getFieldValue("type") === "rent"
                      ? "For Rent"
                      : "For Sale"}
                  </Descriptions.Item>
                  <Descriptions.Item label="Property Type">
                    {form.getFieldValue("property") || "Not selected"}
                  </Descriptions.Item>
                </Descriptions>
              </Card>

              <Card title="Location" size="small">
                <Descriptions column={2} size="small">
                  <Descriptions.Item label="Address">
                    {form.getFieldValue("address") || "Not provided"}
                  </Descriptions.Item>
                  <Descriptions.Item label="City">
                    {form.getFieldValue("city") || "Not provided"}
                  </Descriptions.Item>
                  <Descriptions.Item label="State">
                    {form.getFieldValue("state") || "Not provided"}
                  </Descriptions.Item>
                  <Descriptions.Item label="Zip Code">
                    {form.getFieldValue("zip") || "Not provided"}
                  </Descriptions.Item>
                </Descriptions>
              </Card>

              <Card title="Specifications" size="small">
                <Descriptions column={3} size="small">
                  <Descriptions.Item label="Size">
                    {form.getFieldValue("size") || "0"} sqft
                  </Descriptions.Item>
                  <Descriptions.Item label="Bedrooms">
                    {form.getFieldValue("bedrooms") || "0"}
                  </Descriptions.Item>
                  <Descriptions.Item label="Bathrooms">
                    {form.getFieldValue("bathrooms") || "0"}
                  </Descriptions.Item>
                </Descriptions>
              </Card>

              <Card title="Additional Details" size="small">
                <Descriptions column={2} size="small">
                  <Descriptions.Item label="Utilities">
                    {form.getFieldValue("utilities") === "owner"
                      ? "Owner is responsible"
                      : form.getFieldValue("utilities") === "tenant"
                      ? "Tenant is responsible"
                      : form.getFieldValue("utilities") === "shared"
                      ? "Shared"
                      : "Owner is responsible"}
                  </Descriptions.Item>
                  <Descriptions.Item label="Pet Policy">
                    {form.getFieldValue("pet") === "allowed"
                      ? "Allowed"
                      : "Not Allowed"}
                  </Descriptions.Item>
                  {form.getFieldValue("income") && (
                    <Descriptions.Item label="Income Policy">
                      {form.getFieldValue("income")}
                    </Descriptions.Item>
                  )}
                  {form.getFieldValue("school") && (
                    <Descriptions.Item label="Distance to School">
                      {form.getFieldValue("school")} miles
                    </Descriptions.Item>
                  )}
                  {form.getFieldValue("bus") && (
                    <Descriptions.Item label="Distance to Bus Stop">
                      {form.getFieldValue("bus")} miles
                    </Descriptions.Item>
                  )}
                  {form.getFieldValue("restaurant") && (
                    <Descriptions.Item label="Distance to Restaurant">
                      {form.getFieldValue("restaurant")} miles
                    </Descriptions.Item>
                  )}
                </Descriptions>
              </Card>

              <Card title={`Images (${fileList.length})`} size="small">
                <Row gutter={[8, 8]}>
                  {fileList.slice(0, 6).map((file, index) => (
                    <Col span={4} key={index}>
                      <img
                        src={
                          file.url ||
                          file.preview ||
                          URL.createObjectURL(file.originFileObj)
                        }
                        alt={`Property ${index + 1}`}
                        style={{
                          width: "100%",
                          height: "60px",
                          objectFit: "cover",
                          borderRadius: "4px",
                          cursor: "pointer",
                        }}
                        onClick={() => handlePreview(file)}
                      />
                    </Col>
                  ))}
                </Row>
                {fileList.length > 6 && (
                  <Text
                    type="secondary"
                    style={{
                      fontSize: "12px",
                      marginTop: "8px",
                      display: "block",
                    }}
                  >
                    +{fileList.length - 6} more images
                  </Text>
                )}
              </Card>

              <Card title="Description" size="small">
                {description ? (
                  <div dangerouslySetInnerHTML={{ __html: description }} />
                ) : (
                  <Text type="secondary">No description provided</Text>
                )}
              </Card>
            </Space>
          </div>
        );

      default:
        return null;
    }
  };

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
              Create New Property Listing
            </Title>
            <Text style={{ color: "#2e261d" }}>
              Complete all steps to list your property
            </Text>
          </div>

          <div style={{ padding: "24px" }}>
            {/* Steps */}
            <Steps current={currentStep} style={{ marginBottom: "32px" }}>
              {steps.map((step, index) => (
                <Step
                  key={index}
                  title={step.title}
                  description={step.description}
                  icon={step.icon}
                />
              ))}
            </Steps>

            {/* Form */}
            <Form
              form={form}
              layout="vertical"
              onFinish={() => handleSubmit()}
              initialValues={{
                type: "buy",
                property: "house",
                bedrooms: 1,
                bathrooms: 1,
                size: 0,
                latitude: "0",
                longitude: "0",
                utilities: "owner",
                pet: "allowed",
              }}
            >
              {renderStepContent()}

              {/* Navigation */}
              <Divider />
              <Row justify="space-between">
                <Col>
                  <Space>
                    <Button size="large" onClick={() => navigate(-1)}>
                      Cancel
                    </Button>
                    {currentStep > 0 && (
                      <Button
                        size="large"
                        onClick={prevStep}
                        icon={<LeftOutlined />}
                      >
                        Previous
                      </Button>
                    )}
                  </Space>
                </Col>
                <Col>
                  {currentStep < steps.length - 1 ? (
                    <Button
                      type="primary"
                      size="large"
                      onClick={nextStep}
                      style={{
                        backgroundColor: "#1e498c",
                        borderColor: "#1e498c",
                      }}
                    >
                      Next <RightOutlined />
                    </Button>
                  ) : (
                    <Button
                      type="primary"
                      size="large"
                      onClick={handleSubmit}
                      loading={loading}
                      style={{
                        backgroundColor: "#1e498c",
                        borderColor: "#1e498c",
                      }}
                    >
                      {loading ? "Creating..." : "Create Listing"}
                    </Button>
                  )}
                </Col>
              </Row>
            </Form>
          </div>

          {/* Tips Section */}
          <Card
            style={{
              backgroundColor: "rgba(201, 145, 51, 0.1)",
              border: "1px solid rgba(201, 145, 51, 0.3)",
              margin: "24px",
            }}
          >
            <Title level={5} style={{ color: "#1e498c", marginBottom: "12px" }}>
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

export default NewPropertyListing;
