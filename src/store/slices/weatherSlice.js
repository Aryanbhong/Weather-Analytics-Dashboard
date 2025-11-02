// import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';


// const fetchWeather = createAsyncThunk(
//   'weather/fetchWeather',
//   async (city, { getState }) => {
//     const state = getState();
//     const cached = state.weather.cache[city];
    
//     // Check cache (60s)
//     if (cached && Date.now() - cached.timestamp < 60000) {
//       return { city, data: cached.data };
//     }

//     // Simulated API call with realistic data
//     await new Promise(resolve => setTimeout(resolve, 500));
    
//     const data = generateWeatherData(city);
//     return { city, data };
//   }
// );

// const fetchForecast = createAsyncThunk(
//   'weather/fetchForecast',
//   async (city) => {
//     await new Promise(resolve => setTimeout(resolve, 300));
//     const data = generateForecastData();
//     return { city, data };
//   }
// );

// const weatherSlice = createSlice({
//   name: 'weather',
//   initialState: {
//     cities: {},
//     forecasts: {},
//     favorites: [],
//     searchResults: [],
//     loading: {},
//     error: null,
//     lastFetch: {},
//     cache: {}
//   },
//   reducers: {
//     addFavorite: (state, action) => {
//       if (!state.favorites.includes(action.payload)) {
//         state.favorites.push(action.payload);
//       }
//     },
//     removeFavorite: (state, action) => {
//       state.favorites = state.favorites.filter(city => city !== action.payload);
//     },
//     setSearchResults: (state, action) => {
//       state.searchResults = action.payload;
//     },
//     clearError: (state) => {
//       state.error = null;
//     },
//     setCachedData: (state, action) => {
//       const { city, data } = action.payload;
//       state.cache[city] = { data, timestamp: Date.now() };
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchWeather.pending, (state, action) => {
//         state.loading[action.meta.arg] = true;
//       })
//       .addCase(fetchWeather.fulfilled, (state, action) => {
//         const { city, data } = action.payload;
//         state.cities[city] = data;
//         state.lastFetch[city] = Date.now();
//         state.loading[city] = false;
//         state.cache[city] = { data, timestamp: Date.now() };
//       })
//       .addCase(fetchWeather.rejected, (state, action) => {
//         state.loading[action.meta.arg] = false;
//         state.error = action.error.message;
//       })
//       .addCase(fetchForecast.fulfilled, (state, action) => {
//         const { city, data } = action.payload;
//         state.forecasts[city] = data;
//       });
//   }
// });

// export const { addFavorite, removeFavorite, setSearchResults, clearError, setCachedData } = weatherSlice.actions;
// export default  weatherSlice.reducer;


import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

// // 🌦️ Mock weather data generator
// const generateWeatherData = (city) => {
//   const conditions = ['Sunny', 'Cloudy', 'Rainy', 'Windy', 'Stormy', 'Snowy'];
//   const temperature = Math.floor(Math.random() * 30) + 5; // 5°C - 35°C
//   const humidity = Math.floor(Math.random() * 60) + 20; // 20% - 80%
//   const condition = conditions[Math.floor(Math.random() * conditions.length)];

//   return {
//     city,
//     temperature,
//     humidity,
//     condition,
//     lastUpdated: new Date().toLocaleTimeString(),
//   };
// };


const generateWeatherData = (city) => {
  const conditions = ['Sunny', 'Cloudy', 'Rainy', 'Windy', 'Stormy', 'Snowy'];
  const temperature = Math.floor(Math.random() * 30) + 5; // 5°C - 35°C
  const humidity = Math.floor(Math.random() * 60) + 20; // 20% - 80%
  const wind_speed = Math.floor(Math.random() * 30) + 5; // 5 - 35 km/h
  const pressure = Math.floor(Math.random() * 30) + 980; // 980 - 1010 hPa
  const visibility = Math.floor(Math.random() * 6) + 4; // 4 - 10 km
  const condition = conditions[Math.floor(Math.random() * conditions.length)];

  // Random sunrise/sunset for realism
  const sunrise = '06:' + String(Math.floor(Math.random() * 59)).padStart(2, '0');
  const sunset = '18:' + String(Math.floor(Math.random() * 59)).padStart(2, '0');

  return {
    city,
    temperature,
    humidity,
    wind_speed,
    pressure,
    visibility,
    condition,
    sunrise,
    sunset,
    lastUpdated: new Date().toLocaleTimeString(),
  };
};

// 📊 Mock forecast generator (next 5 days)
const generateForecastData = () => {
  const conditions = ['Sunny', 'Cloudy', 'Rainy', 'Windy', 'Stormy', 'Snowy'];
  const forecast = [];

  for (let i = 1; i <= 5; i++) {
    forecast.push({
      day: `Day ${i}`,
      temperature: Math.floor(Math.random() * 30) + 5,
      condition: conditions[Math.floor(Math.random() * conditions.length)],
    });
  }

  return forecast;
};

// -------------------- Async Thunks --------------------

export const fetchWeather = createAsyncThunk(
  'weather/fetchWeather',
  async (city, { getState }) => {
    const state = getState();
    const cached = state.weather.cache[city];
    
    // 🕒 Check cache (60s)
    if (cached && Date.now() - cached.timestamp < 60000) {
      return { city, data: cached.data };
    }

    // Simulated API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const data = generateWeatherData(city);
    return { city, data };
  }
);

export const fetchForecast = createAsyncThunk(
  'weather/fetchForecast',
  async (city) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const data = generateForecastData();
    return { city, data };
  }
);

// -------------------- Slice --------------------

const weatherSlice = createSlice({
  name: 'weather',
  initialState: {
    cities: {},
    forecasts: {},
    favorites: [],
    searchResults: [],
    loading: {},
    error: null,
    lastFetch: {},
    cache: {}
  },
  reducers: {
    addFavorite: (state, action) => {
      if (!state.favorites.includes(action.payload)) {
        state.favorites.push(action.payload);
      }
    },
    removeFavorite: (state, action) => {
      state.favorites = state.favorites.filter(city => city !== action.payload);
    },
    setSearchResults: (state, action) => {
      state.searchResults = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    setCachedData: (state, action) => {
      const { city, data } = action.payload;
      state.cache[city] = { data, timestamp: Date.now() };
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state, action) => {
        state.loading[action.meta.arg] = true;
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        const { city, data } = action.payload;
        state.cities[city] = data;
        state.lastFetch[city] = Date.now();
        state.loading[city] = false;
        state.cache[city] = { data, timestamp: Date.now() };
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.loading[action.meta.arg] = false;
        state.error = action.error.message;
      })
      .addCase(fetchForecast.fulfilled, (state, action) => {
        const { city, data } = action.payload;
        state.forecasts[city] = data;
      });
  }
});

export const { addFavorite, removeFavorite, setSearchResults, clearError, setCachedData } = weatherSlice.actions;
export default weatherSlice.reducer;
