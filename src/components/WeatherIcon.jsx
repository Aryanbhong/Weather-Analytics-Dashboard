import React from 'react';
import { Cloud, CloudRain, Sun } from 'lucide-react';

const WeatherIcon = ({ condition, size = 40 }) => {
  const icons = {
    Clear: <Sun size={size} className="text-yellow-400" />,
    Clouds: <Cloud size={size} className="text-gray-400" />,
    Rain: <CloudRain size={size} className="text-blue-400" />,
    Drizzle: <CloudRain size={size} className="text-blue-300" />,
    Thunderstorm: <CloudRain size={size} className="text-purple-400" />
  };
  
  return icons[condition] || icons.Clear;
};

export default WeatherIcon;