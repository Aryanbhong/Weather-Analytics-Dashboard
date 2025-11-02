import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";


const API_KEY = "490b9b4c19c6d218d524f5745835adc6";


export const fetchWeather = createAsyncThunk(
  'weather/fetchWeather',
  async (city, { getState }) => {
    const state = getState();
    const cached = state.weather.cache[city];

    
    if (cached && Date.now() - cached.timestamp < 60000) {
      return { city, data: cached.data };
    }

   
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error("City not found or API error");
    }

    const data = await response.json();

    const formattedData = {
      city: data.name,
      temperature: data.main.temp,
      humidity: data.main.humidity,
      wind_speed: data.wind.speed,
      pressure: data.main.pressure,
      visibility: data.visibility / 1000, // km
      condition: data.weather[0].main,
      sunrise: new Date(data.sys.sunrise * 1000).toLocaleTimeString(),
      sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString(),
      lastUpdated: new Date().toLocaleTimeString(),
    };

    return { city, data: formattedData };
  }
);


export const fetchForecast = createAsyncThunk(
  'weather/fetchForecast',
  async (city) => {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error("Forecast not available");
    }

    const data = await response.json();


    const dailyForecast = data.list
      .filter((_, index) => index % 8 === 0) // every 24h (3h x 8 = 24h)
      .map((item) => ({
        day: new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' }),
        temperature: item.main.temp,
        condition: item.weather[0].main,
      }));

    return { city, data: dailyForecast };
  }
);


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
