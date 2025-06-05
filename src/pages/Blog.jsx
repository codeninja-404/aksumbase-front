import React from 'react';

const Blog = () => (
  <div className="max-w-3xl mx-auto py-12 px-4">
    <h1 className="text-3xl font-bold mb-4 text-[#416577]">Real Estate Blog</h1>
    <p className="mb-6 text-gray-700">
      Welcome to the AksumBase Real Estate Blog! Here you'll find the latest news, tips, and insights about buying, selling, and renting property across Europe.
    </p>

    <div className="space-y-8">
      <article>
        <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">How to Prepare Your Home for Sale</h2>
        <p className="text-gray-700 mb-2">
          Selling your home? Discover essential steps to maximize your property's value and attract more buyers. From decluttering to staging, our experts share their top tips for a successful sale.
        </p>
        <a href="#" className="text-[#c99133] underline">Read more</a>
      </article>

      <article>
        <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">2024 Market Trends in European Real Estate</h2>
        <p className="text-gray-700 mb-2">
          Stay ahead of the curve with our analysis of the latest trends in the European property market. Learn which cities are booming and what buyers and renters are looking for this year.
        </p>
        <a href="#" className="text-[#c99133] underline">Read more</a>
      </article>

      <article>
        <h2 className="text-2xl font-semibold mb-2 text-[#1e498c]">First-Time Buyer's Guide</h2>
        <p className="text-gray-700 mb-2">
          New to real estate? Our comprehensive guide walks you through the process of buying your first home, from securing a mortgage to closing the deal.
        </p>
        <a href="#" className="text-[#c99133] underline">Read more</a>
      </article>
    </div>

    <p className="mt-10 text-gray-700">
      Want more tips? Check back regularly for new articles, or <a href="mailto:info@aksumbase.com" className="text-[#1e498c] underline">contact us</a> with your questions!
    </p>
  </div>
);

export default Blog; 