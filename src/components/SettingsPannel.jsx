import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Settings, X } from 'lucide-react';
import { setUnit } from '../store/slices/settingsSlice';

const SettingsPanel = ({ onClose }) => {
  const dispatch = useDispatch();
  const unit = useSelector(state => state.settings.unit);

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Settings size={24} className="text-blue-600" />
            Settings
          </h2>
          <button onClick={onClose} className="hover:bg-gray-100 p-2 rounded-full">
            <X size={24} />
          </button>
        </div>

        <div className="space-y-4">
          <div className="border-b pb-4">
            <h3 className="font-semibold mb-3">Temperature Unit</h3>
            <div className="flex gap-2">
              <button
                onClick={() => dispatch(setUnit('celsius'))}
                className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                  unit === 'celsius' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Celsius (°C)
              </button>
              <button
                onClick={() => dispatch(setUnit('fahrenheit'))}
                className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                  unit === 'fahrenheit' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Fahrenheit (°F)
              </button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Refresh Interval</h3>
            <p className="text-sm text-gray-600">Data refreshes every 60 seconds</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;