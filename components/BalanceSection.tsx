import React from 'react';
import { UserBalance } from '../types';
import { Gift, Skull, Wallet } from 'lucide-react';

const balance: UserBalance = {
  estimated: '86.124,02 USD',
  tokens: '2.202,00',
  crystals: '350,00',
};

const BalanceSection: React.FC = () => {
  const wageringProgress = 72;

  return (
    <div className="mt-6">
      {/* Balances */}
      <div className="flex flex-col lg:flex-row gap-6 mb-6">
         {/* Balance Card */}
        <div className="flex-1 bg-surface rounded-3xl p-8 border border-white/5 shadow-xl relative overflow-hidden flex flex-col justify-between">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            <div className="border-r border-white/5 md:pr-8 last:border-0">
              <div className="text-slate-500 text-xs font-bold mb-2">Estimated Balance</div>
              <div className="text-white text-3xl font-bold flex items-center gap-2">
                {balance.estimated}
                <svg className="w-4 h-4 text-slate-500 rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </div>
            </div>
            
            <div className="border-r border-white/5 md:pr-8 last:border-0">
              <div className="text-slate-500 text-xs font-bold mb-2">Token Balance</div>
              <div className="text-white text-3xl font-bold flex items-center gap-3">
                 <div className="w-6 h-6 rounded-full bg-orange-500/20 border border-orange-500 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                 </div>
                 {balance.tokens}
              </div>
            </div>

            <div className="last:border-0">
              <div className="text-slate-500 text-xs font-bold mb-2">Crystal Balance</div>
              <div className="text-white text-3xl font-bold flex items-center gap-3">
                 <div className="w-6 h-6 rounded-full bg-cyan-500/20 border border-cyan-500 flex items-center justify-center transform rotate-45">
                    <div className="w-2 h-2 bg-cyan-500"></div>
                 </div>
                 {balance.crystals}
              </div>
            </div>
          </div>

          {/* Wagering Requirement Progress Bar (Replaces Tabs) */}
          <div className="mt-8 pt-6 border-t border-white/5">
             <div className="flex justify-between items-end mb-3">
                <div>
                   <h3 className="text-white font-bold text-sm">Wagering Requirement</h3>
                   <p className="text-slate-500 text-xs font-medium mt-0.5">Unlock withdrawals by meeting the wager target</p>
                </div>
                <div className="text-right">
                   <span className="text-2xl font-bold text-white">{wageringProgress}%</span>
                </div>
             </div>
             <div className="h-4 bg-black/40 rounded-full overflow-hidden border border-white/5 p-0.5">
                <div 
                  className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.5)] relative overflow-hidden"
                  style={{ width: `${wageringProgress}%` }}
                >
                   <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                </div>
             </div>
          </div>
        </div>
        
        {/* Right Side Action */}
        <div className="lg:w-auto flex flex-col gap-3 min-w-[200px]">
           {/* Send Bonus */}
           <button className="flex-1 bg-surface-highlight hover:bg-white/10 text-white font-bold py-2.5 px-6 rounded-2xl border border-white/10 transition-all whitespace-nowrap shadow-lg flex items-center justify-center gap-3">
             <Gift size={18} className="text-pink-400" />
             <span className="text-sm">Send Bonus</span>
           </button>
           
           {/* Deposit (New) */}
           <button className="flex-1 bg-green-500/10 hover:bg-green-500/20 text-green-500 hover:text-green-400 font-bold py-2.5 px-6 rounded-2xl border border-green-500/20 transition-all whitespace-nowrap shadow-lg flex items-center justify-center gap-3">
             <Wallet size={18} />
             <span className="text-sm">Deposit</span>
           </button>
           
           {/* BAN */}
           <button className="flex-1 bg-red-500/10 hover:bg-red-500/20 text-red-500 hover:text-red-400 font-bold py-2.5 px-6 rounded-2xl border border-red-500/20 transition-all whitespace-nowrap shadow-lg flex items-center justify-center gap-3 group">
             <Skull size={18} className="group-hover:animate-pulse" />
             <span className="text-sm">BAN</span>
           </button>
        </div>
      </div>
    </div>
  );
};

export default BalanceSection;