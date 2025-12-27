import React, { useState } from 'react';
import { 
  ArrowUpRight, ArrowDownRight, ArrowDownLeft, 
  Trophy, Zap, Target, Gift, Clock, Coins
} from 'lucide-react';
import { GameSession, Transaction } from '../types';

const gameHistory: GameSession[] = [
  { 
    id: '1', 
    gameName: 'Gates of Olympus', 
    gameImage: 'https://picsum.photos/seed/olympus/100/100', 
    time: '08:42 PM', 
    date: '26.11.2024', 
    betAmount: '$50.00',
    multiplier: '12.5x',
    payout: '+$625.00',
    status: 'win'
  },
  { 
    id: '2', 
    gameName: 'Sweet Bonanza', 
    gameImage: 'https://picsum.photos/seed/sweet/100/100', 
    time: '08:35 PM', 
    date: '26.11.2024', 
    betAmount: '$100.00',
    multiplier: '0.00x',
    payout: '-$100.00',
    status: 'loss'
  },
  { 
    id: '3', 
    gameName: 'Starlight Princess', 
    gameImage: 'https://picsum.photos/seed/starlight/100/100', 
    time: '08:15 PM', 
    date: '26.11.2024', 
    betAmount: '$25.00',
    multiplier: '2.0x',
    payout: '+$50.00',
    status: 'win'
  },
  { 
    id: '4', 
    gameName: 'Wanted Dead or a Wild', 
    gameImage: 'https://picsum.photos/seed/wanted/100/100', 
    time: '07:55 PM', 
    date: '26.11.2024', 
    betAmount: '$200.00',
    multiplier: '0.5x',
    payout: '-$100.00',
    status: 'loss'
  },
  { 
    id: '5', 
    gameName: 'Sugar Rush', 
    gameImage: 'https://picsum.photos/seed/sugar/100/100', 
    time: '07:42 PM', 
    date: '26.11.2024', 
    betAmount: '$80.00',
    multiplier: '5.0x',
    payout: '+$400.00',
    status: 'win'
  },
];

const playerStats = [
  { label: "Total Bonuses", value: "$4,250", icon: Gift, color: "text-pink-500", bg: "bg-pink-500/10", border: "border-pink-500/20" },
  { label: "Avg Bet Size", value: "$12.50", icon: Coins, color: "text-yellow-500", bg: "bg-yellow-500/10", border: "border-yellow-500/20" },
  { label: "Max Win", value: "5,000x", icon: Trophy, color: "text-purple-500", bg: "bg-purple-500/10", border: "border-purple-500/20" },
  { label: "Loyalty Tier", value: "Diamond", icon: Target, color: "text-cyan-500", bg: "bg-cyan-500/10", border: "border-cyan-500/20" },
  { label: "Day Streak", value: "14 Days", icon: Zap, color: "text-orange-500", bg: "bg-orange-500/10", border: "border-orange-500/20" },
  { label: "Playtime", value: "142h 30m", icon: Clock, color: "text-green-500", bg: "bg-green-500/10", border: "border-green-500/20" },
];

const transactions: Transaction[] = [
  { id: '1', type: 'deposit', method: 'Bitcoin', amount: '$500.00', date: '26.11.2024', status: 'Completed' },
  { id: '2', type: 'withdrawal', method: 'Ethereum', amount: '$1,200.00', date: '25.11.2024', status: 'Completed' },
  { id: '3', type: 'deposit', method: 'Visa Card', amount: '$200.00', date: '24.11.2024', status: 'Completed' },
  { id: '4', type: 'deposit', method: 'USDT (TRC)', amount: '$1,000.00', date: '23.11.2024', status: 'Completed' },
  { id: '5', type: 'withdrawal', method: 'Bitcoin', amount: '$450.00', date: '22.11.2024', status: 'Processing' },
  { id: '6', type: 'deposit', method: 'MasterCard', amount: '$150.00', date: '20.11.2024', status: 'Completed' },
  { id: '7', type: 'deposit', method: 'Litecoin', amount: '$80.00', date: '19.11.2024', status: 'Completed' },
  { id: '8', type: 'withdrawal', method: 'Bank Transfer', amount: '$2,500.00', date: '18.11.2024', status: 'Completed' },
  { id: '9', type: 'deposit', method: 'Bitcoin', amount: '$250.00', date: '15.11.2024', status: 'Completed' },
  { id: '10', type: 'withdrawal', method: 'USDT (ERC)', amount: '$5,000.00', date: '12.11.2024', status: 'Completed' },
];

