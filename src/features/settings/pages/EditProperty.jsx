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
//   Steps,
//   Space,
//   message,
//   Modal,
//   Divider,
//   notification,
//   Alert,
//   Descriptions,
//   Switch,
//   DatePicker,
//   Checkbox,
// } from "antd";
// import {
//   PlusOutlined,
//   CheckCircleOutlined,
//   HomeOutlined,
//   EnvironmentOutlined,
//   AppstoreOutlined,
//   FileTextOutlined,
//   CameraOutlined,
//   EyeOutlined,
//   LeftOutlined,
//   RightOutlined,
//   LockOutlined,
// } from "@ant-design/icons";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css";
// import { toast } from "react-hot-toast";
// import { AuthContext } from "../../../context/AuthContext";
// import { apiRequest } from "../../../lib/apiRequest";
// import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
// import cn from "classnames";
// import { MapPin } from "lucide-react";
// import dayjs from "dayjs";

// const { Title, Text, Paragraph } = Typography;
// const { Option } = Select;
// const { TextArea } = Input;
// const { Step } = Steps;

// const GOOGLE_MAPS_LIBRARIES = ["places"];

// // InputLocation Component - keeping original functionality
// export const InputLocation = ({
//   locationName = "",
//   setLocation,
//   setCoordinates,
//   setAddressDetails,
//   className,
//   inputSize = "middle",
//   value,
//   onChange,
// }) => {
//   const [name, setName] = useState(locationName || value || "");
//   const autocompleteRef = useRef(null);
//   const [isLoading, setIsLoading] = useState(true);

//   const { isLoaded, loadError } = useJsApiLoader({
//     id: "google-map-script",
//     googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
//     libraries: GOOGLE_MAPS_LIBRARIES,
//     preventGoogleFontsLoading: true,
//   });

//   useEffect(() => {
//     setName(locationName || value || "");
//   }, [locationName, value]);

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

//       const finalAddress = streetAddress || place.formatted_address;
//       setLocation(finalAddress);
//       setName(finalAddress);
//       setCoordinates(location);
//       setAddressDetails({ city, state, zip });
//       onChange && onChange(finalAddress);
//     }
//   };

//   const handleInputChange = (e) => {
//     const newValue = e.target.value;
//     setName(newValue);
//     onChange && onChange(newValue);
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
//           onChange={handleInputChange}
//         />
//         <MapPin
//           className="absolute top-1/2 -translate-y-1/2 left-2 text-gray-500"
//           size={16}
//         />
//       </div>
//     </Autocomplete>
//   );
// };

// const EditProperty = ({ onCloseDrawer, proId }) => {
//   const [form] = Form.useForm();
//   const [currentStep, setCurrentStep] = useState(0);
//   const [description, setDescription] = useState("");
//   const [fileList, setFileList] = useState([]);
//   const [existingImages, setExistingImages] = useState([]); // Track existing images separately
//   const [loading, setLoading] = useState(false);
//   const [previewOpen, setPreviewOpen] = useState(false);
//   const [previewImage, setPreviewImage] = useState("");
//   const [amenities, setAmenities] = useState([]);
//   const { currentUser } = useContext(AuthContext);
//   const navigate = useNavigate();
//   const [fetchError, setFetchError] = useState(null);
//   const [propertyId, setPropertyId] = useState(null);

//   // Get user ID from localStorage - keeping original functionality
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
//         const response = await apiRequest.get(`/property-details-id/${proId}`);
//         if (response.data && response.data.success) {
//           const property = response.data.data.property;
//           setPropertyId(property.id); // Store the property ID for update
//           setDescription(property.description || "");

//           // Parse amenities if it's a JSON string
//           let parsedAmenities = [];
//           if (property.amenities) {
//             try {
//               parsedAmenities =
//                 typeof property.amenities === "string"
//                   ? JSON.parse(property.amenities)
//                   : property.amenities;
//             } catch (e) {
//               console.warn("Failed to parse amenities:", e);
//               parsedAmenities = [];
//             }
//           }
//           setAmenities(parsedAmenities);

//           // Set form values based on API response with all new fields
//           form.setFieldsValue({
//             title: property.title,
//             price: property.price,
//             address: property.address,
//             city: property.city,
//             state: property.state,
//             zip: property.zip,
//             neighborhood: property.neighborhood,
//             latitude: property.latitude?.toString() || "0",
//             longitude: property.longitude?.toString() || "0",
//             type: property.type,
//             property: property.property,
//             size: property.size,
//             lotSize: property.lotSize,
//             yearBuilt: property.yearBuilt,
//             bedrooms: property.bedrooms,
//             bathrooms: property.bathrooms,
//             hoaFees: property.hoaFees,
//             leaseLength: property.leaseLength,
//             furnished: property.furnished || false,
//             deposit: property.deposit,
//             moveInDate: property.moveInDate ? dayjs(property.moveInDate) : null,
//             garage: property.garage || false,
//             basement: property.basement || false,
//             fireplace: property.fireplace || false,
//             pool: property.pool || false,
//             utilities: property.utilities || "owner",
//             pet: property.pet,
//             income: property.income || "",
//             school: property.school || "",
//             bus: property.bus || "",
//             restaurant: property.restaurant || "",
//           });

//           // Set existing images (these cannot be removed)
//           if (property.images && Array.isArray(property.images)) {
//             const existingImgs = property.images.map((img, index) => ({
//               uid: `-existing-${index}`,
//               name: `existing-image-${index}.jpg`,
//               status: "done",
//               url: img.url,
//               isExisting: true, // Mark as existing image
//             }));
//             setExistingImages(existingImgs);
//             setFileList(existingImgs);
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

//     if (proId) {
//       fetchProperty();
//     } else {
//       setFetchError("Invalid property proId");
//       setLoading(false);
//     }
//   }, [proId, form]);

//   // Convert file to base64 - keeping original functionality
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

//   // Custom upload change handler to prevent removing existing images
//   const handleUploadChange = ({ fileList: newFileList }) => {
//     // Filter out any attempts to remove existing images
//     const filteredFileList = newFileList.filter((file) => {
//       // Keep all existing images
//       if (file.isExisting) return true;
//       // Keep new images that are being added
//       return true;
//     });

//     setFileList(filteredFileList);
//   };

//   // Custom remove handler to only allow removing new images
//   const handleRemove = (file) => {
//     if (file.isExisting) {
//       message.warning(
//         "Cannot remove existing images. You can only add new images."
//       );
//       return false; // Prevent removal
//     }
//     return true; // Allow removal of new images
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

//   // Updated validation logic with all new fields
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
//       neighborhood: values.neighborhood,
//       lotSize: values.lotSize,
//       yearBuilt: values.yearBuilt,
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

//   const validateCurrentStep = () => {
//     switch (currentStep) {
//       case 0: // Basic Info
//         if (
//           !form.getFieldValue("title") ||
//           !form.getFieldValue("price") ||
//           !form.getFieldValue("type") ||
//           !form.getFieldValue("property")
//         ) {
//           message.error(
//             "Please fill in all required fields in Basic Information"
//           );
//           return false;
//         }
//         break;
//       case 1: // Location
//         if (
//           !form.getFieldValue("address") ||
//           !form.getFieldValue("city") ||
//           !form.getFieldValue("state") ||
//           !form.getFieldValue("zip") ||
//           !form.getFieldValue("neighborhood")
//         ) {
//           message.error("Please fill in all required fields in Location");
//           return false;
//         }
//         break;
//       case 2: // Specifications
//         if (
//           !form.getFieldValue("size") ||
//           !form.getFieldValue("bedrooms") ||
//           !form.getFieldValue("bathrooms") ||
//           !form.getFieldValue("lotSize") ||
//           !form.getFieldValue("yearBuilt")
//         ) {
//           message.error("Please fill in all required fields in Specifications");
//           return false;
//         }
//         break;
//       case 3: // Details
//         if (!description.trim()) {
//           message.error("Please provide a description");
//           return false;
//         }
//         break;
//       case 4: // Images
//         if (fileList.length === 0) {
//           message.error("Please upload at least one image");
//           return false;
//         }
//         break;
//     }
//     return true;
//   };

//   const nextStep = () => {
//     if (validateCurrentStep()) {
//       setCurrentStep(currentStep + 1);
//     }
//   };

//   const prevStep = () => {
//     setCurrentStep(currentStep - 1);
//   };

//   // Updated submit logic with all new fields
//   const handleSubmit = async () => {
//     if (!currentUser) {
//       toast.error("Please login to update a property");
//       return;
//     }

//     // Get all form values including new fields
//     const completeValues = {
//       title: form.getFieldValue("title"),
//       price: form.getFieldValue("price"),
//       type: form.getFieldValue("type"),
//       property: form.getFieldValue("property"),
//       address: form.getFieldValue("address"),
//       city: form.getFieldValue("city"),
//       state: form.getFieldValue("state"),
//       zip: form.getFieldValue("zip"),
//       latitude: form.getFieldValue("latitude"),
//       longitude: form.getFieldValue("longitude"),
//       neighborhood: form.getFieldValue("neighborhood"),
//       size: form.getFieldValue("size"),
//       bedrooms: form.getFieldValue("bedrooms"),
//       bathrooms: form.getFieldValue("bathrooms"),
//       lotSize: form.getFieldValue("lotSize"),
//       yearBuilt: form.getFieldValue("yearBuilt"),
//       hoaFees: form.getFieldValue("hoaFees"),
//       leaseLength: form.getFieldValue("leaseLength"),
//       furnished: form.getFieldValue("furnished") || false,
//       deposit: form.getFieldValue("deposit"),
//       moveInDate: form.getFieldValue("moveInDate")?.toISOString(),
//       amenities: amenities,
//       garage: form.getFieldValue("garage") || false,
//       basement: form.getFieldValue("basement") || false,
//       fireplace: form.getFieldValue("fireplace") || false,
//       pool: form.getFieldValue("pool") || false,
//       utilities: form.getFieldValue("utilities"),
//       pet: form.getFieldValue("pet"),
//       income: form.getFieldValue("income"),
//       school: form.getFieldValue("school"),
//       bus: form.getFieldValue("bus"),
//       restaurant: form.getFieldValue("restaurant"),
//     };

