// // import React, { useContext } from "react";
// // import { Button, Card, Col, Row, Tooltip, Typography, message } from "antd";
// // import { Info } from "lucide-react";
// // import { useNavigate } from "react-router-dom";
// // import { AuthContext } from "../../context/AuthContext";
// // import useGetRolePack from "../../shared/hooks/useGetRolePack";
// // import useSiteConfiguration from "../../shared/hooks/useSiteConfiguration";
// // import AksumBaseAudience from "./AksumBaseAudience";

// // const { Title, Text, Paragraph } = Typography;

// // // Loading Card Component
// // const LoadingCard = () => (
// //   <div className="w-full h-[360px] p-4 rounded-xl shadow animate-pulse bg-white flex flex-col justify-between">
// //     <div className="space-y-3">
// //       <div className="h-6 bg-gray-200 rounded w-3/4" />
// //       <div className="h-4 bg-gray-200 rounded w-1/3" />
// //       <div className="h-1 bg-gray-100 w-full rounded my-2" />
// //       <div className="h-8 bg-gray-200 rounded w-1/2" />
// //       <ul className="space-y-2 mt-3">
// //         {[...Array(3)].map((_, idx) => (
// //           <li key={idx} className="h-4 bg-gray-100 rounded w-5/6" />
// //         ))}
// //       </ul>
// //     </div>
// //     <div className="h-10 bg-gray-300 rounded-lg w-full mt-4" />
// //   </div>
// // );

// // const Advertise = () => {
// //   const navigate = useNavigate();
// //   const { currentUser } = useContext(AuthContext);
// //   const { packages, isLoading, error } = useGetRolePack();
// //   const { config } = useSiteConfiguration();

// //   const renderPackageCard = (pkg, isAd = false, isActive = false) => {
// //     // Optional: assign different images based on package name or type
// //     const imageUrl = isAd
// //       ? pkg?.image
// //       : "https://img.freepik.com/free-vector/subscription-concept-illustration_114360-4941.jpg";

// //     return (
// //       <Card
// //         key={pkg.id}
// //         hoverable={!isActive}
// //         bordered={false}
// //         style={{
// //           height: "100%",
// //           display: "flex",
// //           flexDirection: "column",
// //           justifyContent: "space-between",
// //           borderRadius: 12,
// //           overflow: "hidden",
// //           boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
// //           transition: isActive
// //             ? "none"
// //             : "transform 0.2s ease, box-shadow 0.2s ease",
// //         }}
// //         className={`${
// //           isActive ? "" : "hover:-translate-y-1 hover:shadow-lg"
// //         } package-card`}
// //       >
// //         {/* Card Image */}
// //         <div style={{ height: 160, overflow: "hidden" }}>
// //           <img
// //             src={pkg.image || imageUrl}
// //             alt="Package"
// //             style={{
// //               width: "100%",
// //               height: "100%",
// //               objectFit: "cover",
// //               objectPosition: "center",
// //             }}
// //           />
// //         </div>

// //         {/* Card Content */}
// //         <div style={{ padding: "16px", flexGrow: 1, position: "relative" }}>
// //           <div
// //             style={{
// //               display: "flex",
// //               justifyContent: "space-between",
// //               alignItems: "center",
// //               marginBottom: 8,
// //             }}
// //           >
// //             <Title level={4} style={{ margin: 0, fontWeight: 700 }}>
// //               {pkg.name}
// //             </Title>
// //             <Tooltip
// //               title={isAd ? "Advertisement Package" : "Subscription Package"}
// //             >
// //               <Info size={16} style={{ color: "#8c8c8c" }} />
// //             </Tooltip>
// //           </div>
// //         </div>

// //         {/* Button & Tag */}
// //         <div style={{ padding: "0 16px 16px 16px" }}>
// //           <Button
// //             type="primary"
// //             block
// //             onClick={() => {
// //               if (!currentUser.email) {
// //                 return message.error("Please log in to proceed.");
// //               }
// //               if (
// //                 currentUser.role === "admin" ||
// //                 currentUser.role === "super_admin"
// //               ) {
// //                 return navigate("/admin/subscription_packages");
// //               }
// //               if (currentUser) navigate("/settings?active_tab=packages");
// //             }}
// //             size="large"
// //             loading={isLoading}
// //             style={{
// //               borderRadius: 6,
// //               padding: "6px 12px",
// //               fontWeight: 500,
// //               fontSize: 15,
// //               height: 40,
// //               background: isLoading ? "#d9d9d9" : "#1677ff",
// //               border: "none",
// //             }}
// //             className="hover:scale-[1.02] hover:shadow-sm"
// //           >
// //             {isLoading ? "Loading..." : "Get Started"}
// //           </Button>
// //         </div>
// //       </Card>
// //     );
// //   };

