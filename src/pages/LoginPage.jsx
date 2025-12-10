import React from 'react';
import { BookOpen, Users, Settings } from 'lucide-react';

const LoginPage = ({ onLogin }) => {
  const handleLogin = (role) => {
    const users = {
      admin: { role: 'admin', name: 'Administrator', email: 'admin@konongo.edu' },
      teacher: { role: 'teacher', name: 'Mr. Samuel Owusu', email: 'samuel@konongo.edu' },
      student: { role: 'student', name: 'Kwame Mensah', email: 'kwame@student.com' },
      parent: { role: 'parent', name: 'Mr. Mensah', email: 'parent@konongo.edu' }
    };
    onLogin(users[role]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <div className="bg-indigo-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">KONONGO SCHOOL</h1>
          <p className="text-gray-600 mt-2">Management System</p>
        </div>

        <div className="space-y-3">
          <button 
            onClick={() => handleLogin('admin')} 
            className="w-full bg-red-600 hover:bg-red-700 text-white py-3 px-4 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
          >
            <Settings className="w-5 h-5" />
            <span>Login as Admin</span>
          </button>
          
          <button 
            onClick={() => handleLogin('teacher')} 
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
          >
            <Users className="w-5 h-5" />
            <span>Login as Teacher</span>
          </button>
          
          <button 
            onClick={() => handleLogin('student')} 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
          >
            <BookOpen className="w-5 h-5" />
            <span>Login as Student</span>
          </button>
          
          <button 
            onClick={() => handleLogin('parent')} 
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 px-4 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
          >
            <Users className="w-5 h-5" />
            <span>Login as Parent</span>
          </button>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          Demo Mode - Click any role to explore the system
        </p>
      </div>
    </div>
  );
};

export default LoginPage;