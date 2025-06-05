 
import React from 'react';

const MarketAnalysis = () => (
  <div className="max-w-3xl mx-auto py-12 px-4">
    <h1 className="text-3xl font-bold mb-4 text-[#416577]">Market Analysis</h1>
    <p className="mb-6 text-gray-700">
      Get the latest data and expert analysis on the European real estate market. Our market analysis helps buyers, sellers, and investors make informed decisions.
    </p>

    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">Regional Price Trends</h2>
        <p className="text-gray-700 mb-2">
          Explore average property prices, rental yields, and growth rates across major European cities and regions.
        </p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">Supply & Demand Insights</h2>
        <p className="text-gray-700 mb-2">
          Understand the current balance of supply and demand, and discover which property types are most sought after.
        </p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">Forecasts & Opportunities</h2>
        <p className="text-gray-700 mb-2">
          Read our forecasts for the coming year and find out where the best investment opportunities may be.
        </p>
      </section>
    </div>

    <p className="mt-10 text-gray-700">
      Need a custom report? <a href="mailto:info@aksumbase.com" className="text-[#1e498c] underline">Contact our analysts</a> for tailored market insights.
    </p>
  </div>
);

export default MarketAnalysis;