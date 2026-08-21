import React, { useMemo } from 'react';
import { EcgCondition } from '../types';
import { EcgGridBackground } from './EcgGridBackground';
import { generateEcgSamples, pointsToSvgPath } from '../utils/ecgGenerator';
import { Activity, Maximize2 } from 'lucide-react';

interface EcgCardProps {
  condition: EcgCondition;
  onSelect: (condition: EcgCondition) => void;
  onSimulate?: (condition: EcgCondition) => void;
}

export const EcgCard: React.FC<EcgCardProps> = ({ condition, onSelect, onSimulate }) => {
  // Generate waveform points
  const svgPath = useMemo(() => {
    const samples = generateEcgSamples(condition.id, 3.6, 200);
    return pointsToSvgPath(samples, 600, 110, 0.70);
  }, [condition.id]);

  // Header background color matching reference poster
  const isLeftCol = condition.column === 'left';
  const headerBgStyle = isLeftCol
    ? { backgroundColor: '#5883bf' }
    : { backgroundColor: '#3fa893' };

  return (
    <div
      id={`ecg-card-${condition.id}`}
      className="group relative flex flex-col bg-white rounded-lg shadow-sm border border-slate-300 overflow-hidden transition-all duration-200 hover:shadow-md"
    >
      {/* Header Banner */}
      <div
        style={headerBgStyle}
        className="px-3.5 py-2.5 flex items-center justify-center text-white select-none shadow-xs"
      >
        <h3 className="font-bold text-xs sm:text-[13px] tracking-wider uppercase text-center w-full">
          {condition.title}
        </h3>
      </div>

      {/* ECG Graph Strip */}
      <div
        onClick={() => onSelect(condition)}
        className="relative h-24 sm:h-28 w-full cursor-pointer overflow-hidden border-b border-slate-200"
        title="Daha ətraflı baxmaq üçün klikləyin"
      >
        <EcgGridBackground
          idPrefix={condition.id}
          theme="paper"
          className="w-full h-full flex items-center justify-center"
        >
          <svg
            className="w-full h-full"
            viewBox="0 0 600 110"
            preserveAspectRatio="none"
          >
            {/* Calibration mark at start (standard 1mV mark) for sinus rhythms */}
            {condition.id.startsWith('sinus') && (
              <path
                d="M 12 55 L 18 55 L 18 20 L 32 20 L 32 55 L 40 55"
                fill="none"
                stroke="#64748b"
                strokeWidth="1.2"
                strokeOpacity="0.45"
              />
            )}

            {/* Special lead markers for NSTEMI (aVL / V2 / V5) matching clinical poster */}
            {condition.id === 'nstemi' && (
              <g opacity="0.8">
                <text x="8" y="94" fill="#334155" fontSize="13" fontWeight="bold" fontFamily="sans-serif">aVL</text>
                <text x="202" y="94" fill="#334155" fontSize="13" fontWeight="bold" fontFamily="sans-serif">V2</text>
                <text x="402" y="94" fill="#334155" fontSize="13" fontWeight="bold" fontFamily="sans-serif">V5</text>
              </g>
            )}

            {/* Waveform line */}
            <path
              d={svgPath}
              fill="none"
              stroke="#1e293b"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-all duration-300 group-hover:stroke-black"
            />
          </svg>

          {/* Hover overlay hint */}
          <div className="absolute inset-0 bg-slate-900/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-end p-2 pointer-events-none">
            <span className="bg-slate-900/80 text-white text-[11px] font-medium px-2 py-0.5 rounded shadow-sm flex items-center gap-1 backdrop-blur-xs">
              <Maximize2 className="w-3 h-3" />
              Baxış
            </span>
          </div>
        </EcgGridBackground>
      </div>

      {/* Description & Clinical Text matching reference poster */}
      <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between bg-[#fbfcfd]">
        <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-normal">
          {condition.subtitleDoc}
        </p>

        {/* Action buttons */}
        <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px]">
          <span className="text-[11px] font-medium text-slate-500">
            {condition.clinical.rateBpm}
          </span>

          <div className="flex items-center gap-1.5">
            {onSimulate && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSimulate(condition);
                }}
                className="px-2 py-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded border border-emerald-200 flex items-center gap-1 transition-colors"
                title="Canlı Monitorda işə sal"
              >
                <Activity className="w-3 h-3" />
                <span>Canlı</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onSelect(condition)}
              className="px-2.5 py-1 text-[11px] font-medium text-slate-700 bg-white hover:bg-slate-100 rounded border border-slate-200 flex items-center gap-1 transition-colors shadow-2xs"
            >
              <Maximize2 className="w-3 h-3" />
              <span>Ətraflı</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