// //   if (error) {
// //     return (
// //       <div className="sm:p-8 p-4 max-w-[1400px] mx-auto bg-gray-50">
// //         <Title level={2} style={{ color: "#ff4d4f", textAlign: "center" }}>
// //           Error Loading Packages
// //         </Title>
// //         <Paragraph style={{ textAlign: "center", color: "#595959" }}>
// //           Unable to load packages: {error.message}. Please try again later.
// //         </Paragraph>
// //       </div>
// //     );
// //   }

// //   return (
// //     <>
// //       <div
// //         style={{
// //           backgroundImage: `url("https://t4.ftcdn.net/jpg/07/53/01/35/360_F_753013593_me7SSKfJ8AolYxgJrNUZGy4A1RZfXaoN.jpg")`,
// //           backgroundBlendMode: "overlay",
// //           backgroundColor: "rgba(0, 0, 0, 0.3)",
// //           textAlign: "center",
// //           marginBottom: 48,
// //           padding: "32px 16px",
// //         }}
// //       >
// //         <Title
// //           level={2}
// //           style={{ fontWeight: 800, marginBottom: 16, color: "white" }}
// //         >
// //           Grow Your Business with {config?.name}
// //         </Title>
// //         <Paragraph
// //           style={{
// //             fontSize: 17,
// //             color: "white",
// //             maxWidth: 800,
// //             margin: "0 auto 16px",
// //             lineHeight: 1.6,
// //           }}
// //         >
// //           Connect with millions of buyers, sellers, and renters on the largest
// //           real estate network on the web. Choose a plan that suits your needs
// //           and start growing today.
// //         </Paragraph>
// //         <Text strong style={{ fontSize: 16, color: "white" }}>
// //           Select a package to get started
// //         </Text>
// //       </div>

// //       <div className="sm:p-8 p-4 max-w-[1400px] mx-auto ">
// //         <Row gutter={[16, 16]}>
// //           {/* Subscription Packages */}
// //           <Col xs={24} style={{ marginTop: 48 }}>
// //             <Title level={3} style={{ marginBottom: 20, fontWeight: 700 }}>
// //               Subscription Packages
// //             </Title>
// //             <Row gutter={[24, 24]}>
// //               {isLoading
// //                 ? Array.from({ length: 3 }).map((_, i) => (
// //                     <Col xs={24} sm={12} lg={8} key={i}>
// //                       <LoadingCard />
// //                     </Col>
// //                   ))
// //                 : packages.map((pkg) => (
// //                     <Col xs={24} sm={12} lg={8} key={pkg.id}>
// //                       {renderPackageCard(pkg)}
// //                     </Col>
// //                   ))}
// //             </Row>
// //           </Col>

// //           {/* Advertisement Packages */}
// //           {/* <Col xs={24} style={{ marginTop: 48 }}>
// //             <Title level={3} style={{ marginBottom: 20, fontWeight: 700 }}>
// //               Advertisement Packages
// //             </Title>
// //             <Row gutter={[24, 24]}>
// //               {adPackages.map((pkg) => (
// //                 <Col xs={24} sm={12} lg={8} key={pkg.id}>
// //                   {renderPackageCard(pkg, true)}
// //                 </Col>
// //               ))}
// //             </Row>
// //           </Col> */}

// //           <AksumBaseAudience />
// //         </Row>
// //       </div>
// //     </>
// //   );
// // };

// // export default Advertise;
// import React, { useContext } from "react";
// import { Button, Card, Col, Row, Tooltip, Typography, message } from "antd";
// import { Info } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import { AuthContext } from "../../context/AuthContext";
// import useGetRolePack from "../../shared/hooks/useGetRolePack";
// import useSiteConfiguration from "../../shared/hooks/useSiteConfiguration";
// import AksumBaseAudience from "./AksumBaseAudience";

// const { Title, Text, Paragraph } = Typography;

