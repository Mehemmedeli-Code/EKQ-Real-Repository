import React from 'react';
import {
  LayoutGrid,
  Activity,
  BookOpen,
  HelpCircle,
  Printer,
  Volume2,
  VolumeX,
  Search,
  Heart
} from 'lucide-react';
import { RhythmCategory } from '../types';

export type AppViewMode = 'poster' | 'liveMonitor' | 'anatomy' | 'quiz';

interface HeaderProps {
  viewMode: AppViewMode;
  onSelectViewMode: (mode: AppViewMode) => void;
  selectedCategory: RhythmCategory;
  onSelectCategory: (cat: RhythmCategory) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  viewMode,
  onSelectViewMode,
  selectedCategory,
  onSelectCategory,
  searchTerm,
  onSearchChange,
  isMuted,
  onToggleMute,
}) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <header className="w-full bg-white border-b border-slate-200/80 sticky top-0 z-40 backdrop-blur-md bg-white/95 print:static print:border-none">
      {/* Top Banner */}
      <div className="max-w-6xl mx-auto px-4 py-4 sm:py-5 flex flex-col items-center justify-center text-center relative border-b border-slate-100">
        <div className="flex items-center justify-center gap-2 mb-1">
          <Heart className="w-5 h-5 text-rose-500 fill-rose-500 print:hidden" />
          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 uppercase">
            EKQ ƏSASLARI VƏ ƏSAS XÜSUSİYYƏTLƏR
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 font-medium tracking-wide">
          Həkim dilində tərcümə — Klinik təsvirlər
        </p>

        {/* Action icons right pinned on desktop */}
        <div className="absolute right-4 top-4 hidden md:flex items-center gap-2 print:hidden">
          <button
            type="button"
            onClick={onToggleMute}
            className={`p-2 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-colors ${
              isMuted
                ? 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                : 'bg-emerald-50 text-emerald-700 border-emerald-300'
            }`}
            title={isMuted ? 'Ürək səsini aç' : 'Ürək səsini bağla'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span className="text-[11px]">{isMuted ? 'Səssiz' : 'Səs Aktiv'}</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 text-xs font-medium flex items-center gap-1.5 transition-colors shadow-2xs"
            title="A4 formatında çap et və ya PDF kimi saxla"
          >
            <Printer className="w-4 h-4" />
            <span className="text-[11px]">Çap / PDF</span>
          </button>
        </div>
      </div>

      {/* Navigation tabs & Search bar */}
      <div className="max-w-6xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 print:hidden">
        {/* View Mode Buttons */}
        <nav className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200/80">
          <button
            type="button"
            onClick={() => onSelectViewMode('poster')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              viewMode === 'poster'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Poster Cədvəli</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectViewMode('liveMonitor')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              viewMode === 'liveMonitor'
                ? 'bg-white text-emerald-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Activity className="w-3.5 h-3.5 text-emerald-600" />
            <span>Canlı Monitor</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectViewMode('anatomy')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              viewMode === 'anatomy'
                ? 'bg-white text-blue-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-blue-600" />
            <span>EKQ Anatomiyası</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectViewMode('quiz')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              viewMode === 'quiz'
                ? 'bg-white text-purple-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5 text-purple-600" />
            <span>Bilik Testi</span>
          </button>
        </nav>

        {/* Search input in Poster mode */}
        {viewMode === 'poster' && (
          <div className="relative flex-1 max-w-xs min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Ritm axtar (məs: VT, VF, STEMI)..."
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        )}
      </div>
    </header>
  );
};
