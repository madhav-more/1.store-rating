import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:4000/api/ratings';

const initialState = {
  ratings: [],
  userRatings: [],
  currentRating: null,
  isLoading: false,
  isSuccess: false,
  isError: false,
  message: '',
  pagination: {
    currentPage: 1,
    totalPages: 1,
    total: 0
  }
};

// Submit or update rating
export const submitRating = createAsyncThunk(
  'ratings/submit',
  async ({ storeId, rating, comment }, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      
      const response = await axios.post(`${API_URL}/${storeId}`, { rating, comment }, config);
      return response.data;
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get user's rating for a store
export const getUserRatingForStore = createAsyncThunk(
  'ratings/getUserRatingForStore',
  async (storeId, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      
      const response = await axios.get(`${API_URL}/${storeId}/user`, config);
      return response.data;
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get user's ratings
export const getUserRatings = createAsyncThunk(
  'ratings/getUserRatings',
  async ({ page = 1, limit = 10 }, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      
      const response = await axios.get(`${API_URL}/user?page=${page}&limit=${limit}`, config);
      return response.data;
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get store ratings
export const getStoreRatings = createAsyncThunk(
  'ratings/getStoreRatings',
  async ({ storeId, page = 1, limit = 10 }, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      
      const response = await axios.get(`${API_URL}/store/${storeId}?page=${page}&limit=${limit}`, config);
      return response.data;
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Delete rating
export const deleteRating = createAsyncThunk(
  'ratings/delete',
  async (ratingId, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      
      await axios.delete(`${API_URL}/${ratingId}`, config);
      return { ratingId };
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);


// Create updateRating function for editing existing ratings
export const updateRating = createAsyncThunk(
  'ratings/update',
  async ({ ratingId, rating, comment }, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      
      const response = await axios.put(`${API_URL}/${ratingId}`, { rating, comment }, config);
      return response.data;
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Add updateRating to the slice extraReducers
const ratingsSliceWithUpdate = createSlice({
  name: 'ratings',
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.message = '';
    },
    clearCurrentRating: (state) => {
      state.currentRating = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitRating.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(submitRating.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.message = action.payload.message;
        // Update or add rating in the ratings array
        const existingIndex = state.ratings.findIndex(r => r.user === action.payload.rating.user && r.store === action.payload.rating.store);
        if (existingIndex !== -1) {
          state.ratings[existingIndex] = action.payload.rating;
        } else {
          state.ratings.unshift(action.payload.rating);
        }
      })
      .addCase(submitRating.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(getUserRatingForStore.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getUserRatingForStore.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.currentRating = action.payload;
      })
      .addCase(getUserRatingForStore.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        state.currentRating = null;
      })
      .addCase(getUserRatings.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getUserRatings.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.userRatings = action.payload.ratings;
        state.pagination = {
          currentPage: action.payload.currentPage,
          totalPages: action.payload.totalPages,
          total: action.payload.total
        };
      })
      .addCase(getUserRatings.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(getStoreRatings.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getStoreRatings.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.ratings = action.payload.ratings;
        state.pagination = {
          currentPage: action.payload.currentPage,
          totalPages: action.payload.totalPages,
          total: action.payload.total
        };
      })
      .addCase(getStoreRatings.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(deleteRating.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteRating.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.message = 'Rating deleted successfully';
        state.ratings = state.ratings.filter(rating => rating._id !== action.payload.ratingId);
        state.userRatings = state.userRatings.filter(rating => rating._id !== action.payload.ratingId);
      })
      .addCase(deleteRating.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(updateRating.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateRating.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.message = action.payload.message;
        // Update rating in both arrays
        const ratingIndex = state.ratings.findIndex(r => r._id === action.payload.rating._id);
        if (ratingIndex !== -1) {
          state.ratings[ratingIndex] = action.payload.rating;
        }
        const userRatingIndex = state.userRatings.findIndex(r => r._id === action.payload.rating._id);
        if (userRatingIndex !== -1) {
          state.userRatings[userRatingIndex] = action.payload.rating;
        }
      })
      .addCase(updateRating.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

// Export alias for getUserRating to match component imports
export const getUserRating = getUserRatingForStore;

export const { reset, clearCurrentRating } = ratingsSliceWithUpdate.actions;
export default ratingsSliceWithUpdate.reducer;