// // Loading Card Component
// const LoadingCard = () => (
//   <div className="w-full h-[360px] p-4 rounded-xl shadow animate-pulse bg-white flex flex-col justify-between">
//     <div className="space-y-3">
//       <div className="h-6 bg-gray-200 rounded w-3/4" />
//       <div className="h-4 bg-gray-200 rounded w-1/3" />
//       <div className="h-1 bg-gray-100 w-full rounded my-2" />
//       <div className="h-8 bg-gray-200 rounded w-1/2" />
//       <ul className="space-y-2 mt-3">
//         {[...Array(3)].map((_, idx) => (
//           <li key={idx} className="h-4 bg-gray-100 rounded w-5/6" />
//         ))}
//       </ul>
//     </div>
//     <div className="h-10 bg-gray-300 rounded-lg w-full mt-4" />
//   </div>
// );

// const Advertise = () => {
//   const navigate = useNavigate();
//   const { currentUser } = useContext(AuthContext);
//   const { packages, isLoading, error } = useGetRolePack();
//   const { config } = useSiteConfiguration();

//   const renderPackageCard = (pkg, isAd = false, isActive = false) => {
//     const imageUrl = isAd
//       ? pkg?.image
//       : "https://img.freepik.com/free-vector/subscription-concept-illustration_114360-4941.jpg";

//     return (
//       <Card
//         key={pkg.id}
//         hoverable={!isActive}
//         bordered={false}
//         style={{
//           height: "100%",
//           display: "flex",
//           flexDirection: "column",
//           justifyContent: "space-between",
//           borderRadius: 16,
//           overflow: "hidden",
//           boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
//           transition: isActive
//             ? "none"
//             : "transform 0.3s ease, box-shadow 0.3s ease",
//           background: "linear-gradient(145deg, #ffffff, #f8fafc)",
//         }}
//         className={`${
//           isActive ? "" : "hover:-translate-y-2 hover:shadow-xl"
//         } package-card`}
//       >
//         {/* Card Image */}
//         <div style={{ height: 180, overflow: "hidden", position: "relative" }}>
//           <img
//             src={pkg.image || imageUrl}
//             alt="Package"
//             style={{
//               width: "100%",
//               height: "100%",
//               objectFit: "cover",
//               objectPosition: "center",
//               transition: "transform 0.3s ease",
//             }}
//             className="hover:scale-105"
//           />
//           {isAd && (
//             <div
//               style={{
//                 position: "absolute",
//                 top: 12,
//                 right: 12,
//                 background: "#ff4d4f",
//                 color: "white",
//                 padding: "4px 8px",
//                 borderRadius: 6,
//                 fontSize: 12,
//                 fontWeight: 500,
//               }}
//             >
//               Ad Package
//             </div>
//           )}
//         </div>

//         {/* Card Content */}
//         <div style={{ padding: "20px", flexGrow: 1, position: "relative" }}>
//           <div
//             style={{
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center",
//               marginBottom: 12,
//             }}
//           >
//             <Title
//               level={4}
//               style={{ margin: 0, fontWeight: 700, color: "#1f2937" }}
//             >
//               {pkg.name}
//             </Title>
//             <Tooltip
//               title={isAd ? "Advertisement Package" : "Subscription Package"}
//             >
//               <Info size={18} style={{ color: "#6b7280" }} />
//             </Tooltip>
//           </div>
//           <Text style={{ color: "#4b5563", fontSize: 14 }}>
//             Starting at ${pkg.price || 30} for 30 days
//           </Text>
//         </div>

//         {/* Button */}
//         <div style={{ padding: "0 20px 20px 20px" }}>
//           <Button
//             type="primary"
//             block
//             onClick={() => {
//               if (!currentUser.email) {
//                 return message.error("Please log in to proceed.");
//               }
//               if (
//                 currentUser.role === "admin" ||
//                 currentUser.role === "super_admin"
//               ) {
//                 return navigate("/admin/subscription_packages");
//               }
//               navigate(`/package-details/${pkg.id}`, { state: { pkg } });
//             }}
//             size="large"
//             loading={isLoading}
//             style={{
//               borderRadius: 8,
//               padding: "8px 16px",
//               fontWeight: 600,
//               fontSize: 16,
//               height: 44,
//               background: isLoading
//                 ? "#d9d9d9"
//                 : "linear-gradient(90deg, #3b82f6, #60a5fa)",
//               border: "none",
//               color: "white",
//               transition: "all 0.3s ease",
//             }}
//             className="hover:scale-[1.03] hover:shadow-md"
//           >
//             {isLoading ? "Loading..." : "View Details"}
//           </Button>
//         </div>
//       </Card>
//     );
//   };

//   if (error) {
//     return (
//       <div className="sm:p-8 p-4 max-w-[1400px] mx-auto bg-gray-50">
//         <Title level={2} style={{ color: "#ff4d4f", textAlign: "center" }}>
//           Error Loading Packages
//         </Title>
//         <Paragraph style={{ textAlign: "center", color: "#595959" }}>
//           Unable to load packages: {error.message}. Please try again later.
//         </Paragraph>
//       </div>
//     );
//   }

//   return (
//     <>
//       <div
//         style={{
//           backgroundImage: `url("https://t4.ftcdn.net/jpg/07/53/01/35/360_F_753013593_me7SSKfJ8AolYxgJrNUZGy4A1RZfXaoN.jpg")`,
//           backgroundBlendMode: "overlay",
//           backgroundColor: "rgba(0, 0, 0, 0.3)",
//           textAlign: "center",
//           marginBottom: 48,
//           padding: "32px 16px",
//         }}
//       >
//         <Title
//           level={2}
//           style={{ fontWeight: 800, marginBottom: 16, color: "white" }}
//         >
//           Grow Your Business with {config?.name}
//         </Title>
//         <Paragraph
//           style={{
//             fontSize: 17,
//             color: "white",
//             maxWidth: 800,
//             margin: "0 auto 16px",
//             lineHeight: 1.6,
//           }}
//         >
//           Connect with millions of buyers, sellers, and renters on the largest
//           real estate network on the web. Choose a plan that suits your needs
//           and start growing today.
//         </Paragraph>
//         <Text strong style={{ fontSize: 16, color: "white" }}>
//           Select a package to get started
//         </Text>
//       </div>

//       <div className="sm:p-8 p-4 max-w-[1400px] mx-auto">
//         <Row gutter={[16, 16]}>
//           <Col xs={24} style={{ marginTop: 48 }}>
//             <Title level={3} style={{ marginBottom: 20, fontWeight: 700 }}>
//               Subscription Packages
//             </Title>
//             <Row gutter={[24, 24]}>
//               {isLoading
//                 ? Array.from({ length: 3 }).map((_, i) => (
//                     <Col xs={24} sm={12} lg={8} key={i}>
//                       <LoadingCard />
//                     </Col>
//                   ))
//                 : packages.map((pkg) => (
//                     <Col xs={24} sm={12} lg={8} key={pkg.id}>
//                       {renderPackageCard(pkg)}
//                     </Col>
//                   ))}
//             </Row>
//           </Col>
//           <AksumBaseAudience />
//         </Row>
//       </div>
//     </>
//   );
// };

// export default Advertise;
import React, { useContext } from "react";
import { Button, Card, Col, Row, Tooltip, Typography, message } from "antd";
import { Info } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import useGetRolePack from "../../shared/hooks/useGetRolePack";
import useSiteConfiguration from "../../shared/hooks/useSiteConfiguration";
import AksumBaseAudience from "./AksumBaseAudience";

const { Title, Text, Paragraph } = Typography;

// Loading Card Component
const LoadingCard = () => (
  <div className="w-full h-[360px] p-4 rounded-xl shadow animate-pulse bg-white flex flex-col justify-between">
    <div className="space-y-3">
      <div className="h-6 bg-gray-200 rounded w-3/4" />
      <div className="h-4 bg-gray-200 rounded w-1/3" />
      <div className="h-1 bg-gray-100 w-full rounded my-2" />
      <div className="h-8 bg-gray-200 rounded w-1/2" />
      <ul className="space-y-2 mt-3">
        {[...Array(3)].map((_, idx) => (
          <li key={idx} className="h-4 bg-gray-100 rounded w-5/6" />
        ))}
      </ul>
    </div>
    <div className="h-10 bg-gray-300 rounded-lg w-full mt-4" />
  </div>
);

