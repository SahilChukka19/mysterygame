import { useState } from 'react';
import { KeyRound, ShieldCheck } from 'lucide-react';
import { soundManager } from '../../audio/soundManager';
import { useGameStore } from '../../store/useGameStore';

export function FinalDecryptionPuzzle() {
  const playerName = useGameStore((s) => s.playerName) || 'Investigator';
  const evidence = useGameStore((s) => s.evidence);
  const completedMissions = useGameStore((s) => s.completedMissions);
  const markPuzzleSolved = useGameStore((s) => s.markPuzzleSolved);
  const returnToMap = useGameStore((s) => s.returnToMap);

  const missingPrereqs =
    !completedMissions.includes('prologue') ||
    !completedMissions.includes('ch1') ||
    !completedMissions.includes('ch2') ||
    !completedMissions.includes('ch3') ||
    !completedMissions.includes('ch4') ||
    evidence.length < 5;

  const [cipherShift, setCipherShift] = useState('3');
  const [anomalyTime, setAnomalyTime] = useState('23:40');
  const [directionKey, setDirectionKey] = useState('WEST');
  const [attempts, setAttempts] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleDecrypt = (e: React.FormEvent) => {
    e.preventDefault();
    if (missingPrereqs) {
      soundManager.play('error');
      setErrorMsg(
        'Cannot decrypt yet—complete all previous chapters and collect all evidence first.',
      );
      return;
    }
    if (
      cipherShift === '3' &&
      anomalyTime === '22:14' &&
      directionKey === 'EAST'
    ) {
      soundManager.play('cipher_tick');
      markPuzzleSolved('ch5-decryption');
    } else {
      soundManager.play('error');
      setAttempts((a) => a + 1);
      setErrorMsg('Decryption parameters rejected. Cross-check your collected evidence.');
    }
  };

  return (
    <div className="h-screen w-screen overflow-x-hidden overflow-y-auto bg-[#070a0f] text-[#e6dfd3]">
      <div className="flex min-h-full w-full items-center justify-center p-6 sm:p-8">
        <div className="w-full max-w-4xl rounded-sm border border-[#9e3b3b]/45 bg-[#0b1016] p-8 shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
        <div className="flex items-start justify-between border-b border-white/10 pb-5">
          <div>
            <div className="font-mono-code text-[11px] tracking-[0.26em] text-[#d4a259] uppercase">
              CHAPTER 05 // SIGNAL ZERO · FINAL DECRYPTION
            </div>
            <h1 className="mt-2 font-display text-4xl font-semibold text-[#f5efe6]">
              The Last Transmission
            </h1>
            <p className="mt-2 text-base leading-relaxed text-[#d4dde8]">
              Use the clues in your Collected Casefile on the left (gathered by{' '}
              <span className="font-semibold text-[#ffd866]">{playerName}</span> across
              Chapters 1–4) to choose the 3 matching decryption keys below.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              soundManager.play('ui_click');
              returnToMap();
            }}
            className="cursor-pointer rounded-sm border border-white/15 bg-[#121923] px-3.5 py-2 font-mono-code text-xs text-[#b7c0cc] hover:border-[#d4a259]"
          >
            BACK TO MAP
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-5">
          {/* Collected Evidence Summary */}
          <div className="space-y-2.5 md:col-span-2">
            <div className="font-mono-code text-[10px] tracking-[0.2em] text-[#8d98a7] uppercase">
              COLLECTED CASEFILE ({evidence.length})
            </div>
            <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
              {evidence.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-sm border border-white/10 bg-[#10161f] p-3"
                >
                  <div className="font-mono-code text-[10px] text-[#d4a259]">
                    {ev.timestampLabel}
                  </div>
                  <div className="mt-0.5 text-xs font-semibold text-[#f2ebe0]">
                    {ev.title}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#b8c1cd]">
                    {ev.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 3-Key Decryption Console */}
          <form onSubmit={handleDecrypt} className="space-y-4 md:col-span-3">
            <div className="rounded-sm border border-white/10 bg-[#10161f] p-4">
              <label className="block font-mono-code text-xs font-semibold tracking-[0.16em] text-[#dce3ec] uppercase sm:text-sm">
                1. Mumbai Notebook Caesar Shift Value (Ch. 1)
              </label>
              <select
                value={cipherShift}
                onChange={(e) => {
                  soundManager.play('cipher_tick');
                  setCipherShift(e.target.value);
                }}
                className="mt-2 w-full rounded-sm border border-white/15 bg-[#090c10] px-3 py-2 font-mono-code text-sm text-[#f5efe6]"
              >
                <option value="1">SHIFT +1</option>
                <option value="3">SHIFT +3</option>
                <option value="7">SHIFT +7</option>
              </select>
            </div>

            <div className="rounded-sm border border-white/10 bg-[#10161f] p-4">
              <label className="block font-mono-code text-xs font-semibold tracking-[0.16em] text-[#dce3ec] uppercase sm:text-sm">
                2. Anomalous Pre-Transmission Manifest Time (Ch. 2)
              </label>
              <select
                value={anomalyTime}
                onChange={(e) => {
                  soundManager.play('cipher_tick');
                  setAnomalyTime(e.target.value);
                }}
                className="mt-2 w-full rounded-sm border border-white/15 bg-[#090c10] px-3 py-2 font-mono-code text-sm text-[#f5efe6]"
              >
                <option value="23:40">23:40 HRS</option>
                <option value="22:14">22:14 HRS</option>
                <option value="00:12">00:12 HRS</option>
              </select>
            </div>

            <div className="rounded-sm border border-white/10 bg-[#10161f] p-4">
              <label className="block font-mono-code text-xs font-semibold tracking-[0.16em] text-[#dce3ec] uppercase sm:text-sm">
                3. Beacon Trajectory Bearing (Ch. 3 & 4)
              </label>
              <select
                value={directionKey}
                onChange={(e) => {
                  soundManager.play('cipher_tick');
                  setDirectionKey(e.target.value);
                }}
                className="mt-2 w-full rounded-sm border border-white/15 bg-[#090c10] px-3 py-2 font-mono-code text-sm text-[#f5efe6]"
              >
                <option value="WEST">WESTWARD (COAST)</option>
                <option value="NORTH">NORTHWARD</option>
                <option value="EAST">EASTWARD (VALLEY)</option>
              </select>
            </div>

            {errorMsg && (
              <p className="font-mono-code text-xs text-[#d97777]">{errorMsg}</p>
            )}

            {attempts >= 2 && (
              <div className="rounded-sm border border-[#d4a259]/40 bg-[#d4a259]/12 px-4 py-3 font-mono-code text-sm text-[#f5e3bf]">
                OPERATOR HINT: Shift = 3 · Anomaly Time = 22:14 HRS · Bearing = EASTWARD.
              </div>
            )}

            <button
              type="submit"
              className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-sm border border-[#d4a259] bg-[#d4a259]/20 py-3.5 font-mono-code text-xs font-semibold tracking-[0.22em] text-[#f5efe6] uppercase transition hover:bg-[#d4a259] hover:text-[#0b0f14]"
            >
              <KeyRound className="h-4 w-4" />
              <span>Decrypt Final Transmission</span>
              <ShieldCheck className="h-4 w-4" />
            </button>
          </form>
        </div>
        </div>
      </div>
    </div>
  );
}
