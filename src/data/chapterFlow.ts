import type { MissionId, PuzzleId } from '../types/game';

export interface ChapterProgressSnapshot {
  collectedObjectIds: string[];
  solvedPuzzles: PuzzleId[];
  completedChallenges: Array<'ch3-timed' | 'ch4-security'>;
}

export type PropFlowStatus = 'active' | 'locked' | 'completed' | 'optional';

export interface PropFlowResult {
  status: PropFlowStatus;
  lockedReason?: string;
  shortLockHint?: string;
}

export interface ChapterStepItem {
  id: string;
  label: string;
  done: boolean;
}

export interface ChapterFlowSummary {
  missionId: MissionId;
  steps: ChapterStepItem[];
  currentStepIndex: number; // 0-based active step index, or steps.length when complete
  allStepsDone: boolean;
  currentObjectiveText: string;
}

function makeHelpers(progress: ChapterProgressSnapshot) {
  const hasObj = (id: string) => progress.collectedObjectIds.includes(id);
  const hasPuzzle = (id: PuzzleId) => progress.solvedPuzzles.includes(id);
  const hasChallenge = (id: 'ch3-timed' | 'ch4-security') =>
    progress.completedChallenges.includes(id);
  return { hasObj, hasPuzzle, hasChallenge };
}

