import React, { useState } from 'react';
import { EcgGridBackground } from './EcgGridBackground';
import { Info, HelpCircle } from 'lucide-react';

interface WaveSegment {
  id: string;
  name: string;
  normalDuration: string;
  clinicalMeaning: string;
  boxCoords: { x1: number; x2: number; y: number };
}

const WAVE_SEGMENTS: WaveSegment[] = [
  {
    id: 'p-wave',
    name: 'P Dalğası',
    normalDuration: '< 0.12 saniyə (< 2.5 kiçik kvadrat)',
    clinicalMeaning: 'Sağ və sol qulaqcıqların depolarizasiyası (yığılması).',
    boxCoords: { x1: 95, x2: 185, y: 70 }
  },
  {
    id: 'pr-interval',
    name: 'PR İntervalı',
    normalDuration: '0.12 – 0.20 saniyə (3–5 kiçik kvadrat)',
    clinicalMeaning: 'İmpulsun sinus düyünündən AV düyün və His dəstəsi ilə mədəciklərə ötürülmə müddəti.',
    boxCoords: { x1: 95, x2: 245, y: 110 }
  },
  {
    id: 'qrs-complex',
    name: 'QRS Kompleksi',
    normalDuration: '0.06 – 0.10 saniyə (< 0.12 san)',
    clinicalMeaning: 'Mədəciklərin sürətli depolarizasiyası. Q dalğası (ilk mənfi), R dalğası (müsbət pik), S dalğası (sonrakı mənfi).',
    boxCoords: { x1: 240, x2: 345, y: 30 }
  },
  {
    id: 'st-segment',
    name: 'ST Seqmenti',
    normalDuration: 'İzoelektrik xətdə (normada)',
    clinicalMeaning: 'Mədəciklərin tam depolarizasiya vəziyyəti. Yüksəlməsi STEMI, çökməsi isə NSTEMI və ya işemiyanı göstərir.',
    boxCoords: { x1: 345, x2: 440, y: 65 }
  },
  {
    id: 't-wave',
    name: 'T Dalğası',
    normalDuration: 'Asimmetrik, müsbət',
    clinicalMeaning: 'Mədəciklərin repolyarizasiyası (bərpa dövrü). İnversiyası işemiya və ya infarkt əlamətidir.',
    boxCoords: { x1: 440, x2: 590, y: 65 }
  },
  {
    id: 'qt-interval',
    name: 'QT İntervalı',
    normalDuration: '< 0.44 saniyə (QTc)',
    clinicalMeaning: 'Mədəciklərin elektrik sistolası (depolarizasiyadan repolyarizasiyanın sonuna qədər ümumi vaxt).',
    boxCoords: { x1: 240, x2: 590, y: 125 }
  }
];

export const WaveformExplainer: React.FC = () => {
  const [activeSegmentId, setActiveSegmentId] = useState<string>('p-wave');

  const currentSegment = WAVE_SEGMENTS.find((s) => s.id === activeSegmentId) || WAVE_SEGMENTS[0];

  return (
    <div id="anatomy-explainer" className="w-full max-w-5xl mx-auto bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-5">
      <div>
        <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
          <Info className="w-5 h-5 text-blue-600" />
          Normal EKQ Dalğalarının Anatomiyası və İntervalları
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          P, Q, R, S, T dalğaları və standart kağız kalibrasiyası haqqında məlumat almaq üçün elementlərə klikləyin:
        </p>
      </div>

      {/* SVG Diagram with highlights */}
      <div className="relative h-44 sm:h-56 w-full rounded-xl overflow-hidden border border-slate-300">
        <EcgGridBackground idPrefix="anatomy" theme="paper" className="w-full h-full">
          <svg
            className="w-full h-full"
            viewBox="0 0 700 160"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Calibration box at left */}
            <path
              d="M 20 80 L 35 80 L 35 30 L 60 30 L 60 80 L 80 80"
              fill="none"
              stroke="#64748b"
              strokeWidth="1.5"
            />
            <text x="35" y="24" fill="#64748b" fontSize="10" fontWeight="bold">1 mV</text>

            {/* Normal single beat curve */}
            <path
              d="M 80 80 L 105 80 C 120 80, 125 58, 140 58 C 155 58, 160 80, 175 80 L 235 80 L 245 92 L 275 18 L 305 106 L 318 80 L 400 80 C 430 80, 460 48, 495 48 C 530 48, 555 80, 580 80 L 680 80"
              fill="none"
              stroke="#0f172a"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Labels on SVG */}
            <text x="135" y="48" fill="#1e3a8a" fontSize="12" fontWeight="bold" textAnchor="middle">P</text>
            <text x="245" y="106" fill="#1e3a8a" fontSize="11" fontWeight="bold" textAnchor="middle">Q</text>
            <text x="275" y="12" fill="#1e3a8a" fontSize="13" fontWeight="bold" textAnchor="middle">R</text>
            <text x="305" y="120" fill="#1e3a8a" fontSize="11" fontWeight="bold" textAnchor="middle">S</text>
            <text x="495" y="38" fill="#1e3a8a" fontSize="12" fontWeight="bold" textAnchor="middle">T</text>

            {/* Highlighted active segment overlay */}
            <rect
              x={currentSegment.boxCoords.x1}
              y={currentSegment.boxCoords.y - 30}
              width={currentSegment.boxCoords.x2 - currentSegment.boxCoords.x1}
              height="60"
              fill="rgba(59, 130, 246, 0.15)"
              stroke="#2563eb"
              strokeWidth="1.5"
              strokeDasharray="4 3"
              rx="6"
            />
          </svg>
        </EcgGridBackground>
      </div>

      {/* Segment Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {WAVE_SEGMENTS.map((seg) => {
          const isSelected = seg.id === activeSegmentId;
          return (
            <button
              key={seg.id}
              type="button"
              onClick={() => setActiveSegmentId(seg.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {seg.name}
            </button>
          );
        })}
      </div>

      {/* Active Segment Detail Card */}
      <div className="p-4 bg-blue-50/60 rounded-xl border border-blue-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div>
          <span className="font-bold text-blue-900 block mb-0.5">Dalğa / İnterval:</span>
          <span className="text-slate-800 font-semibold text-sm">{currentSegment.name}</span>
        </div>
        <div>
          <span className="font-bold text-blue-900 block mb-0.5">Normal Müddət / Həcm:</span>
          <span className="text-slate-800">{currentSegment.normalDuration}</span>
        </div>
        <div>
          <span className="font-bold text-blue-900 block mb-0.5">Fizioloji Məna:</span>
          <span className="text-slate-800 leading-relaxed">{currentSegment.clinicalMeaning}</span>
        </div>
      </div>
    </div>
  );
};
