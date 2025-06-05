import React from 'react';

const Tips = () => (
  <div className="max-w-3xl mx-auto py-12 px-4">
    <h1 className="text-3xl font-bold mb-4 text-[#416577]">Selling Tips</h1>
    <p className="mb-6 text-gray-700">
      Maximize your property’s value and attract more buyers with our expert selling tips.
    </p>

    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">Preparing Your Home for Sale</h2>
        <p className="text-gray-700 mb-2">
          Discover how to stage your home, make essential repairs, and create a welcoming atmosphere for potential buyers.
        </p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">Effective Marketing Strategies</h2>
        <p className="text-gray-700 mb-2">
          Learn how to create compelling listings, use professional photography, and leverage online platforms to reach more buyers.
        </p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">Negotiating and Closing</h2>
        <p className="text-gray-700 mb-2">
          Get tips for negotiating offers, handling paperwork, and ensuring a smooth closing process.
        </p>
      </section>
    </div>

    <p className="mt-10 text-gray-700">
      Need help selling? <a href="mailto:info@aksumbase.com" className="text-[#1e498c] underline">Contact our experts</a> for support.
    </p>
  </div>
);

export default Tips;