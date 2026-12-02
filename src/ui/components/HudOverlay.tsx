import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  FileText,
  Map,
  Pause,
  RotateCcw,
  Timer,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { soundManager } from '../../audio/soundManager';
import { gameEvents } from '../../bridge/gameEvents';
import { MISSIONS } from '../../data/missions';
import { useGameStore } from '../../store/useGameStore';
import type { MissionDefinition } from '../../types/game';

interface HudOverlayProps {
  mission: MissionDefinition;
}

export function HudOverlay({ mission }: HudOverlayProps) {
  const playerName = useGameStore((s) => s.playerName) || 'Investigator';
  const returnToMap = useGameStore((s) => s.returnToMap);
  const launchMission = useGameStore((s) => s.launchMission);
  const completedMissions = useGameStore((s) => s.completedMissions);
  const unlockedMissions = useGameStore((s) => s.unlockedMissions);
  const evidenceCount = useGameStore((s) => s.evidence.length);
  const inventoryCount = useGameStore((s) => s.inventory.length);
  const activeDrawer = useGameStore((s) => s.activeDrawer);
  const toggleDrawer = useGameStore((s) => s.toggleDrawer);
  const togglePaused = useGameStore((s) => s.togglePaused);
  const interactPrompt = useGameStore((s) => s.interactPrompt);
  const challengeHud = useGameStore((s) => s.challengeHud);
  const statusBanner = useGameStore((s) => s.statusBanner);
  const showStatusBanner = useGameStore((s) => s.showStatusBanner);
  const isMuted = useGameStore((s) => s.isMuted);
  const toggleMute = useGameStore((s) => s.toggleMute);
  const activeDialogue = useGameStore((s) => s.activeDialogue);
  const activePuzzle = useGameStore((s) => s.activePuzzle);

  const currentIdx = MISSIONS.findIndex((m) => m.id === mission.id);
  const nextMission = currentIdx >= 0 ? MISSIONS[currentIdx + 1] : undefined;
  const canAdvance =
    Boolean(nextMission) &&
    completedMissions.includes(mission.id) &&
    unlockedMissions.includes(nextMission!.id);

  const handleMute = () => {
    const nextMuted = !isMuted;
    soundManager.setMuted(nextMuted);
    toggleMute();
    if (!nextMuted) soundManager.play('ui_click');
  };

  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between p-4">
      {/* Top Bar */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-start justify-between gap-4">
          {/* Left: Location & Objective */}
          <div className="pointer-events-auto flex items-center gap-3 rounded-sm border border-white/10 bg-[#080c12]/82 px-3.5 py-2 shadow-lg backdrop-blur-md">
            <button
              type="button"
              onClick={() => {
                soundManager.play('ui_click');
                returnToMap();
              }}
              className="flex cursor-pointer items-center gap-1.5 rounded-sm border border-[#d4a259]/40 bg-[#d4a259]/12 px-3 py-1.5 font-mono-code text-xs tracking-wider text-[#d4a259] transition hover:bg-[#d4a259] hover:text-[#0b0f14]"
            >
              <Map className="h-3.5 w-3.5" />
              <span>MAP [M]</span>
            </button>

            <div className="h-7 w-px bg-white/10" />

            <div>
              <div className="font-mono-code text-[10px] tracking-[0.22em] text-[#8f9aa8] uppercase">
                {mission.chapterLabel} · AGENT: {playerName}
              </div>
              <div className="font-display text-lg font-semibold tracking-wide text-[#f4ede2]">
                {mission.mapLabel}
              </div>
            </div>
          </div>

          {/* Right: Evidence, Gear, Audio, Pause */}
          <div className="pointer-events-auto flex items-center gap-2 rounded-sm border border-white/10 bg-[#080c12]/82 px-2.5 py-2 shadow-lg backdrop-blur-md">
            <button
              type="button"
              onClick={() => {
                soundManager.play('ui_click');
                toggleDrawer('evidence');
              }}
              className={`flex cursor-pointer items-center gap-1.5 rounded-sm border px-3 py-1.5 font-mono-code text-xs tracking-wider transition ${
                activeDrawer === 'evidence'
                  ? 'border-[#d4a259] bg-[#d4a259]/20 text-[#f5efe6]'
                  : 'border-white/10 bg-[#121923] text-[#c7cfd9] hover:border-[#d4a259]/50'
              }`}
            >
              <FileText className="h-3.5 w-3.5 text-[#d4a259]" />
              <span>EVIDENCE ({evidenceCount})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundManager.play('ui_click');
                toggleDrawer('inventory');
              }}
              className={`flex cursor-pointer items-center gap-1.5 rounded-sm border px-3 py-1.5 font-mono-code text-xs tracking-wider transition ${
                activeDrawer === 'inventory'
                  ? 'border-[#d4a259] bg-[#d4a259]/20 text-[#f5efe6]'
                  : 'border-white/10 bg-[#121923] text-[#c7cfd9] hover:border-[#d4a259]/50'
              }`}
            >
              <Briefcase className="h-3.5 w-3.5 text-[#7ea8be]" />
              <span>GEAR [I] ({inventoryCount})</span>
            </button>

            <button
              type="button"
              onClick={handleMute}
              title={isMuted ? 'Unmute audio' : 'Mute audio'}
              className="flex cursor-pointer items-center justify-center rounded-sm border border-white/10 bg-[#121923] p-1.5 text-[#b7c0cc] transition hover:border-[#d4a259]/50"
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4 text-[#c05656]" />
              ) : (
                <Volume2 className="h-4 w-4 text-[#d4a259]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                soundManager.play('ui_click');
                togglePaused();
              }}
              title="Pause [ESC]"
              className="flex cursor-pointer items-center justify-center rounded-sm border border-white/10 bg-[#121923] p-1.5 text-[#b7c0cc] transition hover:border-[#d4a259]/50"
            >
              <Pause className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Active Timed / Security Challenge HUD */}
        {challengeHud?.active && (
          <div className="pointer-events-auto mx-auto flex w-full max-w-2xl items-center justify-between gap-4 rounded-sm border border-[#c97f4c]/60 bg-[#0d1117]/95 px-5 py-3 shadow-xl">
            <div className="flex items-center gap-3">
              <Timer
                className={`h-5 w-5 ${
                  challengeHud.failed ? 'text-[#d96b6b]' : 'text-[#d4a259]'
                }`}
              />
              <div>
                <div className="font-mono-code text-xs font-semibold tracking-wider text-[#f5efe6]">
                  {challengeHud.title} · ({challengeHud.completedCount}/
                  {challengeHud.totalCount})
                </div>
                <div className="text-xs text-[#b8c1cd]">{challengeHud.statusText}</div>
              </div>
            </div>

            {challengeHud.failed ? (
              <button
                type="button"
                onClick={() => {
                  soundManager.play('ui_click');
                  gameEvents.emit('scene:restart-challenge');
                }}
                className="flex cursor-pointer items-center gap-1.5 rounded-sm border border-[#d4a259] bg-[#d4a259]/20 px-3.5 py-1.5 font-mono-code text-xs text-[#f5efe6] uppercase hover:bg-[#d4a259] hover:text-[#0b0f14]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Retry</span>
              </button>
            ) : (
              <div className="font-mono-code text-2xl font-bold text-[#d4a259]">
                {challengeHud.secondsLeft}s
              </div>
            )}
          </div>
        )}

        {/* Status / Watcher / Chapter Unlock Banner */}
        {statusBanner && (
          <div
            onClick={() => showStatusBanner(null)}
            className="pointer-events-auto mx-auto cursor-pointer rounded-sm border border-[#d4a259]/50 bg-[#0b1016]/95 px-5 py-2.5 font-mono-code text-xs tracking-wider text-[#ecd6b0] shadow-lg"
          >
            {statusBanner} <span className="ml-2 text-[#7e8a99]">[DISMISS]</span>
          </div>
        )}
      </div>

      {/* Bottom Controls, Next Stage CTA & Interaction Prompt */}
      {!activeDialogue && !activePuzzle && (
        <div className="flex flex-col gap-3">
          {canAdvance && nextMission && (
            <div className="pointer-events-auto mx-auto flex items-center gap-4 rounded-sm border border-[#7cc2a1]/60 bg-[#0b1314]/95 px-5 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.75)] backdrop-blur-md">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-[#7cc2a1]" />
                <div>
                  <div className="font-mono-code text-[10px] tracking-[0.2em] text-[#7cc2a1] uppercase">
                    {mission.chapterLabel} COMPLETE
                  </div>
                  <div className="text-xs text-[#e6dfd3]">
                    Next lead unlocked: <span className="font-semibold">{nextMission.title}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundManager.play('interact');
                  launchMission(nextMission.id);
                }}
                className="flex cursor-pointer items-center gap-2 rounded-sm border border-[#d4a259] bg-[#d4a259] px-4 py-2 font-mono-code text-xs font-semibold tracking-wider text-[#0b0f14] uppercase transition hover:bg-[#e8ba70]"
              >
                <span>
                  Proceed to {nextMission.chapterLabel}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <div className="flex items-end justify-between gap-4">
            <div className="max-w-xl rounded-sm border border-white/10 bg-[#080c12]/80 px-3.5 py-2 font-mono-code text-[11px] text-[#9aa5b4] backdrop-blur-xs">
              <span className="text-[#d4a259]">OBJECTIVE:</span>{' '}
              <span className="text-[#e6dfd3]">{mission.objectiveSummary}</span>
              <span className="mx-2 text-white/20">|</span>
              <span>WASD · SPACE/E · I · M · ESC</span>
            </div>

            {interactPrompt.visible && (
              <div className="rounded-sm border border-[#d4a259]/75 bg-[#080c12]/92 px-4 py-2 font-mono-code text-xs tracking-[0.14em] text-[#f4ede2] shadow-[0_0_20px_rgba(212,162,89,0.2)]">
                PRESS <span className="font-semibold text-[#d4a259]">[SPACE / E]</span>{' '}
                — <span className="uppercase">{interactPrompt.label}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
