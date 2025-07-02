// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import { Button, Card, Row, Col, Skeleton, List, Typography } from "antd";
// import {
//   FileTextOutlined,
//   BarChartOutlined,
//   HomeOutlined,
//   CheckCircleOutlined,
// } from "@ant-design/icons";
// import { apiRequest } from "../../lib/apiRequest";
// import Paragraph from "antd/es/typography/Paragraph";
// import useGetSellBanner from "../../shared/hooks/useGetSellBanner";
// import useGetSellerResources from "../../shared/hooks/useGetSellerResources";

// const { Title, Text } = Typography;

// const Sell = () => {
//   const { resources, isLoading } = useGetSellerResources();
//   const { sellBanner, sellTypes, loading } = useGetSellBanner();

//   useEffect(() => {
//     const fetchResources = async () => {
//       try {
//         setIsLoading(true);
//         const response = await apiRequest.get("/get-seller-resources");
//         if (response.data.success) {
//           let fetchedResources = response.data.data
//             .slice(0, 5)
//             .map((resource) => {
//               let descriptionItems = [];
//               try {
//                 if (
//                   typeof resource.description === "string" &&
//                   resource.description.trim().startsWith("[")
//                 ) {
//                   const parsed = JSON.parse(resource.description.trim());
//                   descriptionItems = Array.isArray(parsed)
//                     ? parsed
//                     : [resource.description || "No description"];
//                 } else if (typeof resource.description === "string") {
//                   descriptionItems = resource.description
//                     .split(",")
//                     .map((item) => item.trim().replace(/['"\[\]]/g, ""));
//                 } else {
//                   descriptionItems = [resource.description || "No description"];
//                 }
//               } catch (error) {
//                 console.error(
//                   `Error parsing description for ${resource.title}:`,
//                   error,
//                   resource.description
//                 );
//                 descriptionItems = resource.description
//                   ? resource.description
//                       .split(",")
//                       .map((item) => item.trim().replace(/['"\[\]]/g, ""))
//                   : ["No description"];
//               }
//               return { ...resource, descriptionItems };
//             });

//           const priorityResources = fetchedResources.filter((r) =>
//             ["Selling Guide", "Market Trends", "Home Improvement"].includes(
//               r.title
//             )
//           );
//           const endResources = fetchedResources.filter((r) =>
//             ["Professional Services", "Downloadable Resources"].includes(
//               r.title
//             )
//           );
//           const orderedResources = [...priorityResources, ...endResources];

//           const placeholders = Array(5 - orderedResources.length).fill({
//             id: `placeholder-${Math.random()}`,
//             title: "Resource Unavailable",
//             descriptionItems: ["No description available"],
//           });
//           setResources([...orderedResources, ...placeholders]);
//         } else {
//           setResources(
//             Array(5)
//               .fill()
//               .map((_, i) => ({
//                 id: `placeholder-${i}`,
//                 title: "Resource Unavailable",
//                 descriptionItems: ["No description available"],
//               }))
//           );
//         }
//       } catch (error) {
//         console.error("Error fetching seller resources:", error);
//         setResources(
//           Array(5)
//             .fill()
//             .map((_, i) => ({
//               id: `placeholder-${i}`,
//               title: "Resource Unavailable",
//               descriptionItems: ["No description available"],
//             }))
//         );
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     fetchResources();
//   }, []);

//   console.log(resources);

//   const getResourceLink = (index) => {
//     const links = ["/tips", "/insights", "/market-analysis"];
//     return index < 3 ? links[index] : null;
//   };

//   const getResourceIcon = (title) => {
//     switch (title) {
//       case "Selling Guide":
//         return <FileTextOutlined style={{ fontSize: 18, color: "#2C3E50" }} />;
//       case "Market Trends":
//         return <BarChartOutlined style={{ fontSize: 18, color: "#2C3E50" }} />;
//       case "Home Improvement":
//         return <HomeOutlined style={{ fontSize: 18, color: "#2C3E50" }} />;
//       case "Downloadable Resources":
//         return null;
//       case "Professional Services":
//         return null;
//       default:
//         return <FileTextOutlined style={{ fontSize: 18, color: "#2C3E50" }} />;
//     }
//   };

