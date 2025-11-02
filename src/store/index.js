import { configureStore } from '@reduxjs/toolkit';
import weatherReducer from './slices/weatherSlice';
import settingsReducer from './slices/settingsSlice';
import authReducer from './slices/authSlice';

export const store = configureStore({
  reducer: {
    weather: weatherReducer,
    settings: settingsReducer,
    auth: authReducer
  }
});
