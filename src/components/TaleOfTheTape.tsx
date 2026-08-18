import { Swords, ShieldAlert, Award, Zap, Crosshair, Flame } from 'lucide-react';
import { FIGHTER_LEFT, FIGHTER_RIGHT } from '../data/fightData';
import { sound } from '../utils/audio';

export default function TaleOfTheTape() {
  const statsList = [
    { label: 'Usia', left: `${FIGHTER_LEFT.age} YRS`, right: `${FIGHTER_RIGHT.age} YRS`, compare: FIGHTER_LEFT.age < FIGHTER_RIGHT.age ? 'left' : 'right' },
    { label: 'Tinggi Badan', left: FIGHTER_LEFT.height, right: FIGHTER_RIGHT.height, compare: 'left' },
    { label: 'Berat Badan', left: FIGHTER_LEFT.weight, right: FIGHTER_RIGHT.weight, compare: 'equal' },
    { label: 'Jangkauan (Reach)', left: FIGHTER_LEFT.reach, right: FIGHTER_RIGHT.reach, compare: 'left' },
    { label: 'Stance Tanding', left: FIGHTER_LEFT.stance, right: FIGHTER_RIGHT.stance, compare: 'equal' },
    { label: 'Rekor Pertarungan', left: `${FIGHTER_LEFT.record.wins}-${FIGHTER_LEFT.record.losses} (${FIGHTER_LEFT.record.kos} KO)`, right: `${FIGHTER_RIGHT.record.wins}-${FIGHTER_RIGHT.record.losses} (${FIGHTER_RIGHT.record.kos} KO)`, compare: 'left' },
    { label: 'Rasio K.O.', left: `${Math.round((FIGHTER_LEFT.record.kos / FIGHTER_LEFT.record.wins) * 100)}%`, right: `${Math.round((FIGHTER_RIGHT.record.kos / FIGHTER_RIGHT.record.wins) * 100)}%`, compare: 'left' },
    { label: 'Win Streak', left: `${FIGHTER_LEFT.winStreak} STREAK`, right: `${FIGHTER_RIGHT.winStreak} STREAK`, compare: 'left' },
    { label: 'Asal Daerah', left: FIGHTER_LEFT.origin, right: FIGHTER_RIGHT.origin, compare: 'equal' },
    { label: 'Camp Latihan', left: FIGHTER_LEFT.team, right: FIGHTER_RIGHT.team, compare: 'equal' },
  ];

  return (
    <div id="tale-of-the-tape-section" className="space-y-8 relative">
      {/* Editorial Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div className="flex flex-col border-l-2 border-red-600 pl-4">
          <span className="text-[10px] sm:text-xs tracking-[0.4em] uppercase font-bold text-red-600">
            Head to Head Matchup Analysis
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-anton tracking-tight uppercase mt-1">
            TALE OF THE TAPE : KOMPARASI FISIK
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm mt-1 font-space-mono">
            Analisis biometrik, jangkauan serang, rasio penyelesaian KO, dan kalkulasi gaya tarung.
          </p>
        </div>
      </div>

      {/* Main Comparison Container */}
      <div className="bg-[#0d0d0d] border border-white/10 p-5 md:p-8 space-y-6">
        {/* Fighter Cards Top Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center border-b border-white/10 pb-6">
          {/* Left Fighter */}
          <div className="md:col-span-5 flex items-center gap-4 bg-black p-4 border-l-2 border-red-600 border-t border-r border-b border-white/10">
            <div className="w-16 h-20 sm:w-20 sm:h-24 overflow-hidden border border-white/10 shrink-0 bg-neutral-900">
              <img
                src={FIGHTER_LEFT.photoUrl}
                alt={FIGHTER_LEFT.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <span className="text-[9px] font-bold text-red-500 font-space-mono uppercase tracking-widest block">
                THE CHALLENGER • ORTHODOX
              </span>
              <h3 className="text-lg sm:text-2xl font-black text-white font-anton uppercase">
                {FIGHTER_LEFT.name}
              </h3>
              <p className="text-xs text-neutral-400 font-space-mono mt-0.5">
                {FIGHTER_LEFT.record.wins}-{FIGHTER_LEFT.record.losses} • {FIGHTER_LEFT.weight}
              </p>
            </div>
          </div>

          {/* Center VS Indicator */}
          <div className="md:col-span-2 flex flex-col items-center justify-center text-center">
            <button
              onClick={() => {
                sound.playImpact();
                sound.playCrowdRoar();
              }}
              className="w-12 h-12 bg-red-600 hover:bg-red-700 text-white font-black font-anton text-xl flex items-center justify-center shadow-lg shadow-red-600/30 transform active:scale-95 transition"
              title="Klik untuk Efek Suara Clash"
            >
              VS
            </button>
            <span className="text-[10px] font-bold text-red-500 font-space-mono mt-1 uppercase tracking-widest">5 ROUNDS</span>
          </div>

          {/* Right Fighter */}
          <div className="md:col-span-5 flex items-center justify-end gap-4 bg-black p-4 border-r-2 border-red-600 border-t border-l border-b border-white/10 text-right">
            <div>
              <span className="text-[9px] font-bold text-red-500 font-space-mono uppercase tracking-widest block">
                DEFENDING CHAMPION • SOUTHPAW
              </span>
              <h3 className="text-lg sm:text-2xl font-black text-white font-anton uppercase">
                {FIGHTER_RIGHT.name}
              </h3>
              <p className="text-xs text-neutral-400 font-space-mono mt-0.5">
                {FIGHTER_RIGHT.record.wins}-{FIGHTER_RIGHT.record.losses} • {FIGHTER_RIGHT.weight}
              </p>
            </div>
            <div className="w-16 h-20 sm:w-20 sm:h-24 overflow-hidden border border-white/10 shrink-0 bg-neutral-900">
              <img
                src={FIGHTER_RIGHT.photoUrl}
                alt={FIGHTER_RIGHT.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Comparison Table Rows */}
        <div className="space-y-1.5 font-space-mono">
          {statsList.map((stat, idx) => (
            <div
              key={idx}
              className="grid grid-cols-12 items-center p-3 bg-black hover:bg-neutral-950 border border-white/5 text-xs md:text-sm transition"
            >
              {/* Left Fighter Stat */}
              <div className="col-span-4 font-bold text-white flex items-center gap-2">
                <span className="truncate">{stat.left}</span>
                {stat.compare === 'left' && (
                  <span className="px-1.5 py-0.5 bg-red-600/20 text-red-500 border border-red-600/30 text-[9px] font-bold hidden sm:inline">
                    ADV
                  </span>
                )}
              </div>

              {/* Center Metric Label */}
              <div className="col-span-4 text-center font-bold text-neutral-400 uppercase text-[10px] md:text-xs tracking-wider">
                {stat.label}
              </div>

              {/* Right Fighter Stat */}
              <div className="col-span-4 text-right font-bold text-white flex items-center justify-end gap-2">
                {stat.compare === 'right' && (
                  <span className="px-1.5 py-0.5 bg-red-600/20 text-red-500 border border-red-600/30 text-[9px] font-bold hidden sm:inline">
                    ADV
                  </span>
                )}
                <span className="truncate">{stat.right}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Combat Style & Tactical Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-white/10">
          {/* John Lasela Strategy */}
          <div className="p-5 bg-black border-l-2 border-red-600 border-t border-r border-b border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-red-500 font-bold text-xs uppercase font-space-mono tracking-widest">
              <Crosshair className="w-4 h-4 text-red-500" />
              TAKTIK TEMPUR: KOMANDO JOHN LASELA
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed font-sans">
              <strong className="text-white">{FIGHTER_LEFT.fightingStyle}:</strong> Mengandalkan ketenangan perhitungan jarak presisi. Menggunakan jab tajam untuk memancing lawan masuk ke zona jebakan sebelum melancarkan <em>{FIGHTER_LEFT.signatureMove}</em>.
            </p>
          </div>

          {/* Dimas Mukum Strategy */}
          <div className="p-5 bg-black border-r-2 border-red-600 border-t border-l border-b border-white/10 space-y-2 text-right">
            <div className="flex items-center justify-end gap-2 text-red-500 font-bold text-xs uppercase font-space-mono tracking-widest">
              <span>TAKTIK TEMPUR: DIMAS MUKUM NUGROHO</span>
              <Flame className="w-4 h-4 text-red-500" />
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed font-sans">
              <strong className="text-white">{FIGHTER_RIGHT.fightingStyle}:</strong> Menghujamkan tekanan tanpa henti ke arah ring. Memiliki ketahanan dagu luar biasa dan kekuatan pukulan tangan kiri eksplosif melalui jurus andalannya <em>{FIGHTER_RIGHT.signatureMove}</em>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
