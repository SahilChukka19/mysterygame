import { useState } from 'react';
import { ArrowDown, ArrowUp, Check } from 'lucide-react';
import { soundManager } from '../../audio/soundManager';
import { useGameStore } from '../../store/useGameStore';
import { PuzzleModalShell } from './PuzzleModalShell';

interface TimelineEntry {
  id: string;
  order: number;
  label: string;
  tag: string;
}

const INITIAL_ENTRIES: TimelineEntry[] = [
  {
    id: 'ch1',
    order: 3,
    tag: 'MUMBAI ALLEY',
    label: 'Audio Tape #01 recovered containing your name',
  },
  {
    id: 'prologue',
    order: 2,
    tag: 'PANVEL HOME',
    label: 'Encrypted Packet #00 received on your apartment desk',
  },
  {
    id: 'ch3',
    order: 4,
    tag: 'OUTSKIRTS KM 14',
    label: 'Roadside beacons synced and buried repeater found',
  },
  {
    id: 'ch2',
    order: 1,
    tag: 'PANVEL STATION',
    label: 'Anomalous Station Master Manifest logged (22:14)',
  },
];

export function ChronologyPuzzle() {
  const solvedPuzzles = useGameStore((s) => s.solvedPuzzles);
  const markPuzzleSolved = useGameStore((s) => s.markPuzzleSolved);
  const closePuzzle = useGameStore((s) => s.closePuzzle);

  const alreadySolved = solvedPuzzles.includes('ch4-chronology');

  const [items, setItems] = useState<TimelineEntry[]>(
    alreadySolved
      ? [...INITIAL_ENTRIES].sort((a, b) => a.order - b.order)
      : INITIAL_ENTRIES,
  );
  const [attempts, setAttempts] = useState(0);
  const [solved, setSolved] = useState(alreadySolved);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const move = (index: number, delta: -1 | 1) => {
    if (solved) return;
    const target = index + delta;
    if (target < 0 || target >= items.length) return;
    soundManager.play('ui_click');
    const copy = [...items];
    const [picked] = copy.splice(index, 1);
    copy.splice(target, 0, picked);
    setItems(copy);
    setErrorMsg(null);
  };

  const verify = () => {
    const ok = items.every((item, idx) => item.order === idx + 1);
    if (ok) {
      soundManager.play('success');
      setSolved(true);
      setErrorMsg(null);
      markPuzzleSolved('ch4-chronology');
    } else {
      soundManager.play('error');
      setAttempts((a) => a + 1);
      setErrorMsg('Chronological sequence incorrect. Check timestamps carefully.');
    }
  };

  const hint =
    attempts >= 2
      ? 'Exact order: 1) Panvel Station (22:14) → 2) Panvel Home (23:40) → 3) Mumbai Alley (00:12) → 4) Outskirts KM 14 (01:05).'
      : attempts >= 1
        ? 'Remember the Chapter 2 twist: the Panvel Station manifest (22:14) occurred BEFORE your first transmission (23:40)!'
        : null;

  return (
    <PuzzleModalShell
      code="CHAPTER 04 // CHRONOLOGY LOGIC PUZZLE"
      title="Evidence Timeline Verification"
      subtitle="Use the up/down arrows to arrange events from earliest at the top (1) to latest at the bottom (4), then click Confirm Chronology."
      hint={hint}
      onClose={closePuzzle}
    >
      <div className="space-y-3">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-3 rounded-sm border border-white/10 bg-[#10161f] px-4 py-3"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-xs bg-[#d4a259]/15 font-mono-code text-xs font-semibold text-[#d4a259]">
                {idx + 1}
              </span>
              <div>
                <div className="font-mono-code text-[10px] tracking-[0.18em] text-[#7ea8be] uppercase">
                  {item.tag}
                </div>
                <div className="text-sm text-[#ece5d9]">{item.label}</div>
              </div>
            </div>

            {!solved && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => move(idx, -1)}
                  className="cursor-pointer rounded border border-white/10 p-1.5 text-[#b7c0cc] hover:border-[#d4a259] disabled:opacity-30"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === items.length - 1}
                  onClick={() => move(idx, 1)}
                  className="cursor-pointer rounded border border-white/10 p-1.5 text-[#b7c0cc] hover:border-[#d4a259] disabled:opacity-30"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        ))}

        {errorMsg && (
          <p className="font-mono-code text-xs text-[#d97777]">{errorMsg}</p>
        )}

        {solved ? (
          <div className="flex items-center justify-between rounded-sm border border-[#4e8c6f]/45 bg-[#4e8c6f]/12 p-4">
            <span className="font-mono-code text-sm text-[#7cc2a1]">
              TIMELINE LOGGED — Now disable the 3-node Security Override at the east
              console!
            </span>
            <button
              type="button"
              onClick={() => {
                soundManager.play('ui_click');
                closePuzzle();
              }}
              className="cursor-pointer rounded-sm border border-[#d4a259] bg-[#d4a259]/20 px-4 py-2 font-mono-code text-xs text-[#f5efe6] uppercase hover:bg-[#d4a259] hover:text-[#0b0f14]"
            >
              Close
            </button>
          </div>
        ) : (
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={verify}
              className="flex cursor-pointer items-center gap-2 rounded-sm border border-[#d4a259] bg-[#d4a259]/20 px-5 py-2.5 font-mono-code text-xs font-semibold tracking-[0.18em] text-[#f5efe6] uppercase hover:bg-[#d4a259] hover:text-[#0b0f14]"
            >
              <Check className="h-4 w-4" />
              <span>Confirm Chronology</span>
            </button>
          </div>
        )}
      </div>
    </PuzzleModalShell>
  );
}
