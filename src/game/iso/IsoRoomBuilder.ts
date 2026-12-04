import Phaser from 'phaser';
import {
  getAtlasTextureKey,
  getAssetMeta,
  getCalibratedScale,
  getNormalizedPivot,
} from '../assets/assetRegistry';
import {
  ISO_ORIGIN_PX_X,
  ISO_ORIGIN_PX_Y,
  isoDepth,
  isoToScreen,
  type IsoBoxCollider,
} from './isoMath';

export interface IsoTilePlacement {
  tile: string; // Foundations frame name, e.g. 'floor_stone_aged', 'wall_primary_u'
  u: number;
  v: number;
  tint?: number;
  alpha?: number;
  /** Optional depth override or bias for walls/fences/edges */
  depthBias?: number;
}

export interface IsoPropPlacement {
  id: string; // Unique instance id in scene
  assetId: string; // Registry id, e.g. 'sorting:stamping_workbench'
  u: number;
  v: number;
  scale?: number;
  lift?: number; // Vertical lift in pixels (e.g. item placed on top of table)
  tint?: number;
  flipX?: boolean;
  /** Isometric solid collision footprint half-extents in (u, v) units */
  solidFootprint?: { halfU: number; halfV: number };
  /** Optional extra depth bias (e.g., +0.5 for items resting on tables) */
  depthBias?: number;
  interactive?: {
    label: string;
    collectible?: boolean;
    maxDistIso?: number;
    onInteract: () => void;
  };
}

export interface IsoLightSource {
  u: number;
  v: number;
  lift?: number;
  radiusScale: number;
  color: number;
  intensity: number;
  flicker?: boolean;
}

export interface IsoWalkableZone {
  uMin: number;
  uMax: number;
  vMin: number;
  vMax: number;
}

export interface BuiltIsoProp {
  spec: IsoPropPlacement;
  sprite: Phaser.GameObjects.Image;
  glint?: Phaser.GameObjects.Image;
  lockMarker?: Phaser.GameObjects.Image;
}

export interface IsoEnvironmentResult {
  originX: number;
  originY: number;
  walkableZones: IsoWalkableZone[];
  colliders: IsoBoxCollider[];
  props: BuiltIsoProp[];
}

/**
 * Reusable isometric room/environment builder following the Foundations 128x64
 * placement formula and manifest.json prop pivots.
 */