//   return (
//     <div className="min-h-screen  mx-auto  bg-white ">
//       {/* Hero Banner */}
//       {loading ? (
//         <div className="bg-gray-300 animate-pulse py-12 h-[500px] flex flex-col items-center justify-center">
//           <div className="mx-auto text-center">
//             <div className="h-8 w-3/4 mx-auto bg-gray-400 rounded mb-4"></div>
//             <div className="h-4 w-2/3 mx-auto bg-gray-400 rounded mb-4"></div>
//             <div className="h-10 w-40 mx-auto bg-gray-500 rounded"></div>
//           </div>
//         </div>
//       ) : (
//         <div
//           className="bg-cover bg-center py-12 text-gray-800 h-[500px] flex flex-col items-center justify-center"
//           style={{
//             backgroundImage: `url(${sellBanner?.image})`,
//             backgroundBlendMode: "overlay",
//             backgroundColor: "rgba(0, 0, 0, 0.3)",
//           }}
//         >
//           <div className="mx-auto max-w-[560px]  text-center">
//             <Title
//               level={1}
//               style={{
//                 fontSize: "2rem",
//                 fontWeight: "600",
//                 marginBottom: 12,
//                 color: "#FFFFFF",
//               }}
//             >
//               {sellBanner?.title}
//             </Title>
//             <Paragraph
//               style={{ fontSize: "1rem", marginBottom: 20, color: "#F5F5F5" }}
//             >
//               {sellBanner?.description}
//             </Paragraph>
//             {/* <Button
//         type="primary"
//         size="large"
//         style={{
//           backgroundColor: "#2C3E50",
//           borderColor: "#2C3E50",
//           padding: "8px 20px",
//           fontSize: "1rem",
//         }}
//       >
//         <Link to="/explore-options" style={{ color: "#FFFFFF" }}>
//           Get Started
//         </Link>
//       </Button> */}
//           </div>
//         </div>
//       )}

//       {/* List Your Home Section */}

//       {/* <div className="py-12">
//         {loading ? (
//           <div className="max-w-6xl mx-auto flex justify-center gap-6 animate-pulse">
//             {[1, 2].map((_, index) => (
//               <div key={index} className="w-1/2 bg-gray-200 rounded-lg p-4">
//                 <div className="h-40 bg-gray-300 rounded-t-lg"></div>
//                 <div className="h-6 bg-gray-300 rounded mt-3 w-3/4"></div>
//                 <div className="h-4 bg-gray-200 rounded mt-2 w-full"></div>
//                 <div className="space-y-2 mt-2">
//                   <div className="h-4 bg-gray-200 rounded w-5/6"></div>
//                   <div className="h-4 bg-gray-200 rounded w-3/4"></div>
//                   <div className="h-4 bg-gray-200 rounded w-4/6"></div>
//                 </div>
//                 <div className="h-10 bg-gray-300 rounded mt-4"></div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div className="max-w-6xl mx-auto  gap-6">
//             {sellTypes?.map((type, index) => {
//               const isSecondCard = index === 1;
//               return (
//                 <div
//                   key={type.id || index}
//                   className=" bg-[#003087] mb-10 text-white rounded-lg flex "
//                   // style={{ height: "160px" }}
//                 >
//                   {isSecondCard ? (
//                     <>
//                       <div className="flex-1">
//                         <img
//                           alt={type.title}
//                           src={
//                             type.image ||
//                             "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
//                           }
//                           className="h-full w-full object-cover rounded-l-lg"
//                         />
//                       </div>
//                       <div className="p-4 flex-1">
//                         <h3 className="text-lg font-bold mb-2">{type.title}</h3>
//                         <p className="text-sm text-[#D3D3D3] mb-2">
//                           {type.description}
//                         </p>
//                         <ul className="text-sm space-y-1 mb-2">
//                           {Array.isArray(type.items) && type.items.length > 0
//                             ? type.items.map((item, idx) => (
//                                 <li key={idx} className="flex items-center">
//                                   <span className="mr-2">✔</span>
//                                   <span>{item}</span>
//                                 </li>
//                               ))
//                             : ["Item 1", "Item 2"].map((item, idx) => (
//                                 <li key={idx} className="flex items-center">
//                                   <span className="mr-2">✔</span>
//                                   <span>{item}</span>
//                                 </li>
//                               ))}
//                         </ul>