//     console.log("Form values for validation:", completeValues); // Debug log

//     // Validate required fields using updated logic
//     const validation = validateRequiredFields(completeValues);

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
//             case "lotSize":
//               return "Lot Size";
//             case "yearBuilt":
//               return "Year Built";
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
//                 await submitProperty(completeValues, validation.userId);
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

//   // Updated submit property logic with all new fields and proper image handling
//   const submitProperty = async (values, userId) => {
//     try {
//       // Create FormData
//       const formData = new FormData();

//       // Add all form fields including new ones (excluding description - we'll add it separately)
//       Object.keys(values).forEach((key) => {
//         if (
//           values[key] !== undefined &&
//           values[key] !== null &&
//           key !== "description"
//         ) {
//           if (key === "amenities") {
//             // Handle amenities array - serialize as JSON string for form-data
//             formData.append(key, JSON.stringify(values[key]));
//           } else {
//             formData.append(key, values[key]);
//           }
//         }
//       });

//       // Add description only once
//       formData.append("description", description);
//       formData.append("userId", userId);
//       formData.append("id", propertyId);

//       // Add only NEW images (not existing ones)
//       const newImages = fileList.filter(
//         (file) => !file.isExisting && file.originFileObj
//       );
//       newImages.forEach((file, index) => {
//         formData.append("images", file.originFileObj);
//       });

//       // Debug log to verify payload
//       console.log("FormData contents:");
//       for (const [key, value] of formData.entries()) {
//         if (key === "images") {
//           console.log(`${key}:`, value.name || "Binary file");
//         } else {
//           console.log(`${key}:`, value);
//         }
//       }

//       // Update property via API
//       await apiRequest.put(`/property`, formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//       });

//       notification.success({
//         message: "Success",
//         description: "Property listing updated successfully!",
//       });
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

//   // Quill modules configuration - keeping original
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

//   const steps = [
//     {
//       title: "Basic Info",
//       icon: <HomeOutlined />,
//       description: "Property title, price, and type",
//     },
//     {
//       title: "Location",
//       icon: <EnvironmentOutlined />,
//       description: "Address and location details",
//     },
//     {
//       title: "Specifications",
//       icon: <AppstoreOutlined />,
//       description: "Size, bedrooms, and property details",
//     },
//     {
//       title: "Details",
//       icon: <FileTextOutlined />,
//       description: "Description, amenities, and policies",
//     },
//     {
//       title: "Images",
//       icon: <CameraOutlined />,
//       description: "Property photos",
//     },
//     {
//       title: "Preview",
//       icon: <EyeOutlined />,
//       description: "Review and submit",
//     },
//   ];

//   const amenityOptions = [
//     "Swimming Pool",
//     "Gym",
//     "Parking",
//     "Balcony",
//     "Garden",
//     "Air Conditioning",
//     "Heating",
//     "Laundry",
//     "Dishwasher",
//     "WiFi",
//     "Security",
//     "Elevator",
//   ];

//   const renderStepContent = () => {
//     const values = form.getFieldsValue();

//     switch (currentStep) {
//       case 0: // Basic Information
//         return (
//           <div>
//             <Row gutter={16}>
//               <Col xs={24} md={12}>
//                 <Form.Item
//                   label={
//                     <span>
//                       Property Title <span style={{ color: "red" }}>*</span>
//                     </span>
//                   }
//                   name="title"
//                   rules={[
//                     {
//                       required: true,
//                       message: "Please enter property title",
//                     },
//                   ]}
//                 >
//                   <Input placeholder="Enter property title" size="large" />
//                 </Form.Item>
//               </Col>
//               <Col xs={24} md={12}>
//                 <Form.Item
//                   label={
//                     <span>
//                       Price <span style={{ color: "red" }}>*</span>
//                     </span>
//                   }
//                   name="price"
//                   rules={[{ required: true, message: "Please enter price" }]}
//                 >
//                   <InputNumber
//                     placeholder="0"
//                     prefix="$"
//                     style={{ width: "100%" }}
//                     size="large"
//                     min={0}
//                     formatter={(value) =>
//                       `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
//                     }
//                     parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
//                   />
//                 </Form.Item>
//               </Col>
//             </Row>
//             <Row gutter={16}>
//               <Col xs={24} md={12}>
//                 <Form.Item
//                   label={
//                     <span>
//                       Listing Type <span style={{ color: "red" }}>*</span>
//                     </span>
//                   }
//                   name="type"
//                   rules={[
//                     {
//                       required: true,
//                       message: "Please select listing type",
//                     },
//                   ]}
//                 >
//                   <Select size="large">
//                     <Option value="rent">For Rent</Option>
//                     <Option value="buy">For Sale</Option>
//                   </Select>
//                 </Form.Item>
//               </Col>
//               <Col xs={24} md={12}>
//                 <Form.Item
//                   label={
//                     <span>
//                       Property Type <span style={{ color: "red" }}>*</span>
//                     </span>
//                   }
//                   name="property"
//                   rules={[
//                     {
//                       required: true,
//                       message: "Please select property type",
//                     },
//                   ]}
//                 >
//                   <Select size="large">
//                     <Option value="apartment">Apartment</Option>
//                     <Option value="house">House</Option>
//                     <Option value="condo">Condo</Option>
//                     <Option value="land">Land</Option>
//                     <Option value="townhome">Townhome</Option>
//                     <Option value="multiFamily">Multi-Family</Option>
//                     <Option value="duplex">Duplex</Option>
//                     <Option value="room">Room</Option>
//                   </Select>
//                 </Form.Item>
//               </Col>
//             </Row>
//           </div>
//         );

//       case 1: // Location
//         return (
//           <div>
//             <Row gutter={16}>
//               <Col xs={24} md={8}>
//                 <Form.Item
//                   label={
//                     <span>
//                       Address <span style={{ color: "red" }}>*</span>
//                     </span>
//                   }
//                   name="address"
//                   rules={[
//                     {
//                       required: true,
//                       message: "Please select a valid address",
//                     },
//                   ]}
//                 >
//                   <InputLocation
//                     locationName={form.getFieldValue("address") || ""}
//                     setLocation={setLocation}
//                     setCoordinates={setCoordinates}
//                     setAddressDetails={setAddressDetails}
//                     value={form.getFieldValue("address")}
//                     onChange={(value) =>
//                       form.setFieldsValue({ address: value })
//                     }
//                   />
//                 </Form.Item>
//               </Col>
//               <Col xs={24} md={8}>
//                 <Form.Item
//                   label={
//                     <span>
//                       City <span style={{ color: "red" }}>*</span>
//                     </span>
//                   }
//                   name="city"
//                   rules={[{ required: true, message: "Please enter city" }]}
//                 >
//                   <Input placeholder="City name" size="large" />
//                 </Form.Item>
//               </Col>
//               <Col xs={24} md={8}>
//                 <Form.Item
//                   label={
//                     <span>
//                       State <span style={{ color: "red" }}>*</span>
//                     </span>
//                   }
//                   name="state"
//                   rules={[{ required: true, message: "Please enter state" }]}
//                 >
//                   <Input placeholder="State name" size="large" />
//                 </Form.Item>
//               </Col>
//             </Row>
//             <Row gutter={16}>
//               <Col xs={24} md={8}>
//                 <Form.Item
//                   label={
//                     <span>
//                       Zip Code <span style={{ color: "red" }}>*</span>
//                     </span>
//                   }
//                   name="zip"
//                   rules={[
//                     {
//                       required: true,
//                       message: "Please enter zip code",
//                     },
//                   ]}
//                 >
//                   <Input placeholder="Zip Code" size="large" />
//                 </Form.Item>
//               </Col>
//               <Col xs={24} md={8}>
//                 <Form.Item
//                   label={
//                     <span>
//                       Neighborhood <span style={{ color: "red" }}>*</span>
//                     </span>
//                   }
//                   name="neighborhood"
//                   rules={[
//                     {
//                       required: true,
//                       message: "Please enter neighborhood",
//                     },
//                   ]}
//                 >
//                   <Input placeholder="Neighborhood" size="large" />
//                 </Form.Item>
//               </Col>
//             </Row>
//             <Row gutter={16}>
//               <Col xs={24} md={8}>
//                 <Form.Item label="Latitude" name="latitude">
//                   <Input placeholder="0" size="large" readOnly />
//                 </Form.Item>
//               </Col>
//               <Col xs={24} md={8}>
//                 <Form.Item label="Longitude" name="longitude">
//                   <Input placeholder="0" size="large" readOnly />
//                 </Form.Item>
//               </Col>
//             </Row>
//           </div>
//         );

