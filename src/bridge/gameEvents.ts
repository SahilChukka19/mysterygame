import type { DialogueLine, MissionId, PuzzleId } from '../types/game';

export type SoundKey =
  | 'ui_click'
  | 'step'
  | 'interact'
  | 'clue'
  | 'locked'
  | 'radio_static'
  | 'cipher_tick'
  | 'alarm'
  | 'error'
  | 'success'
  | 'reveal_chime';

export interface GameEventMap {
  'scene:pause': { paused: boolean };
  'scene:sync-progress': {
    collectedIds: string[];
    solvedPuzzles: PuzzleId[];
    completedChallenges: Array<'ch3-timed' | 'ch4-security'>;
  };
  'scene:restart-challenge': undefined;

  'phaser:ready': { missionId: MissionId };
  'phaser:player-moved': { x: number; y: number };
  'phaser:interact-prompt': {
    visible: boolean;
    objectId?: string;
    label?: string;
    hintKey?: 'SPACE' | 'E';
    locked?: boolean;
    lockReason?: string;
  };
  'phaser:dialogue': {
    title: string;
    lines: DialogueLine[];
    evidence?: {
      id: string;
      missionId: MissionId;
      title: string;
      timestampLabel: string;
      summary: string;
      detailText?: string;
    };
    inventory?: {
      id: string;
      name: string;
      description: string;
      tag: string;
    };
    collectObjectId?: string;
    openPuzzle?: PuzzleId;
    completeMission?: MissionId;
    unlockMission?: MissionId;
  };
  'phaser:open-puzzle': { puzzleId: PuzzleId };
  'phaser:challenge-hud': {
    active: boolean;
    title: string;
    secondsLeft: number;
    completedCount: number;
    totalCount: number;
    statusText: string;
    failed?: boolean;
  };
  'phaser:challenge-complete': {
    missionId: MissionId;
    challengeType: 'ch3-timed' | 'ch4-security';
  };
  'phaser:watcher-glimpse': { message: string };
  'phaser:play-sfx': { key: SoundKey };
}

type EventHandler<K extends keyof GameEventMap> = (
  payload: GameEventMap[K],
) => void;

class TypedEventBus {
  private listeners = new Map<keyof GameEventMap, Set<EventHandler<never>>>();

  on<K extends keyof GameEventMap>(
    event: K,
    handler: EventHandler<K>,
  ): () => void {
    let set = this.listeners.get(event);
    if (!set) {
      set = new Set();
      this.listeners.set(event, set);
    }
    set.add(handler as EventHandler<never>);
    return () => this.off(event, handler);
  }

  off<K extends keyof GameEventMap>(event: K, handler: EventHandler<K>): void {
    const set = this.listeners.get(event);
    if (!set) return;
    set.delete(handler as EventHandler<never>);
  }

  emit<K extends keyof GameEventMap>(
    event: K,
    ...args: GameEventMap[K] extends undefined ? [] : [GameEventMap[K]]
  ): void {
    const set = this.listeners.get(event);
    if (!set) return;
    const payload = args[0] as GameEventMap[K];
    set.forEach((handler) => {
      (handler as EventHandler<K>)(payload);
    });
  }
}

export const gameEvents = new TypedEventBus();
