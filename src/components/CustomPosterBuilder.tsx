import { useState, useRef } from 'react';
import { toPng, toJpeg } from 'html-to-image';
import confetti from 'canvas-confetti';
import { 
  Download, 
  Palette, 
  Sliders, 
  RefreshCw, 
  Sparkles, 
  Trophy, 
  Flame, 
  Swords, 
  CheckCircle2,
  Calendar,
  MapPin,
  Clock
} from 'lucide-react';
import { FIGHTER_LEFT, FIGHTER_RIGHT, FIGHT_EVENT } from '../data/fightData';
import { PosterTheme } from '../types';
import { sound } from '../utils/audio';

export default function CustomPosterBuilder() {
  // Customizable State
  const [eventTitle, setEventTitle] = useState('TMT COMBAT SPORTS');
  const [eventSeason, setEventSeason] = useState('Season 1 • Genesis');
  const [fightType, setFightType] = useState('UNDISPUTED WELTERWEIGHT WORLD TITLE');
  const [eventDate, setEventDate] = useState('SATURDAY OCT 12 • 20:00 WIB');
  const [eventTime, setEventTime] = useState('20:00 WIB / LIVE ON PPV');
  const [eventVenue, setEventVenue] = useState('ARENA STADIUM, JAKARTA');
  
  // Left Fighter (John Lasela)
  const [leftPrefix, setLeftPrefix] = useState('KOMANDO');
  const [leftName, setLeftName] = useState('JOHN LASELA');
  const [leftRecord, setLeftRecord] = useState('15-0-0');
  const [leftStyle, setLeftStyle] = useState('MUAY THAI');
  const [leftWeight, setLeftWeight] = useState('70 KG');
  
  // Right Fighter (Dimas Mukum)
  const [rightPrefix, setRightPrefix] = useState('DIMAS MUKUM');
  const [rightName, setRightName] = useState('NUGROHO');
  const [rightRecord, setRightRecord] = useState('14-1-0');
  const [rightStyle, setRightStyle] = useState('KICKBOXING');
  const [rightWeight, setRightWeight] = useState('70 KG');

  // Custom Options
  const [editorialLayout, setEditorialLayout] = useState<'split-editorial' | 'championship-gold' | 'neon-cyber' | 'underground-grunge'>('split-editorial');
  const [showStats, setShowStats] = useState(true);
  const [showSponsors, setShowSponsors] = useState(true);
  const [isExporting, setIsExporting] = useState(false);

  const posterRef = useRef<HTMLDivElement>(null);

  // Export Poster to PNG
  const handleExport = async (format: 'png' | 'jpeg') => {
    if (!posterRef.current) return;
    try {
      setIsExporting(true);
      sound.playBell();

      const exportFn = format === 'png' ? toPng : toJpeg;
      const dataUrl = await exportFn(posterRef.current, {
        quality: 0.95,
        cacheBust: true,
        pixelRatio: 2, // High resolution output
      });

      const link = document.createElement('a');
      link.download = `tmt_editorial_poster_${leftName}_vs_${rightName}.${format}`.toLowerCase().replace(/\s+/g, '_');
      link.href = dataUrl;
      link.click();

      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#dc2626', '#ffffff', '#000000'],
      });
    } catch (err) {
      console.error('Export error:', err);
    } finally {
      setIsExporting(false);
    }
  };

  const resetToDefault = () => {
    setEventTitle('TMT COMBAT SPORTS');
    setEventSeason('Season 1 • Genesis');
    setFightType('UNDISPUTED WELTERWEIGHT WORLD TITLE');
    setEventDate('SATURDAY OCT 12 • 20:00 WIB');
    setEventVenue('ARENA STADIUM, JAKARTA');
    setLeftPrefix('KOMANDO');
    setLeftName('JOHN LASELA');
    setLeftRecord('15-0-0');
    setLeftStyle('MUAY THAI');
    setLeftWeight('70 KG');
    setRightPrefix('DIMAS MUKUM');
    setRightName('NUGROHO');
    setRightRecord('14-1-0');
    setRightStyle('KICKBOXING');
    setRightWeight('70 KG');
    setEditorialLayout('split-editorial');
  };

  return (
    <div id="custom-poster-builder-section" className="space-y-8 relative">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div className="flex flex-col border-l-2 border-red-600 pl-4">
          <span className="text-[10px] sm:text-xs tracking-[0.4em] uppercase font-bold text-red-600">
            Interactive Editorial Studio
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-anton tracking-tight uppercase mt-1">
            STUDIO KUSTOMISASI POSTER EDITORIAL
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm mt-1 font-space-mono">
            Kustomisasi tipografi, statistik pertarungan, dan format tanding gaya majalah tarung editorial.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={resetToDefault}
            className="flex items-center gap-2 px-4 py-2.5 bg-neutral-900 hover:bg-neutral-800 border border-white/10 text-neutral-300 text-xs font-bold uppercase tracking-wider transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset Data
          </button>
        </div>
      </div>

      {/* Grid: Editor Controls & Live Poster Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-6 bg-[#0d0d0d] border border-white/10 p-6">
          {/* Theme / Style Selector */}
          <div>
            <label className="text-[11px] font-bold text-red-500 uppercase tracking-[0.2em] flex items-center gap-2 mb-3 font-space-mono">
              <Palette className="w-4 h-4 text-red-500" />
              GAYA EDITORIAL
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'split-editorial', label: 'Editorial Genesis (Original)' },
                { id: 'championship-gold', label: 'Gold Championship' },
                { id: 'underground-grunge', label: 'Underground Cage' },
                { id: 'neon-cyber', label: 'Cyber Octagon' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    sound.playImpact();
                    setEditorialLayout(t.id as typeof editorialLayout);
                  }}
                  className={`px-3 py-2 text-xs font-bold uppercase tracking-wider transition border ${
                    editorialLayout === t.id
                      ? 'bg-red-600 text-white border-red-500'
                      : 'bg-[#141414] text-neutral-400 hover:text-white border-white/5'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Event Details */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2 font-anton">
              <Trophy className="w-3.5 h-3.5 text-red-500" />
              INFORMASI EVENT
            </h4>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-space-mono">Judul Organisasi</label>
                <input
                  type="text"
                  value={eventTitle}
                  onChange={(e) => setEventTitle(e.target.value)}
                  className="w-full mt-1 px-3 py-2 bg-black border border-white/10 text-white text-xs font-bold focus:border-red-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-space-mono">Seri & Season</label>
                <input
                  type="text"
                  value={eventSeason}
                  onChange={(e) => setEventSeason(e.target.value)}
                  className="w-full mt-1 px-3 py-2 bg-black border border-white/10 text-white text-xs font-bold focus:border-red-600 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] text-neutral-400 uppercase font-space-mono">Gelar Divisi</label>
              <input
                type="text"
                value={fightType}
                onChange={(e) => setFightType(e.target.value)}
                className="w-full mt-1 px-3 py-2 bg-black border border-white/10 text-white text-xs font-bold focus:border-red-600 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-space-mono">Tanggal & Waktu</label>
                <input
                  type="text"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full mt-1 px-3 py-2 bg-black border border-white/10 text-white text-xs font-bold focus:border-red-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-space-mono">Arena & Lokasi</label>
                <input
                  type="text"
                  value={eventVenue}
                  onChange={(e) => setEventVenue(e.target.value)}
                  className="w-full mt-1 px-3 py-2 bg-black border border-white/10 text-white text-xs font-bold focus:border-red-600 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Left Fighter Form (The Challenger) */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            <h4 className="text-xs font-bold text-red-500 uppercase tracking-widest font-space-mono flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-red-600" />
              THE CHALLENGER (SUDUT KIRI)
            </h4>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-space-mono">Prefix / Pangkat</label>
                <input
                  type="text"
                  value={leftPrefix}
                  onChange={(e) => setLeftPrefix(e.target.value)}
                  className="w-full mt-1 px-3 py-2 bg-black border border-white/10 text-white text-xs font-bold focus:border-red-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-space-mono">Nama Utama</label>
                <input
                  type="text"
                  value={leftName}
                  onChange={(e) => setLeftName(e.target.value)}
                  className="w-full mt-1 px-3 py-2 bg-black border border-white/10 text-white text-xs font-black focus:border-red-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-[9px] text-neutral-400 uppercase font-space-mono">Record</label>
                <input
                  type="text"
                  value={leftRecord}
                  onChange={(e) => setLeftRecord(e.target.value)}
                  className="w-full mt-1 px-2 py-1.5 bg-black border border-white/10 text-white text-xs font-mono text-center focus:border-red-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[9px] text-neutral-400 uppercase font-space-mono">Style</label>
                <input
                  type="text"
                  value={leftStyle}
                  onChange={(e) => setLeftStyle(e.target.value)}
                  className="w-full mt-1 px-2 py-1.5 bg-black border border-white/10 text-white text-xs font-mono text-center focus:border-red-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[9px] text-neutral-400 uppercase font-space-mono">Weight</label>
                <input
                  type="text"
                  value={leftWeight}
                  onChange={(e) => setLeftWeight(e.target.value)}
                  className="w-full mt-1 px-2 py-1.5 bg-black border border-white/10 text-white text-xs font-mono text-center focus:border-red-600 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Right Fighter Form (The Champion) */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            <h4 className="text-xs font-bold text-red-500 uppercase tracking-widest font-space-mono flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-red-600" />
              THE DEFENDING CHAMPION (SUDUT KANAN)
            </h4>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-space-mono">Prefix / Julukan</label>
                <input
                  type="text"
                  value={rightPrefix}
                  onChange={(e) => setRightPrefix(e.target.value)}
                  className="w-full mt-1 px-3 py-2 bg-black border border-white/10 text-white text-xs font-bold focus:border-red-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-space-mono">Nama Utama</label>
                <input
                  type="text"
                  value={rightName}
                  onChange={(e) => setRightName(e.target.value)}
                  className="w-full mt-1 px-3 py-2 bg-black border border-white/10 text-white text-xs font-black focus:border-red-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-[9px] text-neutral-400 uppercase font-space-mono">Record</label>
                <input
                  type="text"
                  value={rightRecord}
                  onChange={(e) => setRightRecord(e.target.value)}
                  className="w-full mt-1 px-2 py-1.5 bg-black border border-white/10 text-white text-xs font-mono text-center focus:border-red-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[9px] text-neutral-400 uppercase font-space-mono">Style</label>
                <input
                  type="text"
                  value={rightStyle}
                  onChange={(e) => setRightStyle(e.target.value)}
                  className="w-full mt-1 px-2 py-1.5 bg-black border border-white/10 text-white text-xs font-mono text-center focus:border-red-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[9px] text-neutral-400 uppercase font-space-mono">Weight</label>
                <input
                  type="text"
                  value={rightWeight}
                  onChange={(e) => setRightWeight(e.target.value)}
                  className="w-full mt-1 px-2 py-1.5 bg-black border border-white/10 text-white text-xs font-mono text-center focus:border-red-600 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Live Poster Preview & Export Section */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between p-4 bg-[#0d0d0d] border border-white/10">
            <span className="text-xs font-bold text-white uppercase tracking-[0.2em] font-space-mono flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-red-500" />
              Live Editorial Canvas
            </span>

            <button
              id="export-poster-png-btn"
              disabled={isExporting}
              onClick={() => handleExport('png')}
              className="flex items-center gap-2 px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white font-black text-xs tracking-[0.2em] uppercase transition shadow-lg shadow-red-600/30 disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              {isExporting ? 'Exporting HD...' : 'Download HD PNG'}
            </button>
          </div>

          {/* THE EDITORIAL RENDERED POSTER CANVAS (Direct translation of Design HTML) */}
          <div className="overflow-hidden flex justify-center p-3 bg-black border border-white/10">
            <div
              ref={posterRef}
              id="live-editorial-poster-canvas"
              className="w-full max-w-[620px] aspect-[4/3] bg-[#0a0a0a] text-white font-sans overflow-hidden relative flex flex-col justify-between p-6 sm:p-8 border border-white/10"
            >
              {/* Massive Watermark TMT */}
              <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none z-0">
                <h1 className="text-[18rem] sm:text-[24rem] font-black tracking-tighter leading-none select-none text-white">
                  TMT
                </h1>
              </div>

              {/* Wireframe Guidelines */}
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/5 pointer-events-none" />
              <div className="absolute top-0 right-1/4 h-full w-[1px] bg-white/5 pointer-events-none" />
              <div className="absolute top-0 left-1/4 h-full w-[1px] bg-white/5 pointer-events-none" />

              {/* Header */}
              <header className="relative z-10 flex justify-between items-start">
                <div className="flex flex-col">
                  <span className="text-[9px] sm:text-[11px] tracking-[0.4em] uppercase font-bold text-red-600">
                    Professional Fighting Championship
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-0.5 font-anton uppercase">
                    {eventTitle}
                  </h2>
                  <span className="bg-red-600 text-white text-[9px] px-2 py-0.5 mt-1.5 w-fit font-bold uppercase tracking-wider">
                    {eventSeason}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-[9px] sm:text-[10px] uppercase tracking-widest opacity-60 font-space-mono">Live from</p>
                  <p className="text-sm sm:text-base font-bold font-serif-italic text-white">
                    {eventVenue}
                  </p>
                </div>
              </header>

              {/* Main Split-Screen Section */}
              <main className="relative z-10 grid grid-cols-2 items-end my-auto pt-4 pb-4">
                {/* Challenger Left */}
                <section className="flex flex-col border-l border-red-600/30 pl-4 sm:pl-6 pb-2">
                  <span className="text-[10px] sm:text-xs uppercase tracking-widest text-red-500 mb-1 font-space-mono">
                    The Challenger
                  </span>
                  <h3 className="text-3xl sm:text-5xl font-black leading-[0.85] tracking-tighter uppercase font-anton">
                    <span className="text-base sm:text-xl block opacity-50 font-normal tracking-normal font-sans">
                      {leftPrefix}
                    </span>
                    {leftName}
                  </h3>
                  <div className="mt-4 flex gap-4 sm:gap-6 font-space-mono">
                    <div className="flex flex-col">
                      <span className="text-[8px] sm:text-[9px] uppercase opacity-40">Record</span>
                      <span className="text-xs sm:text-sm font-bold">{leftRecord}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] sm:text-[9px] uppercase opacity-40">Style</span>
                      <span className="text-xs sm:text-sm font-bold">{leftStyle}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] sm:text-[9px] uppercase opacity-40">Weight</span>
                      <span className="text-xs sm:text-sm font-bold">{leftWeight}</span>
                    </div>
                  </div>
                </section>

                {/* Champion Right */}
                <section className="flex flex-col border-r border-red-600/30 pr-4 sm:pl-6 pb-2 text-right items-end">
                  <span className="text-[10px] sm:text-xs uppercase tracking-widest text-red-500 mb-1 font-space-mono">
                    The Defending Champion
                  </span>
                  <h3 className="text-3xl sm:text-5xl font-black leading-[0.85] tracking-tighter uppercase font-anton">
                    <span className="text-base sm:text-xl block opacity-50 font-normal tracking-normal font-sans">
                      {rightPrefix}
                    </span>
                    {rightName}
                  </h3>
                  <div className="mt-4 flex gap-4 sm:gap-6 font-space-mono">
                    <div className="flex flex-col">
                      <span className="text-[8px] sm:text-[9px] uppercase opacity-40">Record</span>
                      <span className="text-xs sm:text-sm font-bold">{rightRecord}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] sm:text-[9px] uppercase opacity-40">Style</span>
                      <span className="text-xs sm:text-sm font-bold">{rightStyle}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] sm:text-[9px] uppercase opacity-40">Weight</span>
                      <span className="text-xs sm:text-sm font-bold">{rightWeight}</span>
                    </div>
                  </div>
                </section>

                {/* Giant Red VS Center Line */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none">
                  <div className="w-[1px] h-12 sm:h-16 bg-gradient-to-b from-transparent via-red-600 to-transparent" />
                  <span className="text-5xl sm:text-7xl font-black italic text-red-600 drop-shadow-[0_0_30px_rgba(220,38,38,0.7)] font-anton">
                    VS
                  </span>
                  <div className="w-[1px] h-12 sm:h-16 bg-gradient-to-b from-transparent via-red-600 to-transparent" />
                </div>
              </main>

              {/* Bottom Editorial Strip */}
              <footer className="relative z-10 bg-white text-black py-3 px-4 sm:px-6 flex justify-between items-center -mx-6 sm:-mx-8 -mb-6 sm:-mb-8 mt-2">
                <div className="flex items-center gap-4 sm:gap-8">
                  <div className="flex flex-col">
                    <span className="text-[8px] uppercase font-bold tracking-tighter opacity-50 font-space-mono">Date & Time</span>
                    <span className="text-xs sm:text-sm font-black uppercase tracking-tight font-anton">{eventDate}</span>
                  </div>
                  <div className="h-6 w-[1px] bg-black/10" />
                  <div className="flex flex-col">
                    <span className="text-[8px] uppercase font-bold tracking-tighter opacity-50 font-space-mono">Broadcasting Live</span>
                    <span className="text-xs sm:text-sm font-black uppercase tracking-tight font-anton">GLOBAL FIGHT NETWORK</span>
                  </div>
                </div>

                <div>
                  <span className="bg-red-600 text-white px-3 sm:px-4 py-1.5 font-black text-[10px] sm:text-xs uppercase tracking-widest">
                    MAIN EVENT
                  </span>
                </div>
              </footer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
