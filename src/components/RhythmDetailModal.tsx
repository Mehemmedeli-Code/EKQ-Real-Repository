import React, { useMemo } from 'react';
import { EcgCondition } from '../types';
import { EcgGridBackground } from './EcgGridBackground';
import { generateEcgSamples, pointsToSvgPath } from '../utils/ecgGenerator';
import {
  X,
  Zap,
  AlertTriangle,
  Heart,
  ChevronLeft,
  ChevronRight,
  Activity,
  CheckCircle2,
  Stethoscope,
  Clock
} from 'lucide-react';

interface RhythmDetailModalProps {
  condition: EcgCondition | null;
  allConditions: EcgCondition[];
  onClose: () => void;
  onSelectCondition: (cond: EcgCondition) => void;
  onOpenSimulator: (cond: EcgCondition) => void;
}

export const RhythmDetailModal: React.FC<RhythmDetailModalProps> = ({
  condition,
  allConditions,
  onClose,
  onSelectCondition,
  onOpenSimulator,
}) => {
  if (!condition) return null;

  const currentIndex = allConditions.findIndex((c) => c.id === condition.id);
  const prevCondition = currentIndex > 0 ? allConditions[currentIndex - 1] : allConditions[allConditions.length - 1];
  const nextCondition = currentIndex < allConditions.length - 1 ? allConditions[currentIndex + 1] : allConditions[0];

  // High-res samples for detailed modal view
  const svgPath = useMemo(() => {
    const samples = generateEcgSamples(condition.id, 4.0, 220);
    return pointsToSvgPath(samples, 800, 140, 0.72);
  }, [condition.id]);

  const isLeftCol = condition.column === 'left';
  const headerBgClass = isLeftCol ? 'bg-[#5382bc]' : 'bg-[#3ea090]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-4xl max-h-[92vh] rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className={`${headerBgClass} px-5 py-3.5 text-white flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center font-bold text-xs">
              {currentIndex + 1}
            </span>
            <div>
              <h2 className="font-bold text-base sm:text-lg tracking-wide uppercase">
                {condition.title}
              </h2>
              <span className="text-xs text-white/85 font-medium">
                Klinik EKQ Təsviri və Diaqnostik Xüsusiyyətləri
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenSimulator(condition)}
              className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Activity className="w-3.5 h-3.5" />
              Canlı Monitor
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              aria-label="Bağla"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex flex-col gap-5 text-slate-800">
          {/* Calibrated Strip View */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                Kalibrasiya: 25 mm/s · 10 mm/mV (Standart DII / Lead II)
              </span>
              <span className="text-slate-600 font-mono text-[11px]">Ürək döyüntüsü: {condition.clinical.rateBpm}</span>
            </div>

            <div className="h-32 sm:h-40 w-full rounded-xl overflow-hidden border border-slate-300 shadow-inner">
              <EcgGridBackground
                idPrefix={`modal-${condition.id}`}
                theme="paper"
                className="w-full h-full flex items-center justify-center"
              >
                <svg
                  className="w-full h-full"
                  viewBox="0 0 800 140"
                  preserveAspectRatio="none"
                >
                  {/* Calibration impulse standard */}
                  <path
                    d="M 15 70 L 25 70 L 25 25 L 45 25 L 45 70 L 55 70"
                    fill="none"
                    stroke="#64748b"
                    strokeWidth="1.3"
                    strokeOpacity="0.5"
                  />
                  {/* High fidelity waveform */}
                  <path
                    d={svgPath}
                    fill="none"
                    stroke="#0f172a"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </EcgGridBackground>
            </div>
          </div>

          {/* Primary Reference Card Description */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Əsas Təsvir (Referans):
            </span>
            <p className="text-sm sm:text-base font-medium text-slate-900 leading-relaxed">
              {condition.subtitleDoc}
            </p>
          </div>

          {/* Morphological Analysis Breakdown Grid */}
          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <Stethoscope className="w-4 h-4 text-blue-600" />
              EKQ Dalğa və İnterval Analizi
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 text-xs">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-900 block mb-0.5">Ürək Döyüntüsü (Rate):</span>
                <span className="text-slate-700">{condition.clinical.rateBpm}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-900 block mb-0.5">Ritm Requlyarlığı:</span>
                <span className="text-slate-700">{condition.clinical.rhythmRegularity}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-900 block mb-0.5">P Dalğası:</span>
                <span className="text-slate-700">{condition.clinical.pWave}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-900 block mb-0.5">PR İntervalı:</span>
                <span className="text-slate-700">{condition.clinical.prInterval}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-900 block mb-0.5">QRS Kompleksi:</span>
                <span className="text-slate-700">{condition.clinical.qrsDuration}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-900 block mb-0.5">ST Seqmenti & T Dalğası:</span>
                <span className="text-slate-700">{condition.clinical.stSegment} · {condition.clinical.tWave}</span>
              </div>
            </div>
          </div>

          {/* Key Characteristics Checklist */}
          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Diaqnostik Meyarlar
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
              {condition.keyFeatures.map((kf, i) => (
                <li key={i} className="flex items-start gap-2 bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                  <span>{kf}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinical Significance & Emergency Action (ACLS) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 bg-blue-50/70 rounded-xl border border-blue-200 text-xs">
              <span className="font-bold text-blue-900 flex items-center gap-1.5 mb-1.5">
                <Heart className="w-4 h-4 text-blue-600" />
                Klinik Əhəmiyyəti
              </span>
              <p className="text-blue-950 leading-relaxed">
                {condition.clinical.clinicalSignificance}
              </p>
            </div>

            <div className={`p-3.5 rounded-xl border text-xs ${
              condition.clinical.isShockable === 'shockable'
                ? 'bg-rose-50 border-rose-300 text-rose-950'
                : condition.id === 'asystole'
                ? 'bg-amber-50 border-amber-300 text-amber-950'
                : 'bg-emerald-50 border-emerald-200 text-emerald-950'
            }`}>
              <span className="font-bold flex items-center gap-1.5 mb-1.5">
                {condition.clinical.isShockable === 'shockable' ? (
                  <>
                    <Zap className="w-4 h-4 text-rose-600" />
                    Təcili Protokol (Şoklanabilən Ritm - ACLS)
                  </>
                ) : condition.id === 'asystole' ? (
                  <>
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    Təcili Protokol (Şoklanmayan Ritm - CPR)
                  </>
                ) : (
                  <>
                    <Stethoscope className="w-4 h-4 text-emerald-600" />
                    Müalicə və Klinik Yanaşma
                  </>
                )}
              </span>
              <p className="leading-relaxed">
                {condition.clinical.emergencyAction}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Footer: Navigation between rhythms */}
        <div className="px-5 py-3 bg-slate-100 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onSelectCondition(prevCondition)}
            className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-200 text-xs font-semibold text-slate-700 border border-slate-300 flex items-center gap-1 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Əvvəlki:</span> {prevCondition.title.split(' ')[0]}
          </button>

          <span className="text-xs text-slate-500 font-medium">
            {currentIndex + 1} / {allConditions.length}
          </span>

          <button
            type="button"
            onClick={() => onSelectCondition(nextCondition)}
            className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-200 text-xs font-semibold text-slate-700 border border-slate-300 flex items-center gap-1 transition-colors"
          >
            <span className="hidden sm:inline">Növbəti:</span> {nextCondition.title.split(' ')[0]}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
