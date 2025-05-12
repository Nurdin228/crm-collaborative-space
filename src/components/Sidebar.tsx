
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  FileText, 
  MessageSquare, 
  BarChart2, 
  PieChart, 
  Video, 
  User, 
  LogOut, 
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  isCollapsed: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, toggleSidebar }) => {
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Documents', href: '/documents', icon: FileText },
    { name: 'Chats', href: '/chats', icon: MessageSquare },
    { name: 'Reports', href: '/reports', icon: BarChart2 },
    { name: 'KPI', href: '/kpi', icon: PieChart },
    { name: 'Zoom', href: '/zoom', icon: Video },
    { name: 'Profile', href: '/profile', icon: User },
    { name: 'Logout', href: '/logout', icon: LogOut },
  ];

  return (
    <div 
      className={`fixed top-16 left-0 h-[calc(100vh-64px)] bg-white border-r border-gray-200 z-10 transition-all duration-300 ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      <div className="p-4 flex flex-col h-full">
        <div className="mb-8 flex justify-end">
          <button 
            onClick={toggleSidebar}
            className="p-1 rounded-full hover:bg-gray-100"
          >
            {isCollapsed ? 
              <ChevronRight className="h-5 w-5 text-gray-500" /> : 
              <ChevronLeft className="h-5 w-5 text-gray-500" />
            }
          </button>
        </div>
        
        <nav className="space-y-1 flex-1">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center p-2 rounded-md ${
                  isActive ? 'bg-crm-red text-white' : 'text-crm-gray hover:bg-gray-100'
                }`}
              >
                <item.icon className={`h-5 w-5 ${isCollapsed ? 'mx-auto' : 'mr-3'}`} />
                {!isCollapsed && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
