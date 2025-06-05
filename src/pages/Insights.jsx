import React from 'react';

const Insights = () => (
  <div className="max-w-3xl mx-auto py-12 px-4">
    <h1 className="text-3xl font-bold mb-4 text-[#416577]">Market Insights</h1>
    <p className="mb-6 text-gray-700">
      Stay informed with the latest trends, data, and analysis from the European real estate market.
    </p>

    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">Current Market Trends</h2>
        <p className="text-gray-700 mb-2">
          Explore price movements, demand hotspots, and emerging opportunities in major European cities.
        </p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">Investment Opportunities</h2>
        <p className="text-gray-700 mb-2">
          Find out where investors are focusing and which property types are delivering the best returns.
        </p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">Expert Commentary</h2>
        <p className="text-gray-700 mb-2">
          Read insights and forecasts from leading real estate professionals and analysts.
        </p>
      </section>
    </div>

    <p className="mt-10 text-gray-700">
      Want more insights? <a href="mailto:info@aksumbase.com" className="text-[#1e498c] underline">Contact us</a> for custom reports.
    </p>
  </div>
);

export default Insights;