//                         <Link
//                           to={index === 1 ? "/find-agent" : "/list-property"}
//                         >
//                           <Button
//                             type="primary"
//                             size="middle"
//                             block
//                             className="border-blue-500 mt-10"
//                             style={
//                               index === 1
//                                 ? {
//                                     backgroundColor: "transparent",
//                                     border: "1px solid #fff",
//                                     color: "#fff",
//                                   }
//                                 : undefined
//                             }
//                           >
//                             {index === 1 ? "Find Agent" : "List Your Property"}
//                           </Button>
//                         </Link>
//                       </div>
//                     </>
//                   ) : (
//                     <>
//                       <div className="p-4 flex-1">
//                         <h3 className="text-lg font-bold mb-2">{type.title}</h3>
//                         <p className="text-sm text-[#D3D3D3] mb-2">
//                           {type.description}
//                         </p>
//                         <ul className="text-sm space-y-1 mb-2">
//                           {Array.isArray(type.items) && type.items.length > 0
//                             ? type.items.map((item, idx) => (
//                                 <li key={idx} className="flex items-center">
//                                   <span className="mr-2">✔</span>
//                                   <span>{item}</span>
//                                 </li>
//                               ))
//                             : ["Item 1", "Item 2"].map((item, idx) => (
//                                 <li key={idx} className="flex items-center">
//                                   <span className="mr-2">✔</span>
//                                   <span>{item}</span>
//                                 </li>
//                               ))}
//                         </ul>
//                         <Link
//                           to={index === 1 ? "/find-agent" : "/list-property"}
//                         >
//                           <Button
//                             type="primary"
//                             size="middle"
//                             block
//                             className="border-blue-500 mt-10"
//                             style={
//                               index === 1
//                                 ? {
//                                     backgroundColor: "transparent",
//                                     border: "1px solid #2C3E50",
//                                     color: "#2C3E50",
//                                   }
//                                 : undefined
//                             }
//                           >
//                             {index === 1 ? "Find Agent" : "List Your Property"}
//                           </Button>
//                         </Link>
//                       </div>
//                       <div className="flex-1">
//                         <img
//                           alt={type.title}
//                           src={
//                             type.image ||
//                             "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
//                           }
//                           className="h-full w-full object-cover rounded-r-lg"
//                         />
//                       </div>
//                     </>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div> */}
//       <div className="py-12">
//         {loading ? (
//           <div className="max-w-6xl mx-auto  gap-6 animate-pulse">
//             {[1, 2].map((_, index) => (
//               <div
//                 key={index}
//                 className=" bg-gray-200 mb-10 rounded-lg flex overflow-hidden"
//                 style={{ height: "400px" }}
//               >
//                 {index === 1 ? (
//                   <>
//                     <div className="flex-1 bg-gray-300 rounded-l-lg"></div>
//                     <div className="p-4 flex-1 flex flex-col justify-between">
//                       <div>
//                         <div className="h-6 bg-gray-300 rounded mb-2 w-3/4"></div>
//                         <div className="h-4 bg-gray-200 rounded mb-2 w-full"></div>
//                         <div className="space-y-1 mt-1">
//                           <div className="h-4 bg-gray-200 rounded w-5/6"></div>
//                           <div className="h-4 bg-gray-200 rounded w-3/4"></div>
//                           <div className="h-4 bg-gray-200 rounded w-4/6"></div>
//                         </div>
//                       </div>
//                       <div className="h-10 bg-gray-300 rounded mt-2"></div>
//                     </div>
//                   </>
//                 ) : (
//                   <>
//                     <div className="p-4 flex-1 flex flex-col justify-between">
//                       <div>
//                         <div className="h-6 bg-gray-300 rounded mb-2 w-3/4"></div>
//                         <div className="h-4 bg-gray-200 rounded mb-2 w-full"></div>
//                         <div className="space-y-1 mt-1">
//                           <div className="h-4 bg-gray-200 rounded w-5/6"></div>
//                           <div className="h-4 bg-gray-200 rounded w-3/4"></div>
//                           <div className="h-4 bg-gray-200 rounded w-4/6"></div>
//                         </div>
//                       </div>
//                       <div className="h-10 bg-gray-300 rounded mt-2"></div>
//                     </div>
//                     <div className="flex-1 bg-gray-300 rounded-r-lg"></div>
//                   </>
//                 )}
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div className="max-w-6xl mx-auto gap-6">
//             {sellTypes?.map((type, index) => {
//               const isSecondCard = index === 1;
//               return (
//                 <div
//                   key={type.id || index}
//                   className="bg-[#003087] mb-10 text-white rounded-lg flex"
//                 >
//                   {isSecondCard ? (
//                     <>
//                       <div className="flex-1">
//                         <img
//                           alt={type.title}
//                           src={
//                             type.image ||
//                             "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
//                           }
//                           className="h-full w-full object-cover rounded-l-lg"
//                         />
//                       </div>
//                       <div className="p-4 flex-1">
//                         <h3 className="text-lg font-bold mb-2">{type.title}</h3>
//                         <p className="text-sm text-[#D3D3D3] mb-2">
//                           {type.description}
//                         </p>
//                         <ul className="text-sm space-y-1 mb-2">
//                           {Array.isArray(type.items) && type.items.length > 0
//                             ? type.items.map((item, idx) => (
//                                 <li key={idx} className="flex items-center">
//                                   <span className="mr-2">✔</span>
//                                   <span>{item}</span>
//                                 </li>
//                               ))
//                             : ["Item 1", "Item 2"].map((item, idx) => (
//                                 <li key={idx} className="flex items-center">
//                                   <span className="mr-2">✔</span>
//                                   <span>{item}</span>
//                                 </li>
//                               ))}
//                         </ul>
//                         <Link
//                           to={index === 1 ? "/find-agent" : "/list-property"}
//                         >
//                           <Button
//                             type="primary"
//                             size="middle"
//                             block
//                             className="border-blue-500 mt-10"
//                             style={
//                               index === 1
//                                 ? {
//                                     backgroundColor: "transparent",
//                                     border: "1px solid #fff",
//                                     color: "#fff",
//                                   }
//                                 : undefined
//                             }
//                           >
//                             {index === 1 ? "Find Agent" : "List Your Property"}
//                           </Button>
//                         </Link>
//                       </div>
//                     </>
//                   ) : (
//                     <>
//                       <div className="p-4 flex-1">
//                         <h3 className="text-lg font-bold mb-2">{type.title}</h3>
//                         <p className="text-sm text-[#D3D3D3] mb-2">
//                           {type.description}
//                         </p>
//                         <ul className="text-sm space-y-1 mb-2">
//                           {Array.isArray(type.items) && type.items.length > 0
//                             ? type.items.map((item, idx) => (
//                                 <li key={idx} className="flex items-center">
//                                   <span className="mr-2">✔</span>
//                                   <span>{item}</span>
//                                 </li>
//                               ))
//                             : ["Item 1", "Item 2"].map((item, idx) => (
//                                 <li key={idx} className="flex items-center">
//                                   <span className="mr-2">✔</span>
//                                   <span>{item}</span>
//                                 </li>
//                               ))}
//                         </ul>
//                         <Link
//                           to={index === 1 ? "/find-agent" : "/list-property"}
//                         >
//                           <Button
//                             type="primary"
//                             size="middle"
//                             block
//                             className="border-blue-500 mt-10"
//                             style={
//                               index === 1
//                                 ? {
//                                     backgroundColor: "transparent",
//                                     border: "1px solid #2C3E50",
//                                     color: "#2C3E50",
//                                   }
//                                 : undefined
//                             }
//                           >
//                             {index === 1 ? "Find Agent" : "List Your Property"}
//                           </Button>
//                         </Link>
//                       </div>
//                       <div className="flex-1">
//                         <img
//                           alt={type.title}
//                           src={
//                             type.image ||
//                             "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
//                           }
//                           className="h-full w-full object-cover rounded-r-lg"
//                         />
//                       </div>
//                     </>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>

