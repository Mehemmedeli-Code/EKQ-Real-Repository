import React, { useState, useEffect, useRef, useCallback } from 'react';
import { EcgCondition } from '../types';
import { generateEcgSamples } from '../utils/ecgGenerator';
import { ecgAudio } from '../utils/audio';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  RotateCcw,
  Zap,
  Activity,
  Heart,
  Maximize2
} from 'lucide-react';

interface LiveMonitorProps {
  conditions: EcgCondition[];
  selectedConditionId: string;
  onSelectCondition: (id: string) => void;
  onOpenDetail: (condition: EcgCondition) => void;
}

export const LiveMonitor: React.FC<LiveMonitorProps> = ({
  conditions,
  selectedConditionId,
  onSelectCondition,
  onOpenDetail,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [sweepSpeed, setSweepSpeed] = useState<number>(1.0); // 1.0x = standard 25mm/s

  const currentCondition = conditions.find((c) => c.id === selectedConditionId) || conditions[0];

  // Pre-sampled points for continuous cyclic rendering
  const samplesRef = useRef<{ t: number; y: number }[]>([]);
  const animationFrameId = useRef<number | null>(null);
  const sweepPosRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(performance.now());
  const lastBeepTimeRef = useRef<number>(0);

  // Load samples whenever condition changes
  useEffect(() => {
    // Generate 60 seconds continuous stream of points
    const rawSamples = generateEcgSamples(currentCondition.id, 60.0, 240);
    samplesRef.current = rawSamples.map((s) => ({ t: s.x, y: s.y }));
    sweepPosRef.current = 0;
  }, [currentCondition.id]);

  // Audio mute toggle
  const toggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    ecgAudio.setMuted(nextMute);
  };

  // Heart beep logic based on condition
  const triggerAudioBeep = useCallback((conditionId: string) => {
    if (isMuted) return;

    if (conditionId === 'asystole') {
      // Periodic flatline reminder
      ecgAudio.playBeep(440, 0.05, 'sawtooth');
    } else if (conditionId === 'ventricular-fibrillation') {
      ecgAudio.playAlarmBeep();
    } else if (conditionId === 'ventricular-tachycardia') {
      ecgAudio.playBeep(1050, 0.05, 'sine');
    } else if (conditionId === 'sinus-bradycardia') {
      ecgAudio.playBeep(680, 0.09, 'sine');
    } else {
      ecgAudio.playBeep(880, 0.06, 'sine');
    }
  }, [isMuted]);

  // Main animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = (time: number) => {
      if (!isPlaying) {
        animationFrameId.current = requestAnimationFrame(render);
        return;
      }

      const dt = (time - lastTimeRef.current) / 1000;
      lastTimeRef.current = time;

      const width = canvas.width;
      const height = canvas.height;
      const baselineY = height * 0.52;
      const amplitude = height * 0.32;

      // Pixels per second (sweep velocity)
      const pxPerSec = 140 * sweepSpeed;
      const prevX = sweepPosRef.current;
      const newX = (prevX + pxPerSec * dt) % width;
      sweepPosRef.current = newX;

      // Erase beam gap ahead of new sweep
      const eraseWidth = 24;
      ctx.fillStyle = 'rgba(6, 15, 10, 0.95)';
      ctx.fillRect(prevX, 0, Math.min(eraseWidth + (newX < prevX ? width : 0), width), height);
      if (newX < prevX) {
        ctx.fillRect(0, 0, eraseWidth, height);
      }

      // Redraw subtle grid in erased area
      ctx.strokeStyle = 'rgba(34, 197, 94, 0.08)';
      ctx.lineWidth = 1;
      const gridStep = 25;
      const startCol = Math.floor(prevX / gridStep) * gridStep;
      const endCol = startCol + eraseWidth + gridStep;
      for (let gx = startCol; gx <= endCol; gx += gridStep) {
        if (gx <= width) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, height);
          ctx.stroke();
        }
      }

      // Sample current ECG value at this time point
      const streamTime = (time / 1000) * sweepSpeed;
      const samples = samplesRef.current;
      if (samples.length > 0) {
        const totalDuration = samples[samples.length - 1].t;
        const currentSampleT = streamTime % totalDuration;
        const sampleIdx = Math.floor((currentSampleT / totalDuration) * samples.length);
        const pt = samples[Math.min(sampleIdx, samples.length - 1)] || { y: 0 };

        const targetY = baselineY - pt.y * amplitude;

        // Draw glowing trace line
        ctx.save();
        ctx.strokeStyle = currentCondition.clinical.isShockable === 'shockable'
          ? '#ef4444' // Red alert for VT/VF
          : '#22c55e'; // Green standard medical monitor
        ctx.shadowColor = currentCondition.clinical.isShockable === 'shockable'
          ? 'rgba(239, 68, 68, 0.75)'
          : 'rgba(34, 197, 94, 0.75)';
        ctx.shadowBlur = 6;
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.beginPath();
        ctx.moveTo(prevX, baselineY - (samples[Math.max(0, sampleIdx - 1)]?.y || 0) * amplitude);
        ctx.lineTo(newX, targetY);
        ctx.stroke();
        ctx.restore();

        // Check for R-peak to trigger heart beep
        if (pt.y > 0.85 && time - lastBeepTimeRef.current > 300) {
          lastBeepTimeRef.current = time;
          triggerAudioBeep(currentCondition.id);
        }
      }

      // Draw leading sweep head cursor
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(newX, baselineY, 2.5, 0, Math.PI * 2);
      ctx.fill();

      animationFrameId.current = requestAnimationFrame(render);
    };

    // Initial canvas setup
    ctx.fillStyle = '#060f0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Initial background grid
    ctx.strokeStyle = 'rgba(34, 197, 94, 0.12)';
    ctx.lineWidth = 1;
    for (let gx = 0; gx <= canvas.width; gx += 25) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, canvas.height);
      ctx.stroke();
    }
    for (let gy = 0; gy <= canvas.height; gy += 25) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(canvas.width, gy);
      ctx.stroke();
    }

    lastTimeRef.current = performance.now();
    animationFrameId.current = requestAnimationFrame(render);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [isPlaying, sweepSpeed, currentCondition, triggerAudioBeep]);

  // Handle canvas resize
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current && canvasRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        canvasRef.current.width = rect.width;
        canvasRef.current.height = Math.max(220, rect.height);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Compute displayed vital signs based on selected condition
  const getVitalSigns = (id: string) => {
    switch (id) {
      case 'normal-sinus-rhythm':
        return { hr: '75', spo2: '99%', bp: '120/80', rr: '16', status: 'STABİL', statusColor: 'text-emerald-400' };
      case 'ventricular-tachycardia':
        return { hr: '175', spo2: '86%', bp: '80/50', rr: '28', status: 'KRİTİK (VT)', statusColor: 'text-red-500 animate-pulse' };
      case 'sinus-bradycardia':
        return { hr: '44', spo2: '98%', bp: '105/65', rr: '12', status: 'BRADİKARDİYA', statusColor: 'text-amber-400' };
      case 'ventricular-fibrillation':
        return { hr: '---', spo2: '---', bp: '0/0', rr: '0', status: 'KARDİAL ARREST (VF)', statusColor: 'text-red-500 font-bold animate-pulse' };
      case 'sinus-tachycardia':
        return { hr: '138', spo2: '97%', bp: '135/85', rr: '22', status: 'TAXİKARDİYA', statusColor: 'text-yellow-400' };
      case 'stemi':
        return { hr: '92', spo2: '94%', bp: '150/95', rr: '20', status: 'MİOKARD İNFARKTI (STEMİ)', statusColor: 'text-rose-400 font-bold' };
      case 'atrial-fibrillation':
        return { hr: '128~', spo2: '96%', bp: '125/82', rr: '18', status: 'AFİB (QEYRİ-MÜNTƏZƏM)', statusColor: 'text-amber-400' };
      case 'nstemi':
        return { hr: '84', spo2: '95%', bp: '140/90', rr: '18', status: 'İŞEMİYA (NSTEMİ)', statusColor: 'text-orange-400' };
      case 'atrial-flutter':
        return { hr: '150', spo2: '96%', bp: '120/75', rr: '18', status: 'FLATTER (2:1)', statusColor: 'text-yellow-400' };
      case 'asystole':
        return { hr: '0', spo2: '0%', bp: '0/0', rr: '0', status: 'ASİSTOLİYA (CPR)', statusColor: 'text-red-600 font-bold animate-pulse' };
      default:
        return { hr: '72', spo2: '98%', bp: '120/80', rr: '16', status: 'NORMAL', statusColor: 'text-emerald-400' };
    }
  };

  const vitals = getVitalSigns(currentCondition.id);

  return (
    <div id="live-monitor-section" className="w-full max-w-6xl mx-auto flex flex-col gap-4">
      {/* Monitor Display Frame */}
      <div className="bg-[#0b1610] rounded-xl border border-emerald-950/80 shadow-2xl overflow-hidden">
        {/* Top telemetry status bar */}
        <div className="bg-[#050c07] px-4 py-2.5 border-b border-emerald-900/40 flex flex-wrap items-center justify-between gap-3 text-xs text-emerald-300/80 font-mono">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 font-bold text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              EKQ LEAD II (DII)
            </span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-300">Filtr: 0.05-40Hz</span>
            <span className="text-slate-500 hidden sm:inline">|</span>
            <span className="text-slate-300 hidden sm:inline">25 mm/s · 10 mm/mV</span>
          </div>

          <div className="flex items-center gap-3">
            <span className={`font-semibold tracking-wider ${vitals.statusColor}`}>
              {vitals.status}
            </span>
          </div>
        </div>

        {/* Canvas & Vitals Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 min-h-[260px]">
          {/* Main Waveform Canvas */}
          <div
            ref={containerRef}
            className="lg:col-span-3 relative h-60 sm:h-72 w-full bg-[#060f0a] overflow-hidden"
          >
            <canvas
              ref={canvasRef}
              className="w-full h-full block"
              width={800}
              height={280}
            />

            {/* Condition title watermark overlay */}
            <div className="absolute top-3 left-4 pointer-events-none">
              <h2 className="text-emerald-400 font-bold text-sm sm:text-base tracking-wide flex items-center gap-2 drop-shadow-md">
                <Activity className="w-4 h-4 text-emerald-400" />
                {currentCondition.title}
              </h2>
              <p className="text-[12px] text-emerald-200/70 max-w-md font-sans">
                {currentCondition.subtitleDoc}
              </p>
            </div>
          </div>

          {/* Right Vitals Dashboard (Hospital Monitor style) */}
          <div className="bg-[#07130c] p-4 border-t lg:border-t-0 lg:border-l border-emerald-900/40 flex flex-col justify-between gap-3 font-mono">
            {/* HR / Ürək döyüntüsü */}
            <div className="bg-[#0b1c12] p-2.5 rounded-lg border border-emerald-800/30">
              <div className="flex items-center justify-between text-[11px] text-emerald-400 font-sans">
                <span className="flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
                  Ürək Döyüntüsü (HR)
                </span>
                <span className="text-[10px] text-slate-400">bpm</span>
              </div>
              <div className="text-3xl sm:text-4xl font-bold text-emerald-300 mt-1">
                {vitals.hr}
              </div>
            </div>

            {/* SpO2 & Blood Pressure */}
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-[#0b1c12] p-2 rounded-lg border border-emerald-800/30">
                <span className="text-[10px] text-cyan-400 block font-sans">SpO2 %</span>
                <span className="text-xl font-bold text-cyan-300">{vitals.spo2}</span>
              </div>
              <div className="bg-[#0b1c12] p-2 rounded-lg border border-emerald-800/30">
                <span className="text-[10px] text-amber-400 block font-sans">NIBP (Təzyiq)</span>
                <span className="text-sm font-bold text-amber-300">{vitals.bp}</span>
              </div>
            </div>

            {/* Action Buttons inside Monitor */}
            <div className="pt-2 border-t border-emerald-900/30 flex flex-col gap-2 font-sans">
              <button
                type="button"
                onClick={() => onOpenDetail(currentCondition)}
                className="w-full py-1.5 px-3 rounded text-xs font-semibold bg-emerald-700/40 hover:bg-emerald-600/50 text-emerald-200 border border-emerald-600/40 flex items-center justify-center gap-1.5 transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                Ritm Təhlili və Protokol
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Control Bar */}
        <div className="bg-[#050c07] px-4 py-3 border-t border-emerald-900/40 flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Playback Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              className={`px-3 py-1.5 rounded text-xs font-medium flex items-center gap-1.5 transition-colors ${
                isPlaying
                  ? 'bg-amber-600/20 text-amber-300 hover:bg-amber-600/30 border border-amber-600/40'
                  : 'bg-emerald-600 text-white hover:bg-emerald-500'
              }`}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isPlaying ? 'Dondur (Freeze)' : 'Davam et'}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              className={`px-3 py-1.5 rounded text-xs font-medium flex items-center gap-1.5 transition-colors ${
                isMuted
                  ? 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-slate-700'
                  : 'bg-emerald-600/30 text-emerald-300 hover:bg-emerald-600/40 border border-emerald-500/40'
              }`}
              title="Ürək döyüntüsü səsini aktiv et"
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>{isMuted ? 'Səssiz' : 'Səs Açıq (Beep)'}</span>
            </button>
          </div>

          {/* Speed selector */}
          <div className="flex items-center gap-2 text-slate-300">
            <span className="text-[11px]">Sürət:</span>
            {[0.5, 1.0, 1.5, 2.0].map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => setSweepSpeed(spd)}
                className={`px-2 py-0.5 rounded text-[11px] font-mono transition-colors ${
                  sweepSpeed === spd
                    ? 'bg-emerald-500 text-black font-bold'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Rhythm Quick Switcher Bar */}
      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2.5">
          Simulyasiya üçün Ritm Seçin:
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
          {conditions.map((c) => {
            const isSelected = c.id === selectedConditionId;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelectCondition(c.id)}
                className={`px-2.5 py-2 rounded-lg text-left text-xs transition-all border ${
                  isSelected
                    ? 'bg-emerald-600 text-white font-semibold border-emerald-700 shadow-sm'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'
                }`}
              >
                <div className="truncate font-medium">{c.title}</div>
                <div className={`text-[10px] truncate ${isSelected ? 'text-emerald-100' : 'text-slate-500'}`}>
                  {c.clinical.rateBpm}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
