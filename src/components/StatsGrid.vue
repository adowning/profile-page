<script setup lang="ts">
import { useUserStore } from '../stores/userStore';
import { MessageSquare, BarChart3 } from 'lucide-vue-next';

const userStore = useUserStore();
const stats = userStore.stats;

const heights = [20, 35, 25, 50, 75, 95, 60, 45, 30, 40, 80, 55];
</script>

<template>
  <div class="flex flex-col gap-4 h-full">
    <!-- Top Stats Row -->
    <div class="bg-surface rounded-3xl p-6 flex justify-between items-center border border-white/5 shadow-lg min-h-[110px]">
      <div class="text-center flex-1 border-r border-white/5 last:border-0">
        <div class="text-white font-bold text-lg mb-1">{{ stats.joinedOn }}</div>
        <div class="text-xs text-slate-500 font-medium">Joined on</div>
      </div>
      <div class="text-center flex-1 border-r border-white/5 last:border-0">
        <div class="text-white font-bold text-lg mb-1">{{ stats.totalWins }}</div>
        <div class="text-xs text-slate-500 font-medium">Total Wins</div>
      </div>
      <div class="text-center flex-1 border-r border-white/5 last:border-0">
        <div class="text-white font-bold text-lg mb-1">{{ stats.totalBets }}</div>
        <div class="text-xs text-slate-500 font-medium">Total Bets</div>
      </div>
      <div class="text-center flex-1">
        <div class="text-white font-bold text-lg mb-1">{{ stats.totalWagered }}</div>
        <div class="text-xs text-slate-500 font-medium">Total Wagered</div>
      </div>
    </div>

    <!-- Grid Row -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">

      <!-- Card 1: Affiliate -->
      <div class="bg-surface rounded-3xl p-4 flex gap-4 items-center border border-white/5 shadow-lg relative group">
          <div class="w-20 h-24 shrink-0 rounded-xl overflow-hidden shadow-lg border border-white/5">
            <img
              src="https://gameui.cashflowcasino.com/public/avatars/avatar-2.webp"
              alt="Affiliate"
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          <div class="flex-1 min-w-0">
            <div class="text-[10px] uppercase font-bold text-slate-500 mb-1">Affiliate</div>
            <h3 class="text-white font-bold text-lg truncate mb-2">AlphaSquad</h3>
            <div class="flex items-center justify-between mt-auto">
               <span class="text-xs font-bold text-purple-400 bg-purple-400/10 px-2 py-1 rounded">
                  22 Players
               </span>
               <button class="bg-blue-600 hover:bg-blue-500 text-white p-2.5 rounded-xl transition-colors shadow-lg shadow-blue-600/20 flex items-center justify-center cursor-pointer">
                  <MessageSquare :size="16" fill="currentColor" class="text-white/90" />
               </button>
            </div>
          </div>
      </div>

      <!-- Card 2: Play Times Graphic -->
      <div class="bg-surface rounded-3xl p-5 border border-white/5 shadow-lg flex flex-col justify-between overflow-hidden">
         <div class="flex justify-between items-center mb-2">
            <h3 class="text-white font-bold text-sm">Most Often Play Times</h3>
            <BarChart3 :size="16" class="text-slate-500"/>
         </div>

         <!-- Bar Chart Visualization -->
         <div class="flex items-end justify-between h-20 gap-1.5 px-1 pb-1">
            <div v-for="(height, i) in heights" :key="i" class="w-full bg-slate-800/50 rounded-t-sm relative group h-full flex items-end">
                <div
                  class="w-full bg-gradient-to-t from-blue-600 to-cyan-400 rounded-t-sm transition-all duration-500 hover:brightness-110"
                  :style="{ height: `${height}%` }"
                ></div>
            </div>
         </div>
         <div class="flex justify-between text-[10px] text-slate-500 font-bold border-t border-white/5 pt-1.5 font-body">
            <span>00:00</span>
            <span>12:00</span>
            <span>23:59</span>
         </div>
      </div>

    </div>
  </div>
</template>
