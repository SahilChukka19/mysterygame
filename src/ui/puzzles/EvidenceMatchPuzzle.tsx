import { useState } from 'react';
import { Check } from 'lucide-react';
import { soundManager } from '../../audio/soundManager';
import { useGameStore } from '../../store/useGameStore';
import { PuzzleModalShell } from './PuzzleModalShell';

const EVENTS = [
  { id: 'ticket', label: 'Platform ticket dropped by hooded figure near Bench 2' },
  { id: 'manifest', label: 'Station Master Manifest logged eastbound parcel' },
  { id: 'cctv', label: 'CCTV captured parcel locked inside Locker B' },
] as const;

const CORRECT_MAP: Record<string, string> = {
  '22:08': 'ticket',
  '22:14': 'manifest',
  '22:20': 'cctv',
};

export function EvidenceMatchPuzzle() {
  const solvedPuzzles = useGameStore((s) => s.solvedPuzzles);
  const markPuzzleSolved = useGameStore((s) => s.markPuzzleSolved);
  const closePuzzle = useGameStore((s) => s.closePuzzle);

  const alreadySolved = solvedPuzzles.includes('ch2-matching');

  const [choices, setChoices] = useState<Record<string, string>>(
    alreadySolved
      ? CORRECT_MAP
      : { '22:08': 'manifest', '22:14': 'cctv', '22:20': 'ticket' },
  );
  const [attempts, setAttempts] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [solved, setSolved] = useState(alreadySolved);

  const hint =
    attempts >= 2
      ? '22:08 matches the Platform Ticket; 22:14 is the Station Master Manifest (before your 23:40 transmission!).'
      : attempts >= 1
        ? 'Check the clues you picked up on the platform: Ticket (22:08), Logbook (22:14), CCTV (22:20).'
        : null;

  const handleVerify = () => {
    const isMatch = Object.keys(CORRECT_MAP).every(
      (ts) => choices[ts] === CORRECT_MAP[ts],
    );
    if (isMatch) {
      soundManager.play('success');
      setSolved(true);
      setErrorMsg(null);
      markPuzzleSolved('ch2-matching');
    } else {
      soundManager.play('error');
      setAttempts((a) => a + 1);
      setErrorMsg('Timestamps and witness records do not align yet.');
    }
  };

  return (
    <PuzzleModalShell
      code="CHAPTER 02 // EVIDENCE MATCHING"
      title="Station Anomaly — Timestamp Reconstruction"
      subtitle="Use the clues found around Panvel Station to match each timestamp to the event that happened then."
      hint={hint}
      onClose={closePuzzle}
    >
      <div className="space-y-4">
        {(['22:08', '22:14', '22:20'] as const).map((ts) => (
          <div
            key={ts}
            className="flex flex-col gap-2 rounded-sm border border-white/10 bg-[#10161f] p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="font-mono-code text-base font-semibold text-[#d4a259]">
              {ts} HRS
            </div>
            <select
              disabled={solved}
              value={choices[ts]}
              onChange={(e) => {
                soundManager.play('ui_click');
                setChoices((prev) => ({ ...prev, [ts]: e.target.value }));
              }}
              className="rounded-sm border border-white/15 bg-[#090c10] px-3 py-2 text-sm text-[#ece5d9] focus:border-[#d4a259] focus:outline-none"
            >
              {EVENTS.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.label}
                </option>
              ))}
            </select>
          </div>
        ))}

        {errorMsg && (
          <p className="font-mono-code text-xs text-[#d97777]">{errorMsg}</p>
        )}

        {solved ? (
          <div className="space-y-3 rounded-sm border border-[#4e8c6f]/45 bg-[#4e8c6f]/12 p-4">
            <div className="font-mono-code text-xs font-semibold tracking-wider text-[#7cc2a1] uppercase">
              ANOMALY CONFIRMED
            </div>
            <p className="text-xs leading-relaxed text-[#dce3eb]">
              The station manifest was filed at <strong>22:14</strong>—over an hour
              before you received the first transmission at 23:40. Whoever arranged this
              expected you to arrive tonight.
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
                Close Board
              </button>
            </div>
          </div>
        ) : (
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={handleVerify}
              className="flex cursor-pointer items-center gap-2 rounded-sm border border-[#d4a259] bg-[#d4a259]/20 px-5 py-2.5 font-mono-code text-xs font-semibold tracking-[0.18em] text-[#f5efe6] uppercase hover:bg-[#d4a259] hover:text-[#0b0f14]"
            >
              <Check className="h-4 w-4" />
              <span>Reconstruct Timeline</span>
            </button>
          </div>
        )}
      </div>
    </PuzzleModalShell>
  );
}
