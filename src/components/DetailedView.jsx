// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { X, Calendar, Clock, TrendingUp, Gauge, Eye, Sun, Droplets } from 'lucide-react';
// import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';

// import WeatherIcon from './WeatherIcon';
// import StatCard from './StatCard';
// import { createAsyncThunk } from '@reduxjs/toolkit';


// const fetchForecast = createAsyncThunk(
//   'weather/fetchForecast',
//   async (city) => {
//     await new Promise(resolve => setTimeout(resolve, 300));
//     const data = generateForecastData();
//     return { city, data };
//   }
// );

// const DetailedView = ({ city, onClose }) => {
//   const dispatch = useDispatch();
//   const weatherData = useSelector(state => state.weather.cities[city]);
//   const forecast = useSelector(state => state.weather.forecasts[city]);
//   const unit = useSelector(state => state.settings.unit);

//   useEffect(() => {
//     dispatch(fetchForecast(city));
//   }, [city, dispatch]);

//   if (!weatherData) return null;

//   return (
//     <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
//       <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
//         <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-2xl flex justify-between items-center z-10">
//           <div>
//             <h2 className="text-3xl font-bold">{city}</h2>
//             <div className="text-sm opacity-90 mt-1">
//               Last updated: {new Date(weatherData.timestamp).toLocaleTimeString()}
//             </div>
//           </div>
//           <button onClick={onClose} className="hover:bg-white/20 p-2 rounded-full transition-colors">
//             <X size={24} />
//           </button>
//         </div>

//         <div className="p-6 space-y-6">
//           {/* Current Weather Stats */}
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//             <StatCard icon={<Gauge />} label="Pressure" value={`${weatherData.pressure} hPa`} />
//             <StatCard icon={<Eye />} label="Visibility" value={`${weatherData.visibility} km`} />
//             <StatCard icon={<Sun />} label="UV Index" value={weatherData.uv_index} />
//             <StatCard icon={<Droplets />} label="Dew Point" value={`${weatherData.dew_point}°`} />
//           </div>

//           {/* 7-Day Forecast */}
//           {forecast && (
//             <>
//               <div className="bg-gray-50 rounded-xl p-6">
//                 <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
//                   <Calendar size={24} className="text-blue-600" />
//                   7-Day Forecast
//                 </h3>
//                 <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
//                   {forecast.daily.map((day, idx) => (
//                     <div key={idx} className="bg-white rounded-lg p-4 text-center shadow-sm">
//                       <div className="font-semibold text-sm mb-2">{day.date}</div>
//                       <WeatherIcon condition={day.condition} size={32} />
//                       <div className="mt-2 text-lg font-bold">{day.temp_max}°</div>
//                       <div className="text-sm text-gray-500">{day.temp_min}°</div>
//                       <div className="text-xs text-blue-600 mt-1">{day.precipitation}% rain</div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Temperature Chart */}
//               <div className="bg-gray-50 rounded-xl p-6">
//                 <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
//                   <TrendingUp size={24} className="text-blue-600" />
//                   Temperature Trend
//                 </h3>
//                 <ResponsiveContainer width="100%" height={300}>
//                   <AreaChart data={forecast.daily}>
//                     <defs>
//                       <linearGradient id="colorMax" x1="0" y1="0" x2="0" y2="1">
//                         <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
//                         <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
//                       </linearGradient>
//                       <linearGradient id="colorMin" x1="0" y1="0" x2="0" y2="1">
//                         <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
//                         <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
//                       </linearGradient>
//                     </defs>
//                     <CartesianGrid strokeDasharray="3 3" />
//                     <XAxis dataKey="date" />
//                     <YAxis />
//                     <Tooltip />
//                     <Legend />
//                     <Area type="monotone" dataKey="temp_max" stroke="#ef4444" fillOpacity={1} fill="url(#colorMax)" name="Max Temp" />
//                     <Area type="monotone" dataKey="temp_min" stroke="#3b82f6" fillOpacity={1} fill="url(#colorMin)" name="Min Temp" />
//                   </AreaChart>
//                 </ResponsiveContainer>
//               </div>

//               {/* 24-Hour Forecast */}
//               <div className="bg-gray-50 rounded-xl p-6">
//                 <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
//                   <Clock size={24} className="text-blue-600" />
//                   24-Hour Forecast
//                 </h3>
//                 <ResponsiveContainer width="100%" height={300}>
//                   <LineChart data={forecast.hourly}>
//                     <CartesianGrid strokeDasharray="3 3" />
//                     <XAxis dataKey="hour" />
//                     <YAxis yAxisId="left" />
//                     <YAxis yAxisId="right" orientation="right" />
//                     <Tooltip />
//                     <Legend />
//                     <Line yAxisId="left" type="monotone" dataKey="temp" stroke="#ef4444" name="Temperature" strokeWidth={2} />
//                     <Line yAxisId="right" type="monotone" dataKey="precipitation" stroke="#3b82f6" name="Precipitation %" strokeWidth={2} />
//                   </LineChart>
//                 </ResponsiveContainer>
//               </div>

