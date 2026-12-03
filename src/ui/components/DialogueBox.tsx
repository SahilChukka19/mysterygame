import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { soundManager } from '../../audio/soundManager';
import { useGameStore } from '../../store/useGameStore';

export function DialogueBox() {
  const activeDialogue = useGameStore((s) => s.activeDialogue);
  const advanceDialogue = useGameStore((s) => s.advanceDialogue);

  useEffect(() => {
    if (!activeDialogue) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === 'Space' || event.code === 'Enter' || event.code === 'KeyE') {
        event.preventDefault();
        soundManager.play('ui_click');
        advanceDialogue();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDialogue, advanceDialogue]);

  if (!activeDialogue) return null;

  const line = activeDialogue.lines[activeDialogue.currentIndex];
  const isLastLine = activeDialogue.currentIndex === activeDialogue.lines.length - 1;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 14 }}
        transition={{ duration: 0.18 }}
        className="pointer-events-auto absolute inset-x-0 bottom-6 z-30 mx-auto w-full max-w-3xl px-6"
      >
        <div
          onClick={() => {
            soundManager.play('ui_click');
            advanceDialogue();
          }}
          className="cursor-pointer rounded-sm border border-[#d4a259]/45 bg-[#0b1016]/95 p-6 shadow-[0_18px_50px_rgba(0,0,0,0.8)] backdrop-blur-md"
        >
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-3">
              <span className="rounded-xs bg-[#d4a259]/15 px-2.5 py-0.5 font-mono-code text-[11px] font-semibold tracking-[0.2em] text-[#d4a259] uppercase">
                {line.speaker}
              </span>
              <span className="font-mono-code text-[11px] tracking-wider text-[#7e8a99] uppercase">
                {activeDialogue.title}
              </span>
            </div>

            <span className="font-mono-code text-[11px] text-[#7e8a99]">
              {activeDialogue.currentIndex + 1} / {activeDialogue.lines.length}
            </span>
          </div>

          <p className="min-h-[3.5rem] text-base leading-relaxed text-[#f5efe6] sm:text-lg">
            {line.text}
          </p>

          <div className="mt-4 flex items-center justify-end gap-1.5 font-mono-code text-xs font-semibold tracking-[0.18em] text-[#ffd866] uppercase sm:text-sm">
            <span>{isLastLine ? 'Continue [Space / E]' : 'Next [Space / E]'}</span>
            <ChevronRight className="h-4 w-4" />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
