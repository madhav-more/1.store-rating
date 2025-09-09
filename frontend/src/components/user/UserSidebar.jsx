import { Link, useLocation } from 'react-router-dom';
import { 
  HomeIcon,
  BuildingStorefrontIcon, 
  StarIcon,
  UserIcon
} from '@heroicons/react/24/outline';

const UserSidebar = ({ isOpen = true, onToggle }) => {
  const location = useLocation();

  const menuItems = [
    {
      name: 'Overview',
      path: '/user',
      icon: HomeIcon,
      color: 'text-neon-blue'
    },
    {
      name: 'Browse Stores',
      path: '/user/stores',
      icon: BuildingStorefrontIcon,
      color: 'text-neon-purple'
    },
    {
      name: 'My Ratings',
      path: '/user/ratings',
      icon: StarIcon,
      color: 'text-neon-pink'
    },
    {
      name: 'Profile',
      path: '/user/profile',
      icon: UserIcon,
      color: 'text-neon-green'
    }
  ];

  const isActive = (path) => {
    if (path === '/user') {
      return location.pathname === '/user' || location.pathname === '/user/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden" 
          onClick={onToggle}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed left-0 top-0 h-full w-64 glass-dark border-r border-neon-blue/30 z-50 transition-transform duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0
      `}>
        <div className="p-6">
          {/* Logo */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-neon font-orbitron">
              STORE RATING
            </h2>
            <p className="text-sm text-gray-400 mt-1">User Portal</p>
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

          {/* User Status */}
          <div className="mt-8 p-4 glass-dark rounded-lg border border-green-500/30">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-400 text-sm font-medium">Connected</span>
            </div>
            <p className="text-xs text-gray-400 mt-1">Ready to explore stores</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserSidebar;
