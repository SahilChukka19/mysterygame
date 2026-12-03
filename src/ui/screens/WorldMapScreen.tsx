import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  Crosshair,
  Lock,
  MapPin,
  Radio,
  ShieldAlert,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { soundManager } from '../../audio/soundManager';
import { MISSIONS } from '../../data/missions';
import { useGameStore } from '../../store/useGameStore';
import type { MissionDefinition, MissionStatus } from '../../types/game';

export function WorldMapScreen() {
  const playerName = useGameStore((s) => s.playerName) || 'Investigator';
  const selectedMapNodeId = useGameStore((s) => s.selectedMapNodeId);
  const unlockedMissions = useGameStore((s) => s.unlockedMissions);
  const completedMissions = useGameStore((s) => s.completedMissions);
  const evidence = useGameStore((s) => s.evidence);
  const selectMapNode = useGameStore((s) => s.selectMapNode);
  const launchMission = useGameStore((s) => s.launchMission);
  const returnToLanding = useGameStore((s) => s.returnToLanding);
  const isMuted = useGameStore((s) => s.isMuted);
  const toggleMute = useGameStore((s) => s.toggleMute);

  const getStatus = (id: MissionDefinition['id']): MissionStatus => {
    if (completedMissions.includes(id)) return 'completed';
    if (unlockedMissions.includes(id)) return 'unlocked';
    return 'locked';
  };

  const selectedMission =
    MISSIONS.find((m) => m.id === selectedMapNodeId) ?? MISSIONS[0];
  const selectedStatus = getStatus(selectedMission.id);

  // Geographical route connection order: Panvel (Prologue) -> Mumbai (Ch1) -> Panvel Stn (Ch2) -> Outskirts (Ch3) -> Valley (Ch4) -> Concealed (Ch5)
  const routeOrder = MISSIONS;

  const handleMarkerClick = (mission: MissionDefinition) => {
    selectMapNode(mission.id);
    const status = getStatus(mission.id);
    if (status === 'locked') {
      soundManager.play('locked');
      return;
    }
    soundManager.play('interact');
    launchMission(mission.id);
  };

  return (
    <div className="relative flex h-screen w-screen flex-col overflow-hidden bg-[#080b10] text-[#e6dfd3] select-none">
      {/* Top Bar */}
      <header className="z-20 flex items-center justify-between border-b border-white/10 bg-[#0b1016]/95 px-8 py-4 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => {
              soundManager.play('ui_click');
              returnToLanding();
            }}
            className="flex cursor-pointer items-center gap-2 rounded-sm border border-white/12 bg-[#111722] px-3.5 py-1.5 font-mono-code text-xs text-[#b7c0cc] hover:border-[#d4a259]/50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>TITLE</span>
          </button>

          <div className="h-5 w-px bg-white/10" />

          <div>
            <div className="font-mono-code text-[10px] tracking-[0.24em] text-[#8f9aa8] uppercase">
              INVESTIGATOR: {playerName} · CORRIDOR MAP
            </div>
            <h1 className="font-display text-2xl font-semibold text-[#f4ede2]">
              Mumbai – Panvel – Eastern Corridor
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="rounded-sm border border-white/10 bg-[#10161f] px-3.5 py-1.5 font-mono-code text-xs text-[#a8b2bf]">
            CHAPTERS:{' '}
            <span className="text-[#d4a259]">
              {completedMissions.length}/{MISSIONS.length}
            </span>{' '}
            · EVIDENCE: <span className="text-[#e6dfd3]">{evidence.length}</span>
          </div>

          <button
            type="button"
            onClick={() => {
              const next = !isMuted;
              soundManager.setMuted(next);
              toggleMute();
              if (!next) soundManager.play('ui_click');
            }}
            className="flex cursor-pointer items-center gap-2 rounded-sm border border-white/12 bg-[#111722] px-3 py-1.5 font-mono-code text-xs text-[#b7c0cc] hover:border-[#d4a259]/50"
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5 text-[#c05656]" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#d4a259]" />
            )}
            <span>{isMuted ? 'MUTED' : 'AUDIO'}</span>
          </button>
        </div>
      </header>

      {/* Main Split Map + Operator Brief */}
      <div className="relative flex flex-1 overflow-hidden">
        <div className="relative flex-1 overflow-hidden bg-[#070a0f] p-6">
          <div className="relative h-full w-full overflow-hidden rounded-sm border border-white/10 bg-[#0b1017] shadow-[inset_0_0_80px_rgba(0,0,0,0.78)]">
            <svg
              viewBox="0 0 1000 580"
              className="h-full w-full"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label="Stylised Mumbai Panvel corridor map"
            >
              <defs>
                <radialGradient id="oceanBg" cx="14%" cy="55%" r="65%">
                  <stop offset="0%" stopColor="#0f1c29" />
                  <stop offset="68%" stopColor="#091018" />
                  <stop offset="100%" stopColor="#070a0f" />
                </radialGradient>
                <linearGradient id="landBg" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#121922" />
                  <stop offset="60%" stopColor="#161d26" />
                  <stop offset="100%" stopColor="#1b1c22" />
                </linearGradient>
                <linearGradient id="hillsBg" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#232227" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#141318" stopOpacity="0.95" />
                </linearGradient>
                <pattern id="surveyPattern" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="#243142"
                    strokeWidth="0.6"
                    strokeOpacity="0.35"
                  />
                </pattern>
                <filter id="nodeGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <rect width="1000" height="580" fill="url(#oceanBg)" />
              <rect width="1000" height="580" fill="url(#surveyPattern)" />

              {/* Mumbai Peninsula */}
              <path
                d="M 140 530 L 132 470 L 146 435 L 136 392 L 152 340 L 145 265 L 168 185 L 208 115 L 295 82 L 334 150 L 312 248 L 296 318 L 272 365 L 234 405 L 196 446 L 168 505 Z"
                fill="url(#landBg)"
                stroke="#2c3c4f"
                strokeWidth="1.5"
              />

              {/* Mainland: Panvel Basin & Eastern Foothills */}
              <path
                d="M 272 365 C 315 352, 348 312, 365 256 C 380 205, 405 155, 442 120 L 965 115 L 965 545 L 320 545 C 305 495, 290 450, 270 422 C 252 396, 255 376, 272 365 Z"
                fill="url(#landBg)"
                stroke="#2b3a4b"
                strokeWidth="1.4"
              />

              {/* Tidal Creek */}
              <path
                d="M 262 392 C 325 362, 368 308, 396 238 C 414 192, 434 156, 472 136"
                fill="none"
                stroke="#24485c"
                strokeWidth="5"
                strokeOpacity="0.45"
                strokeLinecap="round"
              />

              {/* Eastern Foothills */}
              <g>
                <path
                  d="M 730 545 C 745 450, 765 405, 755 335 C 745 275, 772 218, 812 170 C 845 135, 882 122, 965 115 L 965 545 Z"
                  fill="url(#hillsBg)"
                  stroke="#3b3842"
                  strokeWidth="1.2"
                />
                <g fill="none" stroke="#4d443d" strokeWidth="1" strokeOpacity="0.55">
                  <path d="M 780 530 C 792 435, 804 365, 795 292 C 788 232, 822 182, 882 140" />
                  <path d="M 835 515 C 850 415, 864 345, 855 275 C 848 215, 885 174, 945 148" />
                </g>
              </g>

              {/* Concealed Final Node Fog Ring */}
              <circle
                cx="874"
                cy="208"
                r="58"
                fill="rgba(158, 59, 59, 0.08)"
                stroke="#9e3b3b"
                strokeWidth="1"
                strokeDasharray="4 6"
                strokeOpacity="0.55"
              />

              {/* Cartographic Watermarks */}
              <g className="font-mono-code" fill="#51657a" fontSize="11" letterSpacing="4">
                <text x="42" y="258" transform="rotate(-90 42 258)">
                  ARABIAN SEA
                </text>
                <text x="498" y="476" fontSize="10" letterSpacing="3">
                  PANVEL REGION
                </text>
                <text x="802" y="464" fontSize="10" letterSpacing="3" fill="#73665c">
                  EASTERN FOOTHILLS
                </text>
              </g>

              {/* Route Paths */}
              {routeOrder.slice(0, -1).map((m, idx) => {
                const next = routeOrder[idx + 1];
                const active =
                  getStatus(m.id) !== 'locked' && getStatus(next.id) !== 'locked';
                const midX = (m.mapPosition.x + next.mapPosition.x) / 2;
                const midY = (m.mapPosition.y + next.mapPosition.y) / 2 - 26;
                const d = `M ${m.mapPosition.x} ${m.mapPosition.y} Q ${midX} ${midY} ${next.mapPosition.x} ${next.mapPosition.y}`;

                return (
                  <path
                    key={`${m.id}-${next.id}`}
                    d={d}
                    fill="none"
                    stroke={
                      active
                        ? '#d4a259'
                        : next.concealedOnMap
                          ? '#8d3a3a'
                          : '#4a5a6e'
                    }
                    strokeWidth={active ? 2.2 : 1.5}
                    strokeDasharray={active ? '7 5' : '4 7'}
                    strokeOpacity={active ? 0.85 : 0.5}
                  />
                );
              })}

              {/* Mission Nodes */}
              {MISSIONS.map((m) => {
                const status = getStatus(m.id);
                const isSelected = m.id === selectedMapNodeId;
                const isLocked = status === 'locked';
                const isDone = status === 'completed';

                const ringColor = m.concealedOnMap && isLocked
                  ? '#a84444'
                  : isDone
                    ? '#4e8c6f'
                    : isLocked
                      ? '#556273'
                      : '#d4a259';

                return (
                  <g
                    key={m.id}
                    transform={`translate(${m.mapPosition.x}, ${m.mapPosition.y})`}
                    onClick={() => handleMarkerClick(m)}
                    onMouseEnter={() => selectMapNode(m.id)}
                    className="cursor-pointer"
                  >
                    <circle r="28" fill="transparent" />
                    {(!isLocked || isSelected) && (
                      <circle
                        r={isSelected ? 21 : 16}
                        fill="none"
                        stroke={ringColor}
                        strokeWidth={isSelected ? 1.5 : 1}
                        strokeOpacity={isSelected ? 0.8 : 0.35}
                        strokeDasharray={isLocked ? '3 3' : undefined}
                      />
                    )}
                    <circle
                      r="10.5"
                      fill="#0b1016"
                      stroke={ringColor}
                      strokeWidth={isSelected ? 2.4 : 1.8}
                      filter={!isLocked ? 'url(#nodeGlow)' : undefined}
                    />
                    <circle r="4.2" fill={isLocked ? '#333d4b' : ringColor} />

                    <g transform="translate(0, 23)">
                      <rect
                        x="-82"
                        y="-10"
                        width="164"
                        height="19"
                        rx="2"
                        fill="#0a0f15"
                        fillOpacity="0.93"
                        stroke={isSelected ? ringColor : '#253140'}
                        strokeWidth="1"
                      />
                      <text
                        x="0"
                        y="3"
                        textAnchor="middle"
                        fill={
                          m.concealedOnMap && isLocked
                            ? '#c97171'
                            : isLocked
                              ? '#7b8796'
                              : '#ede5d8'
                        }
                        fontSize="9.5"
                        className="font-mono-code"
                      >
                        {m.concealedOnMap && isLocked ? '[REDACTED // SIGNAL ZERO]' : m.mapLabel}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>

            <div className="pointer-events-none absolute bottom-4 left-4 flex flex-wrap items-center gap-5 rounded-sm border border-[#d4a259]/30 bg-[#0a0f15]/92 px-4 py-2.5 font-mono-code text-xs text-[#dce3ec] sm:text-sm">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#ffd866] shadow-[0_0_8px_#ffd866]" />
                ACTIVE (CLICK MARKER TO ENTER)
              </span>
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#4e8c6f]" />
                CLEARED
              </span>
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#556273]" />
                LOCKED
              </span>
            </div>
          </div>
        </div>

        {/* Right Sector Briefing Panel */}
        <motion.aside
          key={selectedMission.id}
          initial={{ opacity: 0.75, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.16 }}
          className="flex w-[360px] shrink-0 flex-col justify-between border-l border-white/10 bg-[#0b1016]/95 p-6"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-[11px] tracking-[0.22em] text-[#8f9aa8] uppercase">
                {selectedMission.chapterLabel}
              </span>
              <StatusBadge
                status={selectedStatus}
                concealed={selectedMission.concealedOnMap && selectedStatus === 'locked'}
              />
            </div>

            <h2 className="mt-3 font-display text-3xl font-semibold text-[#f5efe6]">
              {selectedMission.concealedOnMap && selectedStatus === 'locked'
                ? 'Signal Zero — [REDACTED]'
                : selectedMission.title}
            </h2>

            <div className="mt-2 flex items-center gap-2 font-mono-code text-xs text-[#7c8897]">
              <MapPin className="h-3.5 w-3.5 text-[#d4a259]" />
              <span>{selectedMission.regionTag}</span>
              <span>·</span>
              <span>{selectedMission.coordinatesLabel}</span>
            </div>

            <div className="my-5 h-px bg-white/10" />

            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-1.5 font-mono-code text-xs tracking-[0.2em] text-[#ffd866] uppercase">
                  <Radio className="h-3.5 w-3.5" />
                  <span>THE OPERATOR // DISPATCH</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#d4dde8]">
                  {selectedMission.operatorBrief}
                </p>
              </div>

              <div className="rounded-sm border border-[#d4a259]/35 bg-[#111722] p-4">
                <div className="font-mono-code text-xs font-semibold tracking-[0.18em] text-[#ffd866] uppercase">
                  CURRENT OBJECTIVE
                </div>
                <p className="mt-2 text-sm leading-relaxed font-medium text-[#f5efe6]">
                  {selectedStatus === 'locked'
                    ? 'Complete the preceding chapter to decrypt this sector.'
                    : selectedMission.objectiveSummary}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3 border-t border-white/10 pt-5">
            {selectedStatus === 'locked' ? (
              <div className="flex items-center gap-3 rounded-sm border border-[#9e3b3b]/40 bg-[#9e3b3b]/10 px-4 py-3 font-mono-code text-xs text-[#d68c8c]">
                {selectedMission.concealedOnMap ? (
                  <ShieldAlert className="h-4 w-4 shrink-0" />
                ) : (
                  <Lock className="h-4 w-4 shrink-0" />
                )}
                <span>
                  {selectedMission.concealedOnMap
                    ? 'FINAL COORDINATES CONCEALED — COMPLETE CHAPTER 4 FIRST'
                    : 'LOCKED — FOLLOW THE INVESTIGATION TRAIL TO UNLOCK'}
                </span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  soundManager.play('interact');
                  launchMission(selectedMission.id);
                }}
                className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-sm border border-[#d4a259] bg-[#d4a259]/18 px-5 py-3.5 font-mono-code text-xs font-semibold tracking-[0.2em] text-[#f5efe6] uppercase transition hover:bg-[#d4a259] hover:text-[#0b0f14]"
              >
                <Crosshair className="h-4 w-4" />
                <span>
                  {selectedStatus === 'completed'
                    ? 'Revisit Sector'
                    : 'Enter Sector'}
                </span>
              </button>
            )}
          </div>
        </motion.aside>
      </div>
    </div>
  );
}

function StatusBadge({
  status,
  concealed,
}: {
  status: MissionStatus;
  concealed?: boolean;
}) {
  if (concealed) {
    return (
      <span className="rounded-xs border border-[#9e3b3b]/50 bg-[#9e3b3b]/15 px-2 py-0.5 font-mono-code text-[10px] tracking-[0.18em] text-[#d68c8c] uppercase">
        CONCEALED
      </span>
    );
  }
  if (status === 'completed') {
    return (
      <span className="inline-flex items-center gap-1 rounded-xs border border-[#4e8c6f]/50 bg-[#4e8c6f]/15 px-2 py-0.5 font-mono-code text-[10px] tracking-[0.18em] text-[#7cc2a1] uppercase">
        <CheckCircle2 className="h-3 w-3" />
        CLEARED
      </span>
    );
  }
  if (status === 'locked') {
    return (
      <span className="inline-flex items-center gap-1 rounded-xs border border-white/15 bg-white/5 px-2 py-0.5 font-mono-code text-[10px] tracking-[0.18em] text-[#8d98a7] uppercase">
        <Lock className="h-3 w-3" />
        LOCKED
      </span>
    );
  }
  return (
    <span className="rounded-xs border border-[#d4a259]/50 bg-[#d4a259]/15 px-2 py-0.5 font-mono-code text-[10px] tracking-[0.18em] text-[#d4a259] uppercase">
      ACTIVE
    </span>
  );
}
