import { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Tv, Ticket, ShieldCheck, Flame, ExternalLink, Bell } from 'lucide-react';
import { FIGHT_EVENT, UNDERCARD_MATCHES, FIGHTER_LEFT, FIGHTER_RIGHT } from '../data/fightData';
import { sound } from '../utils/audio';

export default function FightCardSchedule() {
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState('vip');
  const [ticketBooked, setTicketBooked] = useState(false);

  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({
    days: 18,
    hours: 7,
    minutes: 42,
    seconds: 15,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleBookTicket = () => {
    sound.playBell();
    setTicketBooked(true);
    setTimeout(() => {
      setTicketBooked(false);
      setTicketModalOpen(false);
    }, 2500);
  };

  return (
    <div id="fight-card-schedule-section" className="space-y-8 relative">
      {/* Editorial Countdown Banner */}
      <div className="bg-[#0d0d0d] border-l-2 border-red-600 border-t border-r border-b border-white/10 p-6 md:p-8 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-red-600 block">
              Official Fight Countdown
            </span>
            <h3 className="text-2xl sm:text-4xl font-black text-white font-anton uppercase">
              TMT COMBAT SPORTS : SEASON 1 GENESIS
            </h3>
            <p className="text-neutral-400 text-xs sm:text-sm flex flex-wrap items-center gap-4 pt-1 font-space-mono">
              <span className="text-white font-bold">{FIGHT_EVENT.date}</span>
              <span className="text-neutral-600">•</span>
              <span>{FIGHT_EVENT.venue}</span>
            </p>
          </div>

          {/* Countdown Clock Blocks */}
          <div className="grid grid-cols-4 gap-2 text-center font-space-mono">
            {[
              { label: 'DAYS', val: timeLeft.days },
              { label: 'HOURS', val: timeLeft.hours },
              { label: 'MINS', val: timeLeft.minutes },
              { label: 'SECS', val: timeLeft.seconds },
            ].map((t, idx) => (
              <div key={idx} className="w-16 sm:w-20 p-2 sm:p-3 bg-black border border-white/10">
                <span className="text-xl sm:text-2xl font-black text-white block">
                  {String(t.val).padStart(2, '0')}
                </span>
                <span className="text-[9px] font-bold text-red-500 uppercase tracking-widest">
                  {t.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Fight Card Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Fight Card List */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h3 className="text-base font-black text-white font-anton uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 bg-red-600" />
              SUSUNAN RESMI PERTARUNGAN (FIGHT CARD)
            </h3>
            <span className="text-[10px] text-neutral-500 font-space-mono">MAIN CARD & PRELIMS</span>
          </div>

          {/* MAIN EVENT CARD */}
          <div className="bg-black border-l-2 border-red-600 border-t border-r border-b border-white/10 p-5 space-y-4">
            <div className="flex items-center justify-between font-space-mono">
              <span className="px-2.5 py-0.5 bg-red-600 text-white font-black text-[10px] uppercase tracking-widest">
                MAIN EVENT • 5 ROUNDS
              </span>
              <span className="text-xs font-bold text-red-500">
                {FIGHT_EVENT.division}
              </span>
            </div>

            {/* Matchup row */}
            <div className="grid grid-cols-11 items-center gap-2 py-2">
              {/* Left Fighter */}
              <div className="col-span-5 flex items-center gap-3">
                <div className="w-12 h-14 bg-neutral-900 border border-white/10 overflow-hidden shrink-0">
                  <img
                    src={FIGHTER_LEFT.photoUrl}
                    alt={FIGHTER_LEFT.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <span className="text-[9px] font-bold text-red-500 uppercase block truncate font-space-mono">THE CHALLENGER</span>
                  <h4 className="text-sm md:text-lg font-black text-white font-anton uppercase truncate">JOHN LASELA</h4>
                  <span className="text-[11px] text-neutral-400 font-space-mono">15-0 (12 KO)</span>
                </div>
              </div>

              {/* VS */}
              <div className="col-span-1 text-center">
                <span className="text-base sm:text-xl font-black italic font-anton text-red-600">VS</span>
              </div>

              {/* Right Fighter */}
              <div className="col-span-5 flex items-center justify-end text-right gap-3">
                <div className="min-w-0">
                  <span className="text-[9px] font-bold text-red-500 uppercase block truncate font-space-mono">CHAMPION</span>
                  <h4 className="text-sm md:text-lg font-black text-white font-anton uppercase truncate">MUKUM NUGROHO</h4>
                  <span className="text-[11px] text-neutral-400 font-space-mono">14-1 (11 KO)</span>
                </div>
                <div className="w-12 h-14 bg-neutral-900 border border-white/10 overflow-hidden shrink-0">
                  <img
                    src={FIGHTER_RIGHT.photoUrl}
                    alt={FIGHTER_RIGHT.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-neutral-400 pt-2 border-t border-white/5 font-space-mono">
              <span>Wasit Utama: <strong className="text-white">Herb Dean</strong></span>
              <span className="text-red-500 font-bold">TMT World Championship Belt</span>
            </div>
          </div>

          {/* UNDERCARD BOUTS */}
          <div className="space-y-2 font-space-mono">
            {UNDERCARD_MATCHES.map((bout) => (
              <div
                key={bout.id}
                className="p-4 bg-[#0d0d0d] hover:bg-[#141414] border border-white/5 flex items-center justify-between gap-4 transition"
              >
                <div className="space-y-0.5">
                  <span className="text-[9px] font-bold text-red-500 uppercase tracking-widest">
                    {bout.division} {bout.tag ? `• ${bout.tag}` : ''}
                  </span>
                  <h4 className="text-sm font-bold text-white uppercase font-anton tracking-wide">
                    {bout.fighter1} <span className="text-red-500 italic">vs</span> {bout.fighter2}
                  </h4>
                  <p className="text-xs text-neutral-400">{bout.weightClass} • {bout.rounds}</p>
                </div>
                <span className="text-[10px] font-bold text-neutral-400 bg-black px-2.5 py-1 border border-white/10 uppercase">
                  Confirmed
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Broadcast & Ticket Info */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h3 className="text-base font-black text-white font-anton uppercase tracking-wider flex items-center gap-2">
              <Tv className="w-4 h-4 text-red-500" />
              TMT PASS & PPV
            </h3>
            <span className="text-[10px] text-neutral-500 font-space-mono">GLOBAL</span>
          </div>

          <div className="p-5 bg-[#0d0d0d] border border-white/10 space-y-4">
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-red-500 uppercase tracking-[0.2em] font-space-mono block">
                Akses Live Streaming PPV
              </span>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                Tonton seluruh duel secara langsung melalui channel resmi <strong>TMT Combat Sports Live App</strong> dalam format 4K Ultra HD.
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-white/5 font-space-mono text-xs">
              <div className="flex justify-between">
                <span className="text-neutral-500 uppercase">Tiket Reguler:</span>
                <span className="font-bold text-white">IDR 350.000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500 uppercase">VIP Cageside Pass:</span>
                <span className="font-bold text-red-500">IDR 2.500.000</span>
              </div>
            </div>

            <button
              onClick={() => {
                sound.playImpact();
                setTicketModalOpen(true);
              }}
              className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-[0.2em] shadow-lg shadow-red-600/30 transition flex items-center justify-center gap-2"
            >
              <Ticket className="w-4 h-4" />
              Pesan Tiket / PPV Pass
            </button>
          </div>
        </div>
      </div>

      {/* Ticket Modal */}
      {ticketModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0d0d0d] border border-white/10 max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-2xl font-black text-white font-anton uppercase">
              PESAN TIKET RESMI TMT COMBAT
            </h3>
            <p className="text-xs text-neutral-400 font-space-mono">
              PILIH PAKET DUEL KOMANDO JOHN LASELA VS DIMAS MUKUM NUGROHO:
            </p>

            <div className="space-y-2 font-space-mono">
              {[
                { id: 'ppv', name: 'Digital PPV Pass (Online 4K)', price: 'IDR 99.000' },
                { id: 'tribun', name: 'Tiket Tribun Arena (Istora)', price: 'IDR 350.000' },
                { id: 'vip', name: 'VIP Cageside Octagon Access', price: 'IDR 2.500.000' },
              ].map((opt) => (
                <div
                  key={opt.id}
                  onClick={() => setSelectedTicket(opt.id)}
                  className={`p-3.5 border cursor-pointer flex justify-between items-center transition ${
                    selectedTicket === opt.id
                      ? 'bg-[#141414] border-red-600 text-white'
                      : 'bg-black border-white/10 text-neutral-400'
                  }`}
                >
                  <span className="text-xs font-bold">{opt.name}</span>
                  <span className="text-xs font-black text-red-500">{opt.price}</span>
                </div>
              ))}
            </div>

            {ticketBooked ? (
              <div className="p-3 bg-red-950 text-white text-center font-bold text-xs font-space-mono border border-red-600">
                ✓ TIKET BERHASIL DIPESAN! E-TICKET TERKIRIM.
              </div>
            ) : (
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => setTicketModalOpen(false)}
                  className="flex-1 py-3 bg-neutral-900 text-neutral-300 text-xs font-bold uppercase tracking-wider hover:bg-neutral-800"
                >
                  Batal
                </button>
                <button
                  onClick={handleBookTicket}
                  className="flex-1 py-3 bg-red-600 text-white text-xs font-black uppercase tracking-wider hover:bg-red-700"
                >
                  Konfirmasi
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
