import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../utils/api';

export const fetchPlayers = createAsyncThunk(
  'players/fetchPlayers',
  async ({ page = 1, perPage = 20, search = '' }, { rejectWithValue }) => {
    try {
      const response = await api.getPlayers({
        page,
        per_page: perPage,
        search,
      });

      return response.data?.data ?? [];
    } catch (error) {
      console.error('API Error:', error);
      return rejectWithValue(error.message || 'Failed to fetch players');
    }
  }
);

const playersSlice = createSlice({
  name: 'players',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
    currentPage: 1,
    searchTerm: '',
    filters: {
      team: '',
      position: '',
    },
    hasMore: true,
    darkMode: false,
  },
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
      state.currentPage = 1;
      state.items = [];
      state.hasMore = true;
    },
    clearPlayers: (state) => {
      state.items = [];
      state.currentPage = 1;
      state.hasMore = true;
    },
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlayers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchPlayers.fulfilled, (state, action) => {
        state.status = 'succeeded';

        if (state.currentPage === 1) {
          state.items = action.payload;
        } else {
          state.items.push(...action.payload);
        }

        state.hasMore = action.payload.length > 0;
        state.currentPage += 1;
      })
      .addCase(fetchPlayers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export const {
  setSearchTerm,
  clearPlayers,
  toggleDarkMode,
} = playersSlice.actions;

export default playersSlice.reducer;