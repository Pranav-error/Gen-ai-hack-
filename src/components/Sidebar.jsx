import {
  AlertTriangle, // New Icon
  BedDouble // New Icon
  ,
  BookOpen,
  Brain,
  Calendar,
  ClipboardCheck,
  Heart,
  LayoutDashboard,
  LogOut,
  MapPin,
  MessageCircle,
  Phone,
  Settings,
  Shield,
  User,
  Users,
  X
} from 'lucide-react';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Sidebar = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const mainFeatures = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Brain, label: 'Mental Health Screening', path: '/screening' },
    { icon: BookOpen, label: 'Resources Hub', path: '/resources' },
    { icon: MessageCircle, label: 'AI Wellness Chat', path: '/ai-chat' },
    { icon: Users, label: 'Peer Community', path: '/community' },
    { icon: Calendar, label: 'Book Counseling', path: '/counseling' },
  ];

  const wellnessTools = [
    { icon: MapPin, label: 'Campus Mood Map', path: '/mood-map' },
    { icon: Heart, label: 'Wellness Twin', path: '/wellness-twin' },
    { icon: Shield, label: 'Privacy Center', path: '/privacy' },
  ];

  // New Assessments Section
  const assessments = [
      { icon: ClipboardCheck, label: 'Stress & Anxiety Test', path: '/stress-test'},
      { icon: BedDouble, label: 'Sleep Quality Quiz', path: '/sleep-quiz'},
  ];

  const administration = [
    { icon: User, label: 'Admin Dashboard', path: '/admin' },
    { icon: Settings, label: 'Institution Settings', path: '/settings' },
  ];

  const MenuItem = ({ icon: Icon, label, path, isActive }) => (
    <button
      onClick={() => navigate(path)}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
        isActive 
          ? 'bg-blue-100 text-blue-700' 
          : 'text-gray-600 hover:bg-gray-100'
      }`}
    >
      <Icon className="h-5 w-5" />
      <span className="font-medium">{label}</span>
    </button>
  );

  const CrisisModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-8 text-center relative">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
                <X className="h-6 w-6" />
            </button>
            <div className="mx-auto bg-red-100 rounded-full h-16 w-16 flex items-center justify-center mb-6">
                <Phone className="h-8 w-8 text-red-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Immediate Help is Available</h2>
            <p className="text-gray-600 mb-6">
                If you are in a crisis or any other person may be in danger, please contact the national helpline.
            </p>
            <div className="border border-gray-200 rounded-lg p-4">
                <p className="text-gray-500 text-sm">Govt. of India National Helpline</p>
                <a href="tel:1800-599-0019" className="text-2xl font-bold text-blue-600 hover:underline">
                    1800-599-0019
                </a>
                <p className="text-gray-500 text-xs mt-1">(KIRAN Mental Health Helpline)</p>
            </div>
        </div>
    </div>
  );

  return (
    <>
      {isModalOpen && <CrisisModal />}
      <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 rounded-lg p-2">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">MindWell</h1>
              <p className="text-sm text-gray-500">Digital Wellness Platform</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-4">
          <div className="space-y-1">
            <h3 className="px-4 text-sm font-semibold text-gray-500 uppercase tracking-wide">Main Features</h3>
            {mainFeatures.map((item) => (
              <MenuItem
                key={item.path}
                icon={item.icon}
                label={item.label}
                path={item.path}
                isActive={location.pathname === item.path}
              />
            ))}
          </div>

          <div className="mt-6 space-y-1">
             <h3 className="px-4 text-sm font-semibold text-gray-500 uppercase tracking-wide">Wellness Tools</h3>
            {wellnessTools.map((item) => (
              <MenuItem
                key={item.path}
                icon={item.icon}
                label={item.label}
                path={item.path}
                isActive={location.pathname === item.path}
              />
            ))}
          </div>
          
          {/* New Assessments Section Rendered */}
          <div className="mt-6 space-y-1">
             <h3 className="px-4 text-sm font-semibold text-gray-500 uppercase tracking-wide">Assessments</h3>
            {assessments.map((item) => (
              <MenuItem
                key={item.path}
                icon={item.icon}
                label={item.label}
                path={item.path}
                isActive={location.pathname === item.path}
              />
            ))}
          </div>

          {user?.role === 'admin' && (
            <div className="mt-6 space-y-1">
               <h3 className="px-4 text-sm font-semibold text-gray-500 uppercase tracking-wide">Administration</h3>
              {administration.map((item) => (
                <MenuItem
                  key={item.path}
                  icon={item.icon}
                  label={item.label}
                  path={item.path}
                  isActive={location.pathname === item.path}
                />
              ))}
            </div>
          )}
        </div>

        {/* Crisis Support */}
        <div className="p-4 border-t border-gray-200">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <div className="flex items-center space-x-2 mb-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <h4 className="font-semibold text-red-800">Crisis Support</h4>
            </div>
            <p className="text-sm text-red-700 mb-3">24/7 Emergency Help</p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full bg-red-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-red-700"
            >
              Get Help Now
            </button>
          </div>

          {/* User Info & Logout */}
          <div className="space-y-2">
            <div className="flex items-center space-x-3 px-2 py-2">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
                <p className="text-xs text-gray-500 truncate">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="w-full flex items-center space-x-2 px-2 py-2 text-red-600 hover:bg-red-50 rounded-lg"
            >
              <LogOut className="h-4 w-4" />
              <span className="text-sm font-medium">Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;