const SecuritySection: React.FC = () => {
  const [txnType, setTxnType] = useState<'deposit' | 'withdrawal'>('deposit');

  const filteredTxns = transactions.filter(t => t.type === txnType);

  return (
    <div className="space-y-8 pb-10">
      
      {/* 1. Stats and Transactions Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        
        {/* Left: Player Stats Grid (Reduced Size) */}
        <div className="flex flex-col">
           {/* Header with spacer to match right column height */}
           <div className="flex flex-row items-center justify-between mb-4 gap-4">
              <h2 className="text-white font-bold uppercase tracking-wider text-sm">Player Statistics</h2>
              {/* Invisible spacer to ensure grid starts at same Y position as table */}
              <div className="invisible bg-surface p-1 rounded-xl border border-white/5 flex select-none pointer-events-none" aria-hidden="true">
                 <div className="px-4 py-1.5 text-[10px] font-bold">Spacer</div>
              </div>
           </div>
           
           <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {playerStats.map((stat, idx) => (
                 <div key={idx} className={`bg-surface rounded-2xl p-4 border ${stat.border} relative overflow-hidden group hover:bg-white/[0.02] transition-colors`}>
                    <div className={`absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity`}>
                       <stat.icon size={48} className={stat.color} />
                    </div>
                    <div className="relative z-10 flex flex-col h-full justify-between gap-3">
                       <div className={`w-8 h-8 rounded-lg ${stat.bg} ${stat.color} flex items-center justify-center`}>
                          <stat.icon size={16} />
                       </div>
                       <div>
                          <div className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-0.5">{stat.label}</div>
                          <div className="text-white text-lg font-bold font-sans">{stat.value}</div>
                       </div>
                    </div>
                 </div>
              ))}
           </div>
        </div>

        {/* Right: Transaction History Table (Half Width) */}
        <div className="flex flex-col h-full">
           <div className="flex flex-row items-center justify-between mb-4 gap-4">
              <h2 className="text-white font-bold uppercase tracking-wider text-sm">Transaction History</h2>
              <div className="bg-surface p-1 rounded-xl border border-white/5 flex">
                 <button 
                    onClick={() => setTxnType('deposit')}
                    className={`px-4 py-1.5 rounded-lg text-[10px] font-bold transition-all ${txnType === 'deposit' ? 'bg-surface-highlight text-white shadow-md' : 'text-slate-500 hover:text-slate-300'}`}
                 >
                    Deposits
                 </button>
                 <button 
                    onClick={() => setTxnType('withdrawal')}
                    className={`px-4 py-1.5 rounded-lg text-[10px] font-bold transition-all ${txnType === 'withdrawal' ? 'bg-surface-highlight text-white shadow-md' : 'text-slate-500 hover:text-slate-300'}`}
                 >
                    Withdrawals
                 </button>
              </div>
           </div>

           <div className="bg-surface rounded-3xl border border-white/5 overflow-hidden flex flex-col h-full min-h-[220px]">
              {/* Table Header */}
              <div className="grid grid-cols-4 p-4 border-b border-white/5 text-[10px] font-bold text-slate-500 uppercase tracking-wider bg-black/20">
                 <div className="col-span-1">Method</div>
                 <div className="text-center">Date</div>
                 <div className="text-center">Status</div>
                 <div className="text-right">Amount</div>
              </div>
              
              {/* Scrollable Body - Scrollbar hidden */}
              <div className="overflow-y-auto max-h-[200px] xl:max-h-[200px] flex-1 [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                 {filteredTxns.length > 0 ? (
                   filteredTxns.map((txn) => (
                     <div key={txn.id} className="grid grid-cols-4 p-4 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors items-center text-xs">
                        <div className="flex items-center gap-2">
                           <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${txn.type === 'deposit' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                              {txn.type === 'deposit' ? <ArrowDownLeft size={12} /> : <ArrowUpRight size={12} />}
                           </div>
                           <span className="text-white font-bold truncate">{txn.method}</span>
                        </div>
                        <div className="text-center font-bold text-slate-400 font-body">{txn.date}</div>
                        <div className="text-center">
                           <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase inline-block ${
                              txn.status === 'Completed' ? 'bg-green-500/10 text-green-400' : 
                              txn.status === 'Processing' ? 'bg-yellow-500/10 text-yellow-400' : 
                              'bg-red-500/10 text-red-400'
                           }`}>
                              {txn.status}
                           </span>
                        </div>
                        <div className="text-right font-bold text-white font-body">{txn.amount}</div>
                     </div>
                   ))
                 ) : (
                   <div className="p-10 text-center text-slate-500 text-xs font-medium">
                      No {txnType} transactions found.
                   </div>
                 )}
              </div>
           </div>
        </div>
      </div>

      {/* 2. Recent Games (Existing) */}
      <div>
        <h2 className="text-white font-bold uppercase tracking-wider text-sm mb-4">Recent Games</h2>
        <div className="bg-surface rounded-3xl overflow-hidden border border-white/5">
           <div className="grid grid-cols-5 p-6 border-b border-white/5 text-[10px] font-bold text-slate-500 uppercase tracking-wider bg-black/20">
              <div className="col-span-2">Game</div>
              <div className="text-center">Date & Time</div>
              <div className="text-center">Bet Amount</div>
              <div className="text-right">Payout</div>
           </div>
           <div className="flex flex-col">
              {gameHistory.map((game) => (
                 <div key={game.id} className="grid grid-cols-5 p-4 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors items-center group">
                    {/* Game Info */}
                    <div className="col-span-2 flex items-center gap-4">
                       <div className="w-12 h-12 rounded-xl overflow-hidden shadow-md border border-white/5 shrink-0">
                          <img src={game.gameImage} alt={game.gameName} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                       </div>
                       <div className="min-w-0">
                          <h4 className="text-white font-bold text-sm truncate">{game.gameName}</h4>
                          <span className="text-xs text-slate-500 font-medium">Casino</span>
                       </div>
                    </div>
                    
                    {/* Date */}
                    <div className="text-center">
                       <div className="text-xs font-bold text-slate-300 font-body">{game.date}</div>
                       <div className="text-[10px] text-slate-500 font-bold font-body">{game.time}</div>
                    </div>

                    {/* Bet */}
                    <div className="text-center">
                       <div className="text-xs font-bold text-slate-300 font-body">{game.betAmount}</div>
                       {game.status === 'win' && (
                         <div className="text-[10px] text-purple-400 font-bold">{game.multiplier}</div>
                       )}
                    </div>

                    {/* Payout */}
                    <div className="text-right flex justify-end items-center gap-2">
                       <span className={`text-sm font-bold font-body ${game.status === 'win' ? 'text-green-400' : 'text-slate-500'}`}>
                          {game.payout}
                       </span>
                       {game.status === 'win' ? (
                          <ArrowUpRight className="w-4 h-4 text-green-400" />
                       ) : (
                          <ArrowDownRight className="w-4 h-4 text-slate-500" />
                       )}
                    </div>
                 </div>
              ))}
           </div>
        </div>
      </div>

    </div>
  );
};

export default SecuritySection;