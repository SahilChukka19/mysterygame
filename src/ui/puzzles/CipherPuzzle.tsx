import { useMemo, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { soundManager } from '../../audio/soundManager';
import { useGameStore } from '../../store/useGameStore';
import { PuzzleModalShell } from './PuzzleModalShell';

const ENCODED_TEXT = 'SDQYHO VWDWLRQ';
const TARGET_DECODED = 'PANVEL STATION';
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function shiftText(input: string, shiftBack: number): string {
  return input
    .split('')
    .map((ch) => {
      const idx = ALPHABET.indexOf(ch);
      if (idx === -1) return ch;
      return ALPHABET[(idx - shiftBack + 26) % 26];
    })
    .join('');
}

export function CipherPuzzle() {
  const playerName = useGameStore((s) => s.playerName) || 'Investigator';
  const solvedPuzzles = useGameStore((s) => s.solvedPuzzles);
  const completedMissions = useGameStore((s) => s.completedMissions);
  const markPuzzleSolved = useGameStore((s) => s.markPuzzleSolved);
  const launchMission = useGameStore((s) => s.launchMission);
  const closePuzzle = useGameStore((s) => s.closePuzzle);

  const alreadySolved = solvedPuzzles.includes('ch1-cipher');
  const ch1Complete = completedMissions.includes('ch1');

  const [shift, setShift] = useState(alreadySolved ? 3 : 0);
  const [answerInput, setAnswerInput] = useState(alreadySolved ? TARGET_DECODED : '');
  const [attempts, setAttempts] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [unlockedTwist, setUnlockedTwist] = useState(alreadySolved);

  const preview = useMemo(() => shiftText(ENCODED_TEXT, shift), [shift]);

  const hint =
    attempts >= 3
      ? 'Set the reverse-shift slider to 3 so D → A, then submit "PANVEL STATION".'
      : attempts >= 1
        ? 'A Caesar shift of 3 moves each letter 3 steps backward (e.g., S → P, D → A).'
        : null;

  const handleShiftChange = (val: number) => {
    soundManager.play('cipher_tick');
    setShift(val);
    setAnswerInput(shiftText(ENCODED_TEXT, val));
    setErrorMsg(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (answerInput.trim().toUpperCase() === TARGET_DECODED) {
      soundManager.play('success');
      markPuzzleSolved('ch1-cipher');
      setUnlockedTwist(true);
      setErrorMsg(null);
    } else {
      soundManager.play('error');
      setAttempts((a) => a + 1);
      setErrorMsg('Cipher mismatch. Adjust the shift or check your spelling.');
    }
  };

  return (
    <PuzzleModalShell
      code="CHAPTER 01 // SUBSTITUTION CIPHER"
      title="Field Notebook — Caesar Shift"
      subtitle="Drag the Caesar Decoder Wheel slider until the green preview forms real English words, then click Verify Cipher."
      hint={hint}
      onClose={closePuzzle}
    >
      {unlockedTwist ? (
        <div className="space-y-4">
          <div className="rounded-sm border border-[#4e8c6f]/50 bg-[#4e8c6f]/12 p-4">
            <div className="font-mono-code text-[11px] tracking-[0.2em] text-[#7cc2a1] uppercase">
              CIPHER DECODED · SHIFT = 3
            </div>
            <div className="mt-1 font-mono-code text-xl font-semibold tracking-widest text-[#f5efe6]">
              PANVEL STATION
            </div>
          </div>

          <div className="rounded-sm border border-[#d4a259]/35 bg-[#111722] p-4">
            <div className="font-mono-code text-[10px] tracking-[0.2em] text-[#d4a259] uppercase">
              AUDIO TAPE #01 RECOVERED
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#ece5d9]">
              Syncing the decoded destination with the alley cassette reveals a hidden
              voice clip:
            </p>
            <p className="mt-2 rounded bg-[#090c10] px-3.5 py-2.5 font-mono-code text-xs text-[#ecd6b0]">
              “...ensure <span className="font-bold text-[#d4a259]">{playerName}</span>{' '}
              reaches Panvel Station next. They must follow the sequence alone...”
            </p>
          </div>

          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                soundManager.play('ui_click');
                closePuzzle();
              }}
              className="cursor-pointer rounded-sm border border-white/15 bg-[#121923] px-4 py-2 font-mono-code text-xs tracking-wider text-[#c7cfd9] uppercase hover:border-[#d4a259]/50"
            >
              {ch1Complete ? 'Stay in Alley' : 'Collect Remaining Clues'}
            </button>

            {ch1Complete && (
              <button
                type="button"
                onClick={() => {
                  soundManager.play('interact');
                  closePuzzle();
                  launchMission('ch2');
                }}
                className="cursor-pointer rounded-sm border border-[#d4a259] bg-[#d4a259]/20 px-5 py-2 font-mono-code text-xs font-semibold tracking-wider text-[#f5efe6] uppercase hover:bg-[#d4a259] hover:text-[#0b0f14]"
              >
                Proceed to Chapter 02: Panvel Junction →
              </button>
            )}
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="rounded-sm border border-white/10 bg-[#10161f] p-4">
            <div className="font-mono-code text-[10px] tracking-[0.2em] text-[#8d98a7] uppercase">
              ENCRYPTED NOTEBOOK LINE
            </div>
            <div className="mt-2 font-mono-code text-2xl tracking-[0.25em] text-[#d4a259]">
              {ENCODED_TEXT}
            </div>
          </div>

          <div className="rounded-sm border border-white/10 bg-[#10161f] p-4">
            <div className="flex items-center justify-between">
              <label className="font-mono-code text-sm font-semibold tracking-wider text-[#dce3ec] uppercase">
                Caesar Decoder Wheel (Shift Back: {shift})
              </label>
              <button
                type="button"
                onClick={() => handleShiftChange(0)}
                className="flex cursor-pointer items-center gap-1 font-mono-code text-[11px] text-[#8d98a7] hover:text-[#d4a259]"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            </div>
            <input
              type="range"
              min={0}
              max={10}
              value={shift}
              onChange={(e) => handleShiftChange(Number(e.target.value))}
              className="mt-3 w-full accent-[#d4a259]"
            />
            <div className="mt-2 font-mono-code text-base tracking-[0.2em] text-[#ece5d9]">
              PREVIEW: <span className="font-semibold text-[#7cc2a1]">{preview}</span>
            </div>
          </div>

          <div>
            <label className="block font-mono-code text-xs font-semibold tracking-[0.18em] text-[#cbd4e0] uppercase">
              Decoded Destination
            </label>
            <input
              type="text"
              value={answerInput}
              onChange={(e) => setAnswerInput(e.target.value)}
              placeholder="Enter decoded text..."
              className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#090c10] px-4 py-2.5 font-mono-code text-sm tracking-wider text-[#f5efe6] uppercase focus:border-[#d4a259] focus:outline-none"
            />
            {errorMsg && (
              <p className="mt-2 font-mono-code text-xs text-[#d97777]">{errorMsg}</p>
            )}
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="submit"
              className="flex cursor-pointer items-center gap-2 rounded-sm border border-[#d4a259] bg-[#d4a259]/20 px-5 py-2.5 font-mono-code text-xs font-semibold tracking-[0.18em] text-[#f5efe6] uppercase hover:bg-[#d4a259] hover:text-[#0b0f14]"
            >
              <Check className="h-4 w-4" />
              <span>Verify Cipher</span>
            </button>
          </div>
        </form>
      )}
    </PuzzleModalShell>
  );
}