const Advertise = () => {
  const navigate = useNavigate();
  const { currentUser } = useContext(AuthContext);
  const { packages, isLoading, error } = useGetRolePack();
  const { config } = useSiteConfiguration();

  const renderPackageCard = (pkg, isAd = false, isActive = false) => {
    const imageUrl = isAd
      ? pkg?.image
      : "https://img.freepik.com/free-vector/subscription-concept-illustration_114360-4941.jpg";

    return (
      <Card
        key={pkg.id}
        hoverable={!isActive}
        bordered={false}
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
          transition: isActive
            ? "none"
            : "transform 0.3s ease, box-shadow 0.3s ease",
          background: "linear-gradient(145deg, #ffffff, #f8fafc)",
        }}
        className={`${
          isActive ? "" : "hover:-translate-y-2 hover:shadow-xl"
        } package-card`}
      >
        {/* Card Image */}
        <div style={{ height: 180, overflow: "hidden", position: "relative" }}>
          <img
            src={pkg.image || imageUrl}
            alt="Package"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              transition: "transform 0.3s ease",
            }}
            className="hover:scale-105"
          />
          {isAd && (
            <div
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                background: "#ff4d4f",
                color: "white",
                padding: "4px 8px",
                borderRadius: 6,
                fontSize: 12,
                fontWeight: 500,
              }}
            >
              Ad Package
            </div>
          )}
        </div>

        {/* Card Content */}
        <div style={{ padding: "20px", flexGrow: 1, position: "relative" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <Title
              level={4}
              style={{ margin: 0, fontWeight: 700, color: "#1f2937" }}
            >
              {pkg.name}
            </Title>
            <Tooltip
              title={isAd ? "Advertisement Package" : "Subscription Package"}
            >
              <Info size={18} style={{ color: "#6b7280" }} />
            </Tooltip>
          </div>
          <Text style={{ color: "#4b5563", fontSize: 14 }}>
            Starting at ${pkg.price || 30} for 30 days
          </Text>
        </div>

        {/* Button */}
        <div style={{ padding: "0 20px 20px 20px" }}>
          <Button
            type="primary"
            block
            onClick={() => {
              if (!currentUser.email) {
                return message.error("Please log in to proceed.");
              }
              if (
                currentUser.role === "admin" ||
                currentUser.role === "super_admin"
              ) {
                return navigate("/admin/subscription_packages");
              }
              navigate(`/package-details/${pkg.id}`, { state: { pkg } });
            }}
            size="large"
            loading={isLoading}
            style={{
              borderRadius: 8,
              padding: "8px 16px",
              fontWeight: 600,
              fontSize: 16,
              height: 44,
              background: isLoading
                ? "#d9d9d9"
                : "linear-gradient(90deg, #3b82f6, #60a5fa)",
              border: "none",
              color: "white",
              transition: "all 0.3s ease",
            }}
            className="hover:scale-[1.03] hover:shadow-md"
          >
            {isLoading ? "Loading..." : "View Details"}
          </Button>
        </div>
      </Card>
    );
  };

  if (error) {
    return (
      <div className="sm:p-8 p-4 max-w-[1400px] mx-auto bg-gray-50">
        <Title level={2} style={{ color: "#ff4d4f", textAlign: "center" }}>
          Error Loading Packages
        </Title>
        <Paragraph style={{ textAlign: "center", color: "#595959" }}>
          Unable to load packages: {error.message}. Please try again later.
        </Paragraph>
      </div>
    );
  }

  return (
    <>
      <div
        style={{
          backgroundImage: `url("https://t4.ftcdn.net/jpg/07/53/01/35/360_F_753013593_me7SSKfJ8AolYxgJrNUZGy4A1RZfXaoN.jpg")`,
          backgroundBlendMode: "overlay",
          backgroundColor: "rgba(0, 0, 0, 0.3)",
          textAlign: "center",
          marginBottom: 48,
          padding: "32px 16px",
        }}
      >
        <Title
          level={2}
          style={{ fontWeight: 800, marginBottom: 16, color: "white" }}
        >
          Grow Your Business with {config?.name}
        </Title>
        <Paragraph
          style={{
            fontSize: 17,
            color: "white",
            maxWidth: 800,
            margin: "0 auto 16px",
            lineHeight: 1.6,
          }}
        >
          Connect with millions of buyers, sellers, and renters on the largest
          real estate network on the web. Choose a plan that suits your needs
          and start growing today.
        </Paragraph>
        <Text strong style={{ fontSize: 16, color: "white" }}>
          Select a package to get started
        </Text>
      </div>

      <div className="sm:p-8 p-4 max-w-[1400px] mx-auto">
        <Row gutter={[16, 16]}>
          <Col xs={24} style={{ marginTop: 48 }}>
            <Title level={3} style={{ marginBottom: 20, fontWeight: 700 }}>
              Subscription Packages
            </Title>
            <Row gutter={[24, 24]}>
              {isLoading
                ? Array.from({ length: 3 }).map((_, i) => (
                    <Col xs={24} sm={12} lg={8} key={i}>
                      <LoadingCard />
                    </Col>
                  ))
                : packages.map((pkg) => (
                    <Col xs={24} sm={12} lg={8} key={pkg.id}>
                      {renderPackageCard(pkg)}
                    </Col>
                  ))}
            </Row>
          </Col>
          <AksumBaseAudience />
        </Row>
      </div>
    </>
  );
};

export default Advertise;
