import { configureStore } from '@reduxjs/toolkit';
import playersReducer from './playersSlice';

export const store = configureStore({
  reducer: {
    players: playersReducer,
  },
  devTools: process.env.NODE_ENV !== 'production',
});