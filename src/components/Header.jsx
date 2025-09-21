import { Bell, ChevronDown, Globe, LogOut, Search, Settings } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Header = ({ user, onLogout }) => {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsProfileOpen(false);
    onLogout();
  };

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Search Bar */}
        <div className="flex-1 max-w-lg">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search resources, ask a question..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Language Selector (Placeholder) */}
          <div className="flex items-center space-x-2 text-gray-600">
            <Globe className="h-5 w-5" />
            <span className="text-sm font-medium">English</span>
          </div>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                3
              </span>
            </button>
            {isNotificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border z-10">
                <div className="p-4 font-semibold border-b">Notifications</div>
                <div className="p-2 space-y-2">
                    <p className="text-sm p-2 rounded hover:bg-gray-100">Welcome to MindWell! Explore our resources to get started.</p>
                    <p className="text-sm p-2 rounded hover:bg-gray-100">Your GAD-7 assessment results are ready to view.</p>
                    <p className="text-sm p-2 rounded hover:bg-gray-100">A new post in the 'exam-stress' community is trending.</p>
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center space-x-2 p-1 rounded-lg hover:bg-gray-100"
            >
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-medium text-sm">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </span>
              </div>
              <span className="hidden md:block text-sm font-medium text-gray-900">{user?.name || 'User'}</span>
              <ChevronDown className="h-4 w-4 text-gray-500" />
            </button>
            {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border z-10">
                    <div className="p-2">
                        <button onClick={() => { navigate('/profile'); setIsProfileOpen(false); }} className="w-full text-left flex items-center space-x-2 px-3 py-2 text-sm rounded hover:bg-gray-100">
                            <Settings className="h-4 w-4" />
                            <span>My Profile</span>
                        </button>
                        <button onClick={handleLogout} className="w-full text-left flex items-center space-x-2 px-3 py-2 text-sm rounded text-red-600 hover:bg-red-50">
                            <LogOut className="h-4 w-4" />
                            <span>Sign Out</span>
                        </button>
                    </div>
                </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
