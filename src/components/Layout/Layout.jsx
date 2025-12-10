import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Home, Users, BookOpen, Calendar, DollarSign, 
  FileText, Bell, LogOut, Menu, X 
} from 'lucide-react';

const Layout = ({ children, currentUser, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = currentUser?.role === 'admin' ? [
    { id: 'dashboard', path: '/', icon: Home, label: 'Dashboard' },
    { id: 'students', path: '/students', icon: Users, label: 'Students' },
    { id: 'teachers', path: '/teachers', icon: Users, label: 'Teachers' },
    { id: 'classes', path: '/classes', icon: BookOpen, label: 'Classes' },
    { id: 'attendance', path: '/attendance', icon: Calendar, label: 'Attendance' },
    { id: 'exams', path: '/exams', icon: FileText, label: 'Examinations' },
    { id: 'fees', path: '/fees', icon: DollarSign, label: 'Fee Management' },
  ] : [
    { id: 'dashboard', path: '/', icon: Home, label: 'Dashboard' },
    { id: 'students', path: '/students', icon: Users, label: 'Students' },
    { id: 'fees', path: '/fees', icon: DollarSign, label: 'Fees' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className={`bg-indigo-900 text-white transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'} flex flex-col`}>
        <div className="p-4 flex items-center justify-between border-b border-indigo-800">
          {sidebarOpen && <span className="font-bold text-lg">Konongo School</span>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-indigo-800 rounded-lg">
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                  isActive ? 'bg-indigo-700' : 'hover:bg-indigo-800'
                }`}
              >
                <Icon className="w-5 h-5" />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-indigo-800">
          <button onClick={onLogout} className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-indigo-800 rounded-lg transition-all">
            <LogOut className="w-5 h-5" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-md p-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {menuItems.find(m => m.path === location.pathname)?.label || 'Dashboard'}
            </h1>
            <p className="text-sm text-gray-600">Welcome back, {currentUser.name}</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-gray-100 rounded-full relative">
              <Bell className="w-6 h-6 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                {currentUser.name.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;