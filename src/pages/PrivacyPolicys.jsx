// // import React from "react";

// // const PrivacyPolicys = () => (
// //   <div className="max-w-3xl mx-auto py-12 px-4">
// //     <h1 className="text-3xl font-bold mb-4 text-[#416577]">Privacy Policy</h1>
// //     <p className="mb-4 text-gray-700">
// //       At AksumBase, we are committed to protecting your privacy. This policy
// //       explains how we collect, use, and safeguard your information.
// //     </p>
// //     <h2 className="text-xl font-semibold mb-2">Information We Collect</h2>
// //     <ul className="list-disc pl-6 text-gray-700 mb-4">
// //       <li>Personal information you provide (e.g., name, email, phone)</li>
// //       <li>Property and listing details</li>
// //       <li>Usage data and cookies</li>
// //     </ul>
// //     <h2 className="text-xl font-semibold mb-2">How We Use Your Information</h2>
// //     <ul className="list-disc pl-6 text-gray-700 mb-4">
// //       <li>To provide and improve our services</li>
// //       <li>To communicate with you about your account or listings</li>
// //       <li>To comply with legal obligations</li>
// //     </ul>
// //     <h2 className="text-xl font-semibold mb-2">Your Rights</h2>
// //     <p className="mb-4 text-gray-700">
// //       You have the right to access, update, or delete your personal information.
// //       Contact us at{" "}
// //       <a href="mailto:info@aksumbase.com" className="text-[#1e498c] underline">
// //         info@aksumbase.com
// //       </a>{" "}
// //       for any privacy-related requests.
// //     </p>
// //     <p className="text-gray-700">
// //       This policy may be updated from time to time. Please review it regularly.
// //     </p>
// //   </div>
// // );

// // export default PrivacyPolicys;

// import parse from "html-react-parser";
// import { useEffect, useState } from "react";
// import { toast } from "react-hot-toast";
// import { apiRequest } from "../lib/apiRequest";

// const PrivacyPolicys = () => {
//   const [content, setContent] = useState("");
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     const fetchPressContent = async () => {
//       try {
//         const res = await apiRequest.get("/privacy-policy");
//         if (res.data.success && res.data.data?.content) {
//           setContent(res.data.data.content);
//         } else {
//           toast.error("No privacy policy content available.");
//         }
//       } catch {
//         toast.error("Failed to load privacy policy page.");
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchPressContent();
//   }, []);

//   return (
//     <div className="min-h-screen bg-white px-4 py-16 md:px-8 lg:px-16">
//       <div className="max-w-5xl mx-auto">
//         <div className="mb-10 text-center">
//           <h1 className="text-4xl font-extrabold text-[#416577] mb-4 tracking-tight">
//             Privacy Policy
//           </h1>
//           {/* <p className="text-lg text-gray-600 max-w-3xl mx-auto">
//             Company news, media resources, and official updates from AksumBase.
//           </p> */}
//         </div>

//         <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 transition-all duration-300 ease-in-out prose prose-lg max-w-none text-gray-800">
//           {isLoading ? (
//             <div className="space-y-4 animate-pulse">
//               <div className="h-6 bg-gray-200 w-2/3 rounded" />
//               <div className="h-4 bg-gray-200 w-full rounded" />
//               <div className="h-4 bg-gray-200 w-5/6 rounded" />
//               <div className="h-4 bg-gray-200 w-2/3 rounded" />
//             </div>
//           ) : (
//             parse(content)
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PrivacyPolicys;
import parse from "html-react-parser";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { Card, Col, Row, Typography } from "antd";
import { apiRequest } from "../lib/apiRequest";

const { Title, Paragraph } = Typography;

const PrivacyPolicys = () => {
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPressContent = async () => {
      try {
        const res = await apiRequest.get("/privacy-policy");
        if (res.data.success && res.data.data?.content) {
          setContent(res.data.data.content);
        } else {
          toast.error("No privacy policy content available.");
        }
      } catch {
        toast.error("Failed to load privacy policy page.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPressContent();
  }, []);

  return (
    <div className="min-h-screen mx-auto bg-white">
      {/* Hero Banner */}
      <div
        className="bg-cover bg-center py-12 text-gray-800"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80)",
          backgroundBlendMode: "overlay",
          backgroundColor: "rgba(0, 0, 0, 0.3)",
        }}
      >
        <div className="mx-auto text-center max-w-6xl">
          <Title
            level={1}
            style={{
              fontSize: "2rem",
              fontWeight: "600",
              marginBottom: 12,
              color: "#FFFFFF",
            }}
          >
            Privacy Policy
          </Title>
          <Paragraph
            style={{ fontSize: "1rem", marginBottom: 20, color: "#F5F5F5" }}
          >
            Learn about how we collect, use, and protect your personal
            information at AksumBase.
          </Paragraph>
        </div>
      </div>

      {/* Privacy Policy Content Section */}
      <div className="py-12 container mx-auto px-2">
        <Row justify="center" className="max-w-6xl !mx-auto">
          <Col xs={24}>
            <Card
              title={
                <Title level={4} style={{ margin: 0, color: "#2C3E50" }}>
                  Our Privacy Commitment
                </Title>
              }
              style={{
                padding: 16,
                borderRadius: "6px",
                border: "1px solid #E0E0E0",
              }}
            >
              {isLoading ? (
                <div className="space-y-4 animate-pulse">
                  <div className="h-6 bg-gray-200 w-2/3 rounded" />
                  <div className="h-4 bg-gray-200 w-full rounded" />
                  <div className="h-4 bg-gray-200 w-5/6 rounded" />
                  <div className="h-4 bg-gray-200 w-2/3 rounded" />
                </div>
              ) : (
                <div className="prose prose-lg max-w-none text-gray-800">
                  {parse(content)}
                </div>
              )}
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default PrivacyPolicys;
