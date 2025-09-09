import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
import { register, reset } from '../../store/slices/authSlice';
import { addNotification } from '../../store/slices/uiSlice';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
    role: 'user',
    storeName: '',
    storeAddress: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isLoading, isError, isSuccess, message } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isError) {
      dispatch(addNotification({
        type: 'error',
        message: message
      }));
    }

    if (isSuccess && user) {
      dispatch(addNotification({
        type: 'success',
        message: 'Registration successful!'
      }));
      
      // Navigate based on role
      const dashboardRoutes = {
        admin: '/admin',
        user: '/user',
        store_owner: '/store-owner'
      };
      navigate(dashboardRoutes[user.role]);
    }

    dispatch(reset());
  }, [user, isError, isSuccess, message, navigate, dispatch]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(register(formData));
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 relative z-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Register Card */}
        <div className="glass-dark p-8 rounded-2xl border border-neon-blue/30 shadow-2xl">
          <div className="text-center mb-8">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl font-bold text-neon font-orbitron mb-2"
            >
              JOIN THE ROXILER
            </motion.h1>
            <p className="text-gray-400">Create your account based on role</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Select Role
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: 'admin', label: 'Admin' },
                  { value: 'user', label: 'User' },
                  { value: 'store_owner', label: 'Store Owner' }
                ].map((role) => (
                  <motion.button
                    key={role.value}
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setFormData({ ...formData, role: role.value })}
                    className={`
                      p-2 rounded-lg text-xs font-medium transition-all duration-300
                      ${formData.role === role.value
                        ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white shadow-lg'
                        : 'bg-cyber-gray hover:bg-cyber-light text-gray-300'
                      }
                    `}
                  >
                    {role.label}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Name Input */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Full Name (20-60 characters)
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                minLength="20"
                maxLength="60"
                className="input-cyber w-full p-3 rounded-lg focus:outline-none text-sm"
                placeholder="Enter your full name"
              />
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="input-cyber w-full p-3 rounded-lg focus:outline-none text-sm"
                placeholder="Enter your email"
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Password (8-16 chars, 1 uppercase, 1 special)
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength="8"
                  maxLength="16"
                  className="input-cyber w-full p-3 rounded-lg focus:outline-none pr-10 text-sm"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-neon-blue"
                >
                  {showPassword ? (
                    <EyeSlashIcon className="w-4 h-4" />
                  ) : (
                    <EyeIcon className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Address Input */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Address (max 400 characters)
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                maxLength="400"
                rows="2"
                className="input-cyber w-full p-3 rounded-lg focus:outline-none text-sm resize-none"
                placeholder="Enter your address"
              />
            </div>

            {/* Store-specific fields */}
            {formData.role === 'store_owner' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Store Name (20-60 characters)
                  </label>
                  <input
                    type="text"
                    name="storeName"
                    value={formData.storeName}
                    onChange={handleChange}
                    required
                    minLength="20"
                    maxLength="60"
                    className="input-cyber w-full p-3 rounded-lg focus:outline-none text-sm"
                    placeholder="Enter your store name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Store Address (max 400 characters)
                  </label>
                  <textarea
                    name="storeAddress"
                    value={formData.storeAddress}
                    onChange={handleChange}
                    required
                    maxLength="400"
                    rows="2"
                    className="input-cyber w-full p-3 rounded-lg focus:outline-none text-sm resize-none"
                    placeholder="Enter your store address"
                  />
                </div>
              </>
            )}

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-neon w-full p-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed mt-6"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="spinner mr-2" />
                  Creating Account...
                </div>
              ) : (
                'REGISTER'
              )}
            </motion.button>

            {/* Login Link */}
            <div className="text-center">
              <p className="text-gray-400 text-sm">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="text-neon-blue hover:text-neon-purple transition-colors font-medium"
                >
                  Login here
                </Link>
              </p>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
