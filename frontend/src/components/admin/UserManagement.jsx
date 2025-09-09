import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { 
  UsersIcon, 
  PlusIcon, 
  MagnifyingGlassIcon,
  FunnelIcon
} from '@heroicons/react/24/outline';
import { getAllUsers, addUser, reset } from '../../store/slices/adminSlice';
import { addNotification } from '../../store/slices/uiSlice';

const UserManagement = () => {
  const dispatch = useDispatch();
  const { users, isLoading, isSuccess, message, pagination } = useSelector((state) => state.admin);
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
    role: 'user',
    storeName: '',
    storeAddress: ''
  });

  useEffect(() => {
    dispatch(getAllUsers({ 
      page: currentPage, 
      search: searchTerm, 
      role: roleFilter 
    }));
  }, [dispatch, currentPage, searchTerm, roleFilter]);

  useEffect(() => {
    if (isSuccess && message === 'User added successfully') {
      dispatch(addNotification({
        type: 'success',
        message: message
      }));
      setShowAddForm(false);
      setFormData({
        name: '',
        email: '',
        password: '',
        address: '',
        role: 'user',
        storeName: '',
        storeAddress: ''
      });
      dispatch(reset());
    }
  }, [isSuccess, message, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addUser(formData));
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const getRoleBadge = (role) => {
    const styles = {
      admin: 'bg-red-500/20 text-red-400 border-red-500/30',
      user: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      store_owner: 'bg-purple-500/20 text-purple-400 border-purple-500/30'
    };
    
    const labels = {
      admin: 'Admin',
      user: 'User',
      store_owner: 'Store Owner'
    };

    return (
      <span className={`px-2 py-1 text-xs font-medium rounded border ${styles[role]}`}>
        {labels[role]}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <UsersIcon className="w-8 h-8 text-neon-purple mr-3" />
          <h2 className="text-2xl font-bold text-neon-purple">User Management</h2>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="btn-neon px-4 py-2 rounded-lg flex items-center"
        >
          <PlusIcon className="w-4 h-4 mr-2" />
          Add User
        </button>
      </div>

      {/* Search and Filters */}
      <div className="glass-dark p-4 rounded-xl border border-neon-purple/20">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search users by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-cyber w-full pl-10 pr-4 py-2 rounded-lg"
            />
          </div>
          <div className="flex items-center space-x-2">
            <FunnelIcon className="w-4 h-4 text-gray-400" />
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="input-cyber px-3 py-2 rounded-lg"
            >
              <option value="all">All Roles</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
              <option value="store_owner">Store Owner</option>
            </select>
          </div>
        </div>
      </div>

      {/* Users List */}
      <div className="glass-dark rounded-xl border border-neon-purple/20 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-cyber-gray">
              <tr>
                <th className="text-left p-4 text-neon-purple font-semibold">Name</th>
                <th className="text-left p-4 text-neon-purple font-semibold">Email</th>
                <th className="text-left p-4 text-neon-purple font-semibold">Role</th>
                <th className="text-left p-4 text-neon-purple font-semibold">Address</th>
                <th className="text-left p-4 text-neon-purple font-semibold">Joined</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="text-center py-8">
                    <div className="spinner mx-auto" />
                  </td>
                </tr>
              ) : users.length > 0 ? (
                users.map((user) => (
                  <motion.tr
                    key={user._id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="border-t border-cyber-gray hover:bg-cyber-gray/30 transition-colors"
                  >
                    <td className="p-4">
                      <div>
                        <p className="text-white font-medium">{user.name}</p>
                        {user.storeName && (
                          <p className="text-gray-400 text-sm">Store: {user.storeName}</p>
                        )}
                      </div>
                    </td>
                    <td className="p-4 text-gray-300">{user.email}</td>
                    <td className="p-4">{getRoleBadge(user.role)}</td>
                    <td className="p-4 text-gray-300 max-w-xs truncate">{user.address}</td>
                    <td className="p-4 text-gray-300">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-gray-400">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="p-4 border-t border-cyber-gray flex justify-center">
            <div className="flex space-x-2">
              {[...Array(pagination.totalPages)].map((_, index) => (
                <button
                  key={index + 1}
                  onClick={() => setCurrentPage(index + 1)}
                  className={`px-3 py-1 rounded ${
                    currentPage === index + 1
                      ? 'bg-neon-purple text-black'
                      : 'bg-cyber-gray text-gray-300 hover:bg-cyber-light'
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Add User Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-dark p-6 rounded-2xl border border-neon-purple/30 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto"
          >
            <h3 className="text-xl font-bold text-neon-purple mb-4">Add New User</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Role</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  className="input-cyber w-full p-3 rounded-lg"
                  required
                >
                  <option value="admin">Admin</option>
                  <option value="user">User</option>
                  <option value="store_owner">Store Owner</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Full Name (20-60 characters)
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  minLength="20"
                  maxLength="60"
                  className="input-cyber w-full p-3 rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="input-cyber w-full p-3 rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Password (8-16 chars, 1 uppercase, 1 special)
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  minLength="8"
                  maxLength="16"
                  className="input-cyber w-full p-3 rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Address (max 400 characters)
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  maxLength="400"
                  rows="2"
                  className="input-cyber w-full p-3 rounded-lg resize-none"
                  required
                />
              </div>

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
                      onChange={handleInputChange}
                      minLength="20"
                      maxLength="60"
                      className="input-cyber w-full p-3 rounded-lg"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Store Address (max 400 characters)
                    </label>
                    <textarea
                      name="storeAddress"
                      value={formData.storeAddress}
                      onChange={handleInputChange}
                      maxLength="400"
                      rows="2"
                      className="input-cyber w-full p-3 rounded-lg resize-none"
                      required
                    />
                  </div>
                </>
              )}

              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-neon flex-1 py-2 rounded-lg disabled:opacity-50"
                >
                  {isLoading ? <div className="spinner mx-auto" /> : 'Add User'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 py-2 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
