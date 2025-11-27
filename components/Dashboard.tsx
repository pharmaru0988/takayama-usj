import React from 'react';
import { Sun, CloudRain, Cloud, Calendar } from 'lucide-react';
import { ITINERARY } from '../constants';

const Dashboard: React.FC = () => {
  // Mock "Today" as Day 3 for demonstration purposes
  const todayIndex = 2; 
  const today = ITINERARY[todayIndex];

  return (
    <div className="p-5 pb-24 space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-start pt-4">
        <div>
          <h2 className="text-stone-500 text-sm font-medium tracking-wider">目前行程</h2>
          <h1 className="text-3xl font-bold text-stone-800 mt-1">2025 關西之旅</h1>
        </div>
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-stone-100 flex flex-col items-center">
          <Sun className="text-primary w-6 h-6 mb-1" />
          <span className="text-xs font-bold text-stone-700">18°C</span>
        </div>
      </header>

      {/* Date Card */}
      <div className="bg-stone-800 text-white p-6 rounded-3xl shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-stone-700 rounded-full -mr-16 -mt-16 opacity-50 blur-2xl"></div>
        <div className="relative z-10">
          <div className="flex items-center space-x-2 text-stone-300 mb-2">
            <Calendar size={16} />
            <span className="text-sm font-medium">{today.date}</span>
          </div>
          <h3 className="text-2xl font-bold mb-1">{today.city}</h3>
          <p className="text-stone-400 text-sm">第 3 天 / 共 7 天</p>
        </div>
      </div>

      {/* Today's Highlights */}
      <div>
        <h3 className="text-lg font-bold text-stone-800 mb-4 flex items-center">
          <span className="w-1 h-6 bg-primary rounded-full mr-3"></span>
          今日重點
        </h3>
        <div className="space-y-3">
          {today.items.slice(0, 3).map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-stone-100 flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 font-bold text-xs shrink-0">
                {item.time}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-stone-800 truncate">{item.title}</h4>
                <p className="text-xs text-stone-500 truncate">{item.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Weather Forecast (Mock) */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-stone-100">
        <h3 className="text-sm font-bold text-stone-400 uppercase tracking-wide mb-4">天氣預報</h3>
        <div className="flex justify-between">
          <div className="text-center">
            <p className="text-xs text-stone-400 mb-2">10/30</p>
            <Sun className="mx-auto text-primary w-6 h-6 mb-1" />
            <p className="text-sm font-bold text-stone-700">18°</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-stone-400 mb-2">10/31</p>
            <Cloud className="mx-auto text-stone-400 w-6 h-6 mb-1" />
            <p className="text-sm font-bold text-stone-700">14°</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-stone-400 mb-2">11/01</p>
            <CloudRain className="mx-auto text-blue-400 w-6 h-6 mb-1" />
            <p className="text-sm font-bold text-stone-700">16°</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-stone-400 mb-2">11/02</p>
            <Sun className="mx-auto text-primary w-6 h-6 mb-1" />
            <p className="text-sm font-bold text-stone-700">19°</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;