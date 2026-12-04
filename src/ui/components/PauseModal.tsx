import { motion } from 'framer-motion';
import { Map, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { soundManager } from '../../audio/soundManager';
import { useGameStore } from '../../store/useGameStore';

export function PauseModal() {
  const playerName = useGameStore((s) => s.playerName) || 'Investigator';
  const setPaused = useGameStore((s) => s.setPaused);
  const returnToMap = useGameStore((s) => s.returnToMap);
  const resetAllProgress = useGameStore((s) => s.resetAllProgress);
  const isMuted = useGameStore((s) => s.isMuted);
  const toggleMute = useGameStore((s) => s.toggleMute);

  return (
    <div className="pointer-events-auto fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md rounded-sm border border-[#d4a259]/40 bg-[#0b1016] p-7 shadow-2xl"
      >
        <div className="font-mono-code text-[10px] tracking-[0.26em] text-[#d4a259] uppercase">
          SESSION PAUSED // {playerName}
        </div>
        <h2 className="mt-1 font-display text-3xl font-semibold text-[#f5efe6]">
          Investigation Log
        </h2>

        <div className="mt-5 space-y-2.5 rounded-sm border border-[#d4a259]/25 bg-[#10161f] p-4 font-mono-code text-xs text-[#cfd7e3] sm:text-sm">
          <div className="flex items-center justify-between gap-3">
            <span className="font-semibold text-[#ffd866]">W A S D / Arrows</span>
            <span>Move around scene</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-semibold text-[#ffd866]">SPACE / E</span>
            <span>Inspect bright [+] clues &amp; terminals</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-semibold text-[#ffd866]">V</span>
            <span>Open Evidence Log</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-semibold text-[#ffd866]">G / I</span>
            <span>Open Gear &amp; Inventory</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-semibold text-[#ffd866]">M</span>
            <span>Open Corridor Map</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-semibold text-[#ffd866]">ESC</span>
            <span>Pause / Resume game</span>
          </div>
        </div>

        <div className="mt-6 space-y-2.5">
          <button
            type="button"
            onClick={() => {
              soundManager.play('ui_click');
              setPaused(false);
            }}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#d4a259] bg-[#d4a259]/20 py-3 font-mono-code text-xs font-semibold tracking-widest text-[#f5efe6] uppercase hover:bg-[#d4a259] hover:text-[#0b0f14]"
          >
            <Play className="h-3.5 w-3.5" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundManager.play('ui_click');
              returnToMap();
            }}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm border border-white/15 bg-[#121923] py-2.5 font-mono-code text-xs tracking-wider text-[#cfd6df] uppercase hover:border-[#d4a259]/60"
          >
            <Map className="h-3.5 w-3.5 text-[#d4a259]" />
            <span>World Map [M]</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const next = !isMuted;
              soundManager.setMuted(next);
              toggleMute();
              if (!next) soundManager.play('ui_click');
            }}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm border border-white/15 bg-[#121923] py-2.5 font-mono-code text-xs tracking-wider text-[#cfd6df] uppercase hover:border-[#d4a259]/60"
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5 text-[#c05656]" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#d4a259]" />
            )}
            <span>{isMuted ? 'Unmute Audio' : 'Mute Audio'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundManager.play('ui_click');
              resetAllProgress();
            }}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#9e3b3b]/40 bg-[#9e3b3b]/10 py-2.5 font-mono-code text-xs tracking-wider text-[#d98c8c] uppercase hover:bg-[#9e3b3b]/25"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Investigation</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
