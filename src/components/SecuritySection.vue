<script setup lang="ts">
import { ref, computed } from 'vue';
import { useUserStore } from '../stores/userStore';
import {
  ArrowUpRight, ArrowDownRight, ArrowDownLeft,
  Trophy, Zap, Target, Gift, Clock, Coins
} from 'lucide-vue-next';

const userStore = useUserStore();
const gameHistory = userStore.gameHistory;
const transactions = userStore.transactions;
const playerStats = userStore.playerStats;

const txnType = ref<'deposit' | 'withdrawal'>('deposit');

const filteredTxns = computed(() => transactions.filter(t => t.type === txnType.value));

// Helper to map icon name to component
const getIcon = (iconName: string) => {
  switch(iconName) {
    case 'Gift': return Gift;
    case 'Coins': return Coins;
    case 'Trophy': return Trophy;
    case 'Target': return Target;
    case 'Zap': return Zap;
    case 'Clock': return Clock;
    default: return Gift;
  }
};
</script>

<template>
  <div class="space-y-8 pb-10">

    <!-- 1. Stats and Transactions Row -->
    <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">

      <!-- Left: Player Stats Grid (Reduced Size) -->
      <div class="flex flex-col">
         <!-- Header with spacer to match right column height -->
         <div class="flex flex-row items-center justify-between mb-4 gap-4">
            <h2 class="text-white font-bold uppercase tracking-wider text-sm">Player Statistics</h2>
            <!-- Invisible spacer to ensure grid starts at same Y position as table -->
            <div class="invisible bg-surface p-1 rounded-xl border border-white/5 flex select-none pointer-events-none" aria-hidden="true">
               <div class="px-4 py-1.5 text-[10px] font-bold">Spacer</div>
            </div>
         </div>

         <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div v-for="(stat, idx) in playerStats" :key="idx" class="bg-surface rounded-2xl p-4 border relative overflow-hidden group hover:bg-white/[0.02] transition-colors" :class="stat.border">
               <div class="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                  <component :is="getIcon(stat.icon)" :size="48" :class="stat.color" />
               </div>
               <div class="relative z-10 flex flex-col h-full justify-between gap-3">
                  <div class="w-8 h-8 rounded-lg flex items-center justify-center" :class="[stat.bg, stat.color]">
                     <component :is="getIcon(stat.icon)" :size="16" />
                  </div>
                  <div>
                     <div class="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-0.5">{{ stat.label }}</div>
                     <div class="text-white text-lg font-bold font-sans">{{ stat.value }}</div>
                  </div>
               </div>
            </div>
         </div>
      </div>

      <!-- Right: Transaction History Table (Half Width) -->
      <div class="flex flex-col h-full">
         <div class="flex flex-row items-center justify-between mb-4 gap-4">
            <h2 class="text-white font-bold uppercase tracking-wider text-sm">Transaction History</h2>
            <div class="bg-surface p-1 rounded-xl border border-white/5 flex">
               <button
                  @click="txnType = 'deposit'"
                  class="px-4 py-1.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer"
                  :class="txnType === 'deposit' ? 'bg-surface-highlight text-white shadow-md' : 'text-slate-500 hover:text-slate-300'"
               >
                  Deposits
               </button>
               <button
                  @click="txnType = 'withdrawal'"
                  class="px-4 py-1.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer"
                  :class="txnType === 'withdrawal' ? 'bg-surface-highlight text-white shadow-md' : 'text-slate-500 hover:text-slate-300'"
               >
                  Withdrawals
               </button>
            </div>
         </div>

         <div class="bg-surface rounded-3xl border border-white/5 overflow-hidden flex flex-col h-full min-h-[220px]">
            <!-- Table Header -->
            <div class="grid grid-cols-4 p-4 border-b border-white/5 text-[10px] font-bold text-slate-500 uppercase tracking-wider bg-black/20">
               <div class="col-span-1">Method</div>
               <div class="text-center">Date</div>
               <div class="text-center">Status</div>
               <div class="text-right">Amount</div>
            </div>

            <!-- Scrollable Body - Scrollbar hidden -->
            <div class="overflow-y-auto max-h-[200px] xl:max-h-[200px] flex-1 [&::-webkit-scrollbar]:hidden" style="scrollbar-width: none; -ms-overflow-style: none;">
               <div v-if="filteredTxns.length > 0">
                 <div v-for="txn in filteredTxns" :key="txn.id" class="grid grid-cols-4 p-4 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors items-center text-xs">
                    <div class="flex items-center gap-2">
                       <div class="w-6 h-6 rounded-full flex items-center justify-center shrink-0" :class="txn.type === 'deposit' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'">
                          <ArrowDownLeft v-if="txn.type === 'deposit'" :size="12" />
                          <ArrowUpRight v-else :size="12" />
                       </div>
                       <span class="text-white font-bold truncate">{{ txn.method }}</span>
                    </div>
                    <div class="text-center font-bold text-slate-400 font-body">{{ txn.date }}</div>
                    <div class="text-center">
                       <span class="text-[9px] font-bold px-1.5 py-0.5 rounded uppercase inline-block" :class="{
                          'bg-green-500/10 text-green-400': txn.status === 'Completed',
                          'bg-yellow-500/10 text-yellow-400': txn.status === 'Processing',
                          'bg-red-500/10 text-red-400': txn.status !== 'Completed' && txn.status !== 'Processing'
                       }">
                          {{ txn.status }}
                       </span>
                    </div>
                    <div class="text-right font-bold text-white font-body">{{ txn.amount }}</div>
                 </div>
               </div>
               <div v-else class="p-10 text-center text-slate-500 text-xs font-medium">
                  No {{ txnType }} transactions found.
               </div>
            </div>
         </div>
      </div>
    </div>

    <!-- 2. Recent Games (Existing) -->
    <div>
      <h2 class="text-white font-bold uppercase tracking-wider text-sm mb-4">Recent Games</h2>
      <div class="bg-surface rounded-3xl overflow-hidden border border-white/5">
         <div class="grid grid-cols-5 p-6 border-b border-white/5 text-[10px] font-bold text-slate-500 uppercase tracking-wider bg-black/20">
            <div class="col-span-2">Game</div>
            <div class="text-center">Date & Time</div>
            <div class="text-center">Bet Amount</div>
            <div class="text-right">Payout</div>
         </div>
         <div class="flex flex-col">
            <div v-for="game in gameHistory" :key="game.id" class="grid grid-cols-5 p-4 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors items-center group">
               <!-- Game Info -->
               <div class="col-span-2 flex items-center gap-4">
                  <div class="w-12 h-12 rounded-xl overflow-hidden shadow-md border border-white/5 shrink-0">
                     <img :src="game.gameImage" :alt="game.gameName" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div class="min-w-0">
                     <h4 class="text-white font-bold text-sm truncate">{{ game.gameName }}</h4>
                     <span class="text-xs text-slate-500 font-medium">Casino</span>
                  </div>
               </div>

               <!-- Date -->
               <div class="text-center">
                  <div class="text-xs font-bold text-slate-300 font-body">{{ game.date }}</div>
                  <div class="text-[10px] text-slate-500 font-bold font-body">{{ game.time }}</div>
               </div>

               <!-- Bet -->
               <div class="text-center">
                  <div class="text-xs font-bold text-slate-300 font-body">{{ game.betAmount }}</div>
                  <div v-if="game.status === 'win'" class="text-[10px] text-purple-400 font-bold">{{ game.multiplier }}</div>
               </div>

               <!-- Payout -->
               <div class="text-right flex justify-end items-center gap-2">
                  <span class="text-sm font-bold font-body" :class="game.status === 'win' ? 'text-green-400' : 'text-slate-500'">
                     {{ game.payout }}
                  </span>
                  <ArrowUpRight v-if="game.status === 'win'" class="w-4 h-4 text-green-400" />
                  <ArrowDownRight v-else class="w-4 h-4 text-slate-500" />
               </div>
            </div>
         </div>
      </div>
    </div>

  </div>
</template>
