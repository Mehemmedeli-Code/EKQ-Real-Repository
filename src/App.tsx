/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { ECG_CONDITIONS, CATEGORY_LABELS } from './data/ecgData';
import { EcgCondition, RhythmCategory } from './types';
import { Header, AppViewMode } from './components/Header';
import { PosterGrid } from './components/PosterGrid';
import { LiveMonitor } from './components/LiveMonitor';
import { WaveformExplainer } from './components/WaveformExplainer';
import { QuizMode } from './components/QuizMode';
import { RhythmDetailModal } from './components/RhythmDetailModal';
import { ecgAudio } from './utils/audio';
import { Heart, Activity, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react';

export default function App() {
  const [viewMode, setViewMode] = useState<AppViewMode>('poster');
  const [selectedCategory, setSelectedCategory] = useState<RhythmCategory>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeModalCondition, setActiveModalCondition] = useState<EcgCondition | null>(null);
  const [liveMonitorConditionId, setLiveMonitorConditionId] = useState<string>('normal-sinus-rhythm');
  const [isMuted, setIsMuted] = useState<boolean>(true);

  // Filtered conditions based on search and category
  const filteredConditions = useMemo(() => {
    return ECG_CONDITIONS.filter((c) => {
      const matchesCategory = selectedCategory === 'all' || c.category === selectedCategory;
      const term = searchTerm.toLowerCase().trim();
      const matchesSearch =
        !term ||
        c.title.toLowerCase().includes(term) ||
        c.subtitleDoc.toLowerCase().includes(term) ||
        (c.shortCode && c.shortCode.toLowerCase().includes(term));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const handleToggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    ecgAudio.setMuted(nextMute);
  };

  const handleOpenSimulator = (condition: EcgCondition) => {
    setLiveMonitorConditionId(condition.id);
    setViewMode('liveMonitor');
    setActiveModalCondition(null);
  };

  return (
    <div className="min-h-screen bg-slate-100/70 flex flex-col text-slate-800 antialiased font-sans selection:bg-blue-200">
      {/* App Header & Navigation */}
      <Header
        viewMode={viewMode}
        onSelectViewMode={setViewMode}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-5 sm:py-6 flex flex-col gap-6">
        {/* Category Pills (Visible in Poster Mode) */}
        {viewMode === 'poster' && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none print:hidden">
            {(Object.keys(CATEGORY_LABELS) as RhythmCategory[]).map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    isSelected
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-white text-slate-600 hover:bg-slate-200/80 border border-slate-200'
                  }`}
                >
                  {CATEGORY_LABELS[cat]}
                </button>
              );
            })}
          </div>
        )}

        {/* View Switcher Output */}
        {viewMode === 'poster' && (
          <PosterGrid
            conditions={filteredConditions}
            onSelectCondition={setActiveModalCondition}
            onSimulateCondition={handleOpenSimulator}
          />
        )}

        {viewMode === 'liveMonitor' && (
          <LiveMonitor
            conditions={ECG_CONDITIONS}
            selectedConditionId={liveMonitorConditionId}
            onSelectCondition={setLiveMonitorConditionId}
            onOpenDetail={setActiveModalCondition}
          />
        )}

        {viewMode === 'anatomy' && <WaveformExplainer />}

        {viewMode === 'quiz' && (
          <QuizMode
            conditions={ECG_CONDITIONS}
            onOpenDetail={setActiveModalCondition}
          />
        )}
      </main>

      {/* Deep Dive Modal */}
      {activeModalCondition && (
        <RhythmDetailModal
          condition={activeModalCondition}
          allConditions={ECG_CONDITIONS}
          onClose={() => setActiveModalCondition(null)}
          onSelectCondition={setActiveModalCondition}
          onOpenSimulator={handleOpenSimulator}
        />
      )}

      {/* Footer Disclaimer matching original document */}
      <footer className="w-full bg-white border-t border-slate-200/80 mt-auto py-5 px-4 print:border-none">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-1.5">
          <p className="text-xs sm:text-[13px] text-slate-500 font-medium">
            Yalnız təhsil məqsədli məzmun. Klinik qərarlar üçün müvafiq mütəxəssisə müraciət edin.
          </p>
          <div className="flex items-center gap-4 text-[11px] text-slate-400 print:hidden mt-1">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              10 Əsas EKQ Ritmi
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-blue-500" />
              25 mm/s · 10 mm/mV Standart Kalibrasiya
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />
              ACLS & Resusitasiya Qaydaları
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
