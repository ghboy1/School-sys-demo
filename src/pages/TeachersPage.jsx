import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const TeachersPage = () => {
  const [teachers] = useState([
    { id: 1, name: 'Mr. Samuel Owusu', employeeId: 'T001', subject: 'Mathematics', email: 'samuel@konongo.edu', phone: '+233244123456', status: 'Active' },
    { id: 2, name: 'Mrs. Grace Adjei', employeeId: 'T002', subject: 'English', email: 'grace@konongo.edu', phone: '+233244123457', status: 'Active' },
    { id: 3, name: 'Mr. Joseph Mensah', employeeId: 'T003', subject: 'Science', email: 'joseph@konongo.edu', phone: '+233244123458', status: 'Active' },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Teaching Staff</h2>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>Add Teacher</span>
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teachers.map(teacher => (
          <div key={teacher.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                {teacher.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-gray-900">{teacher.name}</h3>
                <p className="text-sm text-gray-600">{teacher.employeeId}</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <p className="text-gray-700"><strong>Subject:</strong> {teacher.subject}</p>
              <p className="text-gray-700"><strong>Email:</strong> {teacher.email}</p>
              <p className="text-gray-700"><strong>Phone:</strong> {teacher.phone}</p>
              <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                {teacher.status}
              </span>
            </div>
            <div className="mt-4 flex space-x-2">
              <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg text-sm">View Details</button>
              <button className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 rounded-lg text-sm">Edit</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeachersPage;