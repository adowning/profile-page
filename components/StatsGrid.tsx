import React from 'react';
import { UserStats } from '../types';
import { MessageSquare, BarChart3 } from 'lucide-react';

const stats: UserStats = {
  joinedOn: '17.10.2024',
  totalWins: 23451,
  totalBets: 653461,
  totalWagered: '$10.543,12',
};

const StatsGrid: React.FC = () => {
  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Top Stats Row */}
      <div className="bg-surface rounded-3xl p-6 flex justify-between items-center border border-white/5 shadow-lg min-h-[110px]">
        <div className="text-center flex-1 border-r border-white/5 last:border-0">
          <div className="text-white font-bold text-lg mb-1">{stats.joinedOn}</div>
          <div className="text-xs text-slate-500 font-medium">Joined on</div>
        </div>
        <div className="text-center flex-1 border-r border-white/5 last:border-0">
          <div className="text-white font-bold text-lg mb-1">{stats.totalWins}</div>
          <div className="text-xs text-slate-500 font-medium">Total Wins</div>
        </div>
        <div className="text-center flex-1 border-r border-white/5 last:border-0">
          <div className="text-white font-bold text-lg mb-1">{stats.totalBets}</div>
          <div className="text-xs text-slate-500 font-medium">Total Bets</div>
        </div>
        <div className="text-center flex-1">
          <div className="text-white font-bold text-lg mb-1">{stats.totalWagered}</div>
          <div className="text-xs text-slate-500 font-medium">Total Wagered</div>
        </div>
      </div>

      {/* Grid Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
        
        {/* Card 1: Affiliate */}
        <div className="bg-surface rounded-3xl p-4 flex gap-4 items-center border border-white/5 shadow-lg relative group">
            <div className="w-20 h-24 shrink-0 rounded-xl overflow-hidden shadow-lg border border-white/5">
              <img 
                src="https://gameui.cashflowcasino.com/public/avatars/avatar-2.webp" 
                alt="Affiliate" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" 
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] uppercase font-bold text-slate-500 mb-1">Affiliate</div>
              <h3 className="text-white font-bold text-lg truncate mb-2">AlphaSquad</h3>
              <div className="flex items-center justify-between mt-auto">
                 <span className="text-xs font-bold text-purple-400 bg-purple-400/10 px-2 py-1 rounded">
                    22 Players
                 </span>
                 <button className="bg-blue-600 hover:bg-blue-500 text-white p-2.5 rounded-xl transition-colors shadow-lg shadow-blue-600/20 flex items-center justify-center">
                    <MessageSquare size={16} fill="currentColor" className="text-white/90" />
                 </button>
              </div>
            </div>
        </div>

        {/* Card 2: Play Times Graphic */}
        <div className="bg-surface rounded-3xl p-5 border border-white/5 shadow-lg flex flex-col justify-between overflow-hidden">
           <div className="flex justify-between items-center mb-2">
              <h3 className="text-white font-bold text-sm">Most Often Play Times</h3>
              <BarChart3 size={16} className="text-slate-500"/>
           </div>
           
           {/* Bar Chart Visualization */}
           <div className="flex items-end justify-between h-20 gap-1.5 px-1 pb-1">
              {[20, 35, 25, 50, 75, 95, 60, 45, 30, 40, 80, 55].map((height, i) => (
                  <div key={i} className="w-full bg-slate-800/50 rounded-t-sm relative group h-full flex items-end">
                      <div 
                        className="w-full bg-gradient-to-t from-blue-600 to-cyan-400 rounded-t-sm transition-all duration-500 hover:brightness-110"
                        style={{ height: `${height}%` }}
                      ></div>
                  </div>
              ))}
           </div>
           <div className="flex justify-between text-[10px] text-slate-500 font-bold border-t border-white/5 pt-1.5 font-body">
              <span>00:00</span>
              <span>12:00</span>
              <span>23:59</span>
           </div>
        </div>

      </div>
    </div>
  );
};

export default StatsGrid;