//       case 2: // Specifications
//         return (
//           <div>
//             <Row gutter={16}>
//               <Col xs={24} md={8}>
//                 <Form.Item
//                   label={
//                     <span>
//                       Size (sqft) <span style={{ color: "red" }}>*</span>
//                     </span>
//                   }
//                   name="size"
//                   rules={[{ required: true, message: "Please enter size" }]}
//                 >
//                   <InputNumber
//                     placeholder="0"
//                     style={{ width: "100%" }}
//                     size="large"
//                     min={0}
//                   />
//                 </Form.Item>
//               </Col>
//               <Col xs={24} md={8}>
//                 <Form.Item
//                   label={
//                     <span>
//                       Lot Size (sqft) <span style={{ color: "red" }}>*</span>
//                     </span>
//                   }
//                   name="lotSize"
//                   rules={[{ required: true, message: "Please enter lot size" }]}
//                 >
//                   <InputNumber
//                     placeholder="0"
//                     style={{ width: "100%" }}
//                     size="large"
//                     min={0}
//                   />
//                 </Form.Item>
//               </Col>
//               <Col xs={24} md={8}>
//                 <Form.Item
//                   label={
//                     <span>
//                       Year Built <span style={{ color: "red" }}>*</span>
//                     </span>
//                   }
//                   name="yearBuilt"
//                   rules={[
//                     { required: true, message: "Please enter year built" },
//                   ]}
//                 >
//                   <InputNumber
//                     placeholder="2024"
//                     style={{ width: "100%" }}
//                     size="large"
//                     min={1800}
//                     max={new Date().getFullYear()}
//                   />
//                 </Form.Item>
//               </Col>
//             </Row>
//             <Row gutter={16}>
//               <Col xs={24} md={8}>
//                 <Form.Item
//                   label={
//                     <span>
//                       Bedrooms <span style={{ color: "red" }}>*</span>
//                     </span>
//                   }
//                   name="bedrooms"
//                   rules={[
//                     {
//                       required: true,
//                       message: "Please enter bedrooms",
//                     },
//                   ]}
//                 >
//                   <InputNumber
//                     placeholder="1"
//                     style={{ width: "100%" }}
//                     size="large"
//                     min={1}
//                   />
//                 </Form.Item>
//               </Col>
//               <Col xs={24} md={8}>
//                 <Form.Item
//                   label={
//                     <span>
//                       Bathrooms <span style={{ color: "red" }}>*</span>
//                     </span>
//                   }
//                   name="bathrooms"
//                   rules={[
//                     {
//                       required: true,
//                       message: "Please enter bathrooms",
//                     },
//                   ]}
//                 >
//                   <InputNumber
//                     placeholder="1"
//                     style={{ width: "100%" }}
//                     size="large"
//                     min={1}
//                   />
//                 </Form.Item>
//               </Col>
//               <Col xs={24} md={8}>
//                 <Form.Item label="HOA Fees ($)" name="hoaFees">
//                   <InputNumber
//                     placeholder="0"
//                     style={{ width: "100%" }}
//                     size="large"
//                     min={0}
//                   />
//                 </Form.Item>
//               </Col>
//             </Row>
//           </div>
//         );

//       case 3: // Details
//         return (
//           <div>
//             <Form.Item
//               label={
//                 <span>
//                   Description <span style={{ color: "red" }}>*</span>
//                 </span>
//               }
//             >
//               <ReactQuill
//                 value={description}
//                 onChange={setDescription}
//                 theme="snow"
//                 modules={modules}
//                 formats={formats}
//                 placeholder="Write your description here..."
//                 style={{ height: "200px", marginBottom: "50px" }}
//               />
//             </Form.Item>

//             <Row gutter={16} style={{ marginTop: "50px" }}>
//               <Col xs={24} md={12}>
//                 <Form.Item label="Lease Length (months)" name="leaseLength">
//                   <InputNumber
//                     placeholder="12"
//                     style={{ width: "100%" }}
//                     size="large"
//                     min={1}
//                   />
//                 </Form.Item>
//               </Col>
//               <Col xs={24} md={12}>
//                 <Form.Item label="Security Deposit ($)" name="deposit">
//                   <InputNumber
//                     placeholder="0"
//                     style={{ width: "100%" }}
//                     size="large"
//                     min={0}
//                   />
//                 </Form.Item>
//               </Col>
//               <Col xs={24} md={12}>
//                 <Form.Item label="Move-in Date" name="moveInDate">
//                   <DatePicker
//                     style={{ width: "100%" }}
//                     size="large"
//                     placeholder="Select move-in date"
//                   />
//                 </Form.Item>
//               </Col>
//               <Col xs={24} md={12}>
//                 <Form.Item
//                   label="Furnished"
//                   name="furnished"
//                   valuePropName="checked"
//                 >
//                   <Switch />
//                 </Form.Item>
//               </Col>
//             </Row>

//             <Row gutter={16}>
//               <Col xs={24}>
//                 <Form.Item label="Amenities">
//                   <Checkbox.Group
//                     options={amenityOptions}
//                     value={amenities}
//                     onChange={setAmenities}
//                   />
//                 </Form.Item>
//               </Col>
//             </Row>

//             <Row gutter={16}>
//               <Col xs={24} md={6}>
//                 <Form.Item label="Garage" name="garage" valuePropName="checked">
//                   <Switch />
//                 </Form.Item>
//               </Col>
//               <Col xs={24} md={6}>
//                 <Form.Item
//                   label="Basement"
//                   name="basement"
//                   valuePropName="checked"
//                 >
//                   <Switch />
//                 </Form.Item>
//               </Col>
//               <Col xs={24} md={6}>
//                 <Form.Item
//                   label="Fireplace"
//                   name="fireplace"
//                   valuePropName="checked"
//                 >
//                   <Switch />
//                 </Form.Item>
//               </Col>
//               <Col xs={24} md={6}>
//                 <Form.Item label="Pool" name="pool" valuePropName="checked">
//                   <Switch />
//                 </Form.Item>
//               </Col>
//             </Row>

//             <Row gutter={16}>
//               <Col xs={24} md={12}>
//                 <Form.Item label="Utilities Policy" name="utilities">
//                   <Select size="large">
//                     <Option value="owner">Owner is responsible</Option>
//                     <Option value="tenant">Tenant is responsible</Option>
//                     <Option value="shared">Shared</Option>
//                   </Select>
//                 </Form.Item>
//               </Col>
//               <Col xs={24} md={12}>
//                 <Form.Item label="Pet Policy" name="pet">
//                   <Input placeholder="Pet policy details" size="large" />
//                 </Form.Item>
//               </Col>
//               <Col xs={24} md={12}>
//                 <Form.Item label="Income Policy" name="income">
//                   <Input
//                     placeholder="e.g. 3x monthly rent required"
//                     size="large"
//                   />
//                 </Form.Item>
//               </Col>
//               <Col xs={24} md={12}>
//                 <Form.Item label="Distance to School (miles)" name="school">
//                   <Input placeholder="Distance to school" size="large" />
//                 </Form.Item>
//               </Col>
//               <Col xs={24} md={12}>
//                 <Form.Item label="Distance to Bus Stop (miles)" name="bus">
//                   <Input placeholder="Distance to bus stop" size="large" />
//                 </Form.Item>
//               </Col>
//               <Col xs={24} md={12}>
//                 <Form.Item
//                   label="Distance to Restaurant (miles)"
//                   name="restaurant"
//                 >
//                   <Input placeholder="Distance to restaurant" size="large" />
//                 </Form.Item>
//               </Col>
//             </Row>
//           </div>
//         );

//       case 4: // Images
//         return (
//           <div>
//             <Row
//               justify="space-between"
//               align="middle"
//               style={{ marginBottom: "16px" }}
//             >
//               <Text strong>
//                 Images ({fileList.length}/10){" "}
//                 <span style={{ color: "red" }}>*</span>
//               </Text>
//               <Space>
//                 <Text type="secondary" style={{ fontSize: "12px" }}>
//                   <LockOutlined /> Existing images cannot be removed
//                 </Text>
//                 {fileList.filter((f) => !f.isExisting).length > 0 && (
//                   <Button
//                     type="link"
//                     size="small"
//                     danger
//                     onClick={() => {
//                       // Only remove new images, keep existing ones
//                       setFileList(existingImages);
//                     }}
//                   >
//                     Clear new images
//                   </Button>
//                 )}
//               </Space>
//             </Row>

//             <Upload
//               listType="picture-card"
//               fileList={fileList}
//               onPreview={handlePreview}
//               onChange={handleUploadChange}
//               onRemove={handleRemove}
//               beforeUpload={beforeUpload}
//               multiple
//               accept="image/*"
//               itemRender={(originNode, file) => {
//                 // Custom render for existing images to show lock icon
//                 if (file.isExisting) {
//                   return (
//                     <div style={{ position: "relative" }}>
//                       {originNode}
//                       <div
//                         style={{
//                           position: "absolute",
//                           top: "4px",
//                           right: "4px",
//                           background: "rgba(0,0,0,0.6)",
//                           borderRadius: "5px",
//                           padding: ".5px 6px",
//                         }}
//                       >
//                         <LockOutlined
//                           style={{ color: "white", fontSize: "7px" }}
//                         />
//                       </div>
//                     </div>
//                   );
//                 }
//                 return originNode;
//               }}
//             >
//               {fileList.length >= 10 ? null : uploadButton}
//             </Upload>

//             <Alert
//               message="Image Management"
//               description={
//                 <div>
//                   <p style={{ margin: "8px 0" }}>
//                     • <strong>Existing images</strong> (marked with 🔒) cannot
//                     be removed
//                   </p>
//                   <p style={{ margin: "8px 0" }}>
//                     • You can <strong>add new images</strong> and remove them
//                     before saving
//                   </p>
//                   <p style={{ margin: "8px 0" }}>
//                     • Maximum 10 images total (existing + new)
//                   </p>
//                 </div>
//               }
//               type="info"
//               showIcon
//               style={{ marginTop: "16px" }}
//             />

//             <Text
//               style={{
//                 fontSize: "12px",
//                 color: "#666",
//                 marginTop: "8px",
//                 display: "block",
//               }}
//             >
//               Upload high-quality images of your property. You can upload up to
//               10 images in JPG, JPEG, PNG, or SVG format.
//             </Text>
//           </div>
//         );

//       case 5: // Preview
//         return (
//           <div>
//             <Alert
//               message="Review Your Updated Listing"
//               description="Please review all information before updating your property listing."
//               type="info"
//               showIcon
//               style={{ marginBottom: "24px" }}
//             />

//             <Space direction="vertical" size="large" style={{ width: "100%" }}>
//               {/* Basic Information */}
//               <Card title="Basic Information" size="small">
//                 <Descriptions column={2} size="small">
//                   <Descriptions.Item label="Title">
//                     {form.getFieldValue("title") || "Not provided"}
//                   </Descriptions.Item>
//                   <Descriptions.Item label="Price">
//                     ${form.getFieldValue("price")?.toLocaleString() || "0"}
//                   </Descriptions.Item>
//                   <Descriptions.Item label="Listing Type">
//                     {form.getFieldValue("type") === "rent"
//                       ? "For Rent"
//                       : "For Sale"}
//                   </Descriptions.Item>
//                   <Descriptions.Item label="Property Type">
//                     {form.getFieldValue("property") || "Not selected"}
//                   </Descriptions.Item>
//                 </Descriptions>
//               </Card>

//               {/* Location Details */}
//               <Card title="Location Details" size="small">
//                 <Descriptions column={2} size="small">
//                   <Descriptions.Item label="Address">
//                     {form.getFieldValue("address") || "Not provided"}
//                   </Descriptions.Item>
//                   <Descriptions.Item label="City">
//                     {form.getFieldValue("city") || "Not provided"}
//                   </Descriptions.Item>
//                   <Descriptions.Item label="State">
//                     {form.getFieldValue("state") || "Not provided"}
//                   </Descriptions.Item>
//                   <Descriptions.Item label="Zip Code">
//                     {form.getFieldValue("zip") || "Not provided"}
//                   </Descriptions.Item>
//                   <Descriptions.Item label="Neighborhood">
//                     {form.getFieldValue("neighborhood") || "Not provided"}
//                   </Descriptions.Item>
//                   <Descriptions.Item label="Coordinates">
//                     {form.getFieldValue("latitude") &&
//                     form.getFieldValue("longitude")
//                       ? `${form.getFieldValue(
//                           "latitude"
//                         )}, ${form.getFieldValue("longitude")}`
//                       : "Not available"}
//                   </Descriptions.Item>
//                 </Descriptions>
//               </Card>

//               {/* Property Specifications */}
//               <Card title="Property Specifications" size="small">
//                 <Descriptions column={3} size="small">
//                   <Descriptions.Item label="Property Size">
//                     {form.getFieldValue("size")?.toLocaleString() || "0"} sqft
//                   </Descriptions.Item>
//                   <Descriptions.Item label="Lot Size">
//                     {form.getFieldValue("lotSize")?.toLocaleString() || "0"}{" "}
//                     sqft
//                   </Descriptions.Item>
//                   <Descriptions.Item label="Year Built">
//                     {form.getFieldValue("yearBuilt") || "Not provided"}
//                   </Descriptions.Item>
//                   <Descriptions.Item label="Bedrooms">
//                     {form.getFieldValue("bedrooms") || "0"}
//                   </Descriptions.Item>
//                   <Descriptions.Item label="Bathrooms">
//                     {form.getFieldValue("bathrooms") || "0"}
//                   </Descriptions.Item>
//                   <Descriptions.Item label="HOA Fees">
//                     {form.getFieldValue("hoaFees")
//                       ? `$${form.getFieldValue("hoaFees").toLocaleString()}`
//                       : "None"}
//                   </Descriptions.Item>
//                 </Descriptions>
//               </Card>

//               {/* Rental/Lease Information */}
//               <Card title="Rental & Lease Information" size="small">
//                 <Descriptions column={2} size="small">
//                   <Descriptions.Item label="Lease Length">
//                     {form.getFieldValue("leaseLength")
//                       ? `${form.getFieldValue("leaseLength")} months`
//                       : "Not specified"}
//                   </Descriptions.Item>
//                   <Descriptions.Item label="Security Deposit">
//                     {form.getFieldValue("deposit")
//                       ? `$${form.getFieldValue("deposit").toLocaleString()}`
//                       : "Not specified"}
//                   </Descriptions.Item>
//                   <Descriptions.Item label="Move-in Date">
//                     {form.getFieldValue("moveInDate")
//                       ? form.getFieldValue("moveInDate").format("MMMM DD, YYYY")
//                       : "Not specified"}
//                   </Descriptions.Item>
//                   <Descriptions.Item label="Furnished">
//                     {form.getFieldValue("furnished") ? "Yes" : "No"}
//                   </Descriptions.Item>
//                 </Descriptions>
//               </Card>

//               {/* Property Features */}
//               <Card title="Property Features" size="small">
//                 <Descriptions column={4} size="small">
//                   <Descriptions.Item label="Garage">
//                     <span
//                       style={{
//                         color: form.getFieldValue("garage")
//                           ? "#52c41a"
//                           : "#8c8c8c",
//                       }}
//                     >
//                       {form.getFieldValue("garage") ? "✓ Yes" : "✗ No"}
//                     </span>
//                   </Descriptions.Item>
//                   <Descriptions.Item label="Basement">
//                     <span
//                       style={{
//                         color: form.getFieldValue("basement")
//                           ? "#52c41a"
//                           : "#8c8c8c",
//                       }}
//                     >
//                       {form.getFieldValue("basement") ? "✓ Yes" : "✗ No"}
//                     </span>
//                   </Descriptions.Item>
//                   <Descriptions.Item label="Fireplace">
//                     <span
//                       style={{
//                         color: form.getFieldValue("fireplace")
//                           ? "#52c41a"
//                           : "#8c8c8c",
//                       }}
//                     >
//                       {form.getFieldValue("fireplace") ? "✓ Yes" : "✗ No"}
//                     </span>
//                   </Descriptions.Item>
//                   <Descriptions.Item label="Pool">
//                     <span
//                       style={{
//                         color: form.getFieldValue("pool")
//                           ? "#52c41a"
//                           : "#8c8c8c",
//                       }}
//                     >
//                       {form.getFieldValue("pool") ? "✓ Yes" : "✗ No"}
//                     </span>
//                   </Descriptions.Item>
//                 </Descriptions>
//               </Card>

//               {/* Amenities */}
//               {amenities.length > 0 && (
//                 <Card title="Amenities" size="small">
//                   <div
//                     style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
//                   >
//                     {amenities.map((amenity, index) => (
//                       <span
//                         key={index}
//                         style={{
//                           background: "#f0f2ff",
//                           color: "#1e498c",
//                           padding: "4px 12px",
//                           borderRadius: "16px",
//                           fontSize: "12px",
//                           border: "1px solid #d6e4ff",
//                         }}
//                       >
//                         {amenity}
//                       </span>
//                     ))}
//                   </div>
//                 </Card>
//               )}

//               {/* Policies & Requirements */}
//               <Card title="Policies & Requirements" size="small">
//                 <Descriptions column={2} size="small">
//                   <Descriptions.Item label="Utilities Policy">
//                     {form.getFieldValue("utilities") === "owner"
//                       ? "Owner is responsible"
//                       : form.getFieldValue("utilities") === "tenant"
//                       ? "Tenant is responsible"
//                       : form.getFieldValue("utilities") === "shared"
//                       ? "Shared responsibility"
//                       : "Not specified"}
//                   </Descriptions.Item>
//                   <Descriptions.Item label="Pet Policy">
//                     {form.getFieldValue("pet") || "Not specified"}
//                   </Descriptions.Item>
//                   <Descriptions.Item label="Income Requirements">
//                     {form.getFieldValue("income") || "Not specified"}
//                   </Descriptions.Item>
//                 </Descriptions>
//               </Card>

//               {/* Distance Information */}
//               <Card title="Nearby Amenities & Distances" size="small">
//                 <Descriptions column={3} size="small">
//                   <Descriptions.Item label="Distance to School">
//                     {form.getFieldValue("school") || "Not specified"}
//                   </Descriptions.Item>
//                   <Descriptions.Item label="Distance to Bus Stop">
//                     {form.getFieldValue("bus") || "Not specified"}
//                   </Descriptions.Item>
//                   <Descriptions.Item label="Distance to Restaurant">
//                     {form.getFieldValue("restaurant") || "Not specified"}
//                   </Descriptions.Item>
//                 </Descriptions>
//               </Card>

//               {/* Property Images */}
//               <Card title={`Property Images (${fileList.length})`} size="small">
//                 {fileList.length > 0 ? (
//                   <>
//                     <Row gutter={[8, 8]}>
//                       {fileList.map((file, index) => (
//                         <Col xs={12} sm={8} md={6} lg={4} key={index}>
//                           <div style={{ position: "relative" }}>
//                             <img
//                               src={
//                                 file.url ||
//                                 file.preview ||
//                                 (file.originFileObj
//                                   ? URL.createObjectURL(file.originFileObj)
//                                   : "/placeholder.svg")
//                               }
//                               alt={`Property ${index + 1}`}
//                               style={{
//                                 width: "100%",
//                                 height: "120px",
//                                 objectFit: "cover",
//                                 borderRadius: "8px",
//                                 cursor: "pointer",
//                                 border: file.isExisting
//                                   ? "2px solid #1890ff"
//                                   : "2px solid #f0f0f0",
//                               }}
//                               onClick={() => handlePreview(file)}
//                             />
//                             <div
//                               style={{
//                                 position: "absolute",
//                                 top: "4px",
//                                 right: "4px",
//                                 background: "rgba(0,0,0,0.6)",
//                                 color: "white",
//                                 padding: "2px 6px",
//                                 borderRadius: "4px",
//                                 fontSize: "10px",
//                               }}
//                             >
//                               {index + 1}
//                             </div>
//                             {file.isExisting && (
//                               <div
//                                 style={{
//                                   position: "absolute",
//                                   top: "4px",
//                                   left: "4px",
//                                   background: "rgba(24, 144, 255, 0.8)",
//                                   color: "white",
//                                   padding: "2px 4px",
//                                   borderRadius: "4px",
//                                   fontSize: "10px",
//                                 }}
//                               >
//                                 <LockOutlined style={{ fontSize: "10px" }} />
//                               </div>
//                             )}
//                           </div>
//                         </Col>
//                       ))}
//                     </Row>
//                     <div style={{ marginTop: "12px" }}>
//                       <Text
//                         type="secondary"
//                         style={{ fontSize: "12px", display: "block" }}
//                       >
//                         Total: {fileList.length} image
//                         {fileList.length !== 1 ? "s" : ""}(
//                         {existingImages.length} existing,{" "}
//                         {fileList.length - existingImages.length} new)
//                       </Text>
//                       <Text
//                         type="secondary"
//                         style={{ fontSize: "12px", display: "block" }}
//                       >
//                         🔒 Blue border = Existing images (cannot be removed)
//                       </Text>
//                     </div>
//                   </>
//                 ) : (
//                   <Alert
//                     message="No images uploaded"
//                     description="Please go back to the Images step to upload property photos."
//                     type="warning"
//                     showIcon
//                   />
//                 )}
//               </Card>

