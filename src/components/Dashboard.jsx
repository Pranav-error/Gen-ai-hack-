import axios from 'axios';
import {
  Activity,
  Award,
  BookOpen,
  Brain,
  Calendar,
  Clock,
  MessageCircle,
  Users
} from 'lucide-react';
import { useEffect, useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

const Dashboard = ({ user, onLogout }) => {
  const [stats, setStats] = useState({
    user_credits: 0,
    assessments_completed: 0,
    community_posts: 0,
    upcoming_appointments: 0,
    active_members: 2847,
    posts_today: 156,
    replies_today: 428
  });

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const response = await axios.get('/api/dashboard-stats');
      setStats(response.data);
    } catch (error) {
      console.error('Failed to fetch dashboard stats:', error);
    }
  };

  const quickActions = [
    {
      icon: Brain,
      title: 'Mental Health Screening',
      description: 'Take GAD-7 or PHQ-8 assessments',
      color: 'bg-blue-500',
      path: '/screening'
    },
    {
      icon: BookOpen,
      title: 'Resources Hub',
      description: 'Explore curated mental health resources',
      color: 'bg-green-500',
      path: '/resources'
    },
    {
      icon: MessageCircle,
      title: 'AI Wellness Chat',
      description: 'Chat with your AI wellness companion',
      color: 'bg-purple-500',
      path: '/ai-chat'
    },
    {
      icon: Users,
      title: 'Peer Community',
      description: 'Connect with others anonymously',
      color: 'bg-orange-500',
      path: '/community'
    },
    {
      icon: Calendar,
      title: 'Book Counseling',
      description: 'Schedule a session with a professional',
      color: 'bg-red-500',
      path: '/counseling'
    }
  ];

  const StatCard = ({ icon: Icon, title, value, subtitle, color = 'text-blue-600' }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className={`text-2xl font-bold ${color} mt-1`}>{value}</p>
          {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
        </div>
        <div className={`p-3 rounded-full bg-gray-100`}>
          <Icon className="h-6 w-6 text-gray-600" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar user={user} onLogout={onLogout} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={user} />
        
        <main className="flex-1 overflow-y-auto p-6">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome back, {user?.name}! 👋
            </h1>
            <p className="text-gray-600">
              Here's your mental wellness dashboard. How are you feeling today?
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              icon={Award}
              title="Your Credits"
              value={stats.user_credits}
              subtitle="₹60 per 100 credits"
              color="text-green-600"
            />
            <StatCard
              icon={Activity}
              title="Assessments Completed"
              value={stats.assessments_completed}
              subtitle="Mental health screenings"
              color="text-blue-600"
            />
            <StatCard
              icon={Users}
              title="Community Posts"
              value={stats.community_posts}
              subtitle="Total discussions"
              color="text-purple-600"
            />
            <StatCard
              icon={Clock}
              title="Upcoming Sessions"
              value={stats.upcoming_appointments}
              subtitle="Counseling appointments"
              color="text-red-600"
            />
          </div>

          {/* Quick Actions */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {quickActions.map((action, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => window.location.href = action.path}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-lg ${action.color}`}>
                      <action.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{action.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{action.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Community Stats */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Community Activity</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{String(stats.active_members)}</div>
                <div className="text-sm text-gray-600">Active Members</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{stats.posts_today}</div>
                <div className="text-sm text-gray-600">Posts Today</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{stats.replies_today}</div>
                <div className="text-sm text-gray-600">Replies Today</div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;