import { createAsyncThunk } from '@reduxjs/toolkit';

const generateWeatherData=(city)=> {
  const conditions = ['Clear', 'Clouds', 'Rain', 'Drizzle', 'Thunderstorm'];
  const condition = conditions[Math.floor(Math.random() * conditions.length)];
  
  return {
    temp: Math.round(15 + Math.random() * 20),
    feels_like: Math.round(14 + Math.random() * 20),
    condition,
    humidity: Math.round(40 + Math.random() * 50),
    wind_speed: Math.round(5 + Math.random() * 20),
    pressure: Math.round(1000 + Math.random() * 40),
    visibility: Math.round(8 + Math.random() * 7),
    uv_index: Math.round(1 + Math.random() * 10),
    dew_point: Math.round(10 + Math.random() * 15),
    wind_direction: Math.round(Math.random() * 360),
    timestamp: Date.now()
  };
}

const  generateForecastData=()=> {
  const days = [];
  const hours = [];
  
  // 7-day forecast
  for (let i = 0; i < 7; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    days.push({
      date: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      temp_max: Math.round(20 + Math.random() * 15),
      temp_min: Math.round(10 + Math.random() * 10),
      condition: ['Clear', 'Clouds', 'Rain'][Math.floor(Math.random() * 3)],
      precipitation: Math.round(Math.random() * 100),
      humidity: Math.round(40 + Math.random() * 50)
    });
  }
  
  // 24-hour forecast
  for (let i = 0; i < 24; i++) {
    hours.push({
      hour: `${i}:00`,
      temp: Math.round(15 + Math.random() * 15),
      precipitation: Math.round(Math.random() * 30),
      wind: Math.round(5 + Math.random() * 15)
    });
  }
  
  return { daily: days, hourly: hours };
}


const fetchWeather = createAsyncThunk(
  'weather/fetchWeather',
  async (city, { getState }) => {
    const state = getState();
    const cached = state.weather.cache[city];
    
    // Check cache (60s)
    if (cached && Date.now() - cached.timestamp < 60000) {
      return { city, data: cached.data };
    }

    // Simulated API call with realistic data
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const data = generateWeatherData(city);
    return { city, data };
  }
);

const fetchForecast = createAsyncThunk(
  'weather/fetchForecast',
  async (city) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const data = generateForecastData();
    return { city, data };
  }
);

export default {fetchForecast, fetchWeather};