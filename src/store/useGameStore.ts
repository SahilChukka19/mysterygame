import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MISSIONS, personalizeText } from '../data/missions';
import type {
  ActiveDialogue,
  EvidenceItem,
  GameScreen,
  InventoryItem,
  MissionId,
  PuzzleId,
  TimedChallengeHud,
} from '../types/game';

interface GameState {
  playerName: string;
  screen: GameScreen;
  activeMissionId: MissionId;
  selectedMapNodeId: MissionId;
  unlockedMissions: MissionId[];
  completedMissions: MissionId[];
  collectedObjectIds: string[];
  solvedPuzzles: PuzzleId[];
  completedChallenges: Array<'ch3-timed' | 'ch4-security'>;
  evidence: EvidenceItem[];
  inventory: InventoryItem[];

  // Transient UI / runtime state (not persisted or cleared on load)
  activeDialogue: ActiveDialogue | null;
  activePuzzle: PuzzleId | null;
  activeDrawer: 'evidence' | 'inventory' | null;
  isPaused: boolean;
  isMuted: boolean;
  interactPrompt: {
    visible: boolean;
    objectId?: string;
    label?: string;
    hintKey?: 'SPACE' | 'E';
    locked?: boolean;
    lockReason?: string;
  };
  playerCoords: { x: number; y: number };
  challengeHud: TimedChallengeHud | null;
  statusBanner: string | null;
  revealUnlocked: boolean;
  missionAccepted: boolean;
  packedItemIds: string[];

  // Actions
  setPlayerNameAndStart: (name: string) => void;
  setScreen: (screen: GameScreen) => void;
  enterMap: () => void;
  selectMapNode: (missionId: MissionId) => void;
  launchMission: (missionId: MissionId) => void;
  returnToMap: () => void;
  returnToLanding: () => void;
  setPaused: (paused: boolean) => void;
  togglePaused: () => void;
  toggleMute: () => void;
  toggleDrawer: (drawer: 'evidence' | 'inventory') => void;
  closeDrawer: () => void;

  setInteractPrompt: (prompt: GameState['interactPrompt']) => void;
  setPlayerCoords: (x: number, y: number) => void;
  setChallengeHud: (hud: TimedChallengeHud | null) => void;
  showStatusBanner: (msg: string | null) => void;

  openDialogue: (dialogue: ActiveDialogue) => void;
  advanceDialogue: () => void;
  openPuzzle: (puzzleId: PuzzleId) => void;
  closePuzzle: () => void;

  recordObjectCollected: (objectId: string) => void;
  addEvidence: (item: Omit<EvidenceItem, 'collectedAt'>) => void;
  addInventoryItem: (item: InventoryItem) => void;
  markPuzzleSolved: (puzzleId: PuzzleId) => void;
  markChallengeComplete: (challenge: 'ch3-timed' | 'ch4-security') => void;
  acceptFinalMission: () => void;
  togglePackedItem: (itemId: string) => void;
  openFinalRevealReplay: () => void;
  resetAllProgress: () => void;
}

const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: 'inv-radio',
    name: 'Damaged Field Radio',
    description:
      'Short-wave receiver locked onto The Operator’s intermittent emergency channel.',
    tag: 'COMMS',
  },
  {
    id: 'inv-torch',
    name: 'Pocket Inspection Light',
    description:
      'Focused amber beam for dark alleyways, platforms, and concrete corridors.',
    tag: 'GEAR',
  },
];

const REQUIRED_PRE_FINAL_CHAPTERS: MissionId[] = [
  'prologue',
  'ch1',
  'ch2',
  'ch3',
  'ch4',
];

const REQUIRED_PRE_FINAL_EVIDENCE = [
  'ev-prologue-packet',
  'ev-ch1-audio',
  'ev-ch2-manifest',
  'ev-ch3-signal',
  'ev-ch4-missing-file',
];

function areFinalRevealPrerequisitesMet(
  completedMissions: MissionId[],
  evidence: EvidenceItem[],
): boolean {
  const chaptersOk = REQUIRED_PRE_FINAL_CHAPTERS.every((c) =>
    completedMissions.includes(c),
  );
  const evidenceIds = new Set(evidence.map((e) => e.id));
  const evidenceOk = REQUIRED_PRE_FINAL_EVIDENCE.every((id) =>
    evidenceIds.has(id),
  );
  return chaptersOk && evidenceOk;
}

