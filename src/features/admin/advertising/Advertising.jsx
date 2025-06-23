import React, { useState } from "react";
import {
  MegaphoneIcon,
  PhotoIcon,
  TagIcon,
  ChartBarIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  ArchiveBoxIcon,
} from "@heroicons/react/24/outline";

const Advertising = () => {
  const [activeTab, setActiveTab] = useState("campaigns");

  const tabs = [
    { id: "campaigns", name: "Ad Campaigns" },
    { id: "banners", name: "Banner Manager" },
    { id: "sponsored", name: "Sponsored Listings" },
    { id: "promotions", name: "Promotions" },
  ];

  const filters = {
    status: ["All Status", "Active", "Pending", "Completed", "Archived"],
    type: ["All Types", "Banner", "Sponsored", "Promotion"],
    target: ["All Targets", "Homepage", "Map", "Agent Cards", "Search Results"],
  };

  const sampleCampaigns = [
    {
      id: 1,
      name: "Spring Home Sales",
      type: "Banner",
      target: "Homepage",
      status: "Active",
      startDate: "2024-04-01",
      endDate: "2024-04-30",
      impressions: 12500,
      clicks: 350,
      ctr: "2.8%",
    },
    {
      id: 2,
      name: "New Agent Promotion",
      type: "Promotion",
      target: "Agent Cards",
      status: "Pending",
      startDate: "2024-05-01",
      endDate: "2024-05-31",
      impressions: 0,
      clicks: 0,
      ctr: "0%",
    },
    // Add more sample campaigns as needed
  ];

  return (
    <div className="space-y-6">
      {/* Header with Create Button */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">
          Advertising & Promotions
        </h2>
        <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700">
          <PlusIcon className="h-5 w-5 mr-2" />
          Create New Campaign
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`${
                activeTab === tab.id
                  ? "border-indigo-500 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Filters */}
      <div className="bg-white shadow rounded-lg p-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {Object.entries(filters).map(([key, options]) => (
            <div key={key}>
              <label
                htmlFor={key}
                className="block text-sm font-medium text-gray-700"
              >
                {key?.charAt(0)?.toUpperCase() + key.slice(1)}
              </label>
              <select
                id={key}
                name={key}
                className="mt-1 block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
              >
                {options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            {activeTab === "campaigns" && "Ad Campaigns"}
            {activeTab === "banners" && "Banner Manager"}
            {activeTab === "sponsored" && "Sponsored Listings"}
            {activeTab === "promotions" && "Promotions"}
          </h3>
        </div>
        <div className="border-t border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Campaign
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Type
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Target
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Status
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Dates
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Performance
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {sampleCampaigns.map((campaign) => (
                  <tr key={campaign.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {campaign.name}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                        {campaign.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {campaign.target}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          campaign.status === "Active"
                            ? "bg-green-100 text-green-800"
                            : campaign.status === "Pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {campaign.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {campaign.startDate} - {campaign.endDate}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        Impressions: {campaign.impressions}
                      </div>
                      <div className="text-sm text-gray-900">
                        Clicks: {campaign.clicks}
                      </div>
                      <div className="text-sm text-gray-900">
                        CTR: {campaign.ctr}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-900">
                          <PencilIcon className="h-5 w-5" />
                        </button>
                        <button className="text-red-600 hover:text-red-900">
                          <TrashIcon className="h-5 w-5" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-900">
                          <ArchiveBoxIcon className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Performance Summary */}
      <div className="bg-white shadow rounded-lg p-4">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Performance Summary
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="text-sm font-medium text-gray-500">
              Total Impressions
            </div>
            <div className="mt-1 text-2xl font-semibold text-gray-900">
              12,500
            </div>
            <div className="text-sm text-green-600">+12% from last month</div>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="text-sm font-medium text-gray-500">
              Total Clicks
            </div>
            <div className="mt-1 text-2xl font-semibold text-gray-900">350</div>
            <div className="text-sm text-green-600">+8% from last month</div>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="text-sm font-medium text-gray-500">Average CTR</div>
            <div className="mt-1 text-2xl font-semibold text-gray-900">
              2.8%
            </div>
            <div className="text-sm text-red-600">-0.5% from last month</div>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="text-sm font-medium text-gray-500">Revenue</div>
            <div className="mt-1 text-2xl font-semibold text-gray-900">
              $4,500
            </div>
            <div className="text-sm text-green-600">+15% from last month</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Advertising;
