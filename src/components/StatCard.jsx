import React from 'react';

const StatCard = ({ icon, label, value }) => (
  <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
    <div className="flex items-center gap-2 text-gray-600 mb-1">
      {React.cloneElement(icon, { size: 20 })}
      <span className="text-sm">{label}</span>
    </div>
    <div className="text-2xl font-bold text-gray-800">{value}</div>
  </div>
);

export default StatCard;