// import React from 'react';
// import CityCard from './CityCard';
// import SearchBar from './SearchBar';
// import DetailedView from './DetailedView';
// import SettingsPanel from './SettingsPannel';
// import AuthButton from './AuthButton';
// import { Cloud, Settings as SettingsIcon, Star } from 'lucide-react';
// import { useSelector, useDispatch } from 'react-redux';
// import { fetchWeather } from '../store/slices/weatherSlice';

// const Dashboard = () => {
//   const dispatch = useDispatch();

//   const [selectedCity, setSelectedCity] = React.useState(null);
//   const [showSettings, setShowSettings] = React.useState(false);

//   const favorites = useSelector(state => state.weather?.favorites || []);
//   const citiesData = useSelector(state => state.weather?.cities || {});
//   const loading = useSelector(state => state.weather?.loading || {});

//   const DEFAULT_CITIES = ['London', 'New York', 'Tokyo', 'Paris'];
//   const displayCities = favorites.length > 0 ? favorites : DEFAULT_CITIES;


//   React.useEffect(() => {
//     displayCities.forEach(city => {
//       if (!citiesData[city]) {
//         dispatch(fetchWeather(city));
//       }
//     });
//   }, [dispatch, displayCities, citiesData]);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
   
//       <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
//         <div className="container mx-auto px-4 py-6">
//           <div className="flex flex-col md:flex-row justify-between items-center gap-4">
//             <h1 className="text-3xl font-bold flex items-center gap-2">
//               <Cloud size={32} />
//               Weather Analytics Dashboard
//             </h1>
//             <div className="flex items-center gap-4">
//               <SearchBar />
//               <button
//                 onClick={() => setShowSettings(true)}
//                 className="bg-white/20 hover:bg-white/30 p-3 rounded-lg transition-colors"
//               >
//                 <SettingsIcon size={24} />
//               </button>
//               <AuthButton />
//             </div>
//           </div>
//         </div>
//       </div>

  
//       <div className="container mx-auto px-4 py-8">
//         <div className="mb-6">
//           <h2 className="text-2xl font-bold text-gray-800 mb-2">
//             {favorites.length > 0 ? 'Your Favorite Cities' : 'Featured Cities'}
//           </h2>
//           <p className="text-gray-600">Click on a city card to view detailed analytics</p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {displayCities.map(city => (
//             <CityCard
//               key={city}
//               city={city}
//               data={citiesData[city]}
//               loading={loading[city]}
//               onClick={() => setSelectedCity(city)}
//             />
//           ))}
//         </div>

     
//         {favorites.length === 0 && (
//           <div className="mt-8 text-center bg-white rounded-xl p-8 shadow-md">
//             <Star size={48} className="mx-auto text-yellow-400 mb-4" />
//             <h3 className="text-xl font-bold text-gray-800 mb-2">No Favorites Yet</h3>
//             <p className="text-gray-600">
//               Search for cities and add them to your favorites by clicking the star icon
//             </p>
//           </div>
//         )}
//       </div>

   
//       {selectedCity && (
//         <DetailedView
//           city={selectedCity}
//           onClose={() => setSelectedCity(null)}
//         />
//       )}

//       {showSettings && (
//         <SettingsPanel
//           onClose={() => setShowSettings(false)}
//         />
//       )}
//     </div>
//   );
// };

// export default Dashboard;


import React from 'react';
import CityCard from './CityCard';
import SearchBar from './SearchBar';
import DetailedView from './DetailedView';
import SettingsPanel from './SettingsPannel';
import AuthButton from './AuthButton';
import { Cloud, Settings as SettingsIcon, Star } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchWeather } from '../store/slices/weatherSlice';

const Dashboard = () => {
  const dispatch = useDispatch();

  const [selectedCity, setSelectedCity] = React.useState(null);
  const [showSettings, setShowSettings] = React.useState(false);

  const favorites = useSelector((state) => state.weather?.favorites || []);
  const citiesData = useSelector((state) => state.weather?.cities || {});
  const loading = useSelector((state) => state.weather?.loading || {});
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  const DEFAULT_CITIES = ['London', 'New York', 'Tokyo', 'Paris'];
  const displayCities = favorites.length > 0 ? favorites : DEFAULT_CITIES;

  React.useEffect(() => {
    displayCities.forEach((city) => {
      if (!citiesData[city]) {
        dispatch(fetchWeather(city));
      }
    });
  }, [dispatch, displayCities, citiesData]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">

      {/* ===== Top Navbar ===== */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap justify-between items-center gap-4">

            {/* Logo */}
            <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
              <Cloud size={32} />
              Weather Analytics Dashboard
            </h1>

            {/* Search + Settings + Auth */}
            <div className="flex flex-wrap items-center gap-3 justify-end w-full md:w-auto">
              <div className="flex items-center gap-3">
                <SearchBar />
                <button
                  onClick={() => setShowSettings(true)}
                  className="bg-white/20 hover:bg-white/30 p-3 rounded-lg transition-colors"
                >
                  <SettingsIcon size={24} />
                </button>
              </div>

              {/* Auth Section */}
              <div className="flex items-center justify-center">
                <AuthButton />
              </div>
            </div>
          </div>

          {/* Welcome message (only when logged in) */}
          {isAuthenticated && user && (
            <div className="mt-4 bg-white/20 backdrop-blur-md rounded-lg px-4 py-2 inline-block">
              <span className="text-sm">
                👋 Welcome back, <span className="font-semibold">{user.name.split(' ')[0]}!</span>
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ===== Main Content ===== */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            {favorites.length > 0 ? 'Your Favorite Cities' : 'Featured Cities'}
          </h2>
          <p className="text-gray-600">Click on a city card to view detailed analytics</p>
        </div>

        {/* City Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayCities.map((city) => (
            <CityCard
              key={city}
              city={city}
              data={citiesData[city]}
              loading={loading[city]}
              onClick={() => setSelectedCity(city)}
            />
          ))}
        </div>

        {/* Empty state */}
        {favorites.length === 0 && (
          <div className="mt-8 text-center bg-white rounded-xl p-8 shadow-md">
            <Star size={48} className="mx-auto text-yellow-400 mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">No Favorites Yet</h3>
            <p className="text-gray-600">
              Search for cities and add them to your favorites by clicking the star icon
            </p>
          </div>
        )}
      </div>

      {/* ===== Detailed View Modal ===== */}
      {selectedCity && (
        <DetailedView city={selectedCity} onClose={() => setSelectedCity(null)} />
      )}

      {/* ===== Settings Panel ===== */}
      {showSettings && <SettingsPanel onClose={() => setShowSettings(false)} />}
    </div>
  );
};

export default Dashboard;
