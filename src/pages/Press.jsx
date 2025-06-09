// import React from 'react';

// const Press = () => (
//   <div className="max-w-3xl mx-auto py-12 px-4">
//     <h1 className="text-3xl font-bold mb-4 text-[#416577]">Press & Media</h1>
//     <p className="mb-6 text-gray-700">
//       Welcome to the AksumBase press page. For media inquiries, interviews, or to request our press kit, please contact us at <a href="mailto:info@aksumbase.com" className="text-[#1e498c] underline">info@aksumbase.com</a>.
//     </p>
//     <h2 className="text-xl font-semibold mb-2">About AksumBase</h2>
//     <p className="mb-4 text-gray-700">
//       AksumBase is Europe's leading free real estate platform, connecting buyers, renters, and sellers across the continent. We are committed to transparency, innovation, and providing premium services at competitive prices.
//     </p>
//     <h2 className="text-xl font-semibold mb-2">Media Resources</h2>
//     <ul className="list-disc pl-6 text-gray-700">
//       <li>Company background and history</li>
//       <li>Logos and brand assets</li>
//       <li>Executive bios</li>
//       <li>Recent press releases</li>
//     </ul>
//     <p className="mt-6 text-gray-700">
//       For urgent requests, please call us at <a href="tel:+41441234567" className="text-[#1e498c] underline">+41 44 123 45 67</a>.
//     </p>
//   </div>
// );

// export default Press;

import React, { useEffect, useState } from "react";
import { apiRequest } from "../lib/apiRequest";
import { toast } from "react-hot-toast";
import parse from "html-react-parser";

const Press = () => {
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPressContent = async () => {
      try {
        const res = await apiRequest.get("/press");
        if (res.data.success && res.data.data?.content) {
          setContent(res.data.data.content);
        } else {
          toast.error("No press content available.");
        }
      } catch {
        toast.error("Failed to load press page.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPressContent();
  }, []);

  return (
    <div className="min-h-screen bg-white px-4 py-16 md:px-8 lg:px-16">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-[#416577] mb-4 tracking-tight">
            Press & Media
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Company news, media resources, and official updates from AksumBase.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 transition-all duration-300 ease-in-out prose prose-lg max-w-none text-gray-800">
          {isLoading ? (
            <div className="space-y-4 animate-pulse">
              <div className="h-6 bg-gray-200 w-2/3 rounded" />
              <div className="h-4 bg-gray-200 w-full rounded" />
              <div className="h-4 bg-gray-200 w-5/6 rounded" />
              <div className="h-4 bg-gray-200 w-2/3 rounded" />
            </div>
          ) : (
            parse(content)
          )}
        </div>
      </div>
    </div>
  );
};

export default Press;
