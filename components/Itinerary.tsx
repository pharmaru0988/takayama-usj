import React, { useState } from 'react';
import { MapPin, Ticket, Utensils, Train, ShoppingBag, Landmark, Navigation2 } from 'lucide-react';
import { ITINERARY } from '../constants';
import { ItineraryItem, ItineraryType } from '../types';

const Itinerary: React.FC = () => {
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const currentDay = ITINERARY[selectedDayIndex];

  const getIcon = (type: ItineraryType) => {
    switch (type) {
      case 'transport': return <Train size={18} />;
      case 'food': return <Utensils size={18} />;
      case 'shopping': return <ShoppingBag size={18} />;
      case 'hotel': return <Landmark size={18} />;
      default: return <Ticket size={18} />;
    }
  };

  const getTypeColor = (type: ItineraryType) => {
    switch (type) {
      case 'transport': return 'bg-blue-100 text-blue-700';
      case 'food': return 'bg-orange-100 text-orange-700';
      case 'shopping': return 'bg-pink-100 text-pink-700';
      case 'hotel': return 'bg-indigo-100 text-indigo-700';
      default: return 'bg-stone-100 text-stone-700';
    }
  };

  const handleNavigate = (query?: string, location?: string) => {
    const q = query || location;
    if (q) {
      window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`, '_blank');
    }
  };

  return (
    <div className="h-full flex flex-col bg-stone-50">
      {/* Date Tabs - Sticky Top */}
      <div className="sticky top-0 bg-stone-50/95 backdrop-blur z-20 px-4 pt-4 pb-2 border-b border-stone-200 overflow-x-auto no-scrollbar">
        <div className="flex space-x-3 min-w-max pb-2">
          {ITINERARY.map((day, index) => (
            <button
              key={day.date}
              onClick={() => setSelectedDayIndex(index)}
              className={`flex flex-col items-center justify-center p-2 rounded-2xl min-w-[60px] transition-all duration-300 ${
                selectedDayIndex === index
                  ? 'bg-stone-800 text-white shadow-md scale-105'
                  : 'bg-white text-stone-400 border border-stone-100'
              }`}
            >
              <span className="text-[12px] font-medium tracking-wider">{day.dayOfWeek}</span>
              <span className="text-lg font-bold">{day.displayDate.split('/')[1]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="flex-1 overflow-y-auto px-5 pt-6 pb-24 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-stone-800">{currentDay.city}</h2>
          <p className="text-stone-500 text-sm">{currentDay.date}</p>
        </div>

        <div className="relative border-l-2 border-stone-200 ml-4 space-y-8">
          {currentDay.items.map((item) => (
            <div key={item.id} className="relative pl-8">
              {/* Timeline Dot */}
              <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 border-white ring-1 ring-stone-200 ${item.type === 'transport' ? 'bg-blue-400' : 'bg-primary'}`}></div>
              
              {/* Card */}
              <div className="bg-white rounded-xl shadow-sm border border-stone-100 p-4 active:scale-[0.99] transition-transform">
                <div className="flex justify-between items-start mb-2">
                  <div className={`inline-flex items-center justify-center p-1.5 rounded-lg ${getTypeColor(item.type)}`}>
                    {getIcon(item.type)}
                  </div>
                  <span className="text-xs font-bold text-stone-400 bg-stone-50 px-2 py-1 rounded-md">{item.time}</span>
                </div>

                <h3 className="font-bold text-stone-800 text-lg leading-tight mb-1">{item.title}</h3>
                <div className="flex items-center text-stone-500 text-xs mb-3">
                  <MapPin size={12} className="mr-1" />
                  {item.location}
                </div>

                {item.reservationCode && (
                  <div className="bg-stone-50 border border-stone-200 rounded-lg p-2 mb-3">
                    <p className="text-[10px] text-stone-400 tracking-wide">預約代號</p>
                    <p className="text-sm font-mono font-bold text-stone-800">{item.reservationCode}</p>
                  </div>
                )}

                {(item.description || item.notes) && (
                  <div className="text-sm text-stone-600 mb-3 space-y-1">
                    {item.description && <p>{item.description}</p>}
                    {item.notes?.map((note, i) => (
                      <p key={i} className="text-stone-500 italic text-xs">• {note}</p>
                    ))}
                  </div>
                )}

                {/* Tags */}
                {item.tags && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {item.tags.map(tag => (
                      <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-red-50 text-red-600 font-medium border border-red-100">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Action Button */}
                <button
                  onClick={() => handleNavigate(item.googleMapsQuery, item.location)}
                  className="w-full flex items-center justify-center space-x-2 bg-stone-800 text-white py-2.5 rounded-lg text-sm font-medium active:bg-stone-900 transition-colors"
                >
                  <Navigation2 size={16} />
                  <span>導航</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Itinerary;