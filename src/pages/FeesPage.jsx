import React, { useState } from 'react';

const FeesPage = () => {
  const [fees] = useState([
    { id: 1, student: 'Kwame Mensah', amount: 5000, paid: 5000, balance: 0, status: 'Paid', dueDate: '2024-12-01' },
    { id: 2, student: 'Ama Osei', amount: 5000, paid: 3000, balance: 2000, status: 'Partial', dueDate: '2024-12-01' },
    { id: 3, student: 'Kofi Asante', amount: 5000, paid: 0, balance: 5000, status: 'Pending', dueDate: '2024-12-01' },
  ]);

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm">Total Collected</p>
          <h3 className="text-3xl font-bold text-green-600 mt-2">GH₵ 8,000</h3>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm">Pending</p>
          <h3 className="text-3xl font-bold text-orange-600 mt-2">GH₵ 7,000</h3>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm">Overdue</p>
          <h3 className="text-3xl font-bold text-red-600 mt-2">GH₵ 5,000</h3>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Paid</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Balance</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {fees.map(fee => (
              <tr key={fee.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{fee.student}</td>
                <td className="px-6 py-4 text-sm text-gray-900">GH₵ {fee.amount.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm text-green-600">GH₵ {fee.paid.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm text-red-600">GH₵ {fee.balance.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    fee.status === 'Paid' ? 'bg-green-100 text-green-800' :
                    fee.status === 'Partial' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {fee.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="text-indigo-600 hover:text-indigo-800 text-sm font-semibold">
                    Record Payment
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FeesPage;