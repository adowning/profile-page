import React from 'react';
import ProfileHero from './components/ProfileHero';
import StatsGrid from './components/StatsGrid';
import BalanceSection from './components/BalanceSection';
import SecuritySection from './components/SecuritySection';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8 font-sans text-white">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-auto">
          {/* Left Column: Profile Card */}
          <div className="lg:col-span-5 h-full">
            <ProfileHero />
          </div>
          
          {/* Right Column: Stats & Games */}
          <div className="lg:col-span-7 h-full">
            <StatsGrid />
          </div>
        </div>

        {/* Middle Section: Balance */}
        <BalanceSection />

        {/* Bottom Section: Content Area (Security) */}
        <SecuritySection />

      </div>
    </div>
  );
};

export default App;