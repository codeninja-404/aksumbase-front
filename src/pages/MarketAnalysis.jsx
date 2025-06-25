// // import React from 'react';

// // const MarketAnalysis = () => (
// //   <div className="max-w-3xl mx-auto py-12 px-4">
// //     <h1 className="text-3xl font-bold mb-4 text-[#416577]">Market Analysis</h1>
// //     <p className="mb-6 text-gray-700">
// //       Get the latest data and expert analysis on the European real estate market. Our market analysis helps buyers, sellers, and investors make informed decisions.
// //     </p>

// //     <div className="space-y-8">
// //       <section>
// //         <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">Regional Price Trends</h2>
// //         <p className="text-gray-700 mb-2">
// //           Explore average property prices, rental yields, and growth rates across major European cities and regions.
// //         </p>
// //       </section>
// //       <section>
// //         <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">Supply & Demand Insights</h2>
// //         <p className="text-gray-700 mb-2">
// //           Understand the current balance of supply and demand, and discover which property types are most sought after.
// //         </p>
// //       </section>
// //       <section>
// //         <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">Forecasts & Opportunities</h2>
// //         <p className="text-gray-700 mb-2">
// //           Read our forecasts for the coming year and find out where the best investment opportunities may be.
// //         </p>
// //       </section>
// //     </div>

// //     <p className="mt-10 text-gray-700">
// //       Need a custom report? <a href="mailto:info@aksumbase.com" className="text-[#1e498c] underline">Contact our analysts</a> for tailored market insights.
// //     </p>
// //   </div>
// // );

// // export default MarketAnalysis;

// import React, { useEffect, useState } from "react";
// import { apiRequest } from "../lib/apiRequest";
// import { toast } from "react-hot-toast";
// import parse from "html-react-parser";

// const MarketAnalysis = () => {
//   const [content, setContent] = useState("");
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchAnalysis = async () => {
//       try {
//         const res = await apiRequest.get("/market-analysis");
//         if (res.data.success && res.data.data?.content) {
//           setContent(res.data.data.content);
//         } else {
//           toast.error("No analysis data found.");
//         }
//       } catch (err) {
//         toast.error("Failed to load market analysis.");
//         setError("Unable to fetch data.");
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchAnalysis();
//   }, []);

//   return (
//     <div className="min-h-screen bg-white px-4 py-16 md:px-8 lg:px-16">
//       {/* Header */}
//       <div className="max-w-4xl mx-auto text-center mb-12">
//         <h1 className="text-4xl font-extrabold text-[#416577] mb-4 tracking-tight">
//           Market Analysis
//         </h1>
//         <p className="text-lg text-gray-600 leading-relaxed">
//           Get the latest data and expert analysis on the European real estate
//           market. Our insights help buyers, sellers, and investors make
//           confident, informed decisions.
//         </p>
//       </div>

//       {/* Content Section */}
//       <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10 transition-all duration-300 ease-in-out">
//         {isLoading ? (
//           <div className="animate-pulse space-y-4">
//             <div className="h-6 bg-gray-200 w-2/3 rounded" />
//             <div className="h-4 bg-gray-200 w-full rounded" />
//             <div className="h-4 bg-gray-200 w-5/6 rounded" />
//             <div className="h-4 bg-gray-200 w-2/3 rounded" />
//           </div>
//         ) : error ? (
//           <p className="text-red-600 text-center">{error}</p>
//         ) : (
//           <div className="prose prose-lg max-w-none text-gray-800">
//             {parse(content)}
//           </div>
//         )}
//       </div>

//       {/* Contact Footer */}
//       <div className="max-w-4xl mx-auto text-center mt-16">
//         <p className="text-gray-700 text-base">
//           Need a custom report?{" "}
//           <a
//             href="mailto:info@aksumbase.com"
//             className="text-[#1e498c] underline hover:text-[#163663] transition"
//           >
//             Contact our analysts
//           </a>{" "}
//           for tailored insights.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default MarketAnalysis;
import React, { useEffect, useState } from "react";
import { apiRequest } from "../lib/apiRequest";
import { toast } from "react-hot-toast";
import parse from "html-react-parser";
import { Card, Col, Row, Typography } from "antd";

const { Title, Paragraph } = Typography;

const MarketAnalysis = () => {
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const res = await apiRequest.get("/market-analysis");
        if (res.data.success && res.data.data?.content) {
          setContent(res.data.data.content);
        } else {
          toast.error("No analysis data found.");
        }
      } catch (err) {
        toast.error("Failed to load market analysis.");
        setError("Unable to fetch data.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnalysis();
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
            Market Analysis
          </Title>
          <Paragraph
            style={{ fontSize: "1rem", marginBottom: 20, color: "#F5F5F5" }}
          >
            Get the latest data and expert analysis on the European real estate
            market to make confident, informed decisions.
          </Paragraph>
        </div>
      </div>

      {/* Market Analysis Content Section */}
      <div className="py-12 container mx-auto px-2">
        <Row justify="center" className="max-w-6xl !mx-auto">
          <Col xs={24}>
            <Card
              title={
                <Title level={4} style={{ margin: 0, color: "#2C3E50" }}>
                  Real Estate Market Insights
                </Title>
              }
              style={{
                padding: 16,
                borderRadius: "6px",
                border: "1px solid #E0E0E0",
              }}
            >
              {isLoading ? (
                <div className="animate-pulse space-y-4">
                  <div className="h-6 bg-gray-200 w-2/3 rounded" />
                  <div className="h-4 bg-gray-200 w-full rounded" />
                  <div className="h-4 bg-gray-200 w-5/6 rounded" />
                  <div className="h-4 bg-gray-200 w-2/3 rounded" />
                </div>
              ) : error ? (
                <p className="text-red-600 text-center">{error}</p>
              ) : (
                <div className="prose prose-lg max-w-none text-gray-800">
                  {parse(content)}
                </div>
              )}
            </Card>
          </Col>
        </Row>
      </div>

      {/* Contact Footer */}
      <div className="py-12 text-center">
        <Paragraph style={{ fontSize: "1rem", color: "#7F8C8D" }}>
          Need a custom report?{" "}
          <a
            href="mailto:info@aksumbase.com"
            className="text-[#2C3E50] underline hover:text-[#1e498c] transition"
          >
            Contact our analysts
          </a>{" "}
          for tailored insights.
        </Paragraph>
      </div>
    </div>
  );
};

export default MarketAnalysis;
