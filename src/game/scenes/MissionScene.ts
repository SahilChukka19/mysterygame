import Phaser from 'phaser';
import { gameEvents } from '../../bridge/gameEvents';
import {
  getPropFlowStatus,
  type ChapterProgressSnapshot,
} from '../../data/chapterFlow';
import { MISSIONS, personalizeText } from '../../data/missions';
import type { DialogueLine, MissionDefinition, PuzzleId } from '../../types/game';
import {
  preloadPackAtlases,
  registerPackAtlasFrames,
} from '../assets/assetRegistry';
import { CHAPTER_ASSET_MAP } from '../assets/chapterAssetMap';
import { GAME_WIDTH } from '../config';
import { IsoPlayerCharacter } from '../entities/IsoPlayerCharacter';
import type { IsoLightRig } from '../iso/IsoLightRig';
import { isoDepth, isoToScreen } from '../iso/isoMath';
import type { IsoEnvironmentResult } from '../iso/IsoRoomBuilder';
import { ensureAlleyTextures } from '../sprites/alleyAssets';
import { ensureGameTextures } from '../sprites/proceduralAssets';
import {
  buildChapter1BallardAlleyIso,
  CH1_ISO_ORIGIN_X,
  CH1_ISO_ORIGIN_Y,
  CH1_WORLD_BOUNDS,
} from './BallardAlleyIsoLayout';
import {
  buildCh2PanvelStationIso,
  buildCh3OutskirtsIso,
  buildCh4FacilityIso,
  buildPrologueIsoScene,
} from './isoChapterLayouts';

interface MissionSceneInitData {
  mission: MissionDefinition;
  playerName: string;
  collectedObjectIds: string[];
  solvedPuzzles: PuzzleId[];
  completedChallenges: Array<'ch3-timed' | 'ch4-security'>;
}

export class MissionScene extends Phaser.Scene {
  private mission: MissionDefinition = MISSIONS[0];
  private playerName = 'Investigator';
  private collectedIds = new Set<string>();
  private solvedPuzzles = new Set<PuzzleId>();
  private completedChallenges = new Set<'ch3-timed' | 'ch4-security'>();

  private isoPlayer!: IsoPlayerCharacter;
  private isoEnv!: IsoEnvironmentResult;
  private isoLighting!: IsoLightRig;
  private isoOriginX = 480;
  private isoOriginY = 220;
  private isoWatcherPos?: { u: number; v: number };
  private watcherSprite?: Phaser.GameObjects.Sprite;
  private watcherTriggered = false;

  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd!: {
    W: Phaser.Input.Keyboard.Key;
    A: Phaser.Input.Keyboard.Key;
    S: Phaser.Input.Keyboard.Key;
    D: Phaser.Input.Keyboard.Key;
  };
  private keySpace!: Phaser.Input.Keyboard.Key;
  private keyE!: Phaser.Input.Keyboard.Key;

  private isPausedByUI = false;
  private activePromptKey = '';
  private lastCoordEmit = 0;
  private lastStepSfx = 0;

  // Chapter 3 & 4 isometric challenge state
  private challengeActive = false;
  private challengeType: 'ch3-timed' | 'ch4-security' | null = null;
  private challengeTimer = 0;
  private challengeFailedAttempts = 0;
  private challengeTargets: Array<{
    id: string;
    order: number;
    u: number;
    v: number;
    sprite: Phaser.GameObjects.Sprite;
    glow: Phaser.GameObjects.Arc;
    label: Phaser.GameObjects.Text;
    done: boolean;
  }> = [];
  private challengeHazards: Array<{
    u: number;
    v: number;
    vu: number;
    vv: number;
    minU: number;
    maxU: number;
    minV: number;
    maxV: number;
    obj: Phaser.GameObjects.Arc | Phaser.GameObjects.Rectangle;
  }> = [];
  private hazardCooldown = 0;

  private unsubs: Array<() => void> = [];

  constructor() {
    super({ key: 'MissionScene' });
  }

  preload(): void {
    const packs = CHAPTER_ASSET_MAP[this.mission.id]?.packs ?? ['foundations'];
    preloadPackAtlases(this, packs);
  }

