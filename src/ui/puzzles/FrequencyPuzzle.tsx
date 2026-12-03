import { useMemo, useState } from 'react';
import { Radio } from 'lucide-react';
import { soundManager } from '../../audio/soundManager';
import { useGameStore } from '../../store/useGameStore';
import { PuzzleModalShell } from './PuzzleModalShell';

const TARGET = { khz: 42, mhz: 78, phase: 60 };
const TOLERANCE = 4;

export function FrequencyPuzzle() {
  const solvedPuzzles = useGameStore((s) => s.solvedPuzzles);
  const markPuzzleSolved = useGameStore((s) => s.markPuzzleSolved);
  const closePuzzle = useGameStore((s) => s.closePuzzle);

  const alreadySolved = solvedPuzzles.includes('ch3-frequency');

  const [khz, setKhz] = useState(alreadySolved ? TARGET.khz : 20);
  const [mhz, setMhz] = useState(alreadySolved ? TARGET.mhz : 50);
  const [phase, setPhase] = useState(alreadySolved ? TARGET.phase : 25);
  const [attempts, setAttempts] = useState(0);
  const [solved, setSolved] = useState(alreadySolved);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const buildWavePath = (amp: number, freq: number, shift: number) => {
    const pts: string[] = [];
    for (let x = 0; x <= 320; x += 4) {
      const y =
        45 +
        Math.sin((x / 320) * Math.PI * (2 + freq / 25) + (shift / 100) * Math.PI * 2) *
          (12 + amp / 5);
      pts.push(`${x === 0 ? 'M' : 'L'} ${x} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const targetPath = useMemo(
    () => buildWavePath(TARGET.khz, TARGET.mhz, TARGET.phase),
    [],
  );
  const playerPath = useMemo(
    () => buildWavePath(khz, mhz, phase),
    [khz, mhz, phase],
  );

  const handleLock = () => {
    const ok =
      Math.abs(khz - TARGET.khz) <= TOLERANCE &&
      Math.abs(mhz - TARGET.mhz) <= TOLERANCE &&
      Math.abs(phase - TARGET.phase) <= TOLERANCE;

    if (ok) {
      soundManager.play('success');
      setSolved(true);
      setErrorMsg(null);
      markPuzzleSolved('ch3-frequency');
    } else {
      soundManager.play('radio_static');
      setAttempts((a) => a + 1);
      setErrorMsg('Carrier wave out of sync. Align the amber wave over the teal target.');
    }
  };

  const hint =
    attempts >= 2
      ? `Operator calibration lock: Carrier ≈ ${TARGET.khz} kHz, Sub-band ≈ ${TARGET.mhz} MHz, Phase ≈ ${TARGET.phase}°. `
      : attempts >= 1
        ? 'Watch the live oscilloscope—match amplitude (Carrier), density (Sub-band), and horizontal offset (Phase).'
        : null;

  return (
    <PuzzleModalShell
      code="CHAPTER 03 // FREQUENCY MATCHING"
      title="Corrupted Transmission Tuner"
      subtitle="Move the three sliders below until the amber wave aligns over the teal target wave, then click Lock Signal."
      hint={hint}
      onClose={closePuzzle}
    >
      <div className="space-y-5">
        <div className="rounded-sm border border-white/10 bg-[#070b0f] p-4">
          <svg viewBox="0 0 320 90" className="h-28 w-full">
            <line x1="0" y1="45" x2="320" y2="45" stroke="#1f2d3a" strokeDasharray="4 4" />
            <path
              d={targetPath}
              fill="none"
              stroke="#5aa397"
              strokeWidth="2.5"
              strokeOpacity="0.55"
            />
            <path d={playerPath} fill="none" stroke="#d4a259" strokeWidth="2" />
          </svg>
          <div className="mt-1 flex justify-between font-mono-code text-xs text-[#9aa5b4]">
            <span className="font-semibold text-[#5aa397]">TARGET WAVE</span>
            <span className="font-semibold text-[#ffd866]">YOUR TUNER</span>
          </div>
        </div>

        <div className="space-y-3">
          {[
            { label: 'Carrier (kHz)', val: khz, set: setKhz },
            { label: 'Sub-band (MHz)', val: mhz, set: setMhz },
            { label: 'Phase (°)', val: phase, set: setPhase },
          ].map((band) => (
            <div key={band.label} className="rounded-sm border border-white/10 bg-[#10161f] px-4 py-3">
              <div className="flex justify-between font-mono-code text-sm text-[#dce3ec]">
                <span>{band.label}</span>
                <span className="font-semibold text-[#ffd866]">{band.val}</span>
              </div>
              <input
                type="range"
                min={10}
                max={95}
                disabled={solved}
                value={band.val}
                onChange={(e) => {
                  soundManager.play('cipher_tick');
                  band.set(Number(e.target.value));
                }}
                className="mt-2 w-full accent-[#d4a259]"
              />
            </div>
          ))}
        </div>

        {errorMsg && (
          <p className="font-mono-code text-xs text-[#d97777]">{errorMsg}</p>
        )}

        {solved ? (
          <div className="space-y-3 rounded-sm border border-[#4e8c6f]/45 bg-[#4e8c6f]/12 p-4">
            <div className="font-mono-code text-xs font-semibold text-[#7cc2a1]">
              CARRIER RESTORED
            </div>
            <p className="text-xs leading-relaxed text-[#dce3eb]">
              Static clears: “Keep moving east past the beacons. Now trigger the roadside
              relay array and locate the buried repeater.”
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  soundManager.play('ui_click');
                  closePuzzle();
                }}
                className="cursor-pointer rounded-sm border border-[#d4a259] bg-[#d4a259]/20 px-4 py-2 font-mono-code text-xs text-[#f5efe6] uppercase hover:bg-[#d4a259] hover:text-[#0b0f14]"
              >
                Return to Road
              </button>
            </div>
          </div>
        ) : (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleLock}
              className="flex cursor-pointer items-center gap-2 rounded-sm border border-[#d4a259] bg-[#d4a259]/20 px-5 py-2.5 font-mono-code text-xs font-semibold tracking-[0.18em] text-[#f5efe6] uppercase hover:bg-[#d4a259] hover:text-[#0b0f14]"
            >
              <Radio className="h-4 w-4" />
              <span>Lock Signal</span>
            </button>
          </div>
        )}
      </div>
    </PuzzleModalShell>
  );
}
