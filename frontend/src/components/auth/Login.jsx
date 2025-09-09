import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
import { login, reset } from '../../store/slices/authSlice';
import { addNotification } from '../../store/slices/uiSlice';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'user'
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
        message: 'Login successful!'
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
    dispatch(login(formData));
  };

  // Simple test render first
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', position: 'relative', zIndex: 10, backgroundColor: '#0a0a0f' }}>
      <div style={{ backgroundColor: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(10px)', padding: '32px', borderRadius: '16px', border: '1px solid rgba(0,212,255,0.3)', maxWidth: '400px', width: '100%' }}>
        <h1 style={{ color: '#00d4ff', textAlign: 'center', fontSize: '24px', fontWeight: 'bold', marginBottom: '16px' }}>STORE RATING</h1>
        <p style={{ color: '#9ca3af', textAlign: 'center', marginBottom: '24px' }}>Access your digital realm</p>
        
        <form onSubmit={handleSubmit} style={{ marginBottom: '16px' }}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ color: '#d1d5db', fontSize: '14px', display: 'block', marginBottom: '8px' }}>Email</label>
            <input 
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
              style={{ 
                width: '100%', 
                padding: '12px', 
                backgroundColor: 'rgba(0,0,0,0.3)', 
                border: '1px solid rgba(0,212,255,0.3)', 
                borderRadius: '8px', 
                color: '#ffffff',
                outline: 'none'
              }}
            />
          </div>
          
          <div style={{ marginBottom: '24px' }}>
            <label style={{ color: '#d1d5db', fontSize: '14px', display: 'block', marginBottom: '8px' }}>Password</label>
            <input 
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
              style={{ 
                width: '100%', 
                padding: '12px', 
                backgroundColor: 'rgba(0,0,0,0.3)', 
                border: '1px solid rgba(0,212,255,0.3)', 
                borderRadius: '8px', 
                color: '#ffffff',
                outline: 'none'
              }}
            />
          </div>
          
          <button 
            type="submit"
            disabled={isLoading}
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: 'transparent',
              border: '2px solid #00d4ff',
              color: '#00d4ff',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer',
              textTransform: 'uppercase'
            }}
          >
            {isLoading ? 'Loading...' : 'LOGIN'}
          </button>
        </form>
        
        <div style={{ textAlign: 'center' }}>
          <Link to="/register" style={{ color: '#00d4ff', fontSize: '14px', textDecoration: 'none' }}>
            Don't have an account? Register here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
