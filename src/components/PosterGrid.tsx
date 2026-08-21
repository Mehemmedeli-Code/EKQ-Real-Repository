import React from 'react';
import { EcgCondition } from '../types';
import { EcgCard } from './EcgCard';

interface PosterGridProps {
  conditions: EcgCondition[];
  onSelectCondition: (cond: EcgCondition) => void;
  onSimulateCondition: (cond: EcgCondition) => void;
}

export const PosterGrid: React.FC<PosterGridProps> = ({
  conditions,
  onSelectCondition,
  onSimulateCondition,
}) => {
  const leftColConditions = conditions.filter((c) => c.column === 'left');
  const rightColConditions = conditions.filter((c) => c.column === 'right');

  return (
    <div id="poster-layout" className="w-full max-w-5xl mx-auto flex flex-col items-center">
      {/* Poster Title & Header matching image exactly */}
      <div className="w-full text-center mb-6 pt-2">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 uppercase">
          EKQ ƏSASLARI VƏ ƏSAS XÜSUSİYYƏTLƏR
        </h1>
        <p className="text-xs sm:text-sm md:text-base font-medium text-slate-500 mt-1">
          Həkim dilində tərcümə — Klinik təsvirlər
        </p>
      </div>

      {/* 2-Column Clinical Layout */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 print:grid-cols-2 print:gap-3">
        {/* Left Column (Sinus / Atrial conditions with blue header) */}
        <div className="flex flex-col gap-4 sm:gap-5 print:gap-3">
          {leftColConditions.map((condition) => (
            <EcgCard
              key={condition.id}
              condition={condition}
              onSelect={onSelectCondition}
              onSimulate={onSimulateCondition}
            />
          ))}
        </div>

        {/* Right Column (Ventricular / Ischemia / Arrest conditions with teal header) */}
        <div className="flex flex-col gap-4 sm:gap-5 print:gap-3">
          {rightColConditions.map((condition) => (
            <EcgCard
              key={condition.id}
              condition={condition}
              onSelect={onSelectCondition}
              onSimulate={onSimulateCondition}
            />
          ))}
        </div>
      </div>

      {/* Disclaimer Footer matching image exactly */}
      <div className="w-full text-center mt-8 mb-4">
        <p className="text-xs sm:text-[13px] text-slate-500 italic">
          Yalnız təhsil məqsədli məzmun. Klinik qərarlar üçün müvafiq mütəxəssisə müraciət edin.
        </p>
      </div>
    </div>
  );
};

