import React from 'react';
import { Users, BookOpen, Activity, Plus, Calendar, FileText } from 'lucide-react';

const DashboardPage = ({ currentUser }) => {
  const stats = [
    { label: 'Total Students', value: '1,234', icon: Users, color: 'blue' },
    { label: 'Total Teachers', value: '45', icon: Users, color: 'green' },
    { label: 'Total Classes', value: '24', icon: BookOpen, color: 'purple' },
    { label: 'Attendance Today', value: '92%', icon: Activity, color: 'orange' },
  ];

  const notifications = [
    { id: 1, title: 'Fee Reminder', message: 'Payment deadline approaching for Term 1', time: '2 hours ago', read: false },
    { id: 2, title: 'Exam Schedule', message: 'Mid-term exams start next week', time: '5 hours ago', read: false },
    { id: 3, title: 'Parent Meeting', message: 'PTA meeting scheduled for Saturday', time: '1 day ago', read: true },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className={`bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-600 rounded-xl p-6 text-white`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-${stat.color}-100 text-sm`}>{stat.label}</p>
                  <h3 className="text-3xl font-bold mt-2">{stat.value}</h3>
                </div>
                <Icon className="w-12 h-12 opacity-50" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Notifications</h3>
          <div className="space-y-3">
            {notifications.map(notif => (
              <div key={notif.id} className={`p-3 rounded-lg border ${notif.read ? 'bg-gray-50' : 'bg-blue-50 border-blue-200'}`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{notif.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{notif.message}</p>
                  </div>
                  <span className="text-xs text-gray-500">{notif.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-lg flex items-center justify-center space-x-2 transition-all">
              <Plus className="w-5 h-5" />
              <span>Add New Student</span>
            </button>
            <button className="w-full bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-lg flex items-center justify-center space-x-2 transition-all">
              <Calendar className="w-5 h-5" />
              <span>Mark Attendance</span>
            </button>
            <button className="w-full bg-purple-500 hover:bg-purple-600 text-white py-3 px-4 rounded-lg flex items-center justify-center space-x-2 transition-all">
              <FileText className="w-5 h-5" />
              <span>Generate Report</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;