//               {/* Precipitation & Wind Chart */}
//               <div className="bg-gray-50 rounded-xl p-6">
//                 <h3 className="text-xl font-bold mb-4">Precipitation & Wind Patterns</h3>
//                 <ResponsiveContainer width="100%" height={300}>
//                   <BarChart data={forecast.daily}>
//                     <CartesianGrid strokeDasharray="3 3" />
//                     <XAxis dataKey="date" />
//                     <YAxis />
//                     <Tooltip />
//                     <Legend />
//                     <Bar dataKey="precipitation" fill="#3b82f6" name="Precipitation %" />
//                     <Bar dataKey="humidity" fill="#06b6d4" name="Humidity %" />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </div>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DetailedView;




import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { X, Calendar, Clock, TrendingUp, Gauge, Eye, Sun, Droplets } from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts';

import WeatherIcon from './WeatherIcon';
import StatCard from './StatCard';
import { createAsyncThunk } from '@reduxjs/toolkit';

// ✅ Mock forecast generator
const generateForecastData = () => {
  const today = new Date();

  // 7-day forecast
  const daily = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    return {
      date: date.toLocaleDateString('en-US', { weekday: 'short' }),
      temp_max: (25 + Math.random() * 10).toFixed(1),
      temp_min: (15 + Math.random() * 5).toFixed(1),
      precipitation: Math.floor(Math.random() * 80),
      humidity: Math.floor(40 + Math.random() * 50),
      condition: ['Sunny', 'Cloudy', 'Rainy', 'Stormy'][Math.floor(Math.random() * 4)]
    };
  });

  // 24-hour forecast
  const hourly = Array.from({ length: 24 }, (_, i) => ({
    hour: `${i}:00`,
    temp: (20 + Math.random() * 10).toFixed(1),
    precipitation: Math.floor(Math.random() * 60)
  }));

  return { daily, hourly };
};

// ✅ Async thunk to simulate fetching forecast
const fetchForecast = createAsyncThunk(
  'weather/fetchForecast',
  async (city) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const data = generateForecastData();
    return { city, data };
  }
);

const DetailedView = ({ city, onClose }) => {
  const dispatch = useDispatch();
  const weatherData = useSelector(state => state.weather.cities[city]);
  const forecast = useSelector(state => state.weather.forecasts[city]);
  const unit = useSelector(state => state.settings.unit);

  useEffect(() => {
    dispatch(fetchForecast(city));
  }, [city, dispatch]);

  if (!weatherData) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-2xl flex justify-between items-center z-10">
          <div>
            <h2 className="text-3xl font-bold">{city}</h2>
            <div className="text-sm opacity-90 mt-1">
              Last updated: {new Date(weatherData.timestamp).toLocaleTimeString()}
            </div>
          </div>
          <button onClick={onClose} className="hover:bg-white/20 p-2 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Current Weather Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard icon={<Gauge />} label="Pressure" value={`${weatherData.pressure} hPa`} />
            <StatCard icon={<Eye />} label="Visibility" value={`${weatherData.visibility} km`} />
            <StatCard icon={<Sun />} label="UV Index" value={weatherData.uv_index} />
            <StatCard icon={<Droplets />} label="Dew Point" value={`${weatherData.dew_point}°`} />
          </div>

          {/* Forecast & Charts */}
          {forecast && (
            <>
              {/* 7-Day Forecast */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Calendar size={24} className="text-blue-600" />
                  7-Day Forecast
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
                  {forecast.daily.map((day, idx) => (
                    <div key={idx} className="bg-white rounded-lg p-4 text-center shadow-sm">
                      <div className="font-semibold text-sm mb-2">{day.date}</div>
                      <WeatherIcon condition={day.condition} size={32} />
                      <div className="mt-2 text-lg font-bold">{day.temp_max}°</div>
                      <div className="text-sm text-gray-500">{day.temp_min}°</div>
                      <div className="text-xs text-blue-600 mt-1">{day.precipitation}% rain</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Temperature Trend */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <TrendingUp size={24} className="text-blue-600" />
                  Temperature Trend
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={forecast.daily}>
                    <defs>
                      <linearGradient id="colorMax" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorMin" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="temp_max" stroke="#ef4444" fillOpacity={1} fill="url(#colorMax)" name="Max Temp" />
                    <Area type="monotone" dataKey="temp_min" stroke="#3b82f6" fillOpacity={1} fill="url(#colorMin)" name="Min Temp" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* 24-Hour Forecast */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Clock size={24} className="text-blue-600" />
                  24-Hour Forecast
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={forecast.hourly}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Line yAxisId="left" type="monotone" dataKey="temp" stroke="#ef4444" name="Temperature" strokeWidth={2} />
                    <Line yAxisId="right" type="monotone" dataKey="precipitation" stroke="#3b82f6" name="Precipitation %" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Precipitation & Wind */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">Precipitation & Wind Patterns</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={forecast.daily}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="precipitation" fill="#3b82f6" name="Precipitation %" />
                    <Bar dataKey="humidity" fill="#06b6d4" name="Humidity %" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default DetailedView;
