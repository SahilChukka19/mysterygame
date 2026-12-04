import {
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  FileText,
  Lock,
  Map,
  Pause,
  RotateCcw,
  Timer,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { soundManager } from '../../audio/soundManager';
import { gameEvents } from '../../bridge/gameEvents';
import { getChapterFlowSummary } from '../../data/chapterFlow';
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
  const collectedObjectIds = useGameStore((s) => s.collectedObjectIds);
  const solvedPuzzles = useGameStore((s) => s.solvedPuzzles);
  const completedChallenges = useGameStore((s) => s.completedChallenges);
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

  const flow = getChapterFlowSummary(mission.id, {
    collectedObjectIds,
    solvedPuzzles,
    completedChallenges,
  });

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
              <span>EVIDENCE [V] ({evidenceCount})</span>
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
              <span>GEAR [G] ({inventoryCount})</span>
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
          <div className="pointer-events-auto mx-auto flex w-full max-w-2xl items-center justify-between gap-4 rounded-sm border border-[#c97f4c]/70 bg-[#0d1117]/95 px-5 py-3.5 shadow-xl">
            <div className="flex items-center gap-3">
              <Timer
                className={`h-5 w-5 shrink-0 ${
                  challengeHud.failed ? 'text-[#d96b6b]' : 'text-[#ffd866]'
                }`}
              />
              <div>
                <div className="font-mono-code text-sm font-semibold tracking-wider text-[#f5efe6]">
                  {challengeHud.title} · ({challengeHud.completedCount}/
                  {challengeHud.totalCount})
                </div>
                <div className="mt-0.5 text-sm text-[#d4dde8]">{challengeHud.statusText}</div>
              </div>
            </div>

            {challengeHud.failed ? (
              <button
                type="button"
                onClick={() => {
                  soundManager.play('ui_click');
                  gameEvents.emit('scene:restart-challenge');
                }}
                className="flex cursor-pointer items-center gap-1.5 rounded-sm border border-[#d4a259] bg-[#d4a259]/20 px-4 py-2 font-mono-code text-xs font-semibold text-[#f5efe6] uppercase hover:bg-[#d4a259] hover:text-[#0b0f14]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Retry</span>
              </button>
            ) : (
              <div className="font-mono-code text-2xl font-bold text-[#ffd866]">
                {challengeHud.secondsLeft}s
              </div>
            )}
          </div>
        )}

        {/* Status / Watcher / Chapter Unlock Banner */}
        {statusBanner && (
          <div
            onClick={() => showStatusBanner(null)}
            className="pointer-events-auto mx-auto cursor-pointer rounded-sm border border-[#d4a259]/60 bg-[#0b1016]/95 px-5 py-2.5 font-mono-code text-sm tracking-wider text-[#f5e3bf] shadow-lg"
          >
            {statusBanner} <span className="ml-2 text-xs text-[#9aa5b4]">[CLICK TO DISMISS]</span>
          </div>
        )}
      </div>

      {/* Bottom Controls, Next Stage CTA & Interaction Prompt */}
      {!activeDialogue && !activePuzzle && (
        <div className="flex flex-col gap-3">
          {canAdvance && nextMission && (
            <div className="pointer-events-auto mx-auto flex items-center gap-4 rounded-sm border border-[#7cc2a1]/65 bg-[#0b1314]/95 px-5 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.75)] backdrop-blur-md">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#7cc2a1]" />
                <div>
                  <div className="font-mono-code text-xs font-semibold tracking-[0.2em] text-[#7cc2a1] uppercase">
                    {mission.chapterLabel} COMPLETE
                  </div>
                  <div className="text-sm text-[#e6dfd3]">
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
                className="flex cursor-pointer items-center gap-2 rounded-sm border border-[#d4a259] bg-[#d4a259] px-4 py-2.5 font-mono-code text-xs font-semibold tracking-wider text-[#0b0f14] uppercase transition hover:bg-[#e8ba70]"
              >
                <span>
                  Proceed to {nextMission.chapterLabel}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="pointer-events-auto max-w-3xl rounded-sm border border-[#d4a259]/35 bg-[#080c12]/90 px-4 py-3 shadow-[0_12px_36px_rgba(0,0,0,0.75)] backdrop-blur-md">
              {/* Sequential Sector Steps Tracker */}
              {flow.steps.length > 1 && (
                <div className="mb-2 flex flex-wrap items-center gap-2 border-b border-white/10 pb-2">
                  <span className="font-mono-code text-[11px] font-semibold tracking-[0.16em] text-[#9aa5b4] uppercase">
                    SEQUENCE:
                  </span>
                  {flow.steps.map((step, idx) => {
                    const isCurrent = !step.done && idx === flow.currentStepIndex;
                    return (
                      <div
                        key={step.id}
                        className={`flex items-center gap-1.5 rounded-xs border px-2 py-0.5 font-mono-code text-xs ${
                          step.done
                            ? 'border-[#4e8c6f]/60 bg-[#4e8c6f]/18 text-[#8fe0b8]'
                            : isCurrent
                              ? 'border-[#ffd866] bg-[#ffd866]/18 font-semibold text-[#ffd866]'
                              : 'border-white/12 bg-white/5 text-[#7b8796]'
                        }`}
                      >
                        {step.done ? (
                          <Check className="h-3 w-3" />
                        ) : !isCurrent ? (
                          <Lock className="h-3 w-3" />
                        ) : null}
                        <span>Step {idx + 1}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="text-sm leading-snug sm:text-[15px]">
                <span className="font-mono-code text-xs font-bold tracking-[0.16em] text-[#ffd866] uppercase sm:text-sm">
                  OBJECTIVE:{' '}
                </span>
                <span className="font-medium text-[#f5efe6]">{flow.currentObjectiveText}</span>
              </div>

              <div className="mt-1.5 text-xs leading-snug text-[#cbd4e0] sm:text-sm">
                Follow bright{' '}
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-xs bg-[#ffd866]/20 font-mono-code text-sm font-bold text-[#ffd866]">
                  +
                </span>{' '}
                markers for active tasks (<Lock className="mx-0.5 -mt-0.5 inline h-3.5 w-3.5 text-[#f28585]" /> unlocks next) and press{' '}
                <kbd className="rounded-xs border border-[#ffd866]/50 bg-[#ffd866]/15 px-1.5 py-0.5 font-mono-code text-xs font-semibold text-[#ffd866]">
                  E
                </kbd>{' '}
                or{' '}
                <kbd className="rounded-xs border border-[#ffd866]/50 bg-[#ffd866]/15 px-1.5 py-0.5 font-mono-code text-xs font-semibold text-[#ffd866]">
                  SPACE
                </kbd>{' '}
                to inspect.
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-white/10 pt-2 font-mono-code text-xs text-[#dce3ec] sm:text-[13px]">
                <span className="flex items-center gap-1.5">
                  <kbd className="rounded-xs border border-white/20 bg-white/10 px-1.5 py-0.5 font-semibold text-[#ffd866]">
                    WASD / Arrows
                  </kbd>
                  <span>Move</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <kbd className="rounded-xs border border-white/20 bg-white/10 px-1.5 py-0.5 font-semibold text-[#ffd866]">
                    E / Space
                  </kbd>
                  <span>Inspect</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <kbd className="rounded-xs border border-white/20 bg-white/10 px-1.5 py-0.5 font-semibold text-[#d4a259]">
                    V
                  </kbd>
                  <span>Evidence</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <kbd className="rounded-xs border border-white/20 bg-white/10 px-1.5 py-0.5 font-semibold text-[#7ea8be]">
                    G
                  </kbd>
                  <span>Gear</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <kbd className="rounded-xs border border-white/20 bg-white/10 px-1.5 py-0.5 font-semibold text-[#7ea8be]">
                    M
                  </kbd>
                  <span>Map</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <kbd className="rounded-xs border border-white/20 bg-white/10 px-1.5 py-0.5 font-semibold text-[#c7cfd9]">
                    ESC
                  </kbd>
                  <span>Pause</span>
                </span>
              </div>
            </div>

            {interactPrompt.visible &&
              (interactPrompt.locked ? (
                <div className="flex items-center gap-2.5 rounded-sm border-2 border-[#d96b6b]/85 bg-[#1b0c0e]/95 px-5 py-3 font-mono-code text-sm font-semibold tracking-wider text-[#f9d7d7] shadow-[0_0_24px_rgba(217,107,107,0.28)] sm:text-base">
                  <Lock className="h-4 w-4 shrink-0 text-[#f28585]" />
                  <span>
                    {interactPrompt.lockReason ?? 'LOCKED — Complete current step first'}
                  </span>
                </div>
              ) : (
                <div className="rounded-sm border-2 border-[#ffd866] bg-[#080c12]/95 px-5 py-3 font-mono-code text-sm font-semibold tracking-[0.12em] text-[#f5efe6] shadow-[0_0_28px_rgba(255,216,102,0.3)] sm:text-base">
                  PRESS{' '}
                  <span className="rounded-xs bg-[#ffd866]/20 px-2 py-0.5 text-[#ffd866]">
                    SPACE / E
                  </span>{' '}
                  TO INSPECT — <span className="uppercase">{interactPrompt.label}</span>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