//               {/* Property Description */}
//               <Card title="Property Description" size="small">
//                 {description ? (
//                   <div
//                     style={{
//                       background: "#fafafa",
//                       padding: "16px",
//                       borderRadius: "8px",
//                       border: "1px solid #f0f0f0",
//                     }}
//                     dangerouslySetInnerHTML={{ __html: description }}
//                   />
//                 ) : (
//                   <Alert
//                     message="No description provided"
//                     description="Please go back to the Details step to add a property description."
//                     type="warning"
//                     showIcon
//                   />
//                 )}
//               </Card>

//               {/* Summary Statistics */}
//               <Card title="Listing Summary" size="small">
//                 <Row gutter={16}>
//                   <Col xs={24} sm={12} md={6}>
//                     <div
//                       style={{
//                         textAlign: "center",
//                         padding: "16px",
//                         background: "#f6ffed",
//                         borderRadius: "8px",
//                       }}
//                     >
//                       <div
//                         style={{
//                           fontSize: "24px",
//                           fontWeight: "bold",
//                           color: "#52c41a",
//                         }}
//                       >
//                         {form.getFieldValue("bedrooms") || 0}
//                       </div>
//                       <div style={{ fontSize: "12px", color: "#8c8c8c" }}>
//                         Bedrooms
//                       </div>
//                     </div>
//                   </Col>
//                   <Col xs={24} sm={12} md={6}>
//                     <div
//                       style={{
//                         textAlign: "center",
//                         padding: "16px",
//                         background: "#f0f5ff",
//                         borderRadius: "8px",
//                       }}
//                     >
//                       <div
//                         style={{
//                           fontSize: "24px",
//                           fontWeight: "bold",
//                           color: "#1890ff",
//                         }}
//                       >
//                         {form.getFieldValue("bathrooms") || 0}
//                       </div>
//                       <div style={{ fontSize: "12px", color: "#8c8c8c" }}>
//                         Bathrooms
//                       </div>
//                     </div>
//                   </Col>
//                   <Col xs={24} sm={12} md={6}>
//                     <div
//                       style={{
//                         textAlign: "center",
//                         padding: "16px",
//                         background: "#fff7e6",
//                         borderRadius: "8px",
//                       }}
//                     >
//                       <div
//                         style={{
//                           fontSize: "24px",
//                           fontWeight: "bold",
//                           color: "#fa8c16",
//                         }}
//                       >
//                         {form.getFieldValue("size")?.toLocaleString() || 0}
//                       </div>
//                       <div style={{ fontSize: "12px", color: "#8c8c8c" }}>
//                         Sq Ft
//                       </div>
//                     </div>
//                   </Col>
//                   <Col xs={24} sm={12} md={6}>
//                     <div
//                       style={{
//                         textAlign: "center",
//                         padding: "16px",
//                         background: "#f9f0ff",
//                         borderRadius: "8px",
//                       }}
//                     >
//                       <div
//                         style={{
//                           fontSize: "24px",
//                           fontWeight: "bold",
//                           color: "#722ed1",
//                         }}
//                       >
//                         {fileList.length}
//                       </div>
//                       <div style={{ fontSize: "12px", color: "#8c8c8c" }}>
//                         Images
//                       </div>
//                     </div>
//                   </Col>
//                 </Row>
//               </Card>

//               {/* Validation Status */}
//               <Card title="Validation Status" size="small">
//                 <Space direction="vertical" style={{ width: "100%" }}>
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       gap: "8px",
//                     }}
//                   >
//                     <CheckCircleOutlined
//                       style={{
//                         color: form.getFieldValue("title")
//                           ? "#52c41a"
//                           : "#d9d9d9",
//                       }}
//                     />
//                     <Text
//                       style={{
//                         color: form.getFieldValue("title") ? "#000" : "#8c8c8c",
//                       }}
//                     >
//                       Property title provided
//                     </Text>
//                   </div>
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       gap: "8px",
//                     }}
//                   >
//                     <CheckCircleOutlined
//                       style={{
//                         color: form.getFieldValue("address")
//                           ? "#52c41a"
//                           : "#d9d9d9",
//                       }}
//                     />
//                     <Text
//                       style={{
//                         color: form.getFieldValue("address")
//                           ? "#000"
//                           : "#8c8c8c",
//                       }}
//                     >
//                       Location details complete
//                     </Text>
//                   </div>
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       gap: "8px",
//                     }}
//                   >
//                     <CheckCircleOutlined
//                       style={{ color: description ? "#52c41a" : "#d9d9d9" }}
//                     />
//                     <Text style={{ color: description ? "#000" : "#8c8c8c" }}>
//                       Property description provided
//                     </Text>
//                   </div>
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       gap: "8px",
//                     }}
//                   >
//                     <CheckCircleOutlined
//                       style={{
//                         color: fileList.length > 0 ? "#52c41a" : "#d9d9d9",
//                       }}
//                     />
//                     <Text
//                       style={{
//                         color: fileList.length > 0 ? "#000" : "#8c8c8c",
//                       }}
//                     >
//                       Property images uploaded ({fileList.length})
//                     </Text>
//                   </div>
//                 </Space>
//               </Card>
//             </Space>
//           </div>
//         );

//       default:
//         return null;
//     }
//   };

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
//               Update your property listing details
//             </Text>
//           </div>

//           <div style={{ padding: "24px" }}>
//             {/* Steps */}
//             <Steps current={currentStep} style={{ marginBottom: "32px" }}>
//               {steps.map((step, index) => (
//                 <Step
//                   key={index}
//                   title={step.title}
//                   description={step.description}
//                   icon={step.icon}
//                 />
//               ))}
//             </Steps>

//             {/* Form */}
//             <Form
//               form={form}
//               layout="vertical"
//               onFinish={() => handleSubmit()}
//               initialValues={{
//                 type: "buy",
//                 property: "house",
//                 bedrooms: 1,
//                 bathrooms: 1,
//                 size: 0,
//                 lotSize: 0,
//                 yearBuilt: new Date().getFullYear(),
//                 latitude: "0",
//                 longitude: "0",
//                 utilities: "owner",
//                 furnished: false,
//                 garage: false,
//                 basement: false,
//                 fireplace: false,
//                 pool: false,
//               }}
//             >
//               {renderStepContent()}

//               {/* Navigation */}
//               <Divider />
//               <Row justify="space-between">
//                 <Col>
//                   <Space>
//                     {onCloseDrawer && (
//                       <Button size="large" onClick={onCloseDrawer}>
//                         Cancel
//                       </Button>
//                     )}
//                     {currentStep > 0 && (
//                       <Button
//                         size="large"
//                         onClick={prevStep}
//                         icon={<LeftOutlined />}
//                       >
//                         Previous
//                       </Button>
//                     )}
//                   </Space>
//                 </Col>
//                 <Col>
//                   {currentStep < steps.length - 1 ? (
//                     <Button
//                       type="primary"
//                       size="large"
//                       onClick={nextStep}
//                       style={{
//                         backgroundColor: "#1e498c",
//                         borderColor: "#1e498c",
//                       }}
//                     >
//                       Next <RightOutlined />
//                     </Button>
//                   ) : (
//                     <Button
//                       type="primary"
//                       size="large"
//                       onClick={handleSubmit}
//                       loading={loading}
//                       style={{
//                         backgroundColor: "#1e498c",
//                         borderColor: "#1e498c",
//                       }}
//                     >
//                       {loading ? "Updating..." : "Update Listing"}
//                     </Button>
//                   )}
//                 </Col>
//               </Row>
//             </Form>
//           </div>

//           {/* Tips Section */}
//           <Card
//             style={{
//               backgroundColor: "rgba(201, 145, 51, 0.1)",
//               border: "1px solid rgba(201, 145, 51, 0.3)",
//               margin: "24px",
//             }}
//           >
//             <Title level={5} style={{ color: "#1e498c", marginBottom: "12px" }}>
//               Tips for updating your listing
//             </Title>
//             <Space direction="vertical" size="small">
//               <Space align="start">
//                 <CheckCircleOutlined
//                   style={{ color: "#c99133", marginTop: "2px" }}
//                 />
//                 <Text style={{ fontSize: "12px", color: "#2e261d" }}>
//                   Existing images are protected and cannot be removed
//                 </Text>
//               </Space>
//               <Space align="start">
//                 <CheckCircleOutlined
//                   style={{ color: "#c99133", marginTop: "2px" }}
//                 />
//                 <Text style={{ fontSize: "12px", color: "#2e261d" }}>
//                   Add new high-quality photos to enhance your listing
//                 </Text>
//               </Space>
//               <Space align="start">
//                 <CheckCircleOutlined
//                   style={{ color: "#c99133", marginTop: "2px" }}
//                 />
//                 <Text style={{ fontSize: "12px", color: "#2e261d" }}>
//                   Update your description to reflect any changes
//                 </Text>
//               </Space>
//               <Space align="start">
//                 <CheckCircleOutlined
//                   style={{ color: "#c99133", marginTop: "2px" }}
//                 />
//                 <Text style={{ fontSize: "12px", color: "#2e261d" }}>
//                   Review all details before updating
//                 </Text>
//               </Space>
//             </Space>
//           </Card>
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
  Steps,
  Space,
  message,
  Modal,
  Divider,
  notification,
  Alert,
  Descriptions,
  Switch,
  DatePicker,
  Checkbox,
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
  LockOutlined,
} from "@ant-design/icons";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { toast } from "react-hot-toast";
import { AuthContext } from "../../../context/AuthContext";
import { apiRequest } from "../../../lib/apiRequest";
import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
import cn from "classnames";
import { MapPin } from "lucide-react";
import dayjs from "dayjs";

