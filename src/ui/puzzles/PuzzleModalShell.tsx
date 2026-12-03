import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { X, HelpCircle } from 'lucide-react';
import { soundManager } from '../../audio/soundManager';

interface PuzzleModalShellProps {
  code: string;
  title: string;
  subtitle: string;
  hint?: string | null;
  onClose?: () => void;
  children: ReactNode;
}

export function PuzzleModalShell({
  code,
  title,
  subtitle,
  hint,
  onClose,
  children,
}: PuzzleModalShellProps) {
  return (
    <div className="pointer-events-auto fixed inset-0 z-40 flex items-center justify-center bg-black/75 p-6 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.2 }}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-[#d4a259]/40 bg-[#0b1016] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
      >
        <div className="flex items-start justify-between border-b border-white/10 px-6 py-4">
          <div>
            <div className="font-mono-code text-xs tracking-[0.22em] text-[#ffd866] uppercase">
              {code}
            </div>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#f5efe6] sm:text-3xl">
              {title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed font-medium text-[#d4dde8] sm:text-[15px]">
              {subtitle}
            </p>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={() => {
                soundManager.play('ui_click');
                onClose();
              }}
              className="cursor-pointer rounded p-1.5 text-[#8c97a6] transition hover:bg-white/10 hover:text-[#f5efe6]"
              aria-label="Close puzzle"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="p-6">
          {children}

          {hint && (
            <div className="mt-5 flex items-start gap-2.5 rounded-sm border border-[#d4a259]/40 bg-[#d4a259]/12 px-4 py-3 text-sm text-[#f5e3bf]">
              <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ffd866]" />
              <div>
                <span className="font-mono-code text-xs font-bold tracking-wider text-[#ffd866] uppercase">
                  OPERATOR HINT:{' '}
                </span>
                <span>{hint}</span>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