//       {/* Seller Resources Section */}
//       <div className="py-12 ">
//         <Title
//           level={2}
//           style={{ textAlign: "center", color: "#2C3E50", marginBottom: 32 }}
//         >
//           Seller Resources
//         </Title>
//         {isLoading ? (
//           <Row
//             gutter={[16, 16]}
//             justify="center"
//             className="max-w-6xl !mx-auto"
//           >
//             {[...Array(3)].map((_, index) => (
//               <Col xs={24} md={8} key={index}>
//                 <Card
//                   style={{
//                     padding: 12,
//                     borderRadius: "6px",
//                     border: "1px solid #E0E0E0",
//                   }}
//                 >
//                   <Skeleton active paragraph={{ rows: 2 }} />
//                 </Card>
//               </Col>
//             ))}
//             {[...Array(2)].map((_, index) => (
//               <Col xs={24} md={12} key={index + 3}>
//                 <Card
//                   style={{
//                     padding: 12,
//                     borderRadius: "6px",
//                     border: "1px solid #E0E0E0",
//                   }}
//                 >
//                   <Skeleton active paragraph={{ rows: 3 }} />
//                 </Card>
//               </Col>
//             ))}
//           </Row>
//         ) : (
//           <>
//             <Row
//               gutter={[16, 16]}
//               justify="center"
//               className="max-w-6xl !mx-auto"
//             >
//               {resources.slice(0, 3).map((resource, index) => (
//                 <Col xs={24} md={8} key={resource.id}>
//                   <Card
//                     style={{
//                       padding: 16,
//                       borderRadius: "6px",
//                       border: "1px solid #E0E0E0",
//                       display: "flex",
//                       flexDirection: "column",
//                       justifyContent: "space-between",
//                       height: "100%", // make all cards same height
//                       width: "100%", // ensures full width of col
//                     }}
//                     cover={
//                       index === 0 ? (
//                         <img
//                           alt={resource.title}
//                           src={
//                             resource.image ||
//                             "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
//                           }
//                           style={{
//                             height: "160px",
//                             objectFit: "cover",
//                             borderRadius: "6px 6px 0 0",
//                           }}
//                         />
//                       ) : index === 1 ? (
//                         <img
//                           alt={resource.title}
//                           src={
//                             resource.image ||
//                             "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
//                           }
//                           style={{
//                             height: "160px",
//                             objectFit: "cover",
//                             borderRadius: "6px 6px 0 0",
//                           }}
//                         />
//                       ) : (
//                         <img
//                           alt={resource.title}
//                           src={
//                             resource.image ||
//                             "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
//                           }
//                           style={{
//                             height: "160px",
//                             objectFit: "cover",
//                             borderRadius: "6px 6px 0 0",
//                           }}
//                         />
//                       )
//                     }
//                   >
//                     <div
//                       style={{
//                         display: "flex",
//                         alignItems: "center",
//                         marginBottom: 8,
//                       }}
//                     >
//                       {getResourceIcon(resource.title)}
//                       <Title
//                         level={5}
//                         style={{ margin: "0 0 0 8px", color: "#2C3E50" }}
//                       >
//                         {resource.title}
//                       </Title>
//                     </div>
//                     <div className="flex  flex-col">
//                       <Text
//                         type="secondary"
//                         style={{
//                           fontSize: 13,
//                           color: "#7F8C8D",
//                           marginBottom: 8,
//                         }}
//                       >
//                         {resource.descriptionItems[0]}
//                       </Text>
//                       <Link
//                         to={getResourceLink(index)}
//                         style={{ color: "#005eff", fontSize: 13 }}
//                       >
//                         Learn more →
//                       </Link>
//                     </div>
//                   </Card>
//                 </Col>
//               ))}
//             </Row>

