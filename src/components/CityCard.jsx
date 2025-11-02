// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { Star, Droplets, Wind } from 'lucide-react';

// import { addFavorite, removeFavorite } from '../store/slices/weatherSlice';
// import WeatherIcon from './WeatherIcon';
// import { createAsyncThunk } from '@reduxjs/toolkit';
// import { convertTemp } from '../utils/weatherHelpers';



// const REFRESH_INTERVAL = 60000; // 60 seconds
// const CACHE_DURATION = 60000; // 60 seconds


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


// const CityCard = ({ city, onClick }) => {
//   const dispatch = useDispatch();
//   const weatherData = useSelector(state => state.weather.cities[city]);
//   const loading = useSelector(state => state.weather.loading[city]);
//   const favorites = useSelector(state => state.weather.favorites);
//   const unit = useSelector(state => state.settings.unit);
//   const isFavorite = favorites.includes(city);

//   useEffect(() => {
//     dispatch(fetchWeather(city));
//     const interval = setInterval(() => {
//       dispatch(fetchWeather(city));
//     }, REFRESH_INTERVAL);
//     return () => clearInterval(interval);
//   }, [city, dispatch]);

//   if (loading && !weatherData) {
//     return (
//       <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-6 shadow-lg animate-pulse">
//         <div className="h-32 flex items-center justify-center">
//           <div className="text-white">Loading...</div>
//         </div>
//       </div>
//     );
//   }

//   if (!weatherData) return null;

//   const temp = convertTemp(weatherData.temp, unit);
//   const feelsLike = convertTemp(weatherData.feels_like, unit);
//   const tempUnit = unit === 'celsius' ? '°C' : '°F';

//   const handleFavoriteClick = (e) => {
//     e.stopPropagation();
//     if (isFavorite) {
//       dispatch(removeFavorite(city));
//     } else {
//       dispatch(addFavorite(city));
//     }
//   };

//   return (
//     <div 
//       onClick={onClick}
//       className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-105 relative overflow-hidden"
//     >
//       <button
//         onClick={handleFavoriteClick}
//         className="absolute top-4 right-4 z-10"
//       >
//         <Star 
//           size={24} 
//           className={isFavorite ? 'fill-yellow-300 text-yellow-300' : 'text-white'}
//         />
//       </button>
      
//       <div className="text-white">
//         <h3 className="text-2xl font-bold mb-2">{city}</h3>
//         <div className="flex items-center justify-between">
//           <div>
//             <div className="text-5xl font-bold mb-2">{temp}{tempUnit}</div>
//             <div className="text-sm opacity-90">Feels like {feelsLike}{tempUnit}</div>
//           </div>
//           <WeatherIcon condition={weatherData.condition} size={60} />
//         </div>
//         <div className="mt-4 pt-4 border-t border-white/20 grid grid-cols-2 gap-2 text-sm">
//           <div className="flex items-center gap-2">
//             <Droplets size={16} />
//             <span>{weatherData.humidity}%</span>
//           </div>
//           <div className="flex items-center gap-2">
//             <Wind size={16} />
//             <span>{weatherData.wind_speed} km/h</span>
//           </div>
//         </div>
//       </div>
      
//       <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-xl"></div>
//     </div>
//   );
// };

// export default CityCard;


import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Star, Droplets, Wind } from 'lucide-react';
import { addFavorite, removeFavorite, fetchWeather } from '../store/slices/weatherSlice';
import WeatherIcon from './WeatherIcon';
import { convertTemp } from '../utils/weatherHelpers';

const REFRESH_INTERVAL = 60000; // 60 seconds

const CityCard = ({ city, onClick }) => {
  const dispatch = useDispatch();
  const weatherData = useSelector(state => state.weather.cities[city]);
  const loading = useSelector(state => state.weather.loading[city]);
  const favorites = useSelector(state => state.weather.favorites);
  const unit = useSelector(state => state.settings.unit);
  const isFavorite = favorites.includes(city);

  useEffect(() => {
    dispatch(fetchWeather(city));
    const interval = setInterval(() => {
      dispatch(fetchWeather(city));
    }, REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, [city, dispatch]);

  if (loading && !weatherData) {
    return (
      <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-6 shadow-lg animate-pulse">
        <div className="h-32 flex items-center justify-center">
          <div className="text-white">Loading...</div>
        </div>
      </div>
    );
  }

  if (!weatherData) return null;

  const temp = convertTemp(weatherData.temperature, unit);
  const feelsLike = convertTemp(weatherData.temperature, unit);
  const tempUnit = unit === 'celsius' ? '°C' : '°F';

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    isFavorite ? dispatch(removeFavorite(city)) : dispatch(addFavorite(city));
  };

  return (
    <div 
      onClick={onClick}
      className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-105 relative overflow-hidden"
    >
      <button
        onClick={handleFavoriteClick}
        className="absolute top-4 right-4 z-10"
      >
        <Star 
          size={24} 
          className={isFavorite ? 'fill-yellow-300 text-yellow-300' : 'text-white'}
        />
      </button>
      
      <div className="text-white">
        <h3 className="text-2xl font-bold mb-2">{city}</h3>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-5xl font-bold mb-2">{temp}{tempUnit}</div>
            <div className="text-sm opacity-90">Feels like {feelsLike}{tempUnit}</div>
          </div>
          <WeatherIcon condition={weatherData.condition} size={60} />
        </div>
        <div className="mt-4 pt-4 border-t border-white/20 grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center gap-2">
            <Droplets size={16} />
            <span>{weatherData.humidity}%</span>
          </div>
          <div className="flex items-center gap-2">
            <Wind size={16} />
            <span>{weatherData.wind_speed} km/h</span>
          </div>
        </div>
      </div>
      
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-xl"></div>
    </div>
  );
};

export default CityCard;
