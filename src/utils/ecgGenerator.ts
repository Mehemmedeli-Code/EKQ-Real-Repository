/**
 * High-precision mathematical ECG waveform generator
 * calibrated to standard clinical ECG grid proportions (25mm/s, 10mm/mV)
 * matching the authentic medical reference chart in the user images.
 */

export interface WaveformPoint {
  x: number;
  y: number; // 0 is baseline, positive is UP, negative is DOWN
}

/**
 * Generate discrete points for a given condition across a specified duration.
 * @param conditionId The ECG rhythm ID
 * @param totalDurationSec Total duration of the strip in seconds
 * @param sampleRate Number of points per second (default 260)
 */
export function generateEcgSamples(
  conditionId: string,
  totalDurationSec: number = 3.6,
  sampleRate: number = 260
): WaveformPoint[] {
  const totalSamples = Math.floor(totalDurationSec * sampleRate);
  const points: WaveformPoint[] = [];

  // Consistent pseudo-random generator
  let seed = 1234567;
  const pseudoRandom = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  // Pre-calculated AFIB beat timestamps for irregular R-R intervals (matching image)
  const afibBeats: number[] = [0.24, 0.78, 1.48, 1.98, 2.76, 3.32];

  for (let i = 0; i < totalSamples; i++) {
    const t = (i / (totalSamples - 1)) * totalDurationSec;
    let y = 0;

    switch (conditionId) {
      case 'normal-sinus-rhythm': {
        // Normal Sinus: exactly 4 beats evenly spaced in 3.6s (period = 0.90s)
        const period = 0.90;
        const phase = (t + 0.12) % period;
        y = sampleNormalSinusBeat(phase);
        break;
      }

      case 'ventricular-tachycardia': {
        // 2. VENTRICULAR TACHYCARDIA (VTACH) - Exact reproduction of image_2026-08-21_215925941.png:
        // Starts with short flat baseline, followed by 10 continuous periodic cycles.
        // Each cycle has:
        // - Pointy triangular/gable-roof APEX pointing UP (y ≈ +1.12) with shoulders on sides
        // - Deep, sharp, needle-like V-TROUGH pointing straight DOWN (y ≈ -1.22)
        const startDelay = 0.08;
        if (t < startDelay) {
          y = 0.0;
        } else {
          const vtTime = t - startDelay;
          const cycleDuration = 0.352; // exactly 10 cycles across ~3.52s
          const phase = (vtTime % cycleDuration) / cycleDuration;

          if (phase < 0.5) {
            // Rising from bottom V-trough (phase 0.0) to top gable apex (phase 0.5)
            const p = phase / 0.5; // 0 to 1
            if (p < 0.65) {
              // Steep upward ascent from -1.22 to shoulder at +0.68
              const subP = p / 0.65;
              y = -1.22 + 1.90 * Math.pow(subP, 0.88);
            } else {
              // Gable roof slope to pointy apex at +1.12
              const subP = (p - 0.65) / 0.35;
              y = 0.68 + 0.44 * Math.pow(subP, 0.95);
            }
          } else {
            // Falling from top gable apex (phase 0.5) to bottom V-trough (phase 1.0)
            const p = (phase - 0.5) / 0.5; // 0 to 1
            if (p < 0.35) {
              // Gable roof descent from +1.12 to shoulder at +0.68
              const subP = p / 0.35;
              y = 1.12 - 0.44 * Math.pow(subP, 0.95);
            } else {
              // Steep downward descent to needle V-trough at -1.22
              const subP = (p - 0.35) / 0.65;
              y = 0.68 - 1.90 * Math.pow(subP, 0.88);
            }
          }
        }
        break;
      }

      case 'sinus-bradycardia': {
        // Sinus Bradycardia: ~40-42 BPM -> period = 1.42s (exactly 2.5 beats with long flat gaps)
        const period = 1.42;
        const phase = (t + 0.22) % period;
        y = sampleBradyBeat(phase);
        break;
      }

      case 'ventricular-fibrillation': {
        // VFIB: Chaotic, completely irregular oscillations of varying amplitude and frequency (no QRS)
        const f1 = Math.sin(t * 19.5) * 0.48;
        const f2 = Math.sin(t * 13.2 + 1.2) * 0.36;
        const f3 = Math.sin(t * 29.5 + 2.5) * 0.25;
        const f4 = Math.sin(t * 7.4 + 0.6) * 0.28;
        const f5 = Math.sin(t * 41.0 + 1.0) * 0.16;
        const noise = (pseudoRandom() - 0.5) * 0.08;
        y = (f1 + f2 + f3 + f4 + f5 + noise) * 0.88;
        break;
      }

      case 'sinus-tachycardia': {
        // Sinus Tachycardia: ~150 BPM -> period = 0.36s (exactly 10 fast beats across 3.6s)
        const period = 0.36;
        const phase = (t + 0.05) % period;
        y = sampleTachyBeat(phase);
        break;
      }

      case 'stemi': {
        // STEMI: ST elevation (tombstone appearance with ST arch above baseline)
        // 5 beats across 3.6s (period = 0.72s)
        const period = 0.72;
        const phase = (t + 0.10) % period;
        y = sampleStemiBeat(phase);
        break;
      }

      case 'atrial-fibrillation': {
        // AFIB: Irregular R-R intervals + fine jagged fibrillatory baseline waves
        const fWave =
          Math.sin(t * 48.0) * 0.065 +
          Math.sin(t * 31.0 + 1.2) * 0.05 +
          Math.sin(t * 67.0 + 0.4) * 0.035 +
          (pseudoRandom() - 0.5) * 0.035;

        let qrsVal = 0;
        for (const beatTime of afibBeats) {
          const dt = t - beatTime;
          if (dt >= -0.04 && dt <= 0.28) {
            if (dt < 0) {
              qrsVal = 0;
            } else if (dt < 0.02) {
              qrsVal = -0.12 * Math.sin((dt / 0.02) * Math.PI);
            } else if (dt < 0.06) {
              qrsVal = 1.25 * Math.sin(((dt - 0.02) / 0.04) * Math.PI);
            } else if (dt < 0.10) {
              qrsVal = -0.36 * Math.sin(((dt - 0.06) / 0.04) * Math.PI);
            } else if (dt < 0.26) {
              const tPh = (dt - 0.10) / 0.16;
              qrsVal = 0.16 * Math.sin(tPh * Math.PI);
            }
            break;
          }
        }
        y = fWave + qrsVal;
        break;
      }

      case 'nstemi': {
        // 8. NON-ST ELEVATION MI (NSTEMI) - Exact reproduction of image_2026-08-21_215850487.png:
        // Divided into 3 clinical leads across the strip:
        // [1] aVL (0.0s to 1.18s): 3 sinus-like beats with small QRS & rounded T waves
        // [2] V2  (1.20s to 2.38s): 3 beats with small r, DEEP downward S-spike, & tall rounded upward T-wave dome!
        // [3] V5  (2.40s to 3.60s): 3 beats with ULTRA-TALL R-spikes shooting to the top + marked ST horizontal depression!

        if (t < 1.18) {
          // --- LEAD aVL (0.0s to 1.18s) ---
          const lt = t;
          // Beat 1: ~0.16s, Beat 2: ~0.50s, Beat 3: ~0.84s
          const beatPeriod = 0.34;
          const beatPhase = (lt + 0.06) % beatPeriod;

          if (beatPhase >= 0.04 && beatPhase <= 0.11) {
            // Small rounded P wave
            y = 0.15 * Math.sin(((beatPhase - 0.04) / 0.07) * Math.PI);
          } else if (beatPhase > 0.11 && beatPhase < 0.13) {
            y = 0.0;
          } else if (beatPhase >= 0.13 && beatPhase < 0.145) {
            // Small Q dip
            y = -0.08 * Math.sin(((beatPhase - 0.13) / 0.015) * Math.PI);
          } else if (beatPhase >= 0.145 && beatPhase <= 0.175) {
            // Medium R spike
            y = 0.72 * Math.sin(((beatPhase - 0.145) / 0.03) * Math.PI);
          } else if (beatPhase > 0.175 && beatPhase <= 0.195) {
            // Small S dip
            y = -0.18 * Math.sin(((beatPhase - 0.175) / 0.02) * Math.PI);
          } else if (beatPhase > 0.195 && beatPhase <= 0.30) {
            // Upright rounded T wave
            const tFrac = (beatPhase - 0.195) / 0.105;
            y = 0.32 * Math.sin(tFrac * Math.PI);
          } else {
            y = 0.0;
          }
        } else if (t >= 1.18 && t < 1.20) {
          // Vertical divider transition tick into V2
          y = -0.55 * Math.sin(((t - 1.18) / 0.02) * Math.PI);
        } else if (t >= 1.20 && t < 2.38) {
          // --- LEAD V2 (1.20s to 2.38s) ---
          const lt = t - 1.20;
          // Beat 1: ~0.18s, Beat 2: ~0.56s, Beat 3: ~0.94s
          const beatPeriod = 0.38;
          const beatPhase = (lt + 0.04) % beatPeriod;

          if (beatPhase >= 0.02 && beatPhase <= 0.07) {
            // Small initial r wave
            y = 0.22 * Math.sin(((beatPhase - 0.02) / 0.05) * Math.PI);
          } else if (beatPhase > 0.07 && beatPhase <= 0.15) {
            // DEEP S WAVE plunging straight down to the bottom
            const sFrac = (beatPhase - 0.07) / 0.08;
            y = -1.35 * Math.sin(sFrac * Math.PI);
          } else if (beatPhase > 0.15 && beatPhase <= 0.32) {
            // TALL PROMINENT UPRIGHT T-WAVE DOME (elevated peak at +0.78)
            const tFrac = (beatPhase - 0.15) / 0.17;
            y = 0.78 * Math.sin(tFrac * Math.PI);
          } else {
            y = 0.0;
          }
        } else if (t >= 2.38 && t < 2.40) {
          // Vertical divider transition tick into V5
          y = -0.55 * Math.sin(((t - 2.38) / 0.02) * Math.PI);
        } else {
          // --- LEAD V5 (2.40s to 3.60s) ---
          const lt = t - 2.40;
          // Beat 1: ~0.20s, Beat 2: ~0.58s, Beat 3: ~0.96s
          const beatPeriod = 0.38;
          const beatPhase = (lt + 0.04) % beatPeriod;

          if (beatPhase >= 0.02 && beatPhase < 0.04) {
            // Small Q dip
            y = -0.10 * Math.sin(((beatPhase - 0.02) / 0.02) * Math.PI);
          } else if (beatPhase >= 0.04 && beatPhase <= 0.085) {
            // ULTRA-TALL R SPIKE shooting to top edge (+1.48)
            const rFrac = (beatPhase - 0.04) / 0.045;
            y = 1.48 * Math.sin(rFrac * Math.PI);
          } else if (beatPhase > 0.085 && beatPhase <= 0.115) {
            // S downstroke into ST depression
            const sFrac = (beatPhase - 0.085) / 0.03;
            y = -0.22 * Math.sin(sFrac * Math.PI);
          } else if (beatPhase > 0.115 && beatPhase <= 0.28) {
            // Horizontal ST segment depression below baseline
            y = -0.18 + 0.08 * Math.sin(((beatPhase - 0.115) / 0.165) * Math.PI);
          } else {
            y = 0.0;
          }
        }
        break;
      }

      case 'atrial-flutter': {
        // Atrial Flutter: Continuous classic sawtooth (mişardişi) waves at ~300/min (period = 0.18s)
        const flutterPeriod = 0.18;
        const flutterPhase = (t % flutterPeriod) / flutterPeriod;

        // Sawtooth shape: steep cliff descent, gradual upward ramp
        let flutterY = 0;
        if (flutterPhase < 0.22) {
          flutterY = 0.24 - 0.62 * (flutterPhase / 0.22);
        } else {
          flutterY = -0.38 + 0.62 * ((flutterPhase - 0.22) / 0.78);
        }

        // QRS spikes penetrate upwards through flutter waves every 4 flutter cycles (0.72s)
        const qrsPeriod = 0.72;
        const qrsT = (t + 0.04) % qrsPeriod;
        let qrsVal = 0;
        if (qrsT >= 0.10 && qrsT <= 0.22) {
          const dt = qrsT - 0.10;
          if (dt < 0.02) {
            qrsVal = -0.15 * Math.sin((dt / 0.02) * Math.PI);
          } else if (dt < 0.06) {
            qrsVal = 1.28 * Math.sin(((dt - 0.02) / 0.04) * Math.PI);
          } else if (dt < 0.10) {
            qrsVal = -0.38 * Math.sin(((dt - 0.06) / 0.04) * Math.PI);
          }
        }

        y = flutterY + qrsVal;
        break;
      }

      case 'asystole': {
        // Asystole: Perfect flat isoelectric line
        y = 0.0;
        break;
      }

      default: {
        const period = 0.90;
        const phase = (t + 0.12) % period;
        y = sampleNormalSinusBeat(phase);
      }
    }

    points.push({ x: t, y });
  }

  return points;
}

