// import React from 'react';

// const Tips = () => (
//   <div className="max-w-3xl mx-auto py-12 px-4">
//     <h1 className="text-3xl font-bold mb-4 text-[#416577]">Selling Tips</h1>
//     <p className="mb-6 text-gray-700">
//       Maximize your property’s value and attract more buyers with our expert selling tips.
//     </p>

//     <div className="space-y-8">
//       <section>
//         <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">Preparing Your Home for Sale</h2>
//         <p className="text-gray-700 mb-2">
//           Discover how to stage your home, make essential repairs, and create a welcoming atmosphere for potential buyers.
//         </p>
//       </section>
//       <section>
//         <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">Effective Marketing Strategies</h2>
//         <p className="text-gray-700 mb-2">
//           Learn how to create compelling listings, use professional photography, and leverage online platforms to reach more buyers.
//         </p>
//       </section>
//       <section>
//         <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">Negotiating and Closing</h2>
//         <p className="text-gray-700 mb-2">
//           Get tips for negotiating offers, handling paperwork, and ensuring a smooth closing process.
//         </p>
//       </section>
//     </div>

//     <p className="mt-10 text-gray-700">
//       Need help selling? <a href="mailto:info@aksumbase.com" className="text-[#1e498c] underline">Contact our experts</a> for support.
//     </p>
//   </div>
// );

// export default Tips;
import React, { useEffect, useState } from "react";
import { apiRequest } from "../lib/apiRequest";
import { toast } from "react-hot-toast";
import parse from "html-react-parser";

const Tips = () => {
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTips = async () => {
      try {
        const res = await apiRequest.get("/selling-tips");
        if (res.data.success && res.data.data?.content) {
          setContent(res.data.data.content);
        } else {
          toast.error("No tips data found.");
        }
      } catch (err) {
        toast.error("Failed to load selling tips.");
        setError("Unable to fetch data.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchTips();
  }, []);

  return (
    <div className="min-h-screen bg-white px-4 py-16 md:px-8 lg:px-16">
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-extrabold text-[#416577] mb-4 tracking-tight">
          Selling Tips
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          Explore professional tips to maximize your property's value and
          appeal. Learn what makes homes sell faster and how to prepare your
          listing for today's market.
        </p>
      </div>

      {/* Content Section */}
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

      {/* Contact Footer */}
      <div className="max-w-4xl mx-auto text-center mt-16">
        <p className="text-gray-700 text-base">
          Need personalized guidance?{" "}
          <a
            href="mailto:info@aksumbase.com"
            className="text-[#1e498c] underline hover:text-[#163663] transition"
          >
            Contact our sales team
          </a>{" "}
          for expert support.
        </p>
      </div>
    </div>
  );
};
export default Tips;