const { Title, Text } = Typography;
const { Option } = Select;
const { Step } = Steps;

const GOOGLE_MAPS_LIBRARIES = ["places"];

export const InputLocation = ({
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
    setName(locationName || value || "");
  }, [locationName, value]);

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

const EditProperty = ({ onCloseDrawer, proId }) => {
  const [form] = Form.useForm();
  const [currentStep, setCurrentStep] = useState(0);
  const [description, setDescription] = useState("");
  const [fileList, setFileList] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [amenities, setAmenities] = useState([]);
  const { currentUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [fetchError, setFetchError] = useState(null);
  const [propertyId, setPropertyId] = useState(null);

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

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        setLoading(true);
        const response = await apiRequest.get(`/property-details-id/${proId}`);
        if (response.data && response.data.success) {
          const property = response.data.data.property;
          setPropertyId(property.id);
          setDescription(property.description || "");

          let parsedAmenities = [];
          if (property.amenities) {
            try {
              parsedAmenities =
                typeof property.amenities === "string"
                  ? JSON.parse(property.amenities)
                  : property.amenities;
            } catch (e) {
              console.warn("Failed to parse amenities:", e);
              parsedAmenities = [];
            }
          }
          setAmenities(parsedAmenities);

          form.setFieldsValue({
            title: property.title,
            price: property.price,
            address: property.address,
            city: property.city,
            state: property.state,
            zip: property.zip,
            neighborhood: property.neighborhood,
            latitude: property.latitude?.toString() || "0",
            longitude: property.longitude?.toString() || "0",
            type: property.type,
            property: property.property,
            size: property.size,
            lotSize: property.lotSize,
            yearBuilt: property.yearBuilt,
            bedrooms: property.bedrooms,
            bathrooms: property.bathrooms,
            hoaFees: property.hoaFees,
            leaseLength: property.leaseLength,
            furnished: property.furnished || false,
            deposit: property.deposit,
            moveInDate: property.moveInDate ? dayjs(property.moveInDate) : null,
            garage: property.garage || false,
            basement: property.basement || false,
            fireplace: property.fireplace || false,
            pool: property.pool || false,
            utilities: property.utilities || "owner",
            pet: property.pet,
            income: property.income || "",
            school: property.school || "",
            bus: property.bus || "",
            restaurant: property.restaurant || "",
          });

          if (property.images && Array.isArray(property.images)) {
            const existingImgs = property.images.map((img, index) => ({
              uid: `-existing-${index}`,
              name: `existing-image-${index}.jpg`,
              status: "done",
              url: img.url,
              isExisting: true,
            }));
            setExistingImages(existingImgs);
            setFileList(existingImgs);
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

    if (proId) {
      fetchProperty();
    } else {
      setFetchError("Invalid property proId");
      setLoading(false);
    }
  }, [proId, form]);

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
    if (newFileList.length > 10) {
      message.error("You can only upload a maximum of 10 images!");
      return;
    }
    const filteredFileList = newFileList.filter((file) => {
      if (file.isExisting) return true;
      return true;
    });
    setFileList(filteredFileList);
  };

  const handleRemove = (file) => {
    if (file.isExisting) {
      message.warning(
        "Cannot remove existing images. You can only add new images."
      );
      return false;
    }
    return true;
  };

  const beforeUpload = (file) => {
    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/gif",
      "image/svg+xml",
    ];
    const isValidType = allowedTypes.includes(file.type);
    if (!isValidType) {
      message.error("You can only upload JPG, JPEG, PNG, GIF, or SVG files!");
      return false;
    }

    const isLt10M = file.size / 1024 / 1024 < 10;
    if (!isLt10M) {
      message.error("Image must be smaller than 10MB!");
      return false;
    }

    const isLarge = file.size / 1024 / 1024 >= 5;
    if (isLarge) {
      message.warning(
        "Large image file detected. Consider using a smaller file for faster upload."
      );
    }

    return false;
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
      neighborhood: values.neighborhood,
      lotSize: values.lotSize,
      yearBuilt: values.yearBuilt,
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
      case 0:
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
      case 1:
        if (
          !form.getFieldValue("address") ||
          !form.getFieldValue("city") ||
          !form.getFieldValue("state") ||
          !form.getFieldValue("zip") ||
          !form.getFieldValue("neighborhood")
        ) {
          message.error("Please fill in all required fields in Location");
          return false;
        }
        break;
      case 2:
        if (
          !form.getFieldValue("size") ||
          !form.getFieldValue("bedrooms") ||
          !form.getFieldValue("bathrooms") ||
          !form.getFieldValue("lotSize") ||
          !form.getFieldValue("yearBuilt")
        ) {
          message.error("Please fill in all required fields in Specifications");
          return false;
        }
        break;
      case 3:
        if (!description.trim()) {
          message.error("Please provide a description");
          return false;
        }
        break;
      case 4:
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

  const handleSubmit = async () => {
    if (!currentUser) {
      toast.error("Please login to update a property");
      return;
    }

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
      neighborhood: form.getFieldValue("neighborhood"),
      size: form.getFieldValue("size"),
      bedrooms: form.getFieldValue("bedrooms"),
      bathrooms: form.getFieldValue("bathrooms"),
      lotSize: form.getFieldValue("lotSize"),
      yearBuilt: form.getFieldValue("yearBuilt"),
      hoaFees: form.getFieldValue("hoaFees"),
      leaseLength: form.getFieldValue("leaseLength"),
      furnished: form.getFieldValue("furnished") || false,
      deposit: form.getFieldValue("deposit"),
      moveInDate: form.getFieldValue("moveInDate")?.toISOString(),
      amenities: amenities,
      garage: form.getFieldValue("garage") || false,
      basement: form.getFieldValue("basement") || false,
      fireplace: form.getFieldValue("fireplace") || false,
      pool: form.getFieldValue("pool") || false,
      utilities: form.getFieldValue("utilities"),
      pet: form.getFieldValue("pet"),
      income: form.getFieldValue("income"),
      school: form.getFieldValue("school"),
      bus: form.getFieldValue("bus"),
      restaurant: form.getFieldValue("restaurant"),
    };

    console.log("Form values for validation:", completeValues);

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
            case "lotSize":
              return "Lot Size";
            case "yearBuilt":
              return "Year Built";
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
        description: "Failed to initiate property listing update",
      });
      setLoading(false);
    }
  };

  const submitProperty = async (values, userId) => {
    try {
      const formData = new FormData();

      Object.keys(values).forEach((key) => {
        if (
          values[key] !== undefined &&
          values[key] !== null &&
          key !== "description"
        ) {
          if (key === "amenities") {
            formData.append(key, JSON.stringify(values[key]));
          } else {
            formData.append(key, values[key]);
          }
        }
      });

      formData.append("description", description);
      formData.append("userId", userId);
      formData.append("id", propertyId);

      const newImages = fileList.filter(
        (file) => !file.isExisting && file.originFileObj
      );
      newImages.forEach((file, index) => {
        formData.append("images", file.originFileObj);
      });

      console.log("FormData contents:");
      for (const [key, value] of formData.entries()) {
        if (key === "images") {
          console.log(`${key}:`, value.name || "Binary file");
        } else {
          console.log(`${key}:`, value);
        }
      }

      await apiRequest.put(`/property`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      notification.success({
        message: "Success",
        description: "Property listing updated successfully!",
      });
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
      description: "Size, bedrooms, and property details",
    },
    {
      title: "Details",
      icon: <FileTextOutlined />,
      description: "Description, amenities, and policies",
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

  const amenityOptions = [
    "Swimming Pool",
    "Gym",
    "Parking",
    "Balcony",
    "Garden",
    "Air Conditioning",
    "Heating",
    "Laundry",
    "Dishwasher",
    "WiFi",
    "Security",
    "Elevator",
  ];

  const renderStepContent = () => {
    const values = form.getFieldsValue();

    switch (currentStep) {
      case 0:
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

      case 1:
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
                    locationName={form.getFieldValue("address") || ""}
                    setLocation={setLocation}
                    setCoordinates={setCoordinates}
                    setAddressDetails={setAddressDetails}
                    value={form.getFieldValue("address")}
                    onChange={(value) =>
                      form.setFieldsValue({ address: value })
                    }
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
                <Form.Item
                  label={
                    <span>
                      Neighborhood <span style={{ color: "red" }}>*</span>
                    </span>
                  }
                  name="neighborhood"
                  rules={[
                    {
                      required: true,
                      message: "Please enter neighborhood",
                    },
                  ]}
                >
                  <Input placeholder="Neighborhood" size="large" />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={16}>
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

      case 2:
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
                      Lot Size (sqft) <span style={{ color: "red" }}>*</span>
                    </span>
                  }
                  name="lotSize"
                  rules={[{ required: true, message: "Please enter lot size" }]}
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
                      Year Built <span style={{ color: "red" }}>*</span>
                    </span>
                  }
                  name="yearBuilt"
                  rules={[
                    { required: true, message: "Please enter year built" },
                  ]}
                >
                  <InputNumber
                    placeholder="2024"
                    style={{ width: "100%" }}
                    size="large"
                    min={1800}
                    max={new Date().getFullYear()}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={16}>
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
              <Col xs={24} md={8}>
                <Form.Item label="HOA Fees ($)" name="hoaFees">
                  <InputNumber
                    placeholder="0"
                    style={{ width: "100%" }}
                    size="large"
                    min={0}
                  />
                </Form.Item>
              </Col>
            </Row>
          </div>
        );

      case 3:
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
                <Form.Item label="Lease Length (months)" name="leaseLength">
                  <InputNumber
                    placeholder="12"
                    style={{ width: "100%" }}
                    size="large"
                    min={1}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item label="Security Deposit ($)" name="deposit">
                  <InputNumber
                    placeholder="0"
                    style={{ width: "100%" }}
                    size="large"
                    min={0}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item label="Move-in Date" name="moveInDate">
                  <DatePicker
                    style={{ width: "100%" }}
                    size="large"
                    placeholder="Select move-in date"
                  />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Furnished"
                  name="furnished"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col xs={24}>
                <Form.Item label="Amenities">
                  <Checkbox.Group
                    options={amenityOptions}
                    value={amenities}
                    onChange={setAmenities}
                  />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col xs={24} md={6}>
                <Form.Item label="Garage" name="garage" valuePropName="checked">
                  <Switch />
                </Form.Item>
              </Col>
              <Col xs={24} md={6}>
                <Form.Item
                  label="Basement"
                  name="basement"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
              </Col>
              <Col xs={24} md={6}>
                <Form.Item
                  label="Fireplace"
                  name="fireplace"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
              </Col>
              <Col xs={24} md={6}>
                <Form.Item label="Pool" name="pool" valuePropName="checked">
                  <Switch />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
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
                  <Input placeholder="Pet policy details" size="large" />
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
                  <Input placeholder="Distance to school" size="large" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item label="Distance to Bus Stop (miles)" name="bus">
                  <Input placeholder="Distance to bus stop" size="large" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Distance to Restaurant (miles)"
                  name="restaurant"
                >
                  <Input placeholder="Distance to restaurant" size="large" />
                </Form.Item>
              </Col>
            </Row>
          </div>
        );

      case 4:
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
              <Space>
                <Text type="secondary" style={{ fontSize: "12px" }}>
                  <LockOutlined /> Existing images cannot be removed
                </Text>
                {fileList.filter((f) => !f.isExisting).length > 0 && (
                  <Button
                    type="link"
                    size="small"
                    danger
                    onClick={() => {
                      setFileList(existingImages);
                    }}
                  >
                    Clear new images
                  </Button>
                )}
              </Space>
            </Row>

            <Upload
              listType="picture-card"
              fileList={fileList}
              onPreview={handlePreview}
              onChange={handleUploadChange}
              onRemove={handleRemove}
              beforeUpload={beforeUpload}
              multiple
              accept="image/jpeg,image/jpg,image/png,image/gif,image/svg+xml"
              itemRender={(originNode, file) => {
                if (file.isExisting) {
                  return (
                    <div style={{ position: "relative" }}>
                      {originNode}
                      <div
                        style={{
                          position: "absolute",
                          top: "4px",
                          right: "4px",
                          background: "rgba(0,0,0,0.6)",
                          borderRadius: "5px",
                          padding: ".5px 6px",
                        }}
                      >
                        <LockOutlined
                          style={{ color: "white", fontSize: "7px" }}
                        />
                      </div>
                    </div>
                  );
                }
                return originNode;
              }}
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
              Upload high-quality images of your property. You can upload up to
              10 images in JPG, JPEG, PNG, GIF, or SVG format (max 10MB each).
            </Text>

            <Alert
              message="Image Management"
              description={
                <ul style={{ margin: 0, paddingLeft: "20px" }}>
                  <li>Existing images (marked with 🔒) cannot be removed</li>
                  <li>You can add new images and remove them before saving</li>
                  <li>Maximum 10 images total (existing + new)</li>
                  <li>Include high-quality photos from multiple angles</li>
                  <li>Show both interior and exterior views</li>
                  <li>Highlight unique features and amenities</li>
                  <li>Ensure good lighting and clear images</li>
                  <li>
                    File size should be under 10MB (recommended under 5MB)
                  </li>
                  <li>Supported formats: JPG, JPEG, PNG, GIF, SVG</li>
                </ul>
              }
              type="info"
              showIcon
              style={{ marginTop: "16px" }}
            />
          </div>
        );

      case 5:
        return (
          <div>
            <Alert
              message="Review Your Updated Listing"
              description="Please review all information before updating your property listing."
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
                    ${form.getFieldValue("price")?.toLocaleString() || "0"}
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

              <Card title="Location Details" size="small">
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
                  <Descriptions.Item label="Neighborhood">
                    {form.getFieldValue("neighborhood") || "Not provided"}
                  </Descriptions.Item>
                  <Descriptions.Item label="Coordinates">
                    {form.getFieldValue("latitude") &&
                    form.getFieldValue("longitude")
                      ? `${form.getFieldValue(
                          "latitude"
                        )}, ${form.getFieldValue("longitude")}`
                      : "Not available"}
                  </Descriptions.Item>
                </Descriptions>
              </Card>

              <Card title="Property Specifications" size="small">
                <Descriptions column={3} size="small">
                  <Descriptions.Item label="Property Size">
                    {form.getFieldValue("size")?.toLocaleString() || "0"} sqft
                  </Descriptions.Item>
                  <Descriptions.Item label="Lot Size">
                    {form.getFieldValue("lotSize")?.toLocaleString() || "0"}{" "}
                    sqft
                  </Descriptions.Item>
                  <Descriptions.Item label="Year Built">
                    {form.getFieldValue("yearBuilt") || "Not provided"}
                  </Descriptions.Item>
                  <Descriptions.Item label="Bedrooms">
                    {form.getFieldValue("bedrooms") || "0"}
                  </Descriptions.Item>
                  <Descriptions.Item label="Bathrooms">
                    {form.getFieldValue("bathrooms") || "0"}
                  </Descriptions.Item>
                  <Descriptions.Item label="HOA Fees">
                    {form.getFieldValue("hoaFees")
                      ? `$${form.getFieldValue("hoaFees").toLocaleString()}`
                      : "None"}
                  </Descriptions.Item>
                </Descriptions>
              </Card>

              <Card title="Rental & Lease Information" size="small">
                <Descriptions column={2} size="small">
                  <Descriptions.Item label="Lease Length">
                    {form.getFieldValue("leaseLength")
                      ? `${form.getFieldValue("leaseLength")} months`
                      : "Not specified"}
                  </Descriptions.Item>
                  <Descriptions.Item label="Security Deposit">
                    {form.getFieldValue("deposit")
                      ? `$${form.getFieldValue("deposit").toLocaleString()}`
                      : "Not specified"}
                  </Descriptions.Item>
                  <Descriptions.Item label="Move-in Date">
                    {form.getFieldValue("moveInDate")
                      ? form.getFieldValue("moveInDate").format("MMMM DD, YYYY")
                      : "Not specified"}
                  </Descriptions.Item>
                  <Descriptions.Item label="Furnished">
                    {form.getFieldValue("furnished") ? "Yes" : "No"}
                  </Descriptions.Item>
                </Descriptions>
              </Card>

              <Card title="Property Features" size="small">
                <Descriptions column={4} size="small">
                  <Descriptions.Item label="Garage">
                    <span
                      style={{
                        color: form.getFieldValue("garage")
                          ? "#52c41a"
                          : "#8c8c8c",
                      }}
                    >
                      {form.getFieldValue("garage") ? "✓ Yes" : "✗ No"}
                    </span>
                  </Descriptions.Item>
                  <Descriptions.Item label="Basement">
                    <span
                      style={{
                        color: form.getFieldValue("basement")
                          ? "#52c41a"
                          : "#8c8c8c",
                      }}
                    >
                      {form.getFieldValue("basement") ? "✓ Yes" : "✗ No"}
                    </span>
                  </Descriptions.Item>
                  <Descriptions.Item label="Fireplace">
                    <span
                      style={{
                        color: form.getFieldValue("fireplace")
                          ? "#52c41a"
                          : "#8c8c8c",
                      }}
                    >
                      {form.getFieldValue("fireplace") ? "✓ Yes" : "✗ No"}
                    </span>
                  </Descriptions.Item>
                  <Descriptions.Item label="Pool">
                    <span
                      style={{
                        color: form.getFieldValue("pool")
                          ? "#52c41a"
                          : "#8c8c8c",
                      }}
                    >
                      {form.getFieldValue("pool") ? "✓ Yes" : "✗ No"}
                    </span>
                  </Descriptions.Item>
                </Descriptions>
              </Card>

              {amenities.length > 0 && (
                <Card title="Amenities" size="small">
                  <div
                    style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
                  >
                    {amenities.map((amenity, index) => (
                      <span
                        key={index}
                        style={{
                          background: "#f0f2ff",
                          color: "#1e498c",
                          padding: "4px 12px",
                          borderRadius: "16px",
                          fontSize: "12px",
                          border: "1px solid #d6e4ff",
                        }}
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </Card>
              )}

              <Card title="Policies & Requirements" size="small">
                <Descriptions column={2} size="small">
                  <Descriptions.Item label="Utilities Policy">
                    {form.getFieldValue("utilities") === "owner"
                      ? "Owner is responsible"
                      : form.getFieldValue("utilities") === "tenant"
                      ? "Tenant is responsible"
                      : form.getFieldValue("utilities") === "shared"
                      ? "Shared responsibility"
                      : "Not specified"}
                  </Descriptions.Item>
                  <Descriptions.Item label="Pet Policy">
                    {form.getFieldValue("pet") || "Not specified"}
                  </Descriptions.Item>
                  <Descriptions.Item label="Income Requirements">
                    {form.getFieldValue("income") || "Not specified"}
                  </Descriptions.Item>
                </Descriptions>
              </Card>

              <Card title="Nearby Amenities & Distances" size="small">
                <Descriptions column={3} size="small">
                  <Descriptions.Item label="Distance to School">
                    {form.getFieldValue("school") || "Not specified"}
                  </Descriptions.Item>
                  <Descriptions.Item label="Distance to Bus Stop">
                    {form.getFieldValue("bus") || "Not specified"}
                  </Descriptions.Item>
                  <Descriptions.Item label="Distance to Restaurant">
                    {form.getFieldValue("restaurant") || "Not specified"}
                  </Descriptions.Item>
                </Descriptions>
              </Card>

              <Card title={`Property Images (${fileList.length})`} size="small">
                {fileList.length > 0 ? (
                  <>
                    <Row gutter={[8, 8]}>
                      {fileList.map((file, index) => (
                        <Col xs={12} sm={8} md={6} lg={4} key={index}>
                          <div style={{ position: "relative" }}>
                            <img
                              src={
                                file.url ||
                                file.preview ||
                                (file.originFileObj
                                  ? URL.createObjectURL(file.originFileObj)
                                  : "/placeholder.svg")
                              }
                              alt={`Property ${index + 1}`}
                              style={{
                                width: "100%",
                                height: "120px",
                                objectFit: "cover",
                                borderRadius: "8px",
                                cursor: "pointer",
                                border: file.isExisting
                                  ? "2px solid #1890ff"
                                  : "2px solid #f0f0f0",
                              }}
                              onClick={() => handlePreview(file)}
                            />
                            <div
                              style={{
                                position: "absolute",
                                top: "4px",
                                right: "4px",
                                background: "rgba(0,0,0,0.6)",
                                color: "white",
                                padding: "2px 6px",
                                borderRadius: "4px",
                                fontSize: "10px",
                              }}
                            >
                              {index + 1}
                            </div>
                            {file.isExisting && (
                              <div
                                style={{
                                  position: "absolute",
                                  top: "4px",
                                  left: "4px",
                                  background: "rgba(24, 144, 255, 0.8)",
                                  color: "white",
                                  padding: "2px 4px",
                                  borderRadius: "4px",
                                  fontSize: "10px",
                                }}
                              >
                                <LockOutlined style={{ fontSize: "10px" }} />
                              </div>
                            )}
                          </div>
                        </Col>
                      ))}
                    </Row>
                    <div style={{ marginTop: "12px" }}>
                      <Text
                        type="secondary"
                        style={{ fontSize: "12px", display: "block" }}
                      >
                        Total: {fileList.length} image
                        {fileList.length !== 1 ? "s" : ""}(
                        {existingImages.length} existing,{" "}
                        {fileList.length - existingImages.length} new)
                      </Text>
                      <Text
                        type="secondary"
                        style={{ fontSize: "12px", display: "block" }}
                      >
                        🔒 Blue border = Existing images (cannot be removed)
                      </Text>
                    </div>
                  </>
                ) : (
                  <Alert
                    message="No images uploaded"
                    description="Please go back to the Images step to upload property photos."
                    type="warning"
                    showIcon
                  />
                )}
              </Card>

              <Card title="Property Description" size="small">
                {description ? (
                  <div
                    style={{
                      background: "#fafafa",
                      padding: "16px",
                      borderRadius: "8px",
                      border: "1px solid #f0f0f0",
                    }}
                    dangerouslySetInnerHTML={{ __html: description }}
                  />
                ) : (
                  <Alert
                    message="No description provided"
                    description="Please go back to the Details step to add a property description."
                    type="warning"
                    showIcon
                  />
                )}
              </Card>

              <Card title="Listing Summary" size="small">
                <Row gutter={16}>
                  <Col xs={24} sm={12} md={6}>
                    <div
                      style={{
                        textAlign: "center",
                        padding: "16px",
                        background: "#f6ffed",
                        borderRadius: "8px",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "24px",
                          fontWeight: "bold",
                          color: "#52c41a",
                        }}
                      >
                        {form.getFieldValue("bedrooms") || 0}
                      </div>
                      <div style={{ fontSize: "12px", color: "#8c8c8c" }}>
                        Bedrooms
                      </div>
                    </div>
                  </Col>
                  <Col xs={24} sm={12} md={6}>
                    <div
                      style={{
                        textAlign: "center",
                        padding: "16px",
                        background: "#f0f5ff",
                        borderRadius: "8px",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "24px",
                          fontWeight: "bold",
                          color: "#1890ff",
                        }}
                      >
                        {form.getFieldValue("bathrooms") || 0}
                      </div>
                      <div style={{ fontSize: "12px", color: "#8c8c8c" }}>
                        Bathrooms
                      </div>
                    </div>
                  </Col>
                  <Col xs={24} sm={12} md={6}>
                    <div
                      style={{
                        textAlign: "center",
                        padding: "16px",
                        background: "#fff7e6",
                        borderRadius: "8px",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "24px",
                          fontWeight: "bold",
                          color: "#fa8c16",
                        }}
                      >
                        {form.getFieldValue("size")?.toLocaleString() || 0}
                      </div>
                      <div style={{ fontSize: "12px", color: "#8c8c8c" }}>
                        Sq Ft
                      </div>
                    </div>
                  </Col>
                  <Col xs={24} sm={12} md={6}>
                    <div
                      style={{
                        textAlign: "center",
                        padding: "16px",
                        background: "#f9f0ff",
                        borderRadius: "8px",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "24px",
                          fontWeight: "bold",
                          color: "#722ed1",
                        }}
                      >
                        {fileList.length}
                      </div>
                      <div style={{ fontSize: "12px", color: "#8c8c8c" }}>
                        Images
                      </div>
                    </div>
                  </Col>
                </Row>
              </Card>

              <Card title="Validation Status" size="small">
                <Space direction="vertical" style={{ width: "100%" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <CheckCircleOutlined
                      style={{
                        color: form.getFieldValue("title")
                          ? "#52c41a"
                          : "#d9d9d9",
                      }}
                    />
                    <Text
                      style={{
                        color: form.getFieldValue("title") ? "#000" : "#8c8c8c",
                      }}
                    >
                      Property title provided
                    </Text>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <CheckCircleOutlined
                      style={{
                        color: form.getFieldValue("address")
                          ? "#52c41a"
                          : "#d9d9d9",
                      }}
                    />
                    <Text
                      style={{
                        color: form.getFieldValue("address")
                          ? "#000"
                          : "#8c8c8c",
                      }}
                    >
                      Location details complete
                    </Text>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <CheckCircleOutlined
                      style={{ color: description ? "#52c41a" : "#d9d9d9" }}
                    />
                    <Text style={{ color: description ? "#000" : "#8c8c8c" }}>
                      Property description provided
                    </Text>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <CheckCircleOutlined
                      style={{
                        color: fileList.length > 0 ? "#52c41a" : "#d9d9d9",
                      }}
                    />
                    <Text
                      style={{
                        color: fileList.length > 0 ? "#000" : "#8c8c8c",
                      }}
                    >
                      Property images uploaded ({fileList.length})
                    </Text>
                  </div>
                </Space>
              </Card>
            </Space>
          </div>
        );

      default:
        return null;
    }
  };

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
              Update your property listing details
            </Text>
          </div>

          <div style={{ padding: "24px" }}>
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
                lotSize: 0,
                yearBuilt: new Date().getFullYear(),
                latitude: "0",
                longitude: "0",
                utilities: "owner",
                furnished: false,
                garage: false,
                basement: false,
                fireplace: false,
                pool: false,
              }}
            >
              {renderStepContent()}

              <Divider />
              <Row justify="space-between">
                <Col>
                  <Space>
                    {onCloseDrawer && (
                      <Button size="large" onClick={onCloseDrawer}>
                        Cancel
                      </Button>
                    )}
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
                      {loading ? "Updating..." : "Update Listing"}
                    </Button>
                  )}
                </Col>
              </Row>
            </Form>
          </div>

          <Card
            style={{
              backgroundColor: "rgba(201, 145, 51, 0.1)",
              border: "1px solid rgba(201, 145, 51, 0.3)",
              margin: "24px",
            }}
          >
            <Title level={5} style={{ color: "#1e498c", marginBottom: "12px" }}>
              Tips for updating your listing
            </Title>
            <Space direction="vertical" size="small">
              <Space align="start">
                <CheckCircleOutlined
                  style={{ color: "#c99133", marginTop: "2px" }}
                />
                <Text style={{ fontSize: "12px", color: "#2e261d" }}>
                  Existing images are protected and cannot be removed
                </Text>
              </Space>
              <Space align="start">
                <CheckCircleOutlined
                  style={{ color: "#c99133", marginTop: "2px" }}
                />
                <Text style={{ fontSize: "12px", color: "#2e261d" }}>
                  Add new high-quality photos to enhance your listing
                </Text>
              </Space>
              <Space align="start">
                <CheckCircleOutlined
                  style={{ color: "#c99133", marginTop: "2px" }}
                />
                <Text style={{ fontSize: "12px", color: "#2e261d" }}>
                  Update your description to reflect any changes
                </Text>
              </Space>
              <Space align="start">
                <CheckCircleOutlined
                  style={{ color: "#c99133", marginTop: "2px" }}
                />
                <Text style={{ fontSize: "12px", color: "#2e261d" }}>
                  Review all details before updating
                </Text>
              </Space>
            </Space>
          </Card>
        </Card>
      </div>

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
