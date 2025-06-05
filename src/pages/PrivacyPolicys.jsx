import React from "react";

const PrivacyPolicys = () => (
  <div className="max-w-3xl mx-auto py-12 px-4">
    <h1 className="text-3xl font-bold mb-4 text-[#416577]">Privacy Policy</h1>
    <p className="mb-4 text-gray-700">
      At AksumBase, we are committed to protecting your privacy. This policy
      explains how we collect, use, and safeguard your information.
    </p>
    <h2 className="text-xl font-semibold mb-2">Information We Collect</h2>
    <ul className="list-disc pl-6 text-gray-700 mb-4">
      <li>Personal information you provide (e.g., name, email, phone)</li>
      <li>Property and listing details</li>
      <li>Usage data and cookies</li>
    </ul>
    <h2 className="text-xl font-semibold mb-2">How We Use Your Information</h2>
    <ul className="list-disc pl-6 text-gray-700 mb-4">
      <li>To provide and improve our services</li>
      <li>To communicate with you about your account or listings</li>
      <li>To comply with legal obligations</li>
    </ul>
    <h2 className="text-xl font-semibold mb-2">Your Rights</h2>
    <p className="mb-4 text-gray-700">
      You have the right to access, update, or delete your personal information.
      Contact us at{" "}
      <a href="mailto:info@aksumbase.com" className="text-[#1e498c] underline">
        info@aksumbase.com
      </a>{" "}
      for any privacy-related requests.
    </p>
    <p className="text-gray-700">
      This policy may be updated from time to time. Please review it regularly.
    </p>
  </div>
);

export default PrivacyPolicys;