/**
 * Normal Sinus Beat P-Q-R-S-T
 */
function sampleNormalSinusBeat(t: number): number {
  if (t >= 0.10 && t <= 0.20) {
    const pFrac = (t - 0.10) / 0.10;
    return 0.18 * Math.sin(pFrac * Math.PI);
  }
  if (t > 0.20 && t < 0.26) return 0;
  if (t >= 0.26 && t < 0.28) {
    return -0.14 * Math.sin(((t - 0.26) / 0.02) * Math.PI);
  }
  if (t >= 0.28 && t <= 0.32) {
    return 1.25 * Math.sin(((t - 0.28) / 0.04) * Math.PI);
  }
  if (t > 0.32 && t <= 0.36) {
    return -0.34 * Math.sin(((t - 0.32) / 0.04) * Math.PI);
  }
  if (t > 0.36 && t < 0.44) return 0;
  if (t >= 0.44 && t <= 0.62) {
    const tFrac = (t - 0.44) / 0.18;
    return 0.32 * Math.pow(tFrac, 0.85) * (1 - tFrac) * 3.8;
  }
  return 0;
}

/**
 * Bradycardia Beat (with spacious baseline pause)
 */
function sampleBradyBeat(t: number): number {
  if (t >= 0.10 && t <= 0.20) {
    return 0.18 * Math.sin(((t - 0.10) / 0.10) * Math.PI);
  }
  if (t > 0.20 && t < 0.26) return 0;
  if (t >= 0.26 && t < 0.28) {
    return -0.14 * Math.sin(((t - 0.26) / 0.02) * Math.PI);
  }
  if (t >= 0.28 && t <= 0.32) {
    return 1.25 * Math.sin(((t - 0.28) / 0.04) * Math.PI);
  }
  if (t > 0.32 && t <= 0.36) {
    return -0.34 * Math.sin(((t - 0.32) / 0.04) * Math.PI);
  }
  if (t > 0.36 && t < 0.44) return 0;
  if (t >= 0.44 && t <= 0.62) {
    const tFrac = (t - 0.44) / 0.18;
    return 0.32 * Math.pow(tFrac, 0.85) * (1 - tFrac) * 3.8;
  }
  return 0;
}

