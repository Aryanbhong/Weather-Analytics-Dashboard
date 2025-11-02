// import React from 'react';
// import { Provider } from 'react-redux';
// import { store } from './store';
// import Dashboard from './components/Dashboard';


// function App() {
//   return (
//     <Provider store={store}>
//       <Dashboard />
//     </Provider>
//   );
// }

// export default App;

import React from 'react';
import { Provider, useSelector } from 'react-redux';
import { store } from './store';
import Dashboard from './components/Dashboard';
import AuthButton from './components/AuthButton';

const AppContent = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <>
      {isAuthenticated ? (
        <>
          <Dashboard />
        </>
      ) : (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-sky-600 to-indigo-800 p-6">
        <div className="text-center space-y-6">
          <h1 className="text-3xl font-bold text-white mb-4">
            Welcome to Weather Dashboard
          </h1>
          <p className="text-white/80 text-lg mb-6">
            Please sign in with Google to continue
          </p>
          <div className="flex justify-center">
            <AuthButton />
          </div>
        </div>
        </div>
      )}
    </>
  );
};

const App = () => (
  <Provider store={store}>
    <AppContent />
  </Provider>
);

export default App;
