// import React from 'react';

// const Insights = () => (
//   <div className="max-w-3xl mx-auto py-12 px-4">
//     <h1 className="text-3xl font-bold mb-4 text-[#416577]">Market Insights</h1>
//     <p className="mb-6 text-gray-700">
//       Stay informed with the latest trends, data, and analysis from the European real estate market.
//     </p>

//     <div className="space-y-8">
//       <section>
//         <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">Current Market Trends</h2>
//         <p className="text-gray-700 mb-2">
//           Explore price movements, demand hotspots, and emerging opportunities in major European cities.
//         </p>
//       </section>
//       <section>
//         <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">Investment Opportunities</h2>
//         <p className="text-gray-700 mb-2">
//           Find out where investors are focusing and which property types are delivering the best returns.
//         </p>
//       </section>
//       <section>
//         <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">Expert Commentary</h2>
//         <p className="text-gray-700 mb-2">
//           Read insights and forecasts from leading real estate professionals and analysts.
//         </p>
//       </section>
//     </div>

//     <p className="mt-10 text-gray-700">
//       Want more insights? <a href="mailto:info@aksumbase.com" className="text-[#1e498c] underline">Contact us</a> for custom reports.
//     </p>
//   </div>
// );

// export default Insights;

import React, { useEffect, useState } from "react";
import { apiRequest } from "../lib/apiRequest";
import { toast } from "react-hot-toast";
import parse from "html-react-parser";

const Insights = () => {
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const res = await apiRequest.get("/market-insights");
        if (res.data.success && res.data.data?.content) {
          setContent(res.data.data.content);
        } else {
          toast.error("No insights data found.");
        }
      } catch (err) {
        toast.error("Failed to load market insights.");
        setError("Unable to fetch data.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchInsights();
  }, []);

  return (
    <div className="min-h-screen bg-white px-4 py-16 md:px-8 lg:px-16">
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-extrabold text-[#416577] mb-4 tracking-tight">
          Market Insights
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          Stay informed with the latest trends, data, and analysis from the
          European real estate market.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10 transition-all duration-300 ease-in-out">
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
      </div>

      {/* Footer */}
      <div className="max-w-4xl mx-auto text-center mt-16">
        <p className="text-gray-700 text-base">
          Want more insights?{" "}
          <a
            href="mailto:info@aksumbase.com"
            className="text-[#1e498c] underline hover:text-[#163663] transition"
          >
            Contact us
          </a>{" "}
          for custom reports.
        </p>
      </div>
    </div>
  );
};

export default Insights;