//             <Row
//               gutter={[16, 16]}
//               justify="center"
//               style={{ marginTop: 24 }}
//               className="max-w-6xl !mx-auto"
//             >
//               {resources.slice(3, 5).map((resource) => (
//                 // <Col xs={24} md={12} key={resource.id}>
//                 //   <Card
//                 //     style={{
//                 //       padding: 16,
//                 //       border: "1px solid #E0E0E0",
//                 //       borderRadius: "6px",
//                 //       backgroundColor: "#FFFFFF",
//                 //     }}
//                 //   >
//                 //     <div
//                 //       style={{
//                 //         display: "flex",
//                 //         alignItems: "center",
//                 //         marginBottom: 12,
//                 //       }}
//                 //     >
//                 //       {getResourceIcon(resource.title)}
//                 //       <Title
//                 //         level={5}
//                 //         style={{ margin: "0 0 0 8px", color: "#2C3E50" }}
//                 //       >
//                 //         {resource.title}
//                 //       </Title>
//                 //     </div>
//                 //     <List
//                 //       dataSource={resource.descriptionItems}
//                 //       renderItem={(item) => (
//                 //         <List.Item style={{ padding: "6px 0" }}>
//                 //           <CheckCircleOutlined
//                 //             style={{
//                 //               color: "#2C3E50",
//                 //               marginRight: 8,
//                 //               fontSize: 14,
//                 //             }}
//                 //           />
//                 //           <Text style={{ fontSize: 13, color: "#333333" }}>
//                 //             {item.trim()}
//                 //           </Text>
//                 //         </List.Item>
//                 //       )}
//                 //     />
//                 //   </Card>
//                 // </Col>
//                 <div className="w-full md:w-1/2 p-4 transform transition-all duration-300 hover:scale-105">
//                   <div
//                     className="bg-gradient-to-br from-[#2E7D32] to-[#66BB6A] rounded-xl p-6 shadow-lg relative overflow-hidden"
//                     style={{ minHeight: "220px" }}
//                   >
//                     <div className="absolute top-0 left-0 w-24 h-24 bg-white/10 backdrop-blur-md rounded-full -translate-x-1/2 -translate-y-1/2"></div>
//                     <div className="flex items-center mb-5 relative z-10">
//                       <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mr-3">
//                         <div className="w-6 h-6 bg-white rounded-full"></div>
//                       </div>
//                       <h3 className="text-xl font-bold text-white drop-shadow-md">
//                         {resource.title}
//                       </h3>
//                     </div>
//                     <ul className="space-y-4 relative z-10">
//                       {resource.descriptionItems?.map((item, idx) => (
//                         <li key={idx} className="flex items-start group">
//                           <span className="text-white mr-4 mt-1 transition-all duration-300 group-hover:text-[#FF69B4] transform group-hover:scale-110">
//                             ✔
//                           </span>
//                           <p className="text-base text-white/90 font-light leading-relaxed">
//                             {item.trim()}
//                           </p>
//                         </li>
//                       )) || (
//                         <>
//                           <li className="flex items-start group">
//                             <span className="text-white mr-4 mt-1 transition-all duration-300 group-hover:text-[#FF69B4] transform group-hover:scale-110">
//                               ✔
//                             </span>
//                             <p className="text-base text-white/90 font-light leading-relaxed">
//                               Item 1
//                             </p>
//                           </li>
//                           <li className="flex items-start group">
//                             <span className="text-white mr-4 mt-1 transition-all duration-300 group-hover:text-[#FF69B4] transform group-hover:scale-110">
//                               ✔
//                             </span>
//                             <p className="text-base text-white/90 font-light leading-relaxed">
//                               Item 2
//                             </p>
//                           </li>
//                         </>
//                       )}
//                     </ul>
//                   </div>
//                 </div>
//               ))}
//             </Row>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Sell;
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../../lib/apiRequest";
import useGetSellBanner from "../../shared/hooks/useGetSellBanner";
import useGetSellerResources from "../../shared/hooks/useGetSellerResources";

