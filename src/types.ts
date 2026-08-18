export interface Fighter {
  id: string;
  name: string;
  nickname: string;
  corner: 'blue' | 'red';
  photoUrl: string;
  record: {
    wins: number;
    losses: number;
    draws: number;
    kos: number;
  };
  height: string;
  weight: string;
  reach: string;
  stance: string;
  age: number;
  origin: string;
  team: string;
  fightingStyle: string;
  signatureMove: string;
  winStreak: number;
  winRate: number;
  bio: string;
  themeColor: string;
}

export interface FightEvent {
  title: string;
  subtitle: string;
  season: string;
  division: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  broadcast: string;
  ticketPrice: string;
  rounds: number;
  minutesPerRound: number;
  referee: string;
  championshipBelt: string;
}

export interface UndercardFight {
  id: string;
  fighter1: string;
  fighter2: string;
  weightClass: string;
  rounds: string;
  division: string;
  tag?: string;
}

export interface PollState {
  johnVotes: number;
  dimasVotes: number;
  johnMethods: { ko: number; sub: number; dec: number };
  dimasMethods: { ko: number; sub: number; dec: number };
  userVotedFor?: string;
}

export type PosterTheme = 'championship-gold' | 'neon-cyber' | 'underground-grunge' | 'red-vs-blue' | 'monochrome-brutal';
