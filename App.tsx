import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import Itinerary from './components/Itinerary';
import Tools from './components/Tools';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'itinerary':
        return <Itinerary />;
      case 'tools':
        return <Tools />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-primary selection:text-white">
      <main className="max-w-md mx-auto min-h-screen bg-stone-50 shadow-2xl relative">
        {renderContent()}
        <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      </main>
    </div>
  );
};

export default App;