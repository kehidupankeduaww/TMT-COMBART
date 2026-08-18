import { useState } from 'react';
import confetti from 'canvas-confetti';
import { Vote, Trophy, Flame, CheckCircle, Award, BarChart3, AlertCircle } from 'lucide-react';
import { FIGHTER_LEFT, FIGHTER_RIGHT } from '../data/fightData';
import { sound } from '../utils/audio';

export default function FightPredictionPoll() {
  const [johnVotes, setJohnVotes] = useState(1284);
  const [dimasVotes, setDimasVotes] = useState(1150);
  const [userVote, setUserVote] = useState<'john' | 'dimas' | null>(null);
  const [method, setMethod] = useState<'ko' | 'sub' | 'dec'>('ko');
  const [round, setRound] = useState<'r1' | 'r2' | 'r3' | 'r4' | 'r5' | 'dec'>('r2');
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const totalVotes = johnVotes + dimasVotes;
  const johnPct = Math.round((johnVotes / totalVotes) * 100);
  const dimasPct = 100 - johnPct;

  const handleVote = (fighter: 'john' | 'dimas') => {
    if (hasSubmitted) return;
    setUserVote(fighter);
  };

  const submitPrediction = () => {
    if (!userVote || hasSubmitted) return;
    sound.playBell();
    sound.playCrowdRoar();

    if (userVote === 'john') {
      setJohnVotes((prev) => prev + 1);
    } else {
      setDimasVotes((prev) => prev + 1);
    }

    setHasSubmitted(true);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#dc2626', '#ffffff', '#000000'],
    });
  };

  return (
    <div id="fight-prediction-poll-section" className="space-y-8 relative">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div className="flex flex-col border-l-2 border-red-600 pl-4">
          <span className="text-[10px] sm:text-xs tracking-[0.4em] uppercase font-bold text-red-600">
            Live Global Fan Consensus
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-anton tracking-tight uppercase mt-1">
            VOTING & PREDIKSI PEMENANG
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm mt-1 font-space-mono">
            Kalkulasi peluang kemenangan dari para penggemar tarung bebas internasional.
          </p>
        </div>
      </div>

      {/* Main Voting Box */}
      <div className="bg-[#0d0d0d] border border-white/10 p-6 md:p-8 space-y-8">
        {/* Percentage Comparison Bar */}
        <div className="space-y-3 font-space-mono">
          <div className="flex justify-between items-end">
            <div>
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">THE CHALLENGER</span>
              <span className="text-xl sm:text-3xl font-black text-white font-anton uppercase">KOMANDO JOHN LASELA</span>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-red-500">{johnPct}%</span>
                <span className="text-xs text-neutral-500">({johnVotes.toLocaleString()} VOTES)</span>
              </div>
            </div>

            <div className="text-center hidden sm:block">
              <span className="px-3 py-1 bg-black border border-white/10 text-xs font-bold text-red-500">
                TOTAL {totalVotes.toLocaleString()} SUARA
              </span>
            </div>

            <div className="text-right">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">DEFENDING CHAMPION</span>
              <span className="text-xl sm:text-3xl font-black text-white font-anton uppercase">DIMAS MUKUM NUGROHO</span>
              <div className="flex items-center justify-end gap-2">
                <span className="text-xs text-neutral-500">({dimasVotes.toLocaleString()} VOTES)</span>
                <span className="text-xl font-bold text-red-500">{dimasPct}%</span>
              </div>
            </div>
          </div>

          {/* Visual Percentage Bar */}
          <div className="h-3 w-full bg-black flex border border-white/10 overflow-hidden">
            <div
              style={{ width: `${johnPct}%` }}
              className="h-full bg-red-600 transition-all duration-700"
            />
            <div
              style={{ width: `${dimasPct}%` }}
              className="h-full bg-white transition-all duration-700"
            />
          </div>
          <div className="flex justify-between text-[10px] text-neutral-500 uppercase">
            <span>KOMANDO JOHN LASELA ({johnPct}%)</span>
            <span>DIMAS MUKUM NUGROHO ({dimasPct}%)</span>
          </div>
        </div>

        {/* Pick Fighter Cards */}
        {!hasSubmitted ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* John Lasela Option */}
              <div
                id="vote-btn-john"
                onClick={() => handleVote('john')}
                className={`cursor-pointer p-4 border transition-all duration-200 flex items-center gap-4 ${
                  userVote === 'john'
                    ? 'bg-[#141414] border-red-600 shadow-lg shadow-red-600/10'
                    : 'bg-black border-white/10 hover:border-white/30'
                }`}
              >
                <div className="w-16 h-20 bg-neutral-900 border border-white/10 overflow-hidden shrink-0">
                  <img
                    src={FIGHTER_LEFT.photoUrl}
                    alt={FIGHTER_LEFT.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold text-red-500 uppercase font-space-mono">THE CHALLENGER</span>
                    {userVote === 'john' && <span className="text-xs font-bold text-red-500 font-space-mono">SELECTED</span>}
                  </div>
                  <h4 className="text-base sm:text-lg font-black text-white font-anton uppercase">{FIGHTER_LEFT.name}</h4>
                  <p className="text-xs text-neutral-400 mt-0.5 font-space-mono">"{FIGHTER_LEFT.nickname}" • 15-0</p>
                </div>
              </div>

              {/* Dimas Mukum Option */}
              <div
                id="vote-btn-dimas"
                onClick={() => handleVote('dimas')}
                className={`cursor-pointer p-4 border transition-all duration-200 flex items-center gap-4 ${
                  userVote === 'dimas'
                    ? 'bg-[#141414] border-red-600 shadow-lg shadow-red-600/10'
                    : 'bg-black border-white/10 hover:border-white/30'
                }`}
              >
                <div className="w-16 h-20 bg-neutral-900 border border-white/10 overflow-hidden shrink-0">
                  <img
                    src={FIGHTER_RIGHT.photoUrl}
                    alt={FIGHTER_RIGHT.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold text-red-500 uppercase font-space-mono">DEFENDING CHAMPION</span>
                    {userVote === 'dimas' && <span className="text-xs font-bold text-red-500 font-space-mono">SELECTED</span>}
                  </div>
                  <h4 className="text-base sm:text-lg font-black text-white font-anton uppercase">{FIGHTER_RIGHT.name}</h4>
                  <p className="text-xs text-neutral-400 mt-0.5 font-space-mono">"{FIGHTER_RIGHT.nickname}" • 14-1</p>
                </div>
              </div>
            </div>

            {/* Prediction Details (Method & Round) */}
            {userVote && (
              <div className="p-5 bg-black border border-white/10 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Method */}
                  <div>
                    <label className="text-[10px] font-bold text-red-500 uppercase tracking-widest block mb-2 font-space-mono">
                      Metode Kemenangan:
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'ko', label: 'KO / TKO' },
                        { id: 'sub', label: 'Submission' },
                        { id: 'dec', label: 'Decision' },
                      ].map((m) => (
                        <button
                          key={m.id}
                          onClick={() => setMethod(m.id as 'ko' | 'sub' | 'dec')}
                          className={`py-2 text-xs font-bold uppercase transition border ${
                            method === m.id
                              ? 'bg-red-600 text-white border-red-500'
                              : 'bg-neutral-900 text-neutral-400 border-white/5 hover:text-white'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Round */}
                  <div>
                    <label className="text-[10px] font-bold text-red-500 uppercase tracking-widest block mb-2 font-space-mono">
                      Prediksi Ronde:
                    </label>
                    <div className="grid grid-cols-6 gap-1.5">
                      {[
                        { id: 'r1', label: 'R1' },
                        { id: 'r2', label: 'R2' },
                        { id: 'r3', label: 'R3' },
                        { id: 'r4', label: 'R4' },
                        { id: 'r5', label: 'R5' },
                        { id: 'dec', label: 'PTS' },
                      ].map((r) => (
                        <button
                          key={r.id}
                          onClick={() => setRound(r.id as 'r1' | 'r2' | 'r3' | 'r4' | 'r5' | 'dec')}
                          className={`py-2 text-xs font-bold uppercase transition border ${
                            round === r.id
                              ? 'bg-red-600 text-white border-red-500'
                              : 'bg-neutral-900 text-neutral-400 border-white/5 hover:text-white'
                          }`}
                        >
                          {r.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  id="submit-prediction-btn"
                  onClick={submitPrediction}
                  className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white font-black uppercase tracking-[0.2em] text-xs sm:text-sm shadow-xl shadow-red-600/30 transition"
                >
                  Kirim Prediksi Resmi Saya
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="p-8 bg-black border-l-2 border-red-600 border-t border-r border-b border-white/10 text-center space-y-3">
            <div className="w-12 h-12 bg-red-600/20 border border-red-600 flex items-center justify-center mx-auto text-red-500">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-black text-white font-anton uppercase">
              PREDIKSI RESMI ANDA TELAH TERCATAT
            </h3>
            <p className="text-neutral-300 text-xs sm:text-sm max-w-md mx-auto font-space-mono">
              PILIHAN: <strong className="text-red-500">{userVote === 'john' ? FIGHTER_LEFT.name : FIGHTER_RIGHT.name}</strong> • METODE: <strong className="text-white uppercase">{method}</strong> • RONDE: <strong className="text-white uppercase">{round}</strong>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