  init(data?: MissionSceneInitData): void {
    if (data?.mission) this.mission = data.mission;
    if (data?.playerName) this.playerName = data.playerName;
    this.collectedIds = new Set(data?.collectedObjectIds ?? []);
    this.solvedPuzzles = new Set(data?.solvedPuzzles ?? []);
    this.completedChallenges = new Set(data?.completedChallenges ?? []);

    this.watcherSprite = undefined;
    this.watcherTriggered = false;
    this.isoWatcherPos = undefined;
    this.isPausedByUI = false;
    this.activePromptKey = '';
    this.challengeActive = false;
    this.challengeType = null;
    this.challengeTargets = [];
    this.challengeHazards = [];
    this.hazardCooldown = 0;
  }

  create(): void {
    const packs = CHAPTER_ASSET_MAP[this.mission.id]?.packs ?? ['foundations'];
    registerPackAtlasFrames(this, packs);
    ensureGameTextures(this, this.mission.theme.accentColor);
    ensureAlleyTextures(this);

    let spawn = { u: 2, v: 2 };
    let bounds = { x: 0, y: 0, width: 1024, height: 640 };
    let zoom = 1.1;

    if (this.mission.id === 'ch1') {
      const res = buildChapter1BallardAlleyIso(this, {
        collectClue: (id, title, lines) => this.collectAndTalk(id, title, lines),
        openNotebookCipher: () => {
          gameEvents.emit('phaser:dialogue', {
            title: 'Abandoned Field Notebook',
            lines: [
              {
                speaker: 'THE INVESTIGATOR',
                text: 'A worn leather ledger resting on the sorting workbench. Its inner page holds a Caesar-shifted cipher (shift of 3).',
              },
            ],
            openPuzzle: 'ch1-cipher',
          });
        },
        isCollected: (id) => this.collectedIds.has(id),
      });
      this.isoOriginX = CH1_ISO_ORIGIN_X;
      this.isoOriginY = CH1_ISO_ORIGIN_Y;
      this.isoEnv = res.env;
      this.isoLighting = res.lighting;
      this.isoWatcherPos = res.watcher;
      spawn = res.spawn;
      bounds = CH1_WORLD_BOUNDS;
      zoom = 1.12;
    } else if (this.mission.id === 'prologue') {
      const res = buildPrologueIsoScene(this, {
        openPuzzle: (puzzleId) => gameEvents.emit('phaser:open-puzzle', { puzzleId }),
        emitDialogue: (title, lines) => this.emitDialogue(title, lines),
        isCollected: (id) => this.collectedIds.has(id),
      });
      this.isoOriginX = res.originX;
      this.isoOriginY = res.originY;
      this.isoEnv = res.env;
      this.isoLighting = res.lighting;
      spawn = res.spawn;
      bounds = res.worldBounds;
      zoom = res.zoom;
    } else if (this.mission.id === 'ch2') {
      const res = buildCh2PanvelStationIso(this, {
        collectClue: (id, title, lines) => this.collectAndTalk(id, title, lines),
        openPuzzle: (puzzleId) => gameEvents.emit('phaser:open-puzzle', { puzzleId }),
        isCollected: (id) => this.collectedIds.has(id),
      });
      this.isoOriginX = res.originX;
      this.isoOriginY = res.originY;
      this.isoEnv = res.env;
      this.isoLighting = res.lighting;
      this.isoWatcherPos = res.watcher;
      spawn = res.spawn;
      bounds = res.worldBounds;
      zoom = res.zoom;
    } else if (this.mission.id === 'ch3') {
      const res = buildCh3OutskirtsIso(this, {
        collectClue: (id, title, lines) => this.collectAndTalk(id, title, lines),
        openPuzzle: (puzzleId) => gameEvents.emit('phaser:open-puzzle', { puzzleId }),
        startTimedChallenge: () => {
          if (this.completedChallenges.has('ch3-timed')) {
            this.emitDialogue('Relay Array Online', [
              {
                speaker: 'THE OPERATOR',
                text: 'All three roadside beacons are already synced, {{NAME}}. Inspect the buried repeater to the east.',
              },
            ]);
            return;
          }
          this.startCh3TimedChallenge();
        },
        isCollected: (id) => this.collectedIds.has(id),
      });
      this.isoOriginX = res.originX;
      this.isoOriginY = res.originY;
      this.isoEnv = res.env;
      this.isoLighting = res.lighting;
      this.isoWatcherPos = res.watcher;
      spawn = res.spawn;
      bounds = res.worldBounds;
      zoom = res.zoom;
    } else if (this.mission.id === 'ch4') {
      const res = buildCh4FacilityIso(this, {
        collectClue: (id, title, lines) => this.collectAndTalk(id, title, lines),
        openPuzzle: (puzzleId) => gameEvents.emit('phaser:open-puzzle', { puzzleId }),
        startSecurityBoss: () => {
          if (this.completedChallenges.has('ch4-security')) {
            this.emitDialogue('Vault Unsealed', [
              {
                speaker: 'CASE FILE',
                text: 'Security grid disarmed. Dossier "Subject {{NAME}}" confirms the entire investigation was crafted for you. Head to Chapter 5 on the World Map!',
              },
            ]);
            return;
          }
          this.startCh4SecurityBoss();
        },
        isCollected: (id) => this.collectedIds.has(id),
      });
      this.isoOriginX = res.originX;
      this.isoOriginY = res.originY;
      this.isoEnv = res.env;
      this.isoLighting = res.lighting;
      this.isoWatcherPos = res.watcher;
      spawn = res.spawn;
      bounds = res.worldBounds;
      zoom = res.zoom;
    }

    this.cameras.main.setBounds(bounds.x, bounds.y, bounds.width, bounds.height);
    this.cameras.main.setZoom(zoom);

    this.isoPlayer = new IsoPlayerCharacter(
      this,
      spawn.u,
      spawn.v,
      this.isoOriginX,
      this.isoOriginY,
    );

    if (this.isoWatcherPos) {
      const ws = isoToScreen(
        this.isoWatcherPos.u,
        this.isoWatcherPos.v,
        this.isoOriginX,
        this.isoOriginY,
      );
      this.placeWatcher(
        ws.x,
        ws.y,
        isoDepth(this.isoWatcherPos.u, this.isoWatcherPos.v, 100, 0),
      );
    }

    this.cameras.main.startFollow(this.isoPlayer.sprite, true, 0.1, 0.1);
    this.buildAtmosphere();
    this.setupControls();
    this.setupBridgeListeners();
    this.refreshPropMarkers();

    this.cameras.main.fadeIn(280, 7, 10, 15);

    gameEvents.emit('phaser:ready', { missionId: this.mission.id });
    gameEvents.emit('phaser:player-moved', {
      x: this.isoPlayer.screenX,
      y: this.isoPlayer.screenY,
    });

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.cleanup();
    });
  }

  update(time: number, delta: number): void {
    if (!this.isoPlayer || !this.isoEnv) return;

    const dtSec = delta / 1000;
    if (!this.isPausedByUI) {
      this.handleIsoMovement(time, dtSec);
      this.updateIsoWatcherProximity();
      this.updateIsoInteractables();
      this.updateChallengeLoop(time, dtSec);
    }

    this.isoLighting?.update(
      time,
      this.isoPlayer.screenX,
      this.isoPlayer.screenY,
      this.isoPlayer.facing,
    );
  }

  private handleIsoMovement(time: number, dtSec: number): void {
    let vx = 0;
    let vy = 0;
    if (this.cursors.left.isDown || this.wasd.A.isDown) vx -= 1;
    if (this.cursors.right.isDown || this.wasd.D.isDown) vx += 1;
    if (this.cursors.up.isDown || this.wasd.W.isDown) vy -= 1;
    if (this.cursors.down.isDown || this.wasd.S.isDown) vy += 1;

    if (vx !== 0 && vy !== 0) {
      const n = Math.SQRT1_2;
      vx *= n;
      vy *= n;
    }

    const moving = this.isoPlayer.updateMovement(
      dtSec,
      vx,
      vy,
      this.isoEnv.walkableZones,
      this.isoEnv.colliders,
    );

    if (moving && time - this.lastStepSfx > 330) {
      this.lastStepSfx = time;
      gameEvents.emit('phaser:play-sfx', { key: 'step' });
    }

    if (time - this.lastCoordEmit > 110) {
      this.lastCoordEmit = time;
      gameEvents.emit('phaser:player-moved', {
        x: this.isoPlayer.screenX,
        y: this.isoPlayer.screenY,
      });
    }
  }

  private updateIsoWatcherProximity(): void {
    if (!this.watcherSprite || this.watcherTriggered || !this.isoWatcherPos) return;
    const dist = Math.hypot(
      this.isoPlayer.u - this.isoWatcherPos.u,
      this.isoPlayer.v - this.isoWatcherPos.v,
    );
    if (dist < 2.25) {
      this.watcherTriggered = true;
      gameEvents.emit('phaser:play-sfx', { key: 'radio_static' });
      gameEvents.emit('phaser:watcher-glimpse', {
        message: 'A hooded silhouette watches from the mist—and vanishes before you can reach them.',
      });
      this.tweens.add({
        targets: this.watcherSprite,
        alpha: 0,
        y: this.watcherSprite.y - 16,
        duration: 650,
        ease: 'Quad.easeOut',
        onComplete: () => this.watcherSprite?.destroy(),
      });
    }
  }

  private updateIsoInteractables(): void {
    let closest = null as (typeof this.isoEnv.props)[number] | null;
    let bestDist = Number.POSITIVE_INFINITY;

    for (const item of this.isoEnv.props) {
      const inter = item.spec.interactive;
      if (!inter || !item.sprite.visible) continue;
      if (inter.collectible && this.collectedIds.has(item.spec.id)) continue;

      const d = Math.hypot(
        this.isoPlayer.u - item.spec.u,
        this.isoPlayer.v - item.spec.v,
      );
      const limit = inter.maxDistIso ?? 1.15;
      if (d <= limit && d < bestDist) {
        bestDist = d;
        closest = item;
      }
    }

    const progress = this.getProgressSnapshot();
    const flow = closest
      ? getPropFlowStatus(this.mission.id, closest.spec.id, progress)
      : null;
    const isLocked = flow?.status === 'locked';
    const nextPromptKey = closest
      ? `${closest.spec.id}:${flow?.status ?? 'active'}:${flow?.shortLockHint ?? ''}`
      : '';

    if (nextPromptKey !== this.activePromptKey) {
      this.activePromptKey = nextPromptKey;
      gameEvents.emit('phaser:interact-prompt', {
        visible: Boolean(closest),
        objectId: closest?.spec.id,
        label: closest?.spec.interactive?.label,
        hintKey: 'E',
        locked: isLocked,
        lockReason: flow?.shortLockHint,
      });
    }

    if (
      closest &&
      (Phaser.Input.Keyboard.JustDown(this.keyE) ||
        Phaser.Input.Keyboard.JustDown(this.keySpace))
    ) {
      if (isLocked) {
        gameEvents.emit('phaser:play-sfx', { key: 'locked' });
        gameEvents.emit('phaser:watcher-glimpse', {
          message:
            flow?.lockedReason ??
            'Complete the earlier objective steps in this sector first.',
        });
        return;
      }
      closest.spec.interactive?.onInteract();
    }
  }

  private getProgressSnapshot(): ChapterProgressSnapshot {
    return {
      collectedObjectIds: Array.from(this.collectedIds),
      solvedPuzzles: Array.from(this.solvedPuzzles),
      completedChallenges: Array.from(this.completedChallenges),
    };
  }

  private refreshPropMarkers(): void {
    if (!this.isoEnv) return;
    const progress = this.getProgressSnapshot();
    for (const item of this.isoEnv.props) {
      if (!item.glint && !item.lockMarker) continue;
      if (item.spec.interactive?.collectible && this.collectedIds.has(item.spec.id)) {
        item.glint?.setVisible(false);
        item.lockMarker?.setVisible(false);
        continue;
      }
      const flow = getPropFlowStatus(this.mission.id, item.spec.id, progress);
      item.glint?.setVisible(flow.status === 'active');
      item.lockMarker?.setVisible(flow.status === 'locked');
    }
  }

  private startCh3TimedChallenge(): void {
    if (this.challengeActive) return;
    this.endChallengeVisuals();
    this.challengeActive = true;
    this.challengeType = 'ch3-timed';
    this.challengeTimer = this.challengeFailedAttempts >= 2 ? 48 : 35;

    const specs = [
      { id: 'b1', order: 1, u: 2.3, v: 1.5, label: 'BEACON 1' },
      { id: 'b2', order: 2, u: 5.2, v: 3.1, label: 'BEACON 2' },
      { id: 'b3', order: 3, u: 8.1, v: 2.4, label: 'BEACON 3' },
    ];
    specs.forEach((s) => this.spawnChallengeNode(s, 0x5aa397, 'relay-beacon'));

    const spd = this.challengeFailedAttempts >= 2 ? 1.1 : 1.75;
    const h1Pos = isoToScreen(3.8, 2.5, this.isoOriginX, this.isoOriginY);
    const h2Pos = isoToScreen(6.6, 2.6, this.isoOriginX, this.isoOriginY);
    const h1 = this.add.circle(h1Pos.x, h1Pos.y, 28, 0xc05656, 0.3).setStrokeStyle(2, 0xd96b6b, 0.8).setDepth(320);
    const h2 = this.add.circle(h2Pos.x, h2Pos.y, 28, 0xc05656, 0.3).setStrokeStyle(2, 0xd96b6b, 0.8).setDepth(320);

    this.challengeHazards.push(
      { u: 3.8, v: 2.5, vu: 0, vv: spd, minU: 3.5, maxU: 4.1, minV: 1.0, maxV: 4.2, obj: h1 },
      { u: 6.6, v: 2.6, vu: spd, vv: 0, minU: 5.5, maxU: 8.6, minV: 2.2, maxV: 3.0, obj: h2 },
    );
    gameEvents.emit('phaser:play-sfx', { key: 'alarm' });
  }

  private startCh4SecurityBoss(): void {
    if (this.challengeActive) return;
    this.endChallengeVisuals();
    this.challengeActive = true;
    this.challengeType = 'ch4-security';
    this.challengeTimer = this.challengeFailedAttempts >= 2 ? 55 : 40;

    const specs = [
      { id: 'sec-alpha', order: 1, u: 6.5, v: 2.5, label: '1: ALPHA' },
      { id: 'sec-beta', order: 2, u: 8.4, v: 1.8, label: '2: BETA' },
      { id: 'sec-gamma', order: 3, u: 8.4, v: 4.6, label: '3: GAMMA' },
    ];
    specs.forEach((s) => this.spawnChallengeNode(s, 0xc97f4c, 'security-node'));

    const spd = this.challengeFailedAttempts >= 2 ? 1.1 : 1.85;
    const b1Pos = isoToScreen(7.4, 2.2, this.isoOriginX, this.isoOriginY);
    const b2Pos = isoToScreen(7.5, 4.1, this.isoOriginX, this.isoOriginY);
    const beam1 = this.add.circle(b1Pos.x, b1Pos.y, 24, 0xd9534f, 0.42).setStrokeStyle(2, 0xf27975, 0.9).setDepth(320);
    const beam2 = this.add.circle(b2Pos.x, b2Pos.y, 24, 0xd9534f, 0.42).setStrokeStyle(2, 0xf27975, 0.9).setDepth(320);

    this.challengeHazards.push(
      { u: 7.4, v: 2.2, vu: spd, vv: 0, minU: 6.3, maxU: 9.4, minV: 1.9, maxV: 2.5, obj: beam1 },
      { u: 7.5, v: 4.1, vu: 0, vv: spd, minU: 7.2, maxU: 7.8, minV: 1.6, maxV: 5.0, obj: beam2 },
    );
    gameEvents.emit('phaser:play-sfx', { key: 'alarm' });
  }

  private spawnChallengeNode(
    spec: { id: string; order: number; u: number; v: number; label: string },
    color: number,
    texture: string,
  ): void {
    const pos = isoToScreen(spec.u, spec.v, this.isoOriginX, this.isoOriginY);
    const d = isoDepth(spec.u, spec.v, 100, 1);
    const glow = this.add.circle(pos.x, pos.y, 26, color, 0.25).setDepth(d - 1);
    const sprite = this.add.sprite(pos.x, pos.y - 8, texture).setDepth(d);
    const label = this.add
      .text(pos.x, pos.y - 34, spec.label, {
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '10px',
        color: '#f4ede2',
        backgroundColor: '#0b1016dd',
        padding: { x: 6, y: 2 },
      })
      .setOrigin(0.5)
      .setDepth(d + 5);

    this.challengeTargets.push({ ...spec, sprite, glow, label, done: false });
  }

  private updateChallengeLoop(time: number, dtSec: number): void {
    if (!this.challengeActive) return;
    this.challengeTimer -= dtSec;

    for (const h of this.challengeHazards) {
      h.u += h.vu * dtSec;
      h.v += h.vv * dtSec;
      if (h.u <= h.minU || h.u >= h.maxU) h.vu *= -1;
      if (h.v <= h.minV || h.v >= h.maxV) h.vv *= -1;

      const hp = isoToScreen(h.u, h.v, this.isoOriginX, this.isoOriginY);
      h.obj.setPosition(hp.x, hp.y);

      if (
        time > this.hazardCooldown &&
        Math.hypot(this.isoPlayer.u - h.u, this.isoPlayer.v - h.v) < 0.6
      ) {
        this.hazardCooldown = time + 1100;
        this.challengeTimer = Math.max(0, this.challengeTimer - 2.5);
        gameEvents.emit('phaser:play-sfx', { key: 'alarm' });
        this.cameras.main.shake(140, 0.005);
      }
    }

    const nextOrder = this.challengeTargets.filter((t) => t.done).length + 1;
    for (const target of this.challengeTargets) {
      if (target.done) continue;
      const d = Math.hypot(this.isoPlayer.u - target.u, this.isoPlayer.v - target.v);

      if (
        d <= 0.85 &&
        (this.challengeType === 'ch3-timed' ||
          Phaser.Input.Keyboard.JustDown(this.keyE) ||
          Phaser.Input.Keyboard.JustDown(this.keySpace))
      ) {
        if (this.challengeType === 'ch4-security' && target.order !== nextOrder) {
          gameEvents.emit('phaser:play-sfx', { key: 'error' });
          gameEvents.emit('phaser:challenge-hud', {
            active: true,
            title: 'SECURITY GRID OVERRIDE',
            secondsLeft: Math.ceil(this.challengeTimer),
            completedCount: nextOrder - 1,
            totalCount: 3,
            statusText: 'WRONG ORDER! Disable nodes ALPHA → BETA → GAMMA.',
          });
          continue;
        }

        target.done = true;
        target.glow.setFillStyle(0x4e8c6f, 0.3);
        target.sprite.setTint(0x6bd49c);
        target.label.setText('OFFLINE');
        gameEvents.emit('phaser:play-sfx', { key: 'success' });
      }
    }

    const doneCount = this.challengeTargets.filter((t) => t.done).length;
    if (doneCount === this.challengeTargets.length) {
      const completedType = this.challengeType!;
      this.completedChallenges.add(completedType);
      this.endChallengeVisuals();
      this.refreshPropMarkers();
      gameEvents.emit('phaser:challenge-hud', {
        active: false,
        title: '',
        secondsLeft: 0,
        completedCount: 3,
        totalCount: 3,
        statusText: '',
      });
      gameEvents.emit('phaser:challenge-complete', {
        missionId: this.mission.id,
        challengeType: completedType,
      });
      return;
    }

    if (this.challengeTimer <= 0) {
      this.challengeFailedAttempts += 1;
      const failedType = this.challengeType!;
      this.endChallengeVisuals();
      gameEvents.emit('phaser:play-sfx', { key: 'error' });
      gameEvents.emit('phaser:challenge-hud', {
        active: true,
        title:
          failedType === 'ch3-timed'
            ? 'SIGNAL RECOVERY TIMED OUT'
            : 'SECURITY LOCKDOWN TRIGGERED',
        secondsLeft: 0,
        completedCount: doneCount,
        totalCount: 3,
        statusText:
          this.challengeFailedAttempts >= 2
            ? 'Operator assist ready: extended timer & slower sweep enabled on retry.'
            : 'Timer expired. Press Retry to try again.',
        failed: true,
      });
      return;
    }

    gameEvents.emit('phaser:challenge-hud', {
      active: true,
      title:
        this.challengeType === 'ch3-timed'
          ? 'TIMED SIGNAL RECOVERY'
          : 'SECURITY SYSTEM OVERRIDE (ALPHA → BETA → GAMMA)',
      secondsLeft: Math.ceil(this.challengeTimer),
      completedCount: doneCount,
      totalCount: 3,
      statusText:
        this.challengeType === 'ch3-timed'
          ? 'Walk near all 3 roadside beacons before the carrier collapses!'
          : 'Press [E] / [SPACE] at nodes in sequence: ALPHA → BETA → GAMMA.',
    });
  }

  private endChallengeVisuals(): void {
    this.challengeActive = false;
    this.challengeTargets.forEach((t) => {
      t.sprite.destroy();
      t.glow.destroy();
      t.label.destroy();
    });
    this.challengeTargets = [];
    this.challengeHazards.forEach((h) => h.obj.destroy());
    this.challengeHazards = [];
  }

  private placeWatcher(x: number, y: number, depth: number): void {
    this.watcherSprite = this.add
      .sprite(x, y, 'watcher-figure')
      .setOrigin(0.5, 0.9)
      .setAlpha(0.78)
      .setDepth(depth);
    this.tweens.add({
      targets: this.watcherSprite,
      alpha: { from: 0.45, to: 0.85 },
      duration: 1600,
      yoyo: true,
      repeat: -1,
    });
  }

  private collectAndTalk(
    objectId: string,
    title: string,
    lines: DialogueLine[],
  ): void {
    this.collectedIds.add(objectId);
    const isoNode = this.isoEnv?.props.find((p) => p.spec.id === objectId);
    if (isoNode) {
      isoNode.sprite.setVisible(false).setActive(false);
      isoNode.glint?.setVisible(false);
      isoNode.lockMarker?.setVisible(false);
    }
    this.refreshPropMarkers();

    gameEvents.emit('phaser:play-sfx', { key: 'clue' });
    gameEvents.emit('phaser:interact-prompt', { visible: false });
    this.emitDialogue(title, lines, objectId);
  }

  private emitDialogue(
    title: string,
    lines: DialogueLine[],
    collectObjectId?: string,
  ): void {
    gameEvents.emit('phaser:dialogue', {
      title,
      lines: lines.map((l) => ({
        ...l,
        text: personalizeText(l.text, this.playerName),
      })),
      collectObjectId,
    });
  }

  private buildAtmosphere(): void {
    const { rainIntensity, fogAlpha } = this.mission.theme;

    if (fogAlpha > 0) {
      for (let i = 0; i < 7; i += 1) {
        const wisp = this.add
          .image(110 + i * 175, 160 + (i % 2) * 260, 'fog-wisp')
          .setScale(3.0)
          .setAlpha(Math.min(0.12, fogAlpha))
          .setScrollFactor(0.75)
          .setDepth(460);
        this.tweens.add({
          targets: wisp,
          x: wisp.x + (i % 2 === 0 ? 45 : -45),
          duration: 6000 + i * 700,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut',
        });
      }
    }

    if (rainIntensity !== 'none') {
      const qty = rainIntensity === 'heavy' ? 7 : 3;
      this.add
        .particles(0, 0, 'raindrop', {
          x: { min: -40, max: GAME_WIDTH + 60 },
          y: -20,
          lifespan: 900,
          speedY: { min: 440, max: 600 },
          speedX: { min: -85, max: -45 },
          quantity: qty,
          frequency: 32,
          alpha: { start: 0.42, end: 0.08 },
        })
        .setScrollFactor(0)
        .setDepth(470);
    }
  }

  private setupControls(): void {
    if (!this.input.keyboard) return;
    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = {
      W: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
      A: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
      S: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
      D: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
    };
    this.keySpace = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    this.keyE = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
  }

  private setupBridgeListeners(): void {
    this.unsubs.push(
      gameEvents.on('scene:pause', ({ paused }) => {
        this.isPausedByUI = paused;
      }),
      gameEvents.on(
        'scene:sync-progress',
        ({ collectedIds, solvedPuzzles, completedChallenges }) => {
          this.collectedIds = new Set(collectedIds);
          this.solvedPuzzles = new Set(solvedPuzzles);
          this.completedChallenges = new Set(completedChallenges);
          this.activePromptKey = '';
          this.refreshPropMarkers();
        },
      ),
      gameEvents.on('scene:restart-challenge', () => {
        if (this.mission.id === 'ch3') this.startCh3TimedChallenge();
        if (this.mission.id === 'ch4') this.startCh4SecurityBoss();
      }),
    );
  }

  private cleanup(): void {
    this.unsubs.forEach((u) => u());
    this.unsubs = [];
    this.isoLighting?.destroy();
    this.endChallengeVisuals();
  }
}
