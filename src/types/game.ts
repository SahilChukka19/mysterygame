export type GameScreen =
  | 'landing'
  | 'name-entry'
  | 'map'
  | 'scene'
  | 'final-chapter'
  | 'final-reveal';

export type MissionId = 'prologue' | 'ch1' | 'ch2' | 'ch3' | 'ch4' | 'ch5';

export type PuzzleId =
  | 'prologue-transmission'
  | 'ch1-cipher'
  | 'ch2-memory'
  | 'ch2-matching'
  | 'ch3-frequency'
  | 'ch4-chronology'
  | 'ch5-decryption';

export type MissionStatus = 'locked' | 'unlocked' | 'completed';

export interface Coordinates {
  x: number;
  y: number;
}

export interface DialogueLine {
  speaker: 'THE INVESTIGATOR' | 'THE UNKNOWN' | 'THE OPERATOR' | 'CASE FILE' | 'SYSTEM';
  text: string;
}

export interface EvidenceItem {
  id: string;
  missionId: MissionId;
  title: string;
  timestampLabel: string;
  summary: string;
  detailText?: string;
  collectedAt: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  description: string;
  tag: string;
}

export interface ActiveDialogue {
  title: string;
  lines: DialogueLine[];
  currentIndex: number;
  onCompleteEvent?: {
    addEvidence?: Omit<EvidenceItem, 'collectedAt'>;
    addInventory?: InventoryItem;
    markObjectCollected?: string;
    openPuzzle?: PuzzleId;
    completeMission?: MissionId;
    unlockMission?: MissionId;
  };
}

export interface MissionDefinition {
  id: MissionId;
  chapterLabel: string;
  title: string;
  mapLabel: string;
  regionTag: string;
  concealedOnMap?: boolean;
  mapPosition: Coordinates;
  coordinatesLabel: string;
  operatorBrief: string;
  objectiveSummary: string;
  sceneSize: { width: number; height: number };
  theme: {
    floorColor: number;
    wallColor: number;
    accentColor: number;
    rainIntensity: 'none' | 'light' | 'heavy';
    fogAlpha: number;
    ambientLabel: string;
  };
}

export interface TimedChallengeHud {
  active: boolean;
  title: string;
  secondsLeft: number;
  completedCount: number;
  totalCount: number;
  statusText: string;
  failed?: boolean;
}