export function getChapterFlowSummary(
  missionId: MissionId,
  progress: ChapterProgressSnapshot,
): ChapterFlowSummary {
  const { hasObj, hasPuzzle, hasChallenge } = makeHelpers(progress);

  if (missionId === 'prologue') {
    const done = hasPuzzle('prologue-transmission');
    const steps: ChapterStepItem[] = [
      {
        id: 'pro-1',
        label: 'Inspect the Encrypted Desk Terminal in the study alcove',
        done,
      },
    ];
    return {
      missionId,
      steps,
      currentStepIndex: done ? 1 : 0,
      allStepsDone: done,
      currentObjectiveText: done
        ? 'Transmission #00 reviewed. Proceed to Chapter 01: Mumbai.'
        : 'Examine the Encrypted Desk Terminal in the study alcove.',
    };
  }

  if (missionId === 'ch1') {
    const clueIds = ['ch1-tape', 'ch1-slip', 'ch1-tag'];
    const foundCount = clueIds.filter(hasObj).length;
    const step1Done = foundCount === clueIds.length;
    const step2Done = hasPuzzle('ch1-cipher');

    const steps: ChapterStepItem[] = [
      {
        id: 'ch1-step1',
        label: `Recover 3 hidden alley clues (${foundCount}/3 found)`,
        done: step1Done,
      },
      {
        id: 'ch1-step2',
        label: 'Decode the Field Notebook Caesar cipher on the workbench',
        done: step2Done,
      },
    ];

    const currentStepIndex = !step1Done ? 0 : !step2Done ? 1 : 2;
    return {
      missionId,
      steps,
      currentStepIndex,
      allStepsDone: step1Done && step2Done,
      currentObjectiveText: !step1Done
        ? `STEP 1 OF 2: Recover all 3 hidden alley clues (${foundCount}/3 found).`
        : !step2Done
          ? 'STEP 2 OF 2: Inspect the Field Notebook on the workbench and crack the Caesar cipher.'
          : 'Sector complete! Proceed to Chapter 02: Panvel Junction.',
    };
  }

  if (missionId === 'ch2') {
    const clueIds = ['ch2-ticket', 'ch2-logbook', 'ch2-cctv'];
    const foundCount = clueIds.filter(hasObj).length;
    const step1Done = foundCount === clueIds.length;
    const step2Done = hasPuzzle('ch2-memory');
    const step3Done = hasPuzzle('ch2-matching');

    const steps: ChapterStepItem[] = [
      {
        id: 'ch2-step1',
        label: `Collect 3 station clues: Ticket, Logbook & CCTV Still (${foundCount}/3)`,
        done: step1Done,
      },
      {
        id: 'ch2-step2',
        label: 'Unlock the 5-Symbol Relay Locker in the concierge hall',
        done: step2Done,
      },
      {
        id: 'ch2-step3',
        label: 'Reconstruct timestamps on the Witness & Evidence Board',
        done: step3Done,
      },
    ];

    const currentStepIndex = !step1Done ? 0 : !step2Done ? 1 : !step3Done ? 2 : 3;
    return {
      missionId,
      steps,
      currentStepIndex,
      allStepsDone: step1Done && step2Done && step3Done,
      currentObjectiveText: !step1Done
        ? `STEP 1 OF 3: Collect Ticket, Logbook & CCTV Still (${foundCount}/3 found).`
        : !step2Done
          ? 'STEP 2 OF 3: Solve the 5-Symbol Relay Locker in the southwest concierge hall.'
          : !step3Done
            ? 'STEP 3 OF 3: Match timestamps on the Witness & Evidence Board.'
            : 'Sector complete! Proceed to Chapter 03: Dead Signal.',
    };
  }

  if (missionId === 'ch3') {
    const step1Done = hasPuzzle('ch3-frequency');
    const step2Done = hasChallenge('ch3-timed');
    const step3Done = hasObj('ch3-repeater');

    const steps: ChapterStepItem[] = [
      {
        id: 'ch3-step1',
        label: 'Match carrier wave on the Corrupted Signal Tuner',
        done: step1Done,
      },
      {
        id: 'ch3-step2',
        label: 'Complete the Timed Signal Recovery beacons',
        done: step2Done,
      },
      {
        id: 'ch3-step3',
        label: 'Inspect the Hidden Buried Repeater in the northeast corner',
        done: step3Done,
      },
    ];

    const currentStepIndex = !step1Done ? 0 : !step2Done ? 1 : !step3Done ? 2 : 3;
    return {
      missionId,
      steps,
      currentStepIndex,
      allStepsDone: step1Done && step2Done && step3Done,
      currentObjectiveText: !step1Done
        ? 'STEP 1 OF 3: Calibrate the Corrupted Signal Tuner (southwest trunk table).'
        : !step2Done
          ? 'STEP 2 OF 3: Trigger and complete Timed Signal Recovery at the north lamp post.'
          : !step3Done
            ? 'STEP 3 OF 3: Recover the Hidden Buried Repeater in the northeast corner.'
            : 'Sector complete! Proceed to Chapter 04: The Missing File.',
    };
  }

  if (missionId === 'ch4') {
    const clueIds = ['ch4-keycard', 'ch4-blueprint'];
    const foundCount = clueIds.filter(hasObj).length;
    const step1Done = foundCount === clueIds.length;
    const step2Done = hasPuzzle('ch4-chronology');
    const step3Done = hasChallenge('ch4-security');

    const steps: ChapterStepItem[] = [
      {
        id: 'ch4-step1',
        label: `Collect Keycard (West Wing) & Grid Schematic (East Room) (${foundCount}/2)`,
        done: step1Done,
      },
      {
        id: 'ch4-step2',
        label: 'Solve the Timeline Logic Terminal in the West Wing',
        done: step2Done,
      },
      {
        id: 'ch4-step3',
        label: 'Disarm the 3-Node Security Override in the East Archive',
        done: step3Done,
      },
    ];

    const currentStepIndex = !step1Done ? 0 : !step2Done ? 1 : !step3Done ? 2 : 3;
    return {
      missionId,
      steps,
      currentStepIndex,
      allStepsDone: step1Done && step2Done && step3Done,
      currentObjectiveText: !step1Done
        ? `STEP 1 OF 3: Collect Facility Keycard & Grid Schematic (${foundCount}/2 found).`
        : !step2Done
          ? 'STEP 2 OF 3: Arrange the investigation timeline at the Timeline Logic Terminal.'
          : !step3Done
            ? 'STEP 3 OF 3: Disarm the 3-Node Security Override in the East Archive.'
            : 'Sector complete! Proceed to Chapter 05 on the Map or via Next Stage.',
    };
  }

  const ch5Done = hasPuzzle('ch5-decryption');
  return {
    missionId: 'ch5',
    steps: [
      {
        id: 'ch5-step1',
        label: 'Enter the 3 decryption keys to unlock the final transmission',
        done: ch5Done,
      },
    ],
    currentStepIndex: ch5Done ? 1 : 0,
    allStepsDone: ch5Done,
    currentObjectiveText: 'Enter the final decryption key to reveal the truth.',
  };
}

