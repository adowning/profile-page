import { defineStore } from 'pinia';
import type { UserStats, UserBalance, GameSession, Transaction } from '../types';

export const useUserStore = defineStore('user', {
  state: () => ({
    stats: {
      joinedOn: '17.10.2024',
      totalWins: 23451,
      totalBets: 653461,
      totalWagered: '$10.543,12',
    } as UserStats,
    balance: {
      estimated: '86.124,02 USD',
      tokens: '2.202,00',
      crystals: '350,00',
    } as UserBalance,
    wageringProgress: 72,
    gameHistory: [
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
    ] as GameSession[],
    transactions: [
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
    ] as Transaction[],
    playerStats: [
      { label: "Total Bonuses", value: "$4,250", icon: 'Gift', color: "text-pink-500", bg: "bg-pink-500/10", border: "border-pink-500/20" },
      { label: "Avg Bet Size", value: "$12.50", icon: 'Coins', color: "text-yellow-500", bg: "bg-yellow-500/10", border: "border-yellow-500/20" },
      { label: "Max Win", value: "5,000x", icon: 'Trophy', color: "text-purple-500", bg: "bg-purple-500/10", border: "border-purple-500/20" },
      { label: "Loyalty Tier", value: "Diamond", icon: 'Target', color: "text-cyan-500", bg: "bg-cyan-500/10", border: "border-cyan-500/20" },
      { label: "Day Streak", value: "14 Days", icon: 'Zap', color: "text-orange-500", bg: "bg-orange-500/10", border: "border-orange-500/20" },
      { label: "Playtime", value: "142h 30m", icon: 'Clock', color: "text-green-500", bg: "bg-green-500/10", border: "border-green-500/20" },
    ]
  }),
});