export function buildIsoEnvironment(
  scene: Phaser.Scene,
  config: {
    originX: number;
    originY: number;
    floors: IsoTilePlacement[];
    walls: IsoTilePlacement[];
    fixtures: IsoTilePlacement[];
    props: IsoPropPlacement[];
    walkableZones: IsoWalkableZone[];
    extraColliders?: IsoBoxCollider[];
    isCollected?: (id: string) => boolean;
  },
): IsoEnvironmentResult {
  const foundationsKey = getAtlasTextureKey('foundations');
  const colliders: IsoBoxCollider[] = [...(config.extraColliders ?? [])];
  const props: BuiltIsoProp[] = [];

  // 1. Place Floors (back-to-front via isoDepth on base=10)
  config.floors.forEach((f) => {
    const { x, y } = isoToScreen(f.u, f.v, config.originX, config.originY);
    const img = scene.add
      .image(x - ISO_ORIGIN_PX_X, y - ISO_ORIGIN_PX_Y, foundationsKey, f.tile)
      .setOrigin(0, 0)
      .setDepth(10 + (f.u + f.v) * 0.1 + (f.depthBias ?? 0));
    if (f.tint !== undefined) img.setTint(f.tint);
    if (f.alpha !== undefined) img.setAlpha(f.alpha);
  });

  // 2. Place Walls (exact Foundations anchor: screen_x - 66, screen_y - 130)
  // Walls on back edges (u=0 or v=0) sit behind floor props; interior walls/fences sort by (u+v).
  config.walls.forEach((w) => {
    const { x, y } = isoToScreen(w.u, w.v, config.originX, config.originY);
    const isU = w.tile.endsWith('_u');
    const isV = w.tile.endsWith('_v');
    // Sort depth along the edge's visual midpoint
    const sortU = w.u + (isU ? 0.5 : 0);
    const sortV = w.v + (isV ? 0.5 : 0);
    const img = scene.add
      .image(x - ISO_ORIGIN_PX_X, y - ISO_ORIGIN_PX_Y, foundationsKey, w.tile)
      .setOrigin(0, 0)
      .setDepth(isoDepth(sortU, sortV, 100, w.depthBias ?? -2));
    if (w.tint !== undefined) img.setTint(w.tint);
    if (w.alpha !== undefined) img.setAlpha(w.alpha);
  });

  // 3. Place Fixtures (doors, windows, thresholds, corner pilasters, foundation edges)
  config.fixtures.forEach((fx) => {
    const { x, y } = isoToScreen(fx.u, fx.v, config.originX, config.originY);
    const isEdge = fx.tile.startsWith('foundation_edge_');
    const isThreshold = fx.tile.startsWith('door_threshold_');
    const defaultDepth = isEdge
      ? 15 + (fx.u + fx.v) * 0.1
      : isThreshold
        ? 18 + (fx.u + fx.v) * 0.1
        : isoDepth(fx.u, fx.v, 100, -1);

    const img = scene.add
      .image(x - ISO_ORIGIN_PX_X, y - ISO_ORIGIN_PX_Y, foundationsKey, fx.tile)
      .setOrigin(0, 0)
      .setDepth(fx.depthBias !== undefined ? defaultDepth + fx.depthBias : defaultDepth);
    if (fx.tint !== undefined) img.setTint(fx.tint);
    if (fx.alpha !== undefined) img.setAlpha(fx.alpha);
  });

  // 4. Place Props using manifest.json pivot + calibrated scaling + depth sorting
  config.props.forEach((p) => {
    if (p.interactive?.collectible && config.isCollected?.(p.id)) {
      return;
    }

    const meta = getAssetMeta(p.assetId);
    const packKey = getAtlasTextureKey(meta.pack);
    const { x, y } = isoToScreen(p.u, p.v, config.originX, config.originY);
    const { ox, oy } = getNormalizedPivot(meta);
    const scale = getCalibratedScale(p.assetId, p.scale);

    const sprite = scene.add
      .image(x, y - (p.lift ?? 0), packKey, meta.name)
      .setOrigin(ox, oy)
      .setScale(scale)
      .setDepth(isoDepth(p.u, p.v, 100, p.depthBias ?? 0));

    if (p.tint !== undefined) sprite.setTint(p.tint);
    if (p.flipX) sprite.setFlipX(true);

    if (p.solidFootprint) {
      colliders.push({
        id: p.id,
        uMin: p.u - p.solidFootprint.halfU,
        uMax: p.u + p.solidFootprint.halfU,
        vMin: p.v - p.solidFootprint.halfV,
        vMax: p.v + p.solidFootprint.halfV,
      });
    }

    let glint: Phaser.GameObjects.Image | undefined;
    let lockMarker: Phaser.GameObjects.Image | undefined;
    if (p.interactive) {
      const glintBaseY = y - (p.lift ?? 0) - 24;
      glint = scene.add
        .image(x, glintBaseY, 'clue-glint')
        .setOrigin(0.5, 0.5)
        .setAlpha(0.95)
        .setDepth(462);

      scene.tweens.add({
        targets: glint,
        alpha: { from: 0.85, to: 1 },
        scale: { from: 0.95, to: 1.28 },
        y: glintBaseY - 5,
        duration: 720,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });

      lockMarker = scene.add
        .image(x, glintBaseY, 'clue-lock')
        .setOrigin(0.5, 0.5)
        .setAlpha(0.9)
        .setDepth(461)
        .setVisible(false);

      scene.tweens.add({
        targets: lockMarker,
        alpha: { from: 0.78, to: 1 },
        scale: { from: 0.94, to: 1.08 },
        duration: 1150,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    }

    props.push({ spec: p, sprite, glint, lockMarker });
  });

  return {
    originX: config.originX,
    originY: config.originY,
    walkableZones: config.walkableZones,
    colliders,
    props,
  };
}