function nowStamp(): string {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function addUnique<T>(arr: T[], item: T): T[] {
  return arr.includes(item) ? arr : [...arr, item];
}

function evaluateProgression(
  state: Pick<
    GameState,
    | 'playerName'
    | 'unlockedMissions'
    | 'completedMissions'
    | 'collectedObjectIds'
    | 'solvedPuzzles'
    | 'completedChallenges'
    | 'evidence'
  >,
): {
  unlockedMissions: MissionId[];
  completedMissions: MissionId[];
  evidence: EvidenceItem[];
  banner: string | null;
} {
  let unlocked = [...state.unlockedMissions];
  let completed = [...state.completedMissions];
  let evidence = [...state.evidence];
  let banner: string | null = null;

  const hasObj = (id: string) => state.collectedObjectIds.includes(id);
  const hasPuzzle = (id: PuzzleId) => state.solvedPuzzles.includes(id);
  const hasChallenge = (id: 'ch3-timed' | 'ch4-security') =>
    state.completedChallenges.includes(id);
  const ensureEvidence = (item: Omit<EvidenceItem, 'collectedAt'>) => {
    if (!evidence.some((e) => e.id === item.id)) {
      evidence = [
        ...evidence,
        {
          ...item,
          summary: personalizeText(item.summary, state.playerName),
          detailText: item.detailText
            ? personalizeText(item.detailText, state.playerName)
            : undefined,
          collectedAt: nowStamp(),
        },
      ];
    }
  };

  // Prologue -> Ch1
  if (hasPuzzle('prologue-transmission') && !completed.includes('prologue')) {
    completed = addUnique(completed, 'prologue');
    unlocked = addUnique(unlocked, 'ch1');
    ensureEvidence({
      id: 'ev-prologue-packet',
      missionId: 'prologue',
      title: 'Encrypted Packet #00',
      timestampLabel: '23:40 · PANVEL',
      summary:
        'Anonymous transmission addressed to {{NAME}} containing an audio snippet and a rainy Mumbai dock photograph.',
    });
    banner = 'CHAPTER 01 UNLOCKED — Head to Mumbai on the World Map [M].';
  }

  // Ch1 -> Ch2
  if (
    hasObj('ch1-tape') &&
    hasObj('ch1-slip') &&
    hasObj('ch1-tag') &&
    hasPuzzle('ch1-cipher') &&
    !completed.includes('ch1')
  ) {
    completed = addUnique(completed, 'ch1');
    unlocked = addUnique(unlocked, 'ch2');
    ensureEvidence({
      id: 'ev-ch1-audio',
      missionId: 'ch1',
      title: 'Recovered Audio Tape #01',
      timestampLabel: '00:12 · MUMBAI',
      summary:
        'Decoded tape voice unmistakably speaks your name: "{{NAME}}, stay on the route. Panvel Station holds the next lead."',
    });
    banner = 'CHAPTER 02 UNLOCKED — Panvel Junction is now accessible on the Map.';
  }

  // Ch2 -> Ch3
  if (
    hasObj('ch2-ticket') &&
    hasObj('ch2-logbook') &&
    hasObj('ch2-cctv') &&
    hasPuzzle('ch2-memory') &&
    hasPuzzle('ch2-matching') &&
    !completed.includes('ch2')
  ) {
    completed = addUnique(completed, 'ch2');
    unlocked = addUnique(unlocked, 'ch3');
    ensureEvidence({
      id: 'ev-ch2-manifest',
      missionId: 'ch2',
      title: 'Anomalous Platform Manifest',
      timestampLabel: '22:14 · PANVEL STN',
      summary:
        'Station log stamped 22:14—over an hour BEFORE your first transmission arrived. Someone staged this trail early.',
    });
    banner = 'CHAPTER 03 UNLOCKED — Dead Signal detected on the Panvel Outskirts Road.';
  }

  // Ch3 -> Ch4
  if (
    hasPuzzle('ch3-frequency') &&
    hasChallenge('ch3-timed') &&
    hasObj('ch3-repeater') &&
    !completed.includes('ch3')
  ) {
    completed = addUnique(completed, 'ch3');
    unlocked = addUnique(unlocked, 'ch4');
    ensureEvidence({
      id: 'ev-ch3-signal',
      missionId: 'ch3',
      title: 'Buried Repeater Log',
      timestampLabel: '01:05 · KM 14',
      summary:
        'The restored voice wasn’t a threat—The Unknown has been calibrating signal beacons to guide {{NAME}} safely eastward.',
    });
    banner = 'CHAPTER 04 UNLOCKED — Deep Valley coordinates decrypted on the Map.';
  }

  // Ch4 -> Ch5
  if (
    hasObj('ch4-keycard') &&
    hasObj('ch4-blueprint') &&
    hasPuzzle('ch4-chronology') &&
    hasChallenge('ch4-security') &&
    !completed.includes('ch4')
  ) {
    completed = addUnique(completed, 'ch4');
    unlocked = addUnique(unlocked, 'ch5');
    ensureEvidence({
      id: 'ev-ch4-missing-file',
      missionId: 'ch4',
      title: 'The Missing File: Subject {{NAME}}',
      timestampLabel: '01:48 · VALLEY LAB',
      summary:
        'Every cipher, station photo, and relay node was built exclusively around {{NAME}}. Proceed to Signal Zero.',
    });
    banner = 'FINAL CHAPTER UNLOCKED — Signal Zero is ready for decryption.';
  }

  // Ch5 -> Reveal
  if (hasPuzzle('ch5-decryption') && !completed.includes('ch5')) {
    completed = addUnique(completed, 'ch5');
  }

  return {
    unlockedMissions: unlocked,
    completedMissions: completed,
    evidence,
    banner,
  };
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      playerName: '',
      screen: 'landing',
      activeMissionId: 'prologue',
      selectedMapNodeId: 'prologue',
      unlockedMissions: ['prologue'],
      completedMissions: [],
      collectedObjectIds: [],
      solvedPuzzles: [],
      completedChallenges: [],
      evidence: [],
      inventory: INITIAL_INVENTORY,

      activeDialogue: null,
      activePuzzle: null,
      activeDrawer: null,
      isPaused: false,
      isMuted: false,
      interactPrompt: { visible: false },
      playerCoords: { x: 0, y: 0 },
      challengeHud: null,
      statusBanner: null,
      revealUnlocked: false,
      missionAccepted: false,
      packedItemIds: [],

      setPlayerNameAndStart: (name) => {
        const cleanName = name.trim() || 'Investigator';
        set({
          playerName: cleanName,
          screen: 'scene',
          activeMissionId: 'prologue',
          selectedMapNodeId: 'prologue',
          activeDialogue: null,
          activePuzzle: null,
          isPaused: false,
        });
      },

      setScreen: (screen) => set({ screen }),

      enterMap: () =>
        set({
          screen: 'map',
          activeDialogue: null,
          activePuzzle: null,
          activeDrawer: null,
          isPaused: false,
          interactPrompt: { visible: false },
          challengeHud: null,
        }),

      selectMapNode: (missionId) => set({ selectedMapNodeId: missionId }),

      launchMission: (missionId) => {
        const { unlockedMissions } = get();
        if (!unlockedMissions.includes(missionId)) return;

        if (missionId === 'ch5') {
          if (get().revealUnlocked) {
            set({
              screen: 'final-reveal',
              activeMissionId: 'ch5',
              selectedMapNodeId: 'ch5',
              activeDialogue: null,
              activePuzzle: null,
              activeDrawer: null,
              isPaused: false,
              interactPrompt: { visible: false },
              challengeHud: null,
            });
            return;
          }
          set({
            screen: 'final-chapter',
            activeMissionId: 'ch5',
            selectedMapNodeId: 'ch5',
            activeDialogue: null,
            activePuzzle: 'ch5-decryption',
            activeDrawer: null,
            isPaused: false,
            interactPrompt: { visible: false },
            challengeHud: null,
          });
          return;
        }

        set({
          screen: 'scene',
          activeMissionId: missionId,
          selectedMapNodeId: missionId,
          activeDialogue: null,
          activePuzzle: null,
          activeDrawer: null,
          isPaused: false,
          interactPrompt: { visible: false },
          challengeHud: null,
          statusBanner: null,
        });
      },

      returnToMap: () =>
        set({
          screen: 'map',
          activeDialogue: null,
          activePuzzle: null,
          activeDrawer: null,
          isPaused: false,
          interactPrompt: { visible: false },
          challengeHud: null,
        }),

      returnToLanding: () =>
        set({
          screen: 'landing',
          activeDialogue: null,
          activePuzzle: null,
          activeDrawer: null,
          isPaused: false,
          interactPrompt: { visible: false },
          challengeHud: null,
        }),

      setPaused: (paused) => set({ isPaused: paused }),

      togglePaused: () => set((s) => ({ isPaused: !s.isPaused })),

      toggleMute: () => set((s) => ({ isMuted: !s.isMuted })),

      toggleDrawer: (drawer) =>
        set((s) => ({
          activeDrawer: s.activeDrawer === drawer ? null : drawer,
        })),

      closeDrawer: () => set({ activeDrawer: null }),

      setInteractPrompt: (prompt) => set({ interactPrompt: prompt }),

      setPlayerCoords: (x, y) =>
        set({ playerCoords: { x: Math.round(x), y: Math.round(y) } }),

      setChallengeHud: (hud) => set({ challengeHud: hud }),

      showStatusBanner: (msg) => set({ statusBanner: msg }),

      openDialogue: (dialogue) =>
        set({
          activeDialogue: dialogue,
          activeDrawer: null,
        }),

      advanceDialogue: () => {
        const state = get();
        const { activeDialogue } = state;
        if (!activeDialogue) return;

        const nextIdx = activeDialogue.currentIndex + 1;
        if (nextIdx < activeDialogue.lines.length) {
          set({
            activeDialogue: {
              ...activeDialogue,
              currentIndex: nextIdx,
            },
          });
          return;
        }

        const evt = activeDialogue.onCompleteEvent;
        let nextCollected = state.collectedObjectIds;
        let nextEvidence = state.evidence;
        let nextInventory = state.inventory;
        let nextPuzzle = state.activePuzzle;

        if (evt?.markObjectCollected) {
          nextCollected = addUnique(nextCollected, evt.markObjectCollected);
        }
        if (evt?.addEvidence && !nextEvidence.some((e) => e.id === evt.addEvidence!.id)) {
          nextEvidence = [
            ...nextEvidence,
            {
              ...evt.addEvidence,
              summary: personalizeText(evt.addEvidence.summary, state.playerName),
              detailText: evt.addEvidence.detailText
                ? personalizeText(evt.addEvidence.detailText, state.playerName)
                : undefined,
              collectedAt: nowStamp(),
            },
          ];
        }
        if (
          evt?.addInventory &&
          !nextInventory.some((i) => i.id === evt.addInventory!.id)
        ) {
          nextInventory = [...nextInventory, evt.addInventory];
        }
        if (evt?.openPuzzle) {
          nextPuzzle = evt.openPuzzle;
        }

        const prog = evaluateProgression({
          playerName: state.playerName,
          unlockedMissions: state.unlockedMissions,
          completedMissions: state.completedMissions,
          collectedObjectIds: nextCollected,
          solvedPuzzles: state.solvedPuzzles,
          completedChallenges: state.completedChallenges,
          evidence: nextEvidence,
        });

        set({
          activeDialogue: null,
          collectedObjectIds: nextCollected,
          evidence: prog.evidence,
          inventory: nextInventory,
          activePuzzle: nextPuzzle,
          unlockedMissions: prog.unlockedMissions,
          completedMissions: prog.completedMissions,
          statusBanner: prog.banner ?? state.statusBanner,
        });
      },

      openPuzzle: (puzzleId) =>
        set({
          activePuzzle: puzzleId,
          activeDrawer: null,
        }),

      closePuzzle: () => set({ activePuzzle: null }),

      recordObjectCollected: (objectId) => {
        const state = get();
        const nextCollected = addUnique(state.collectedObjectIds, objectId);
        const prog = evaluateProgression({
          playerName: state.playerName,
          unlockedMissions: state.unlockedMissions,
          completedMissions: state.completedMissions,
          collectedObjectIds: nextCollected,
          solvedPuzzles: state.solvedPuzzles,
          completedChallenges: state.completedChallenges,
          evidence: state.evidence,
        });
        set({
          collectedObjectIds: nextCollected,
          unlockedMissions: prog.unlockedMissions,
          completedMissions: prog.completedMissions,
          evidence: prog.evidence,
          statusBanner: prog.banner ?? state.statusBanner,
        });
      },

      addEvidence: (item) => {
        const state = get();
        if (state.evidence.some((e) => e.id === item.id)) return;
        set({
          evidence: [
            ...state.evidence,
            {
              ...item,
              summary: personalizeText(item.summary, state.playerName),
              collectedAt: nowStamp(),
            },
          ],
        });
      },

      addInventoryItem: (item) => {
        const state = get();
        if (state.inventory.some((i) => i.id === item.id)) return;
        set({ inventory: [...state.inventory, item] });
      },

      markPuzzleSolved: (puzzleId) => {
        const state = get();
        const nextSolved = addUnique(state.solvedPuzzles, puzzleId);
        const prog = evaluateProgression({
          playerName: state.playerName,
          unlockedMissions: state.unlockedMissions,
          completedMissions: state.completedMissions,
          collectedObjectIds: state.collectedObjectIds,
          solvedPuzzles: nextSolved,
          completedChallenges: state.completedChallenges,
          evidence: state.evidence,
        });

        const canReveal =
          puzzleId === 'ch5-decryption' &&
          areFinalRevealPrerequisitesMet(prog.completedMissions, prog.evidence);

        set({
          solvedPuzzles: nextSolved,
          unlockedMissions: prog.unlockedMissions,
          completedMissions: prog.completedMissions,
          evidence: prog.evidence,
          statusBanner: prog.banner ?? state.statusBanner,
          revealUnlocked: canReveal ? true : state.revealUnlocked,
          screen: canReveal ? 'final-reveal' : state.screen,
          activePuzzle: canReveal ? null : state.activePuzzle,
        });
      },

      markChallengeComplete: (challenge) => {
        const state = get();
        const nextChallenges = addUnique(state.completedChallenges, challenge);
        const prog = evaluateProgression({
          playerName: state.playerName,
          unlockedMissions: state.unlockedMissions,
          completedMissions: state.completedMissions,
          collectedObjectIds: state.collectedObjectIds,
          solvedPuzzles: state.solvedPuzzles,
          completedChallenges: nextChallenges,
          evidence: state.evidence,
        });
        set({
          completedChallenges: nextChallenges,
          unlockedMissions: prog.unlockedMissions,
          completedMissions: prog.completedMissions,
          evidence: prog.evidence,
          statusBanner: prog.banner ?? state.statusBanner,
        });
      },

      acceptFinalMission: () => set({ missionAccepted: true }),

      togglePackedItem: (itemId) =>
        set((state) => ({
          packedItemIds: state.packedItemIds.includes(itemId)
            ? state.packedItemIds.filter((id) => id !== itemId)
            : [...state.packedItemIds, itemId],
        })),

      openFinalRevealReplay: () => {
        if (!get().revealUnlocked) return;
        set({
          screen: 'final-reveal',
          activeDialogue: null,
          activePuzzle: null,
          activeDrawer: null,
          isPaused: false,
        });
      },

      resetAllProgress: () =>
        set({
          playerName: '',
          screen: 'landing',
          activeMissionId: 'prologue',
          selectedMapNodeId: 'prologue',
          unlockedMissions: ['prologue'],
          completedMissions: [],
          collectedObjectIds: [],
          solvedPuzzles: [],
          completedChallenges: [],
          evidence: [],
          inventory: INITIAL_INVENTORY,
          activeDialogue: null,
          activePuzzle: null,
          activeDrawer: null,
          isPaused: false,
          interactPrompt: { visible: false },
          challengeHud: null,
          statusBanner: null,
          revealUnlocked: false,
          missionAccepted: false,
          packedItemIds: [],
        }),
    }),
    {
      name: 'last-transmission-save-v1',
      partialize: (state) => ({
        playerName: state.playerName,
        activeMissionId: state.activeMissionId,
        selectedMapNodeId: state.selectedMapNodeId,
        unlockedMissions: state.unlockedMissions,
        completedMissions: state.completedMissions,
        collectedObjectIds: state.collectedObjectIds,
        solvedPuzzles: state.solvedPuzzles,
        completedChallenges: state.completedChallenges,
        evidence: state.evidence,
        inventory: state.inventory,
        revealUnlocked: state.revealUnlocked,
        missionAccepted: state.missionAccepted,
        packedItemIds: state.packedItemIds,
      }),
    },
  ),
);

export { MISSIONS };
