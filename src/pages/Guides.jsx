import React from 'react';

const Guides = () => (
  <div className="max-w-3xl mx-auto py-12 px-4">
    <h1 className="text-3xl font-bold mb-4 text-[#416577]">Buying Guides</h1>
    <p className="mb-6 text-gray-700">
      Whether you’re a first-time buyer or a seasoned investor, our guides will help you navigate the property buying process in Europe.
    </p>

    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">Step-by-Step Home Buying Process</h2>
        <p className="text-gray-700 mb-2">
          Learn how to search for properties, arrange viewings, make offers, and close the deal with confidence.
        </p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">Financing Your Purchase</h2>
        <p className="text-gray-700 mb-2">
          Explore mortgage options, down payments, and tips for securing the best rates in your country.
        </p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">Legal Considerations</h2>
        <p className="text-gray-700 mb-2">
          Understand contracts, inspections, and the legal steps required to buy property in Europe.
        </p>
      </section>
    </div>

    <p className="mt-10 text-gray-700">
      Have questions? <a href="mailto:info@aksumbase.com" className="text-[#1e498c] underline">Contact our team</a> for personalized advice.
    </p>
  </div>
);

export default Guides;