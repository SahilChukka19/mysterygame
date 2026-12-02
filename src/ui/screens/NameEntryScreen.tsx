import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Shield } from 'lucide-react';
import { soundManager } from '../../audio/soundManager';
import { useGameStore } from '../../store/useGameStore';

export function NameEntryScreen() {
  const setPlayerNameAndStart = useGameStore((s) => s.setPlayerNameAndStart);
  const returnToLanding = useGameStore((s) => s.returnToLanding);

  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      soundManager.play('error');
      setError('Enter at least 2 characters to initialize your local casefile.');
      return;
    }
    soundManager.play('clue');
    soundManager.setAmbientMode('mystery');
    setPlayerNameAndStart(trimmed);
  };

  return (
    <div className="relative flex h-screen w-screen items-center justify-center overflow-hidden bg-[#080b10] p-6 text-[#e6dfd3]">
      <div className="noir-vignette pointer-events-none absolute inset-0" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-lg rounded-sm border border-[#d4a259]/35 bg-[#0b1016]/95 p-8 shadow-[0_25px_80px_rgba(0,0,0,0.85)]"
      >
        <button
          type="button"
          onClick={() => {
            soundManager.play('ui_click');
            returnToLanding();
          }}
          className="mb-6 flex cursor-pointer items-center gap-2 font-mono-code text-xs text-[#8f9aa8] hover:text-[#d4a259]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>BACK TO TITLE</span>
        </button>

        <div className="font-mono-code text-[10px] tracking-[0.26em] text-[#d4a259] uppercase">
          PROLOGUE INITIALIZATION // PANVEL TERMINAL
        </div>
        <h1 className="mt-2 font-display text-4xl font-semibold text-[#f5efe6]">
          Identify Recipient
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#9aa5b4]">
          An encrypted transmission is waiting on your terminal. Enter your name to
          decrypt the header and begin the investigation.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="investigator-name"
              className="block font-mono-code text-[11px] tracking-[0.2em] text-[#b7c0cc] uppercase"
            >
              Your Name
            </label>
            <input
              id="investigator-name"
              type="text"
              autoFocus
              maxLength={28}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError(null);
              }}
              placeholder="e.g. Aarav"
              className="mt-2 w-full rounded-sm border border-white/15 bg-[#090c10] px-4 py-3 font-mono-code text-base text-[#f5efe6] placeholder-[#4e5b6c] focus:border-[#d4a259] focus:outline-none"
            />
            {error && (
              <p className="mt-2 font-mono-code text-xs text-[#d97777]">{error}</p>
            )}
          </div>

          <div className="flex items-start gap-2.5 rounded-sm border border-white/10 bg-[#10161f] px-3.5 py-3 text-xs text-[#8e99a8]">
            <Shield className="mt-0.5 h-4 w-4 shrink-0 text-[#7ea8be]" />
            <span>
              Your name is stored locally in your browser session only and is never sent
              to any external server.
            </span>
          </div>

          <button
            type="submit"
            className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-sm border border-[#d4a259] bg-[#d4a259]/20 py-3.5 font-mono-code text-xs font-semibold tracking-[0.2em] text-[#f5efe6] uppercase transition hover:bg-[#d4a259] hover:text-[#0b0f14]"
          >
            <span>Open Terminal in Panvel</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </motion.div>
    </div>
  );
}
