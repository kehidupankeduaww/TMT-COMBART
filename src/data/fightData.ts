import { Fighter, FightEvent, UndercardFight } from '../types';

import posterMain from '../assets/images/tmt_fight_poster_1787082748319.jpg';
import posterBanner from '../assets/images/tmt_banner_poster_1787082763034.jpg';
import posterGritty from '../assets/images/tmt_gritty_poster_1787082774367.jpg';
import johnPortrait from '../assets/images/john_fighter_portrait_1787082791184.jpg';
import dimasPortrait from '../assets/images/dimas_fighter_portrait_1787082805233.jpg';

export const POSTERS = [
  {
    id: 'main-event',
    title: 'TMT 1: Official Championship Poster',
    subtitle: 'The Historic Clash of Titans - Main Event Card',
    aspect: '3:4',
    url: posterMain,
    description: 'Poster resmi duel head-to-head dalam arena octagon berhiaskan lighting laser dan api emas championship.',
    badge: 'OFFICIAL MAIN POSTER',
  },
  {
    id: 'arena-banner',
    title: 'TMT 1: Live Arena Fight Night Banner',
    subtitle: 'Widescreen PPV Stadium Live Broadcast Banner',
    aspect: '16:9',
    url: posterBanner,
    description: 'Format horizontal megah dengan kontras sudut Biru Icy (John Lasela) dan sudut Merah Crimson (Dimas Mukum).',
    badge: 'WIDE PPV BANNER',
  },
  {
    id: 'gritty-underground',
    title: 'TMT 1: Cage War Underground Edition',
    subtitle: 'High-Grit Brutal Cage Showdown Poster',
    aspect: '3:4',
    url: posterGritty,
    description: 'Edisi pertarungan keras bergaya underground dark arena dengan typografi bold distressed dan atmosfer membara.',
    badge: 'GRITTY EDITION',
  },
];

export const FIGHT_EVENT: FightEvent = {
  title: 'TMT COMBAT SPORTS',
  subtitle: 'SEASON 1 : INAUGURAL CHAMPIONSHIP',
  season: 'SEASON 01',
  division: 'UNDISPUTED WELTERWEIGHT WORLD TITLE',
  date: 'SABTU, 28 MARET 2026',
  time: '20:00 WIB / LIVE ON PPV',
  venue: 'ISTORA SENAYAN ARENA',
  city: 'JAKARTA, INDONESIA',
  broadcast: 'TMT FIGHT PASS & NATIONAL BROADCAST',
  ticketPrice: 'IDR 350.000 - VIP CAGESIDE IDR 2.500.000',
  rounds: 5,
  minutesPerRound: 5,
  referee: 'HERB DEAN / OFFICIAL TMT REF',
  championshipBelt: 'TMT WORLD CHAMPIONSHIP GOLD BELT',
};

export const FIGHTER_LEFT: Fighter = {
  id: 'john-lasela',
  name: 'KOMANDO JOHN LASELA',
  nickname: 'THE GENERAL OF FAITH',
  corner: 'blue',
  photoUrl: johnPortrait,
  record: {
    wins: 15,
    losses: 0,
    draws: 0,
    kos: 12,
  },
  height: '178 cm (5\'10")',
  weight: '77.1 kg (170 lbs)',
  reach: '184 cm (72.5")',
  stance: 'Orthodox / Tactical Blitz',
  age: 34,
  origin: 'Jakarta / Ambon, Indonesia',
  team: 'Komando Combat Team / Holy Fist Gym',
  fightingStyle: 'Tactical Striking & Lethal Overhand Precision',
  signatureMove: 'Divine Thunder Right Hook & Blitz Barrage',
  winStreak: 15,
  winRate: 100,
  bio: 'Petarung tenang berkacamata dengan naluri tempur militer tanpa ampun. Dikenal memiliki akurasi pukulan bedah yang mampu melumpuhkan lawan dalam sekejap.',
  themeColor: '#3b82f6',
};

export const FIGHTER_RIGHT: Fighter = {
  id: 'dimas-mukum',
  name: 'DIMAS MUKUM NUGROHO',
  nickname: 'THE IRON MUSTACHE',
  corner: 'red',
  photoUrl: dimasPortrait,
  record: {
    wins: 14,
    losses: 1,
    draws: 0,
    kos: 11,
  },
  height: '176 cm (5\'9")',
  weight: '77.0 kg (170 lbs)',
  reach: '180 cm (71")',
  stance: 'Southpaw / Brawler Pressure',
  age: 28,
  origin: 'Yogyakarta / Solo, Indonesia',
  team: 'Nugroho Heavy Duty Strike Club',
  fightingStyle: 'Heavy Power Boxing & Relentless Clinch Warfare',
  signatureMove: 'Mustache Sledgehammer Left Hook & Iron Jaw Charge',
  winStreak: 8,
  winRate: 93,
  bio: 'Striker beringas dengan kumis ikonik dan rahang sekuat baja. Selalu menekan maju tanpa rasa takut, memburu knockout di setiap detik ronde.',
  themeColor: '#ef4444',
};

export const UNDERCARD_MATCHES: UndercardFight[] = [
  {
    id: 'co-main',
    fighter1: 'Reza "The Predator" Maulana',
    fighter2: 'Bagus "Thunderbolt" Pratama',
    weightClass: 'Lightweight (70 kg)',
    rounds: '3 Rounds x 5 Mins',
    division: 'CO-MAIN EVENT',
    tag: 'TITLE ELIMINATOR',
  },
  {
    id: 'undercard-1',
    fighter1: 'Donny "Kera Sakti" Hutapea',
    fighter2: 'Farhan "The Viper" Alamsyah',
    weightClass: 'Featherweight (66 kg)',
    rounds: '3 Rounds x 5 Mins',
    division: 'MAIN CARD',
  },
  {
    id: 'undercard-2',
    fighter1: 'Gerry "Matador" Wibowo',
    fighter2: 'Andi "Cyborg" Saputra',
    weightClass: 'Middleweight (84 kg)',
    rounds: '3 Rounds x 5 Mins',
    division: 'MAIN CARD',
  },
];
