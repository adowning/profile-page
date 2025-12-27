import React from 'react';
import { ArrowLeft, Edit2 } from 'lucide-react';

const ProfileHero: React.FC = () => {
  return (
    <div className="bg-surface rounded-3xl overflow-hidden relative border border-white/5 shadow-xl h-full flex flex-col">
      {/* Background Banner */}
      <div className="h-32 bg-gradient-to-r from-purple-900 via-indigo-900 to-blue-900 relative">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/tech/800/200')] opacity-30 bg-cover bg-center mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface"></div>
        
        {/* Top Actions */}
        <div className="absolute top-4 right-4 flex gap-3 z-10">
          <button className="bg-surface/80 backdrop-blur-md hover:bg-surface border border-white/10 text-xs font-semibold px-4 py-2 rounded-xl transition-colors">
            Edit Profile
          </button>
          <button className="bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 text-red-400 p-2 rounded-xl transition-colors">
            <ArrowLeft size={16} />
          </button>
        </div>
      </div>

      <div className="px-6 pb-6 -mt-12 flex-1 flex flex-col">
        {/* User Info Row */}
        <div className="flex items-end gap-5 mb-6">
          <div className="relative">
            <div className="w-28 h-28 rounded-3xl bg-surface-highlight border-4 border-surface overflow-hidden shadow-2xl relative z-10">
               {/* Using a specific seed to get a colorful avatar */}
              <img 
                src="https://gameui.cashflowcasino.com/public/avatars/avatar-1.webp" 
                alt="Avatar" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Offline Status Badge - Top Right */}
            <div className="absolute -top-1 -right-1 z-20 w-6 h-6 bg-surface rounded-full flex items-center justify-center border-2 border-surface shadow-sm">
                <div className="w-2.5 h-2.5 bg-slate-500 rounded-full"></div>
            </div>
          </div>
          <div className="mb-2">
            <h1 className="text-2xl font-bold text-white tracking-wide">Neomodeon</h1>
            <span className="text-sm font-medium text-slate-500 bg-black/30 px-2 py-0.5 rounded-md">#cashtag</span>
          </div>
        </div>

        {/* Rank Section */}
        <div className="mt-auto bg-black/20 rounded-2xl p-5 border border-white/5">
          <div className="flex justify-between text-xs font-semibold text-slate-400 mb-2 font-body">
            <span>Current: <span className="text-white">Rank</span></span>
            <span>Next: <span className="text-white">Rank</span></span>
          </div>
          
          <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden mb-2">
            <div className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 w-[66%] shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
          </div>

          <div className="flex justify-between text-[10px] font-bold text-slate-500 font-body uppercase tracking-wider">
            <span>Exp: 3.340</span>
            <span>Exp: 5.000</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHero;