import { useState } from 'react';
import { Volume2, Camera, ArrowRight } from 'lucide-react';
import { soundManager } from '../../audio/soundManager';
import { useGameStore } from '../../store/useGameStore';
import { PuzzleModalShell } from './PuzzleModalShell';

export function PrologueTransmissionModal() {
  const playerName = useGameStore((s) => s.playerName) || 'Investigator';
  const markPuzzleSolved = useGameStore((s) => s.markPuzzleSolved);
  const closePuzzle = useGameStore((s) => s.closePuzzle);
  const launchMission = useGameStore((s) => s.launchMission);
  const enterMap = useGameStore((s) => s.enterMap);

  const [audioPlayed, setAudioPlayed] = useState(false);

  const handlePlayRecording = () => {
    soundManager.play('radio_static');
    setTimeout(() => soundManager.play('clue'), 220);
    setAudioPlayed(true);
  };

  const handleProceedToCh1 = () => {
    soundManager.play('success');
    markPuzzleSolved('prologue-transmission');
    closePuzzle();
    launchMission('ch1');
  };

  const handleOpenMap = () => {
    soundManager.play('success');
    markPuzzleSolved('prologue-transmission');
    closePuzzle();
    enterMap();
  };

  return (
    <PuzzleModalShell
      code="INCOMING PACKET // 23:40 HRS"
      title="Encrypted Transmission #00"
      subtitle={`Addressed locally to: ${playerName} · Sender: UNKNOWN`}
      onClose={closePuzzle}
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Audio Recording Attachment */}
        <div className="rounded-sm border border-white/10 bg-[#10161f] p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono-code text-[10px] tracking-[0.2em] text-[#8ea0b5] uppercase">
              AUDIO ATTACHMENT
            </span>
            <span className="font-mono-code text-[10px] text-[#d4a259]">00:09</span>
          </div>

          {/* Stylized static waveform */}
          <div className="my-4 flex h-12 items-center gap-1 rounded bg-[#090d12] px-3">
            {[28, 62, 40, 82, 54, 92, 34, 68, 76, 42, 86, 50, 30, 66, 45, 24].map(
              (h, idx) => (
                <div
                  key={idx}
                  style={{ height: `${h}%` }}
                  className={`flex-1 rounded-xs transition-all ${
                    audioPlayed ? 'bg-[#d4a259]' : 'bg-[#364457]'
                  }`}
                />
              ),
            )}
          </div>

          <button
            type="button"
            onClick={handlePlayRecording}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#d4a259]/50 bg-[#d4a259]/12 py-2 font-mono-code text-xs tracking-wider text-[#f4ede2] transition hover:bg-[#d4a259] hover:text-[#0b0f14]"
          >
            <Volume2 className="h-3.5 w-3.5" />
            <span>{audioPlayed ? 'REPLAY RECORDING' : 'PLAY RECORDING'}</span>
          </button>

          <p className="mt-3 text-xs leading-relaxed text-[#b9c3d0] italic">
            “{playerName}, something was left behind in Mumbai. Recover it before
            anyone else finds the coordinates. Look for the wet alley near Ballard.”
          </p>
        </div>

        {/* Surveillance Photograph Attachment */}
        <div className="rounded-sm border border-white/10 bg-[#10161f] p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono-code text-[10px] tracking-[0.2em] text-[#8ea0b5] uppercase">
              PHOTOGRAPH ATTACHMENT
            </span>
            <Camera className="h-3.5 w-3.5 text-[#7ea8be]" />
          </div>

          {/* Stylized rainy Mumbai alley surveillance illustration */}
          <svg
            viewBox="0 0 260 130"
            className="my-3 w-full rounded border border-white/10 bg-[#080b10]"
          >
            <rect width="260" height="130" fill="#090e14" />
            <rect x="0" y="0" width="65" height="130" fill="#111822" />
            <rect x="195" y="0" width="65" height="130" fill="#111822" />
            <circle cx="130" cy="34" r="32" fill="#d4a259" fillOpacity="0.16" />
            <circle cx="130" cy="24" r="4" fill="#e6c48a" />
            <rect x="122" y="72" width="16" height="28" rx="3" fill="#07090d" />
            <circle cx="130" cy="64" r="6" fill="#07090d" />
            <line x1="20" y1="10" x2="10" y2="55" stroke="#5b7a99" strokeOpacity="0.4" />
            <line x1="90" y1="15" x2="80" y2="65" stroke="#5b7a99" strokeOpacity="0.35" />
            <line x1="175" y1="8" x2="165" y2="60" stroke="#5b7a99" strokeOpacity="0.4" />
            <text
              x="12"
              y="120"
              fill="#d4a259"
              fontSize="8"
              fontFamily="monospace"
            >
              CAM_MUMBAI_04 // 23:18
            </text>
          </svg>

          <p className="text-xs leading-relaxed text-[#9ba6b4]">
            A damp harbour backstreet under a single amber streetlamp. A shadowy figure
            stands near the wall—watching the lens.
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
        <button
          type="button"
          onClick={handleOpenMap}
          className="cursor-pointer rounded-sm border border-white/15 bg-[#121923] px-4 py-2.5 font-mono-code text-xs tracking-wider text-[#b7c0cc] uppercase transition hover:border-[#d4a259]/50"
        >
          View Corridor Map
        </button>

        <button
          type="button"
          onClick={handleProceedToCh1}
          className="flex cursor-pointer items-center gap-2 rounded-sm border border-[#d4a259] bg-[#d4a259]/20 px-5 py-2.5 font-mono-code text-xs font-semibold tracking-[0.18em] text-[#f5efe6] uppercase transition hover:bg-[#d4a259] hover:text-[#0b0f14]"
        >
          <span>Proceed to Chapter 01: Mumbai</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </PuzzleModalShell>
  );
}
