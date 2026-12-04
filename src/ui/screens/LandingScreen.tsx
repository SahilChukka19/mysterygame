import { motion } from 'framer-motion';
import { ArrowRight, Radio, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { soundManager } from '../../audio/soundManager';
import { useGameStore } from '../../store/useGameStore';

export function LandingScreen() {
  const playerName = useGameStore((s) => s.playerName);
  const completedMissions = useGameStore((s) => s.completedMissions);
  const revealUnlocked = useGameStore((s) => s.revealUnlocked);
  const setScreen = useGameStore((s) => s.setScreen);
  const enterMap = useGameStore((s) => s.enterMap);
  const openFinalRevealReplay = useGameStore((s) => s.openFinalRevealReplay);
  const resetAllProgress = useGameStore((s) => s.resetAllProgress);
  const isMuted = useGameStore((s) => s.isMuted);
  const toggleMute = useGameStore((s) => s.toggleMute);

  const hasSave = Boolean(playerName);

  const handlePrimary = () => {
    soundManager.play('ui_click');
    soundManager.setAmbientMode('mystery');
    if (hasSave) {
      enterMap();
    } else {
      setScreen('name-entry');
    }
  };

  const handleNewCase = () => {
    soundManager.play('ui_click');
    soundManager.setAmbientMode('mystery');
    resetAllProgress();
    setScreen('name-entry');
  };

  const handleMute = () => {
    const next = !isMuted;
    soundManager.setMuted(next);
    toggleMute();
    if (!next) soundManager.play('ui_click');
  };

  return (
    <div className="relative flex h-screen w-screen flex-col justify-between overflow-hidden bg-[#080b10] text-[#e6dfd3] select-none">
      {/* Topographic atmospheric SVG background */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="titleLamp" cx="48%" cy="42%" r="55%">
            <stop offset="0%" stopColor="#d4a259" stopOpacity="0.16" />
            <stop offset="55%" stopColor="#1b2634" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#080b10" stopOpacity="0" />
          </radialGradient>
          <pattern id="titleGrid" width="72" height="72" patternUnits="userSpaceOnUse">
            <path
              d="M 72 0 L 0 0 0 72"
              fill="none"
              stroke="#243040"
              strokeWidth="0.6"
              strokeOpacity="0.4"
            />
          </pattern>
        </defs>
        <rect width="1440" height="900" fill="url(#titleGrid)" />
        <rect width="1440" height="900" fill="url(#titleLamp)" />
        <g fill="none" stroke="#314154" strokeWidth="1.1" strokeOpacity="0.45">
          <path d="M-40 740 Q 280 680 540 710 T 1060 600 T 1480 480" />
          <path d="M-40 790 Q 310 735 580 760 T 1110 650 T 1480 540" />
          <path d="M740 920 Q 920 710 1160 660 T 1490 420" stroke="#d4a259" strokeOpacity="0.18" />
        </g>
      </svg>

      <div className="noir-vignette pointer-events-none absolute inset-0" />
      <div className="scanline-overlay pointer-events-none absolute inset-0 opacity-40" />

      <header className="relative z-10 flex items-center justify-between border-b border-white/10 px-10 py-5">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#d4a259] shadow-[0_0_10px_#d4a259]" />
          <span className="font-mono-code text-xs tracking-[0.26em] text-[#9aa5b4] uppercase">
            ENCRYPTED PACKET DETECTED // PANVEL NODE
          </span>
        </div>

        <button
          type="button"
          onClick={handleMute}
          className="flex cursor-pointer items-center gap-2 rounded-sm border border-white/10 bg-[#111720]/80 px-3 py-1.5 font-mono-code text-xs text-[#b7c0cc] transition hover:border-[#d4a259]/50"
        >
          {isMuted ? (
            <VolumeX className="h-3.5 w-3.5 text-[#c05656]" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 text-[#d4a259]" />
          )}
          <span>{isMuted ? 'AUDIO MUTED' : 'AUDIO ON'}</span>
        </button>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-5xl px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-sm border border-[#d4a259]/35 bg-[#d4a259]/10 px-3 py-1">
            <Radio className="h-3.5 w-3.5 text-[#d4a259]" />
            <span className="font-mono-code text-[11px] tracking-[0.24em] text-[#d4a259] uppercase">
              PSYCHOLOGICAL MYSTERY · DETECTIVE ADVENTURE
            </span>
          </div>

          <h1 className="font-display text-6xl font-semibold tracking-[0.06em] text-[#f5efe6] sm:text-7xl">
            THE LAST TRANSMISSION
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#a8b2bf]">
            One late night in Panvel, an unknown sender transmits an encrypted
            recording and a rain-stained photograph from Mumbai. Someone left something
            behind—and every clue along the corridor seems arranged specifically for
            you.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handlePrimary}
              className="group flex cursor-pointer items-center gap-3 rounded-sm border border-[#d4a259] bg-[#d4a259]/18 px-7 py-3.5 text-sm font-semibold tracking-[0.18em] text-[#f6efe4] uppercase shadow-[0_0_24px_rgba(212,162,89,0.16)] transition hover:bg-[#d4a259] hover:text-[#0b0f14]"
            >
              <span>
                {hasSave
                  ? `Resume (${playerName} · ${completedMissions.length}/6)`
                  : 'Begin Investigation'}
              </span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            {revealUnlocked && (
              <button
                type="button"
                onClick={() => {
                  soundManager.play('ui_click');
                  openFinalRevealReplay();
                }}
                className="flex cursor-pointer items-center gap-2 rounded-sm border border-[#7cc2a1]/50 bg-[#7cc2a1]/12 px-5 py-3.5 font-mono-code text-xs tracking-[0.16em] text-[#a7dfc4] uppercase transition hover:bg-[#7cc2a1]/25"
              >
                <span>Replay Final Transmission</span>
              </button>
            )}

            {hasSave && (
              <button
                type="button"
                onClick={handleNewCase}
                className="flex cursor-pointer items-center gap-2 rounded-sm border border-white/15 bg-[#121821]/85 px-5 py-3.5 font-mono-code text-xs tracking-[0.16em] text-[#9aa5b4] uppercase transition hover:border-[#c05656]/60 hover:text-[#e6dfd3]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Start Fresh</span>
              </button>
            )}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 border-t border-white/10 pt-6 font-mono-code sm:grid-cols-3">
            <div>
              <div className="text-xs tracking-[0.2em] text-[#8d98a7] uppercase">
                STARTING LOCATION
              </div>
              <div className="mt-1.5 text-sm font-semibold text-[#e6dfd3]">
                PANVEL RESIDENCE
              </div>
            </div>
            <div>
              <div className="text-xs tracking-[0.2em] text-[#8d98a7] uppercase">
                ESTIMATED PLAYTIME
              </div>
              <div className="mt-1.5 text-sm font-semibold text-[#e6dfd3]">
                10–15 MINUTES
              </div>
            </div>
            <div>
              <div className="text-xs tracking-[0.2em] text-[#8d98a7] uppercase">
                HOW TO PLAY
              </div>
              <div className="mt-1.5 text-xs leading-relaxed text-[#e6dfd3] sm:text-sm">
                <span className="font-semibold text-[#ffd866]">WASD / Arrows</span> Move ·{' '}
                <span className="font-semibold text-[#ffd866]">E / Space</span> Inspect bright{' '}
                <span className="font-bold text-[#ffd866]">[+]</span> clues ·{' '}
                <span className="font-semibold text-[#d4a259]">V</span> Evidence ·{' '}
                <span className="font-semibold text-[#7ea8be]">G</span> Gear ·{' '}
                <span className="font-semibold text-[#7ea8be]">M</span> Map
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      <footer className="relative z-10 flex items-center justify-between border-t border-white/10 px-10 py-4 font-mono-code text-[11px] tracking-[0.18em] text-[#6f7987]">
        <span>LOCAL SESSION STORAGE ONLY · NO EXTERNAL TRANSMISSION</span>
        <span>VERSION 1.0</span>
      </footer>
    </div>
  );
}
