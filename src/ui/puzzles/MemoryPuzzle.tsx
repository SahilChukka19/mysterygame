import { useEffect, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { soundManager } from '../../audio/soundManager';
import { useGameStore } from '../../store/useGameStore';
import { PuzzleModalShell } from './PuzzleModalShell';

const SYMBOLS = [
  { id: 'diamond', glyph: '◈', label: 'Node' },
  { id: 'triangle', glyph: '△', label: 'Delta' },
  { id: 'ring', glyph: '◎', label: 'Pulse' },
  { id: 'hex', glyph: '⬡', label: 'Relay' },
  { id: 'cross', glyph: '⌖', label: 'Target' },
] as const;

const TARGET_SEQUENCE = ['diamond', 'hex', 'triangle', 'cross', 'ring'] as const;

export function MemoryPuzzle() {
  const solvedPuzzles = useGameStore((s) => s.solvedPuzzles);
  const markPuzzleSolved = useGameStore((s) => s.markPuzzleSolved);
  const closePuzzle = useGameStore((s) => s.closePuzzle);

  const alreadySolved = solvedPuzzles.includes('ch2-memory');

  const [isPlayingSeq, setIsPlayingSeq] = useState(false);
  const [litSymbol, setLitSymbol] = useState<string | null>(null);
  const [userSeq, setUserSeq] = useState<string[]>([]);
  const [failures, setFailures] = useState(0);
  const [solved, setSolved] = useState(alreadySolved);
  const [feedback, setFeedback] = useState<string | null>(null);

  const playSequence = () => {
    if (isPlayingSeq) return;
    setIsPlayingSeq(true);
    setUserSeq([]);
    setFeedback('Watch the 5-symbol relay sequence...');

    const stepMs = failures >= 2 ? 780 : 560;
    TARGET_SEQUENCE.forEach((symId, idx) => {
      window.setTimeout(() => {
        setLitSymbol(symId);
        soundManager.play('cipher_tick');
      }, idx * stepMs + 200);

      window.setTimeout(() => {
        setLitSymbol(null);
        if (idx === TARGET_SEQUENCE.length - 1) {
          setIsPlayingSeq(false);
          setFeedback('Now reproduce the 5-symbol sequence.');
        }
      }, idx * stepMs + stepMs - 110);
    });
  };

  useEffect(() => {
    if (!alreadySolved) {
      playSequence();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSymbolClick = (symId: string) => {
    if (isPlayingSeq || solved) return;
    soundManager.play('ui_click');

    const next = [...userSeq, symId];
    const currentStep = next.length - 1;

    if (TARGET_SEQUENCE[currentStep] !== symId) {
      soundManager.play('error');
      setFailures((f) => f + 1);
      setUserSeq([]);
      setFeedback('Wrong symbol in sequence. Press Replay Sequence to watch again.');
      return;
    }

    setUserSeq(next);
    if (next.length === TARGET_SEQUENCE.length) {
      soundManager.play('success');
      setSolved(true);
      markPuzzleSolved('ch2-memory');
      setFeedback('Relay locker unsealed! Platform evidence verified.');
    }
  };

  const hint =
    failures >= 2
      ? 'Sequence starts with: ◈ (Node) → ⬡ (Relay) → △ (Delta)...'
      : null;

  return (
    <PuzzleModalShell
      code="CHAPTER 02 // MEMORY CHALLENGE"
      title="Station Relay Locker — 5-Symbol Lock"
      subtitle="Watch the 5 symbols light up in order, then click them back in the same sequence."
      hint={hint}
      onClose={closePuzzle}
    >
      <div className="space-y-5">
        <div className="flex items-center justify-between rounded-sm border border-white/10 bg-[#10161f] px-4 py-3">
          <div className="flex items-center gap-2 font-mono-code text-xs text-[#b7c0cc]">
            <span>PROGRESS:</span>
            <div className="flex gap-1.5">
              {TARGET_SEQUENCE.map((_, idx) => (
                <span
                  key={idx}
                  className={`flex h-7 w-7 items-center justify-center rounded-xs border text-sm ${
                    solved || idx < userSeq.length
                      ? 'border-[#d4a259] bg-[#d4a259]/20 text-[#f5efe6]'
                      : 'border-white/15 bg-[#090c10] text-[#556273]'
                  }`}
                >
                  {solved
                    ? SYMBOLS.find((s) => s.id === TARGET_SEQUENCE[idx])?.glyph
                    : idx < userSeq.length
                      ? SYMBOLS.find((s) => s.id === userSeq[idx])?.glyph
                      : '·'}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            disabled={isPlayingSeq}
            onClick={playSequence}
            className="flex cursor-pointer items-center gap-1.5 rounded-sm border border-white/15 bg-[#161e2a] px-3 py-1.5 font-mono-code text-xs text-[#d4a259] transition hover:border-[#d4a259] disabled:opacity-45"
          >
            {failures > 0 ? (
              <RotateCcw className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5" />
            )}
            <span>Replay Sequence</span>
          </button>
        </div>

        <div className="grid grid-cols-5 gap-3">
          {SYMBOLS.map((sym) => {
            const isLit = litSymbol === sym.id;
            return (
              <button
                key={sym.id}
                type="button"
                disabled={isPlayingSeq || solved}
                onClick={() => handleSymbolClick(sym.id)}
                className={`flex cursor-pointer flex-col items-center justify-center rounded-sm border py-5 transition ${
                  isLit
                    ? 'scale-105 border-[#d4a259] bg-[#d4a259]/30 text-[#fff5e4] shadow-[0_0_24px_rgba(212,162,89,0.45)]'
                    : 'border-white/15 bg-[#10161f] text-[#cfd6df] hover:border-[#d4a259]/60 hover:bg-[#17202c]'
                } disabled:cursor-default`}
              >
                <span className="text-3xl">{sym.glyph}</span>
                <span className="mt-2 font-mono-code text-[10px] tracking-widest text-[#7f8b9a] uppercase">
                  {sym.label}
                </span>
              </button>
            );
          })}
        </div>

        {feedback && (
          <p className="font-mono-code text-sm font-medium text-[#ffd866]">{feedback}</p>
        )}

        {solved && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                soundManager.play('ui_click');
                closePuzzle();
              }}
              className="cursor-pointer rounded-sm border border-[#d4a259] bg-[#d4a259]/20 px-5 py-2 font-mono-code text-xs font-semibold tracking-wider text-[#f5efe6] uppercase hover:bg-[#d4a259] hover:text-[#0b0f14]"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </PuzzleModalShell>
  );
}
