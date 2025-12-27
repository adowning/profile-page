export interface UserStats {
  joinedOn: string;
  totalWins: number;
  totalBets: number;
  totalWagered: string;
}

export interface GameData {
  id: string;
  name: string;
  onlineCount: number;
  image: string;
  label: string;
}

export interface LoginHistory {
  id: string;
  browser: string;
  time: string;
  date: string;
  ip: string;
  icon: 'chrome' | 'opera' | 'firefox' | 'safari' | 'default';
}

export interface GameSession {
  id: string;
  gameName: string;
  gameImage: string;
  time: string;
  date: string;
  betAmount: string;
  multiplier: string;
  payout: string;
  status: 'win' | 'loss';
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal';
  method: string;
  amount: string;
  date: string;
  status: 'Completed' | 'Pending' | 'Processing' | 'Failed';
}

export interface UserBalance {
  estimated: string;
  tokens: string;
  crystals: string;
}