/**
 * Tachycardia Beat (rapid conduction, compact intervals)
 */
function sampleTachyBeat(t: number): number {
  if (t >= 0.02 && t <= 0.10) {
    return 0.16 * Math.sin(((t - 0.02) / 0.08) * Math.PI);
  }
  if (t > 0.10 && t < 0.13) return 0;
  if (t >= 0.13 && t < 0.15) {
    return -0.12 * Math.sin(((t - 0.13) / 0.02) * Math.PI);
  }
  if (t >= 0.15 && t <= 0.19) {
    return 1.22 * Math.sin(((t - 0.15) / 0.04) * Math.PI);
  }
  if (t > 0.19 && t <= 0.22) {
    return -0.28 * Math.sin(((t - 0.19) / 0.03) * Math.PI);
  }
  if (t > 0.22 && t <= 0.34) {
    return 0.26 * Math.sin(((t - 0.22) / 0.12) * Math.PI);
  }
  return 0;
}

/**
 * STEMI Beat (marked ST elevation, tombstone wave)
 */
function sampleStemiBeat(t: number): number {
  if (t >= 0.06 && t <= 0.14) {
    return 0.15 * Math.sin(((t - 0.06) / 0.08) * Math.PI);
  }
  if (t > 0.14 && t < 0.19) return 0;
  if (t >= 0.19 && t < 0.21) {
    return -0.12 * Math.sin(((t - 0.19) / 0.02) * Math.PI);
  }
  if (t >= 0.21 && t <= 0.25) {
    return 1.28 * Math.sin(((t - 0.21) / 0.04) * Math.PI);
  }
  if (t > 0.25 && t <= 0.54) {
    const stFrac = (t - 0.25) / 0.29;
    return 0.48 + 0.36 * Math.sin(stFrac * Math.PI);
  }
  if (t > 0.54 && t <= 0.62) {
    const retFrac = (t - 0.54) / 0.08;
    return 0.48 * (1 - retFrac);
  }
  return 0;
}

/**
 * Converts waveform points into an SVG path string `M x y L x y ...`
 */
export function pointsToSvgPath(
  points: WaveformPoint[],
  width: number,
  height: number,
  scaleY: number = 0.70
): string {
  if (points.length === 0) return '';

  const minX = points[0].x;
  const maxX = points[points.length - 1].x;
  const rangeX = maxX - minX || 1;
  const centerY = height / 2;
  const amp = centerY * scaleY;

  return points.reduce((path, pt, idx) => {
    const x = ((pt.x - minX) / rangeX) * width;
    const y = centerY - pt.y * amp;
    return idx === 0 ? `M ${x.toFixed(1)} ${y.toFixed(1)}` : `${path} L ${x.toFixed(1)} ${y.toFixed(1)}`;
  }, '');
}
