import { Wrench } from 'lucide-react';
import Header from './Header';
import Sidebar from './Sidebar';

const PlaceholderPage = ({ user, onLogout, title = "Feature Coming Soon" }) => {
 
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar user={user} onLogout={onLogout} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={user} />
        <main className="flex-1 flex items-center justify-center text-center p-6">
          <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-200">
            <Wrench className="h-16 w-16 text-blue-600 mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{title}</h1>
            <p className="text-gray-600 max-w-md mx-auto">
              This feature is currently under construction. Stay tuned for exciting updates as we continue to build out the MindWell platform!
            </p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PlaceholderPage;