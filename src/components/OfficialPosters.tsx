import { useState } from 'react';
import { Download, Maximize2, Sparkles, Volume2, ShieldCheck, Flame, ArrowUpRight } from 'lucide-react';
import { POSTERS } from '../data/fightData';
import { sound } from '../utils/audio';

interface OfficialPostersProps {
  onSelectForEdit?: (posterId: string) => void;
}

export default function OfficialPosters({ onSelectForEdit }: OfficialPostersProps) {
  const [selectedPoster, setSelectedPoster] = useState(POSTERS[0]);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'normal' | 'contrast' | 'sepia' | 'cyber'>('normal');

  const handleDownload = (imageUrl: string, title: string) => {
    sound.playBell();
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `${title.toLowerCase().replace(/[^a-z0-9]/g, '_')}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getFilterClass = () => {
    switch (activeFilter) {
      case 'contrast':
        return 'contrast-125 saturate-125';
      case 'sepia':
        return 'sepia-30 contrast-110 hue-rotate-[-10deg]';
      case 'cyber':
        return 'contrast-115 hue-rotate-15 saturate-150';
      default:
        return '';
    }
  };

  return (
    <div id="official-posters-section" className="space-y-8 relative">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div className="flex flex-col border-l-2 border-red-600 pl-4">
          <span className="text-[10px] sm:text-xs tracking-[0.4em] uppercase font-bold text-red-600">
            Official Media Gallery
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-anton tracking-tight uppercase mt-1">
            POSTER RESMI TMT COMBAT SPORTS
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm mt-1 font-space-mono">
            KOMANDO JOHN LASELA <span className="text-red-500 font-bold italic">VS</span> DIMAS MUKUM NUGROHO
          </p>
        </div>

        {/* Action button */}
        <div className="flex items-center gap-2">
          <button
            id="play-bell-btn"
            onClick={() => {
              sound.playBell();
              sound.playCrowdRoar();
            }}
            className="flex items-center gap-2 px-4 py-2.5 bg-neutral-900 hover:bg-neutral-800 border border-white/10 text-neutral-300 hover:text-white text-xs font-bold uppercase tracking-wider transition"
            title="Bunyikan Bel Pertarungan"
          >
            <Volume2 className="w-4 h-4 text-red-500" />
            Bunyikan Bel Ring
          </button>
        </div>
      </div>

      {/* Main Feature Poster Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Large Highlight View */}
        <div className="lg:col-span-8 space-y-4">
          <div className="relative group overflow-hidden bg-[#0d0d0d] border border-white/10 shadow-2xl">
            {/* Fighter Corner Badges with Sharp Editorial Aesthetic */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1 bg-black/90 border-l-2 border-red-600 backdrop-blur-md">
              <span className="text-white text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] font-space-mono">
                CHALLENGER: KOMANDO JOHN LASELA
              </span>
            </div>

            <div className="absolute top-4 right-4 z-20 flex items-center gap-2 px-3 py-1 bg-black/90 border-r-2 border-red-600 backdrop-blur-md">
              <span className="text-white text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] font-space-mono">
                CHAMPION: DIMAS MUKUM NUGROHO
              </span>
            </div>

            {/* Poster Image */}
            <div className="relative aspect-[3/4] max-h-[640px] w-full flex items-center justify-center bg-black overflow-hidden">
              <img
                id="main-showcase-poster"
                src={selectedPoster.url}
                alt={selectedPoster.title}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-contain transition-all duration-500 ${getFilterClass()}`}
              />

              {/* Laser / Glow overlays on hover */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Quick Action Overlay Controls */}
            <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 p-3.5 bg-black/90 backdrop-blur-md border border-white/10">
              <div>
                <p className="text-[10px] font-bold text-red-500 font-space-mono uppercase tracking-widest">
                  FORMAT: {selectedPoster.aspect} • HIGH RESOLUTION
                </p>
                <p className="text-base font-black text-white font-anton uppercase tracking-wide">
                  {selectedPoster.title}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  id="fullscreen-lightbox-btn"
                  onClick={() => {
                    sound.playImpact();
                    setLightboxOpen(true);
                  }}
                  className="p-2.5 bg-neutral-900 hover:bg-neutral-800 border border-white/10 text-neutral-200 hover:text-white transition"
                  title="Fullscreen Poster"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
                <button
                  id="download-selected-poster-btn"
                  onClick={() => handleDownload(selectedPoster.url, selectedPoster.title)}
                  className="flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-black text-xs tracking-[0.2em] uppercase transition shadow-lg shadow-red-600/30"
                >
                  <Download className="w-4 h-4" />
                  Download HD
                </button>
              </div>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-[#0d0d0d] border border-white/10">
            <span className="text-xs font-bold text-neutral-400 flex items-center gap-2 uppercase tracking-wider font-space-mono">
              <Sparkles className="w-3.5 h-3.5 text-red-500" />
              Tampilan Filter Visual:
            </span>
            <div className="flex items-center gap-1">
              {(
                [
                  { id: 'normal', label: 'Original 8K' },
                  { id: 'contrast', label: 'High Contrast' },
                  { id: 'cyber', label: 'Neon Arena' },
                  { id: 'sepia', label: 'Vintage Film' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActiveFilter(f.id)}
                  className={`px-3 py-1 text-xs font-bold uppercase tracking-wider transition ${
                    activeFilter === f.id
                      ? 'bg-red-600 text-white'
                      : 'bg-neutral-900 text-neutral-400 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Poster Selection Cards */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h3 className="text-base font-black text-white font-anton uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 bg-red-600" />
              PILIHAN EDISI POSTER ({POSTERS.length})
            </h3>
            <span className="text-[10px] text-neutral-500 font-space-mono">TMT-S1</span>
          </div>

          <div className="space-y-3">
            {POSTERS.map((poster) => {
              const isSelected = selectedPoster.id === poster.id;
              return (
                <div
                  key={poster.id}
                  id={`poster-card-${poster.id}`}
                  onClick={() => {
                    sound.playImpact();
                    setSelectedPoster(poster);
                  }}
                  className={`cursor-pointer p-3.5 border transition-all duration-200 flex gap-3.5 items-center ${
                    isSelected
                      ? 'bg-[#141414] border-red-600 shadow-lg shadow-red-600/10'
                      : 'bg-[#0d0d0d] hover:bg-[#121212] border-white/5 hover:border-white/20'
                  }`}
                >
                  {/* Thumbnail */}
                  <div className="w-20 h-24 bg-black shrink-0 border border-white/10 relative overflow-hidden">
                    <img
                      src={poster.url}
                      alt={poster.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-1 left-1 px-1 py-0.5 bg-black/90 text-[9px] font-space-mono text-red-400">
                      {poster.aspect}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <span className="inline-block text-[9px] font-bold px-2 py-0.5 bg-red-600/20 text-red-500 border border-red-600/30 uppercase tracking-widest mb-1 font-space-mono">
                      {poster.badge}
                    </span>
                    <h4 className="text-sm font-bold text-white truncate font-anton uppercase tracking-wide">{poster.title}</h4>
                    <p className="text-xs text-neutral-400 line-clamp-2 mt-0.5 leading-relaxed font-sans">
                      {poster.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Editorial Fight Announcement Box */}
          <div className="p-5 bg-[#0d0d0d] border-l-2 border-red-600 border-t border-r border-b border-white/10 space-y-3">
            <div className="flex items-center justify-between text-xs text-red-500 font-bold uppercase tracking-[0.2em] font-space-mono">
              <span>TMT COMBAT SPORTS #1</span>
              <span>LIVE PPV</span>
            </div>
            <div className="space-y-1.5 font-space-mono text-xs">
              <div className="text-white flex justify-between py-1 border-b border-white/5">
                <span className="text-neutral-500 uppercase">Jadwal:</span>
                <span className="font-bold text-neutral-200">SABTU, 28 MARET 2026</span>
              </div>
              <div className="text-white flex justify-between py-1 border-b border-white/5">
                <span className="text-neutral-500 uppercase">Venue:</span>
                <span className="font-bold text-neutral-200">ISTORA SENAYAN, JAKARTA</span>
              </div>
              <div className="text-white flex justify-between py-1">
                <span className="text-neutral-500 uppercase">Divisi:</span>
                <span className="font-bold text-red-500">WELTERWEIGHT WORLD TITLE (77KG)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          id="poster-lightbox-modal"
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div className="absolute top-4 right-4 z-50 flex items-center gap-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleDownload(selectedPoster.url, selectedPoster.title);
              }}
              className="flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-[0.2em] transition"
            >
              <Download className="w-4 h-4" />
              Download High Res
            </button>
            <button
              onClick={() => setLightboxOpen(false)}
              className="p-2.5 bg-neutral-900 hover:bg-neutral-800 border border-white/20 text-white text-xs font-bold uppercase tracking-wider"
            >
              ✕ Tutup
            </button>
          </div>

          <div
            className="max-w-4xl max-h-[85vh] w-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedPoster.url}
              alt={selectedPoster.title}
              referrerPolicy="no-referrer"
              className={`max-h-[82vh] max-w-full object-contain shadow-2xl border border-white/10 ${getFilterClass()}`}
            />
          </div>

          <div className="mt-3 text-center text-neutral-400 text-xs font-space-mono tracking-widest uppercase">
            {selectedPoster.title} — KLIK DI LUAR UNTUK MENUTUP
          </div>
        </div>
      )}
    </div>
  );
}
