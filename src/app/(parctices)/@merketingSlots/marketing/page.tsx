import React from "react";

const MarketingPage = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Marketing Dashboard</h1>
        <p className="text-gray-500 text-sm">
          Track your marketing campaigns and performance
        </p>
      </div>

      {/* Marketing Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        
        <div className="bg-white p-5 rounded-2xl shadow">
          <h2 className="text-gray-500 text-sm">Campaigns</h2>
          <p className="text-2xl font-bold text-gray-800">24</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <h2 className="text-gray-500 text-sm">Leads</h2>
          <p className="text-2xl font-bold text-gray-800">1,240</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <h2 className="text-gray-500 text-sm">Conversion Rate</h2>
          <p className="text-2xl font-bold text-gray-800">5.8%</p>
        </div>

      </div>

      {/* Campaign List */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Active Campaigns
        </h2>

        <div className="space-y-4">

          <div className="flex items-center justify-between border-b pb-3">
            <div>
              <p className="font-medium text-gray-700">Facebook Ads</p>
              <p className="text-sm text-gray-500">Lead generation campaign</p>
            </div>
            <span className="text-green-500 font-medium">Active</span>
          </div>

          <div className="flex items-center justify-between border-b pb-3">
            <div>
              <p className="font-medium text-gray-700">Email Marketing</p>
              <p className="text-sm text-gray-500">Weekly newsletter</p>
            </div>
            <span className="text-green-500 font-medium">Running</span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-700">Google Ads</p>
              <p className="text-sm text-gray-500">Search traffic campaign</p>
            </div>
            <span className="text-yellow-500 font-medium">Pending</span>
          </div>

        </div>
      </div>

    </div>
  );
};

export default MarketingPage;