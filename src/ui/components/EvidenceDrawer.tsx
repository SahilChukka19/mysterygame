import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, FileText, X } from 'lucide-react';
import { soundManager } from '../../audio/soundManager';
import { useGameStore } from '../../store/useGameStore';

export function EvidenceDrawer() {
  const activeDrawer = useGameStore((s) => s.activeDrawer);
  const toggleDrawer = useGameStore((s) => s.toggleDrawer);
  const closeDrawer = useGameStore((s) => s.closeDrawer);
  const evidence = useGameStore((s) => s.evidence);
  const inventory = useGameStore((s) => s.inventory);

  return (
    <AnimatePresence>
      {activeDrawer && (
        <motion.aside
          initial={{ opacity: 0, x: 36 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 36 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="pointer-events-auto absolute top-20 right-5 bottom-16 z-30 flex w-96 flex-col rounded-sm border border-[#d4a259]/30 bg-[#0b1016]/95 shadow-2xl backdrop-blur-md"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  soundManager.play('ui_click');
                  if (activeDrawer !== 'evidence') toggleDrawer('evidence');
                }}
                className={`flex cursor-pointer items-center gap-1.5 rounded-sm border px-2.5 py-1.5 font-mono-code text-xs font-semibold tracking-wider uppercase transition ${
                  activeDrawer === 'evidence'
                    ? 'border-[#d4a259] bg-[#d4a259]/20 text-[#f5efe6]'
                    : 'border-white/10 bg-[#121923] text-[#8f9aa8] hover:border-[#d4a259]/40'
                }`}
              >
                <FileText className="h-3.5 w-3.5 text-[#d4a259]" />
                <span>Evidence [V] ({evidence.length})</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundManager.play('ui_click');
                  if (activeDrawer !== 'inventory') toggleDrawer('inventory');
                }}
                className={`flex cursor-pointer items-center gap-1.5 rounded-sm border px-2.5 py-1.5 font-mono-code text-xs font-semibold tracking-wider uppercase transition ${
                  activeDrawer === 'inventory'
                    ? 'border-[#7ea8be] bg-[#7ea8be]/20 text-[#f5efe6]'
                    : 'border-white/10 bg-[#121923] text-[#8f9aa8] hover:border-[#7ea8be]/40'
                }`}
              >
                <Briefcase className="h-3.5 w-3.5 text-[#7ea8be]" />
                <span>Gear [G] ({inventory.length})</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                soundManager.play('ui_click');
                closeDrawer();
              }}
              aria-label="Close drawer"
              className="cursor-pointer rounded p-1 text-[#8c97a6] transition hover:bg-white/10 hover:text-[#f4ede2]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-5">
            {activeDrawer === 'evidence' &&
              (evidence.length === 0 ? (
                <div className="rounded-sm border border-dashed border-white/15 bg-[#10161f] p-5 text-center">
                  <p className="font-mono-code text-xs tracking-wider text-[#8e99a8] uppercase">
                    No Evidence Logged Yet
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#717c8b]">
                    Inspect desks, hidden objects, and puzzle terminals inside each
                    chapter to log evidence files.
                  </p>
                </div>
              ) : (
                evidence.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-sm border border-[#d4a259]/25 bg-[#111722] p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-code text-[10px] tracking-[0.18em] text-[#d4a259] uppercase">
                        {item.timestampLabel}
                      </span>
                      <span className="font-mono-code text-[10px] text-[#6e7b8c]">
                        {item.collectedAt}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-[#f4ede2]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#a8b2bf]">
                      {item.summary}
                    </p>
                  </div>
                ))
              ))}

            {activeDrawer === 'inventory' &&
              inventory.map((item) => (
                <div
                  key={item.id}
                  className="rounded-sm border border-white/10 bg-[#111722] p-4"
                >
                  <span className="font-mono-code text-[10px] tracking-[0.18em] text-[#7ea8be] uppercase">
                    {item.tag}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#f4ede2]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#a8b2bf]">
                    {item.description}
                  </p>
                </div>
              ))}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
