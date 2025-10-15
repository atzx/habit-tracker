import React from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon }) => {
  return (
    <div className="bg-gray-800 rounded-xl p-5 flex items-center gap-4 transition-transform duration-300 hover:scale-105 hover:shadow-indigo-500/10">
      <div className="text-indigo-400 bg-gray-900 p-3 rounded-lg">
        {icon}
      </div>
      <div>
        <p className="text-gray-400 text-sm font-medium">{title}</p>
        <p className="text-white text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
};

export default StatsCard;