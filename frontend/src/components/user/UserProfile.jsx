import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { 
  UserIcon,
  KeyIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  EyeIcon,
  EyeSlashIcon
} from '@heroicons/react/24/outline';
import { updatePassword } from '../../store/slices/authSlice';
import { addNotification } from '../../store/slices/uiSlice';

const UserProfile = () => {
  const dispatch = useDispatch();
  const { user, isLoading } = useSelector((state) => state.auth);
  
  const [activeTab, setActiveTab] = useState('profile');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value
    });
  };

  const validatePassword = (password) => {
    const minLength = password.length >= 8 && password.length <= 16;
    const hasUppercase = /[A-Z]/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    return {
      minLength,
      hasUppercase,
      hasSpecial,
      isValid: minLength && hasUppercase && hasSpecial
    };
  };

  const passwordValidation = validatePassword(passwordData.newPassword);

  const handleSubmitPassword = async (e) => {
    e.preventDefault();
    
    if (!passwordValidation.isValid) {
      dispatch(addNotification({
        type: 'error',
        message: 'Password does not meet requirements'
      }));
      return;
    }
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      dispatch(addNotification({
        type: 'error',
        message: 'New passwords do not match'
      }));
      return;
    }
    
    try {
      await dispatch(updatePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword
      })).unwrap();
      
      dispatch(addNotification({
        type: 'success',
        message: 'Password updated successfully!'
      }));
      
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } catch (error) {
      dispatch(addNotification({
        type: 'error',
        message: error.message || 'Failed to update password'
      }));
    }
  };

  const tabs = [
    { id: 'profile', name: 'Profile Info', icon: UserIcon },
    { id: 'password', name: 'Change Password', icon: KeyIcon }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center">
        <UserIcon className="w-8 h-8 text-neon-green mr-3" />
        <h2 className="text-2xl font-bold text-neon-green">Profile Settings</h2>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 glass-dark p-1 rounded-lg border border-neon-green/20 w-fit">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200
                ${activeTab === tab.id 
                  ? 'bg-neon-green/20 text-neon-green border border-neon-green/50' 
                  : 'text-gray-400 hover:text-white hover:bg-cyber-gray/30'
                }
              `}
            >
              <Icon className="w-4 h-4" />
              <span className="font-medium">{tab.name}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {activeTab === 'profile' && (
          <div className="glass-dark p-6 rounded-xl border border-neon-green/20">
            <h3 className="text-xl font-semibold text-neon-green mb-6">Profile Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={user?.name || ''}
                  disabled
                  className="input-cyber w-full p-3 rounded-lg bg-cyber-gray/20 cursor-not-allowed"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={user?.email || ''}
                  disabled
                  className="input-cyber w-full p-3 rounded-lg bg-cyber-gray/20 cursor-not-allowed"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Role
                </label>
                <input
                  type="text"
                  value={user?.role === 'user' ? 'Regular User' : user?.role || ''}
                  disabled
                  className="input-cyber w-full p-3 rounded-lg bg-cyber-gray/20 cursor-not-allowed"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Member Since
                </label>
                <input
                  type="text"
                  value={user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : ''}
                  disabled
                  className="input-cyber w-full p-3 rounded-lg bg-cyber-gray/20 cursor-not-allowed"
                />
              </div>
            </div>
            
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Address
              </label>
              <textarea
                value={user?.address || ''}
                disabled
                rows="3"
                className="input-cyber w-full p-3 rounded-lg bg-cyber-gray/20 cursor-not-allowed resize-none"
              />
            </div>
            
            <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
              <div className="flex items-center">
                <ExclamationCircleIcon className="w-5 h-5 text-blue-400 mr-2" />
                <p className="text-blue-400 text-sm">
                  Profile information cannot be edited directly. Contact support if you need to make changes.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'password' && (
          <div className="glass-dark p-6 rounded-xl border border-neon-green/20">
            <h3 className="text-xl font-semibold text-neon-green mb-6">Change Password</h3>
            
            <form onSubmit={handleSubmitPassword} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Current Password
                </label>
                <div className="relative">
                  <input
                    type={showCurrentPassword ? 'text' : 'password'}
                    name="currentPassword"
                    value={passwordData.currentPassword}
                    onChange={handlePasswordChange}
                    className="input-cyber w-full p-3 pr-10 rounded-lg"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    {showCurrentPassword ? (
                      <EyeSlashIcon className="w-5 h-5" />
                    ) : (
                      <EyeIcon className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  New Password
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    name="newPassword"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    className="input-cyber w-full p-3 pr-10 rounded-lg"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    {showNewPassword ? (
                      <EyeSlashIcon className="w-5 h-5" />
                    ) : (
                      <EyeIcon className="w-5 h-5" />
                    )}
                  </button>
                </div>
                
                {/* Password Requirements */}
                <div className="mt-3 space-y-2">
                  <div className={`flex items-center text-sm ${
                    passwordValidation.minLength ? 'text-green-400' : 'text-gray-500'
                  }`}>
                    <CheckCircleIcon className={`w-4 h-4 mr-2 ${
                      passwordValidation.minLength ? 'text-green-400' : 'text-gray-500'
                    }`} />
                    8-16 characters
                  </div>
                  <div className={`flex items-center text-sm ${
                    passwordValidation.hasUppercase ? 'text-green-400' : 'text-gray-500'
                  }`}>
                    <CheckCircleIcon className={`w-4 h-4 mr-2 ${
                      passwordValidation.hasUppercase ? 'text-green-400' : 'text-gray-500'
                    }`} />
                    At least one uppercase letter
                  </div>
                  <div className={`flex items-center text-sm ${
                    passwordValidation.hasSpecial ? 'text-green-400' : 'text-gray-500'
                  }`}>
                    <CheckCircleIcon className={`w-4 h-4 mr-2 ${
                      passwordValidation.hasSpecial ? 'text-green-400' : 'text-gray-500'
                    }`} />
                    At least one special character
                  </div>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Confirm New Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    className="input-cyber w-full p-3 pr-10 rounded-lg"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    {showConfirmPassword ? (
                      <EyeSlashIcon className="w-5 h-5" />
                    ) : (
                      <EyeIcon className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {passwordData.confirmPassword && passwordData.newPassword !== passwordData.confirmPassword && (
                  <p className="mt-1 text-sm text-red-400">Passwords do not match</p>
                )}
              </div>
              
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isLoading || !passwordValidation.isValid || passwordData.newPassword !== passwordData.confirmPassword}
                  className="btn-neon px-6 py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="spinner mr-2" />
                      Updating...
                    </div>
                  ) : (
                    'Update Password'
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default UserProfile;
