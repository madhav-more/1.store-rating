import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { removeNotification } from '../../store/slices/uiSlice';

const Notification = () => {
  const dispatch = useDispatch();
  const { notifications } = useSelector((state) => state.ui);

  useEffect(() => {
    notifications.forEach(notification => {
      if (notification.autoClose !== false) {
        const timer = setTimeout(() => {
          dispatch(removeNotification(notification.id));
        }, notification.duration || 5000);

        return () => clearTimeout(timer);
      }
    });
  }, [notifications, dispatch]);

  const getNotificationColor = (type) => {
    switch (type) {
      case 'success':
        return 'from-green-400 to-green-600';
      case 'error':
        return 'from-red-400 to-red-600';
      case 'warning':
        return 'from-yellow-400 to-yellow-600';
      case 'info':
      default:
        return 'from-neon-blue to-neon-purple';
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      <AnimatePresence>
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: 100, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className={`
              relative max-w-sm w-full glass-dark rounded-lg p-4 
              border-l-4 border-gradient-to-b ${getNotificationColor(notification.type)}
              shadow-lg backdrop-blur-lg
            `}
          >
            <div className="flex items-start">
              <div className="flex-1">
                {notification.title && (
                  <h4 className="text-sm font-semibold text-white mb-1">
                    {notification.title}
                  </h4>
                )}
                <p className="text-sm text-gray-300">
                  {notification.message}
                </p>
              </div>
              <button
                onClick={() => dispatch(removeNotification(notification.id))}
                className="ml-3 text-gray-400 hover:text-white transition-colors"
              >
                <XMarkIcon className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default Notification;
