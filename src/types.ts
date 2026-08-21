export type RhythmCategory = 'all' | 'sinus' | 'ventricular' | 'atrial' | 'ischemia' | 'arrest';

export type ShockableStatus = 'shockable' | 'non-shockable' | 'not-applicable';

export interface EcgPoint {
  x: number;
  y: number;
}

export interface EcgWaveformConfig {
  samplePoints: (t: number) => number; // t from 0 to 1 for one cycle or continuous
  periodSec: number;
  baseBpm: number;
  isChaotic?: boolean;
}

export interface ClinicalDetail {
  rateBpm: string;
  rhythmRegularity: string;
  pWave: string;
  prInterval: string;
  qrsDuration: string;
  stSegment: string;
  tWave: string;
  clinicalSignificance: string;
  emergencyAction: string;
  isShockable: ShockableStatus;
}

export interface EcgCondition {
  id: string;
  title: string;
  shortCode?: string;
  subtitleDoc: string; // The exact description text from the reference card
  category: RhythmCategory;
  column: 'left' | 'right';
  row: number;
  headerColorTheme: 'blue' | 'teal' | 'orange' | 'red' | 'purple';
  clinical: ClinicalDetail;
  keyFeatures: string[];
}
