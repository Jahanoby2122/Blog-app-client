import React from "react";

const SettingPage = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
        <p className="text-gray-500 text-sm">
          Manage your account settings and preferences
        </p>
      </div>

      {/* Settings Card */}
      <div className="bg-white rounded-2xl shadow-md p-6 space-y-6">
        
        {/* Profile Setting */}
        <div className="flex items-center justify-between border-b pb-4">
          <div>
            <h2 className="font-semibold text-gray-700">Profile Settings</h2>
            <p className="text-sm text-gray-500">
              Update your profile information
            </p>
          </div>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
            Edit
          </button>
        </div>

        {/* Password Setting */}
        <div className="flex items-center justify-between border-b pb-4">
          <div>
            <h2 className="font-semibold text-gray-700">Password</h2>
            <p className="text-sm text-gray-500">
              Change your account password
            </p>
          </div>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
            Change
          </button>
        </div>

        {/* Notification Setting */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-gray-700">Notifications</h2>
            <p className="text-sm text-gray-500">
              Manage email and push notifications
            </p>
          </div>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
            Configure
          </button>
        </div>

      </div>
    </div>
  );
};

export default SettingPage;