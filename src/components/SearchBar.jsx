import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search } from 'lucide-react';
import { addFavorite, setSearchResults } from '../store/slices/weatherSlice';
import { CITY_DATABASE } from '../utils/constants';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const dispatch = useDispatch();
  const searchResults = useSelector(state => state.weather.searchResults);

  const handleSearch = (value) => {
    setQuery(value);
    if (value.length > 0) {
      const results = CITY_DATABASE.filter(city => 
        city.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 5);
      dispatch(setSearchResults(results));
      setShowResults(true);
    } else {
      dispatch(setSearchResults([]));
      setShowResults(false);
    }
  };

  const handleSelectCity = (city) => {
    dispatch(addFavorite(city));
    setQuery('');
    setShowResults(false);
  };

  return (
    <div className="relative w-full max-w-md">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search cities..."
          className="w-full pl-10 pr-4 py-3 bg-white rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
        />
      </div>
      
      {showResults && searchResults.length > 0 && (
        <div className="absolute top-full mt-2 w-full text-black bg-white rounded-lg shadow-xl z-50 max-h-60 overflow-y-auto">
          {searchResults.map(city => (
            <div
              key={city}
              onClick={() => handleSelectCity(city)}
              className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors"
            >
              {city}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;