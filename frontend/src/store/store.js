import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import storesReducer from './slices/storesSlice';
import ratingsReducer from './slices/ratingsSlice';
import uiReducer from './slices/uiSlice';
import adminReducer from './slices/adminSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    stores: storesReducer,
    ratings: ratingsReducer,
    ui: uiReducer,
    admin: adminReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export default store;
