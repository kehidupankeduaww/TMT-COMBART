import { useState } from 'react';
import { 
  Flame, 
  Sparkles, 
  Download, 
  Swords, 
  Sliders, 
  Vote, 
  Calendar, 
  Volume2, 
  VolumeX, 
  Share2, 
  ShieldCheck, 
  Layers,
  ArrowRight
} from 'lucide-react';
import OfficialPosters from './components/OfficialPosters';
import CustomPosterBuilder from './components/CustomPosterBuilder';
import TaleOfTheTape from './components/TaleOfTheTape';
import FightPredictionPoll from './components/FightPredictionPoll';
import FightCardSchedule from './components/FightCardSchedule';
import { sound } from './utils/audio';

type ActiveTab = 'official-posters' | 'custom-builder' | 'tale-of-tape' | 'fan-prediction' | 'schedule';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('official-posters');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [shareCopied, setShareCopied] = useState(false);

  const switchTab = (tab: ActiveTab) => {
    if (soundEnabled) {
      sound.playImpact();
    }
    setActiveTab(tab);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans flex flex-col selection:bg-red-600 selection:text-white relative overflow-x-hidden">
      {/* GIANT EDITORIAL WATERMARK BACKGROUND */}
      <div className="fixed inset-0 opacity-[0.04] flex items-center justify-center pointer-events-none z-0 overflow-hidden">
        <h1 className="text-[26rem] sm:text-[36rem] lg:text-[45rem] font-black tracking-tighter leading-none select-none text-white">
          TMT
        </h1>
      </div>

      {/* EDITORIAL GRID GUIDELINES (WIREFRAME LINES) */}
      <div className="fixed top-0 left-1/4 h-full w-[1px] bg-white/[0.03] pointer-events-none z-0" />
      <div className="fixed top-0 right-1/4 h-full w-[1px] bg-white/[0.03] pointer-events-none z-0" />
      <div className="fixed top-0 left-0 w-full h-[1px] bg-white/[0.04] pointer-events-none z-0" />

      {/* TOP EDITORIAL HEADER */}
      <header className="relative z-20 border-b border-white/10 bg-[#0a0a0a]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex flex-col">
            <span className="text-[10px] sm:text-xs tracking-[0.4em] uppercase font-bold text-red-600">
              Professional Fighting Championship
            </span>
            <div className="flex items-center gap-3 mt-1">
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white font-anton uppercase">
                TMT COMBAT SPORTS
              </h2>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="bg-red-600 text-white text-[10px] px-2.5 py-0.5 font-bold uppercase tracking-wider">
                Season 1 • Genesis
              </span>
              <span className="text-[11px] text-neutral-400 font-mono">
                MAIN EVENT WORLD TITLE
              </span>
            </div>
          </div>

          <div className="flex items-center md:items-end justify-between w-full md:w-auto gap-6">
            <div className="text-left md:text-right">
              <p className="text-[10px] uppercase tracking-[0.25em] text-neutral-400">Live from</p>
              <p className="text-lg sm:text-xl font-bold font-serif-italic text-white">
                ARENA STADIUM, JAKARTA
              </p>
            </div>

            {/* Quick Action Tools */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  if (soundEnabled) sound.playBell();
                  setSoundEnabled(!soundEnabled);
                }}
                className="p-2.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700/80 text-neutral-300 transition"
                title={soundEnabled ? 'Matikan Suara SFX' : 'Nyalakan Suara SFX'}
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-red-500" />
                ) : (
                  <VolumeX className="w-4 h-4 text-neutral-500" />
                )}
              </button>

              <button
                onClick={handleShare}
                className="flex items-center gap-1.5 px-3.5 py-2.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700/80 text-xs font-bold text-neutral-200 uppercase tracking-wider transition"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{shareCopied ? 'Tersalin' : 'Share'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* EDITORIAL NAVIGATION TABS */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex overflow-x-auto no-scrollbar border-t border-white/5">
          {[
            { id: 'official-posters', label: 'Poster Resmi (HD Gallery)', icon: Flame },
            { id: 'custom-builder', label: 'Studio Kustomisasi Poster', icon: Sliders },
            { id: 'tale-of-tape', label: 'Tale of the Tape', icon: Swords },
            { id: 'fan-prediction', label: 'Prediksi & Voting Fan', icon: Vote },
            { id: 'schedule', label: 'Jadwal & Tiket', icon: Calendar },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-btn-${tab.id}`}
                onClick={() => switchTab(tab.id as ActiveTab)}
                className={`flex items-center gap-2 py-3 px-5 text-xs font-bold uppercase tracking-[0.15em] whitespace-nowrap border-b-2 transition-all duration-150 ${
                  isActive
                    ? 'border-red-600 text-white bg-red-950/20'
                    : 'border-transparent text-neutral-400 hover:text-white hover:bg-neutral-900/40'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-red-500' : 'text-neutral-500'}`} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* EDITORIAL SPLIT BANNER STRIP */}
      <div className="relative z-10 border-b border-white/10 bg-[#0d0d0d] py-3.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 border-l-2 border-red-600 pl-3">
              <span className="text-[10px] uppercase tracking-widest text-neutral-400">Challenger</span>
              <span className="font-bold text-white font-anton tracking-wide">KOMANDO JOHN LASELA</span>
              <span className="font-mono text-neutral-400 text-[11px]">(15-0)</span>
            </div>

            <span className="text-red-600 font-black italic font-serif text-sm">VS</span>

            <div className="flex items-center gap-2 border-r-2 border-red-600 pr-3">
              <span className="font-bold text-white font-anton tracking-wide">DIMAS MUKUM NUGROHO</span>
              <span className="font-mono text-neutral-400 text-[11px]">(14-1)</span>
              <span className="text-[10px] uppercase tracking-widest text-neutral-400">Champion</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-neutral-400 text-[11px] font-space-mono">
            <span>SATURDAY OCT 12 • 20:00 WIB</span>
            <span className="text-neutral-600">/</span>
            <span>PPV GLOBAL NETWORK</span>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'official-posters' && (
          <OfficialPosters onSelectForEdit={() => setActiveTab('custom-builder')} />
        )}
        {activeTab === 'custom-builder' && <CustomPosterBuilder />}
        {activeTab === 'tale-of-tape' && <TaleOfTheTape />}
        {activeTab === 'fan-prediction' && <FightPredictionPoll />}
        {activeTab === 'schedule' && <FightCardSchedule />}
      </main>

      {/* EDITORIAL CONTRAST FOOTER */}
      <footer className="relative z-10 bg-white text-black py-6 px-6 sm:px-10 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-neutral-200">
        <div className="flex flex-wrap items-center gap-6 sm:gap-10">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold tracking-tighter opacity-50 font-space-mono">
              Date & Time
            </span>
            <span className="text-lg sm:text-xl font-black uppercase tracking-tight font-anton">
              SABTU, 28 MARET 2026 • 20:00 WIB
            </span>
          </div>

          <div className="h-10 w-[1px] bg-black/10 hidden sm:block" />

          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold tracking-tighter opacity-50 font-space-mono">
              Broadcasting Live
            </span>
            <span className="text-lg sm:text-xl font-black uppercase tracking-tight font-anton">
              TMT GLOBAL FIGHT NETWORK
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => switchTab('schedule')}
            className="bg-red-600 text-white px-8 py-3 font-black text-xs sm:text-sm uppercase tracking-[0.2em] hover:bg-red-700 transition-colors shadow-lg shadow-red-600/20 flex items-center gap-2"
          >
            Get Tickets Now
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </div>
  );
}
