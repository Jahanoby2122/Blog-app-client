import React from 'react'

const SalesDefault = () => {
  return (
   <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Sales Dashboard</h1>
        <p className="text-gray-500 text-sm">
          Track your sales performance and revenue
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        
        <div className="bg-white p-5 rounded-2xl shadow">
          <h2 className="text-gray-500 text-sm">Total Sales</h2>
          <p className="text-2xl font-bold text-gray-800">$12,450</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <h2 className="text-gray-500 text-sm">Orders</h2>
          <p className="text-2xl font-bold text-gray-800">320</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <h2 className="text-gray-500 text-sm">Revenue</h2>
          <p className="text-2xl font-bold text-gray-800">$8,920</p>
        </div>

      </div>

      {/* Recent Sales Table */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Recent Sales
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b text-gray-600 text-sm">
                <th className="py-2">Customer</th>
                <th className="py-2">Product</th>
                <th className="py-2">Amount</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>

            <tbody className="text-sm text-gray-700">
              <tr className="border-b">
                <td className="py-2">John Doe</td>
                <td>Premium Plan</td>
                <td>$120</td>
                <td className="text-green-500 font-medium">Completed</td>
              </tr>

              <tr className="border-b">
                <td className="py-2">Sarah Khan</td>
                <td>Starter Plan</td>
                <td>$60</td>
                <td className="text-yellow-500 font-medium">Pending</td>
              </tr>

              <tr>
                <td className="py-2">Michael Lee</td>
                <td>Business Plan</td>
                <td>$240</td>
                <td className="text-green-500 font-medium">Completed</td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>

    </div>
  )
}

export default SalesDefault