const Sell = () => {
  const { resources, isLoading } = useGetSellerResources();
  const { sellBanner, sellTypes, loading } = useGetSellBanner();

  useEffect(() => {
    const fetchResources = async () => {
      try {
        setIsLoading(true);
        const response = await apiRequest.get("/get-seller-resources");
        if (response.data.success) {
          let fetchedResources = response.data.data
            .slice(0, 5)
            .map((resource) => {
              let descriptionItems = [];
              try {
                if (
                  typeof resource.description === "string" &&
                  resource.description.trim().startsWith("[")
                ) {
                  const parsed = JSON.parse(resource.description.trim());
                  descriptionItems = Array.isArray(parsed)
                    ? parsed
                    : [resource.description || "No description"];
                } else if (typeof resource.description === "string") {
                  descriptionItems = resource.description
                    .split(",")
                    .map((item) => item.trim().replace(/['"\[\]]/g, ""));
                } else {
                  descriptionItems = [resource.description || "No description"];
                }
              } catch (error) {
                console.error(
                  `Error parsing description for ${resource.title}:`,
                  error,
                  resource.description
                );
                descriptionItems = resource.description
                  ? resource.description
                      .split(",")
                      .map((item) => item.trim().replace(/['"\[\]]/g, ""))
                  : ["No description"];
              }
              return { ...resource, descriptionItems };
            });

          const priorityResources = fetchedResources.filter((r) =>
            ["Selling Guide", "Market Trends", "Home Improvement"].includes(
              r.title
            )
          );
          const endResources = fetchedResources.filter((r) =>
            ["Professional Services", "Downloadable Resources"].includes(
              r.title
            )
          );
          const orderedResources = [...priorityResources, ...endResources];

          const placeholders = Array(5 - orderedResources.length).fill({
            id: `placeholder-${Math.random()}`,
            title: "Resource Unavailable",
            descriptionItems: ["No description available"],
          });
          setResources([...orderedResources, ...placeholders]);
        } else {
          setResources(
            Array(5)
              .fill()
              .map((_, i) => ({
                id: `placeholder-${i}`,
                title: "Resource Unavailable",
                descriptionItems: ["No description available"],
              }))
          );
        }
      } catch (error) {
        console.error("Error fetching seller resources:", error);
        setResources(
          Array(5)
            .fill()
            .map((_, i) => ({
              id: `placeholder-${i}`,
              title: "Resource Unavailable",
              descriptionItems: ["No description available"],
            }))
        );
      } finally {
        setIsLoading(false);
      }
    };
    fetchResources();
  }, []);

  console.log(resources);

  const getResourceLink = (index) => {
    const links = ["/tips", "/insights", "/market-analysis"];
    return index < 3 ? links[index] : null;
  };

  const getResourceIcon = (title) => {
    switch (title) {
      case "Selling Guide":
        return (
          <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
            <span className="text-[#2C3E50] text-sm">📄</span>
          </div>
        );
      case "Market Trends":
        return (
          <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
            <span className="text-[#2C3E50] text-sm">📈</span>
          </div>
        );
      case "Home Improvement":
        return (
          <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
            <span className="text-[#2C3E50] text-sm">🏠</span>
          </div>
        );
      case "Downloadable Resources":
        return null;
      case "Professional Services":
        return null;
      default:
        return (
          <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
            <span className="text-[#2C3E50] text-sm">📄</span>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen mx-auto bg-white">
      {/* Hero Banner */}
      {loading ? (
        <div className="bg-gray-300 animate-pulse py-12 h-[500px] flex flex-col items-center justify-center">
          <div className="mx-auto text-center">
            <div className="h-10 w-3/4 mx-auto bg-gray-400 rounded mb-4"></div>
            <div className="h-6 w-2/3 mx-auto bg-gray-400 rounded mb-4"></div>
            <div className="h-12 w-48 mx-auto bg-gray-500 rounded"></div>
          </div>
        </div>
      ) : (
        <div
          className="bg-cover bg-center py-12 text-gray-800 h-[500px] flex flex-col items-center justify-center"
          style={{
            backgroundImage: `url(${sellBanner?.image})`,
            backgroundBlendMode: "overlay",
            backgroundColor: "rgba(0, 0, 0, 0.3)",
          }}
        >
          <div className="mx-auto max-w-[560px] text-center">
            <h1
              className="text-4xl font-bold mb-4"
              style={{
                color: "#FFFFFF",
                textShadow: "0 2px 4px rgba(0, 0, 0, 0.3)",
              }}
            >
              {sellBanner?.title}
            </h1>
            <p
              className="text-lg mb-6"
              style={{
                color: "#F5F5F5",
                textShadow: "0 1px 3px rgba(0, 0, 0, 0.3)",
              }}
            >
              {sellBanner?.description}
            </p>
            {/* <a
              href="/explore-options"
              className="inline-block py-3 px-6 bg-[#2C3E50] text-white rounded-full hover:bg-[#1A252F] transition duration-300"
            >
              Get Started
            </a> */}
          </div>
        </div>
      )}

      {/* List Your Home Section */}
      <div className="py-12">
        {loading ? (
          <div className="max-w-6xl mx-auto gap-6 animate-pulse">
            {[1, 2].map((_, index) => (
              <div
                key={index}
                className="bg-gray-200 mb-10 rounded-lg flex overflow-hidden"
                style={{ height: "400px" }}
              >
                {index === 1 ? (
                  <>
                    <div className="flex-1 bg-gray-300 rounded-l-lg"></div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="h-6 bg-gray-300 rounded mb-2 w-3/4"></div>
                        <div className="h-4 bg-gray-200 rounded mb-2 w-full"></div>
                        <div className="space-y-1 mt-1">
                          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                          <div className="h-4 bg-gray-200 rounded w-4/6"></div>
                        </div>
                      </div>
                      <div className="h-10 bg-gray-300 rounded mt-2"></div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="h-6 bg-gray-300 rounded mb-2 w-3/4"></div>
                        <div className="h-4 bg-gray-200 rounded mb-2 w-full"></div>
                        <div className="space-y-1 mt-1">
                          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                          <div className="h-4 bg-gray-200 rounded w-4/6"></div>
                        </div>
                      </div>
                      <div className="h-10 bg-gray-300 rounded mt-2"></div>
                    </div>
                    <div className="flex-1 bg-gray-300 rounded-r-lg"></div>
                  </>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="max-w-6xl mx-auto gap-6">
            {sellTypes?.map((type, index) => {
              const isSecondCard = index === 1;
              return (
                <div
                  key={type.id || index}
                  className="bg-white mb-10 text-[#2C3E50] rounded-lg flex border border-[#E0E0E0] transform transition duration-300 hover:shadow-md"
                  style={{ height: "400px" }}
                >
                  {isSecondCard ? (
                    <>
                      <div className="flex-1">
                        <img
                          alt={type.title}
                          src={
                            type.image ||
                            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                          }
                          className="h-full w-full object-cover rounded-l-lg"
                        />
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-2xl font-bold mb-3">
                            {type.title}
                          </h3>
                          <p className="text-base text-[#7F8C8D] mb-3">
                            {type.description}
                          </p>
                          <ul className="text-base space-y-2 mb-4">
                            {Array.isArray(type.items) && type.items.length > 0
                              ? type.items.map((item, idx) => (
                                  <li key={idx} className="flex items-center">
                                    <span className="mr-3 text-[#2C3E50]">
                                      ✔
                                    </span>
                                    <span>{item}</span>
                                  </li>
                                ))
                              : ["Item 1", "Item 2"].map((item, idx) => (
                                  <li key={idx} className="flex items-center">
                                    <span className="mr-3 text-[#2C3E50]">
                                      ✔
                                    </span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                          </ul>
                        </div>
                        <Link
                          to={index === 1 ? "/find-agent" : "/list-property"}
                          className="w-full"
                        >
                          <button
                            className="w-full py-3 rounded-full text-lg font-semibold transition duration-300"
                            style={
                              index === 1
                                ? {
                                    backgroundColor: "transparent",
                                    border: "2px solid #2C3E50",
                                    color: "#2C3E50",
                                    hover: {
                                      backgroundColor: "#2C3E50",
                                      color: "#fff",
                                    },
                                  }
                                : {
                                    backgroundColor: "#2C3E50",
                                    border: "none",
                                    color: "#fff",
                                    hover: { backgroundColor: "#1A252F" },
                                  }
                            }
                            onMouseEnter={(e) =>
                              (e.target.style.backgroundColor =
                                index === 1 ? "#2C3E50" : "#1A252F") &&
                              (e.target.style.color =
                                index === 1 ? "#fff" : "#fff")
                            }
                            onMouseLeave={(e) =>
                              (e.target.style.backgroundColor =
                                index === 1 ? "transparent" : "#2C3E50") &&
                              (e.target.style.color =
                                index === 1 ? "#2C3E50" : "#fff")
                            }
                          >
                            {index === 1 ? "Find Agent" : "List Your Property"}
                          </button>
                        </Link>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-2xl font-bold mb-3">
                            {type.title}
                          </h3>
                          <p className="text-base text-[#7F8C8D] mb-3">
                            {type.description}
                          </p>
                          <ul className="text-base space-y-2 mb-4">
                            {Array.isArray(type.items) && type.items.length > 0
                              ? type.items.map((item, idx) => (
                                  <li key={idx} className="flex items-center">
                                    <span className="mr-3 text-[#2C3E50]">
                                      ✔
                                    </span>
                                    <span>{item}</span>
                                  </li>
                                ))
                              : ["Item 1", "Item 2"].map((item, idx) => (
                                  <li key={idx} className="flex items-center">
                                    <span className="mr-3 text-[#2C3E50]">
                                      ✔
                                    </span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                          </ul>
                        </div>
                        <Link
                          to={index === 1 ? "/find-agent" : "/list-property"}
                          className="w-full"
                        >
                          <button
                            className="w-full py-3 rounded-full text-lg font-semibold transition duration-300"
                            style={
                              index === 1
                                ? {
                                    backgroundColor: "transparent",
                                    border: "2px solid #2C3E50",
                                    color: "#2C3E50",
                                    hover: {
                                      backgroundColor: "#2C3E50",
                                      color: "#fff",
                                    },
                                  }
                                : {
                                    backgroundColor: "#2C3E50",
                                    border: "none",
                                    color: "#fff",
                                    hover: { backgroundColor: "#1A252F" },
                                  }
                            }
                            onMouseEnter={(e) =>
                              (e.target.style.backgroundColor =
                                index === 1 ? "#2C3E50" : "#1A252F") &&
                              (e.target.style.color =
                                index === 1 ? "#fff" : "#fff")
                            }
                            onMouseLeave={(e) =>
                              (e.target.style.backgroundColor =
                                index === 1 ? "transparent" : "#2C3E50") &&
                              (e.target.style.color =
                                index === 1 ? "#2C3E50" : "#fff")
                            }
                          >
                            {index === 1 ? "Find Agent" : "List Your Property"}
                          </button>
                        </Link>
                      </div>
                      <div className="flex-1">
                        <img
                          alt={type.title}
                          src={
                            type.image ||
                            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                          }
                          className="h-full w-full object-cover rounded-r-lg"
                        />
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Seller Resources Section */}

      <div className="py-12">
        <h2
          className="text-3xl font-bold text-[#2C3E50] text-center mb-8"
          style={{ textShadow: "0 2px 4px rgba(0, 0, 0, 0.1)" }}
        >
          Seller Resources
        </h2>
        {isLoading ? (
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, index) => (
              <div
                key={index}
                className="bg-gray-200 animate-pulse rounded-lg p-4"
                style={{ minHeight: "400px" }}
              >
                <div className="h-6 bg-gray-300 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="space-y-1">
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
              {resources.slice(0, 3).map((resource, index) => (
                <div
                  key={resource.id}
                  className="bg-white rounded-lg p-4 shadow-md transform transition duration-300 hover:shadow-lg"
                  // style={{ minHeight: "400px" }}
                >
                  <div className="flex items-center mb-4">
                    {getResourceIcon(resource.title)}
                    <h3 className="text-xl font-semibold text-[#2C3E50] ml-2">
                      {resource.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    {resource.descriptionItems[0]}
                  </p>
                  {getResourceLink(index) && (
                    <a
                      href={getResourceLink(index)}
                      className="text-[#2E7D32] font-medium hover:underline"
                    >
                      Learn more →
                    </a>
                  )}
                </div>
              ))}
            </div>
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              {resources.slice(3, 5).map((resource) => (
                <div
                  key={resource.id}
                  className="bg-gradient-to-br from-[#71b2fd] to-[#537af8] rounded-xl p-6 shadow-lg relative overflow-hidden transform transition duration-300 "
                  // style={{ minHeight: "400px" }}
                >
                  <div className="absolute top-0 left-0 w-24 h-24 bg-white/10 backdrop-blur-md rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                  <div className="flex items-center mb-5 relative z-10">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mr-3">
                      <div className="w-6 h-6 bg-white rounded-full"></div>
                    </div>
                    <h3 className="text-xl font-bold text-white drop-shadow-md">
                      {resource.title}
                    </h3>
                  </div>
                  <ul className="space-y-4 relative z-10">
                    {resource.descriptionItems?.map((item, idx) => (
                      <li key={idx} className="flex items-start group">
                        <span className="text-white mr-4 mt-1 transition-all duration-300 group-hover:text-[#FF69B4] transform group-hover:scale-110">
                          ✔
                        </span>
                        <p className="text-base text-white/90 font-light leading-relaxed">
                          {item.trim()}
                        </p>
                      </li>
                    )) || (
                      <>
                        <li className="flex items-start group">
                          <span className="text-white mr-4 mt-1 transition-all duration-300 group-hover:text-[#FF69B4] transform group-hover:scale-110">
                            ✔
                          </span>
                          <p className="text-base text-white/90 font-light leading-relaxed">
                            Item 1
                          </p>
                        </li>
                        <li className="flex items-start group">
                          <span className="text-white mr-4 mt-1 transition-all duration-300 group-hover:text-[#FF69B4] transform group-hover:scale-110">
                            ✔
                          </span>
                          <p className="text-base text-white/90 font-light leading-relaxed">
                            Item 2
                          </p>
                        </li>
                      </>
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Sell;