export function getPropFlowStatus(
  missionId: MissionId,
  propId: string,
  progress: ChapterProgressSnapshot,
): PropFlowResult {
  const { hasObj, hasPuzzle, hasChallenge } = makeHelpers(progress);

  if (missionId === 'prologue') {
    if (propId === 'prologue-terminal') {
      return {
        status: hasPuzzle('prologue-transmission') ? 'completed' : 'active',
      };
    }
    return { status: 'optional' };
  }

  if (missionId === 'ch1') {
    const clueIds = ['ch1-tape', 'ch1-slip', 'ch1-tag'];
    const foundCount = clueIds.filter(hasObj).length;
    const step1Done = foundCount === clueIds.length;

    if (clueIds.includes(propId)) {
      return { status: hasObj(propId) ? 'completed' : 'active' };
    }
    if (propId === 'ch1-notebook') {
      if (!step1Done) {
        return {
          status: 'locked',
          shortLockHint: `LOCKED — Collect 3 alley clues first (${foundCount}/3)`,
          lockedReason: `The Field Notebook stays sealed until you recover all 3 hidden alley clues (${foundCount}/3 found).`,
        };
      }
      return { status: hasPuzzle('ch1-cipher') ? 'completed' : 'active' };
    }
  }

  if (missionId === 'ch2') {
    const clueIds = ['ch2-ticket', 'ch2-logbook', 'ch2-cctv'];
    const foundCount = clueIds.filter(hasObj).length;
    const step1Done = foundCount === clueIds.length;
    const step2Done = hasPuzzle('ch2-memory');

    if (clueIds.includes(propId)) {
      return { status: hasObj(propId) ? 'completed' : 'active' };
    }
    if (propId === 'ch2-locker') {
      if (!step1Done) {
        return {
          status: 'locked',
          shortLockHint: `LOCKED — Collect 3 station clues first (${foundCount}/3)`,
          lockedReason: `Locker relay stays sealed until you gather the Ticket, Logbook & CCTV Still (${foundCount}/3 found).`,
        };
      }
      return { status: step2Done ? 'completed' : 'active' };
    }
    if (propId === 'ch2-board') {
      if (!step1Done) {
        return {
          status: 'locked',
          shortLockHint: `LOCKED — Complete Step 1 (${foundCount}/3 clues) & Step 2 first`,
          lockedReason: `Collect all 3 station clues (${foundCount}/3) and unlock the 5-Symbol Relay Locker before matching the evidence board.`,
        };
      }
      if (!step2Done) {
        return {
          status: 'locked',
          shortLockHint: 'LOCKED — Unlock the 5-Symbol Relay Locker (Step 2) first',
          lockedReason:
            'Unlock the 5-Symbol Relay Locker in the southwest concierge hall before reconstructing the Witness & Evidence Board.',
        };
      }
      return { status: hasPuzzle('ch2-matching') ? 'completed' : 'active' };
    }
  }

  if (missionId === 'ch3') {
    const step1Done = hasPuzzle('ch3-frequency');
    const step2Done = hasChallenge('ch3-timed');

    if (propId === 'ch3-tuner') {
      return { status: step1Done ? 'completed' : 'active' };
    }
    if (propId === 'ch3-beacon-console') {
      if (!step1Done) {
        return {
          status: 'locked',
          shortLockHint: 'LOCKED — Match Signal Tuner frequencies (Step 1) first',
          lockedReason:
            'Calibrate the Corrupted Signal Tuner (Step 1) on the southwest table before activating the relay beacons.',
        };
      }
      return { status: step2Done ? 'completed' : 'active' };
    }
    if (propId === 'ch3-repeater') {
      if (!step1Done) {
        return {
          status: 'locked',
          shortLockHint: 'LOCKED — Complete Step 1 (Tuner) & Step 2 (Beacons) first',
          lockedReason:
            'Match the Corrupted Signal Tuner (Step 1) and run the Timed Beacon Recovery (Step 2) before inspecting the buried repeater.',
        };
      }
      if (!step2Done) {
        return {
          status: 'locked',
          shortLockHint: 'LOCKED — Complete Timed Signal Recovery (Step 2) first',
          lockedReason:
            'Trigger and complete the Timed Signal Recovery at the north lamp post (Step 2) before recovering the buried repeater.',
        };
      }
      return { status: hasObj('ch3-repeater') ? 'completed' : 'active' };
    }
  }

  if (missionId === 'ch4') {
    const clueIds = ['ch4-keycard', 'ch4-blueprint'];
    const foundCount = clueIds.filter(hasObj).length;
    const step1Done = foundCount === clueIds.length;
    const step2Done = hasPuzzle('ch4-chronology');

    if (clueIds.includes(propId)) {
      return { status: hasObj(propId) ? 'completed' : 'active' };
    }
    if (propId === 'ch4-chronology-desk') {
      if (!step1Done) {
        return {
          status: 'locked',
          shortLockHint: `LOCKED — Collect Keycard & Schematic first (${foundCount}/2)`,
          lockedReason: `Recover both the Facility Keycard and Grid Schematic before accessing the Timeline Terminal (${foundCount}/2 found).`,
        };
      }
      return { status: step2Done ? 'completed' : 'active' };
    }
    if (propId === 'ch4-security-trigger') {
      if (!step1Done) {
        return {
          status: 'locked',
          shortLockHint: `LOCKED — Collect clues (${foundCount}/2) & solve Timeline first`,
          lockedReason: `Collect both facility clues (${foundCount}/2) and verify the Timeline Logic Terminal before overriding the security grid.`,
        };
      }
      if (!step2Done) {
        return {
          status: 'locked',
          shortLockHint: 'LOCKED — Solve Timeline Logic Terminal (Step 2) first',
          lockedReason:
            'Complete the Timeline Logic Terminal in the West Wing (Step 2) before disarming the 3-Node Security Override.',
        };
      }
      return { status: hasChallenge('ch4-security') ? 'completed' : 'active' };
    }
  }

  return { status: 'active' };
}
