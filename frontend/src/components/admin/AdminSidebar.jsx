import { Link, useLocation } from 'react-router-dom';
import { 
  ChartBarIcon, 
  UsersIcon, 
  BuildingStorefrontIcon
} from '@heroicons/react/24/outline';

const AdminSidebar = () => {
  const location = useLocation();

  const menuItems = [
    {
      name: 'Overview',
      path: '/admin',
      icon: ChartBarIcon,
      color: 'text-neon-blue'
    },
    {
      name: 'User Management',
      path: '/admin/users',
      icon: UsersIcon,
      color: 'text-neon-purple'
    },
    {
      name: 'Store Management',
      path: '/admin/stores',
      icon: BuildingStorefrontIcon,
      color: 'text-neon-pink'
    }
  ];

  const isActive = (path) => {
    if (path === '/admin') {
      return location.pathname === '/admin' || location.pathname === '/admin/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="fixed left-0 top-0 h-full w-64 glass-dark border-r border-neon-blue/30 z-20">
      <div className="p-6">
        {/* Logo */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-neon font-orbitron">
            STORE RATING
          </h2>
          <p className="text-sm text-gray-400 mt-1">Admin Portal</p>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  flex items-center space-x-3 p-3 rounded-lg transition-all duration-200
                  ${active 
                    ? 'glass border border-neon-blue/50 shadow-lg shadow-neon-blue/20' 
                    : 'hover:glass-dark hover:border-neon-blue/30'
                  }
                `}
              >
                <Icon 
                  className={`w-5 h-5 ${active ? 'text-neon-blue' : item.color} transition-colors`} 
                />
                <span 
                  className={`font-medium ${active ? 'text-neon-blue' : 'text-gray-300'} transition-colors`}
                >
                  {item.name}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* System Status */}
        <div className="mt-8 p-4 glass-dark rounded-lg border border-green-500/30">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-green-400 text-sm font-medium">System Online</span>
          </div>
          <p className="text-xs text-gray-400 mt-1">All services operational</p>
        </div>
      </div>
    </div>
  );
};

export default AdminSidebar;
