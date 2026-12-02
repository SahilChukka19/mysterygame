import type Phaser from 'phaser';
import { gameEvents } from '../../bridge/gameEvents';
import type { PuzzleId } from '../../types/game';
import { IsoLightRig, type IsoLightSpec } from '../iso/IsoLightRig';
import {
  buildIsoEnvironment,
  type IsoEnvironmentResult,
  type IsoPropPlacement,
  type IsoTilePlacement,
} from '../iso/IsoRoomBuilder';

export interface IsoChapterBuildResult {
  originX: number;
  originY: number;
  worldBounds: { x: number; y: number; width: number; height: number };
  env: IsoEnvironmentResult;
  lighting: IsoLightRig;
  spawn: { u: number; v: number };
  watcher?: { u: number; v: number };
  zoom: number;
}

/**
 * Prologue — Panvel Residence 4B
 * Distinct L-shaped studio apartment with tiled balcony, Curator Apartment furnishings,
 * warm bedside/reading lighting, and zero sorting-office or Mumbai alley clutter.
 */
export function buildPrologueIsoScene(
  scene: Phaser.Scene,
  callbacks: {
    openPuzzle: (puzzleId: PuzzleId) => void;
    emitDialogue: (
      title: string,
      lines: Array<{
        speaker: 'THE INVESTIGATOR' | 'THE OPERATOR';
        text: string;
      }>,
    ) => void;
    isCollected: (id: string) => boolean;
  },
): IsoChapterBuildResult {
  const originX = 510;
  const originY = 200;
  const worldBounds = { x: 0, y: 0, width: 1060, height: 680 };
  const floorTint = 0x95a1b6;
  const wallTint = 0x8b97ac;

  // L-shaped residential studio: bedroom/lounge (u:0..3, v:0..4) + study alcove (u:4..5, v:0..2)
  const floors: IsoTilePlacement[] = [];
  for (let u = 0; u < 6; u += 1) {
    const maxV = u <= 3 ? 4 : 2;
    for (let v = 0; v <= maxV; v += 1) {
      const tile =
        u === 0 && v === 4
          ? 'floor_tile_clean'
          : (u + v) % 3 === 0
            ? 'floor_timber_aged'
            : 'floor_timber_clean';
      floors.push({ tile, u, v, tint: floorTint });
    }
  }

  const walls: IsoTilePlacement[] = [
    { tile: 'wall_accent_v', u: 0, v: 0, tint: wallTint },
    { tile: 'wall_accent_v', u: 0, v: 1, tint: wallTint },
    { tile: 'wall_doorway_v', u: 0, v: 2, tint: wallTint },
    { tile: 'wall_accent_v', u: 0, v: 3, tint: wallTint },
    { tile: 'wall_half_height_v', u: 0, v: 4, tint: wallTint },

    { tile: 'wall_accent_u', u: 0, v: 0, tint: wallTint },
    { tile: 'wall_accent_u', u: 1, v: 0, tint: wallTint },
    { tile: 'wall_window_u', u: 2, v: 0, tint: wallTint },
    { tile: 'wall_accent_u', u: 3, v: 0, tint: wallTint },
    { tile: 'wall_panel_u', u: 4, v: 0, tint: wallTint },
    { tile: 'wall_window_u', u: 5, v: 0, tint: wallTint },

    // Inner alcove step rail at v=3 for u=4..5
    { tile: 'wall_half_height_u', u: 4, v: 3, tint: wallTint },
    { tile: 'wall_half_height_u', u: 5, v: 3, tint: wallTint },
  ];

  const fixtures: IsoTilePlacement[] = [
    { tile: 'corner_pilaster', u: 0, v: 0, tint: wallTint },
    { tile: 'corner_pilaster', u: 4, v: 0, tint: wallTint },
    { tile: 'door_closed_v', u: 0, v: 2, tint: wallTint },
    { tile: 'door_threshold_v', u: 0, v: 2, tint: wallTint },
    { tile: 'window_fixture_u', u: 2, v: 0, tint: wallTint },
    { tile: 'window_fixture_u', u: 5, v: 0, tint: wallTint },
  ];

  for (let u = 0; u <= 3; u += 1) {
    fixtures.push({ tile: 'foundation_edge_u', u, v: 5, tint: floorTint });
  }
  for (let u = 4; u <= 5; u += 1) {
    fixtures.push({ tile: 'foundation_edge_u', u, v: 3, tint: floorTint });
  }
  for (let v = 0; v <= 2; v += 1) {
    fixtures.push({ tile: 'foundation_edge_v', u: 6, v, tint: floorTint });
  }
  for (let v = 3; v <= 4; v += 1) {
    fixtures.push({ tile: 'foundation_edge_v', u: 4, v, tint: floorTint });
  }

  const props: IsoPropPlacement[] = [
    // Residential Bedroom Corner
    {
      id: 'pro-bed',
      assetId: 'curator:walnut_bed',
      u: 1.05,
      v: 0.95,
      tint: 0xaab5c5,
      solidFootprint: { halfU: 0.62, halfV: 0.5 },
    },
    {
      id: 'pro-wardrobe',
      assetId: 'curator:wardrobe',
      u: 2.85,
      v: 0.72,
      tint: 0xa4afbf,
      solidFootprint: { halfU: 0.45, halfV: 0.36 },
    },
    {
      id: 'pro-supper-table',
      assetId: 'curator:round_supper_table',
      u: 2.3,
      v: 3.55,
      tint: 0xb0bac9,
      solidFootprint: { halfU: 0.48, halfV: 0.45 },
    },
    {
      id: 'pro-teapot',
      assetId: 'curator:ceramic_teapot',
      u: 2.2,
      v: 3.52,
      scale: 0.17,
      lift: 26,
      depthBias: 1.5,
      tint: 0xd8d2c6,
    },
    {
      id: 'pro-journal',
      assetId: 'curator:book_stack',
      u: 2.48,
      v: 3.62,
      scale: 0.18,
      lift: 26,
      depthBias: 1.7,
      tint: 0xddd4c4,
      interactive: {
        label: 'Personal Desk Notes',
        maxDistIso: 1.25,
        onInteract: () => {
          callbacks.emitDialogue('Panvel Apartment Notes', [
            {
              speaker: 'THE INVESTIGATOR',
              text: 'Rain keeps tapping against the Panvel balcony glass. My terminal just pinged at 23:40—and somehow the sender already knows my name.',
            },
          ]);
        },
      },
    },
    {
      id: 'pro-fern',
      assetId: 'curator:small_fern',
      u: 0.75,
      v: 4.2,
      scale: 0.24,
      tint: 0x9ab0a4,
      interactive: {
        label: 'Rainy Panvel Window',
        maxDistIso: 1.15,
        onInteract: () => {
          callbacks.emitDialogue('Panvel Skyline — 23:40', [
            {
              speaker: 'THE OPERATOR',
              text: 'The streets of Panvel are dead quiet tonight, {{NAME}}. Inspect your writing desk terminal in the study alcove.',
            },
          ]);
        },
      },
    },
    // Study Alcove with Writing Desk + Reading Lamp -> Opens Transmission #00
    {
      id: 'prologue-terminal',
      assetId: 'curator:writing_desk',
      u: 4.85,
      v: 0.88,
      tint: 0xb8c2d0,
      solidFootprint: { halfU: 0.54, halfV: 0.44 },
      interactive: {
        label: 'Encrypted Desk Terminal',
        maxDistIso: 1.45,
        onInteract: () => {
          gameEvents.emit('phaser:play-sfx', { key: 'interact' });
          callbacks.openPuzzle('prologue-transmission');
        },
      },
    },
    {
      id: 'pro-reading-lamp',
      assetId: 'curator:reading_lamp',
      u: 4.65,
      v: 0.78,
      scale: 0.21,
      lift: 28,
      depthBias: 1.8,
      tint: 0xeddcb8,
    },
    {
      id: 'pro-armchair',
      assetId: 'curator:velvet_armchair',
      u: 4.8,
      v: 1.95,
      tint: 0xa2aec0,
      solidFootprint: { halfU: 0.34, halfV: 0.34 },
    },
    {
      id: 'pro-portrait',
      assetId: 'curator:framed_station_portrait',
      u: 3.65,
      v: 0.08,
      scale: 0.32,
      lift: 60,
      tint: 0xb4becc,
    },
  ];

  const env = buildIsoEnvironment(scene, {
    originX,
    originY,
    floors,
    walls,
    fixtures,
    props,
    walkableZones: [
      { uMin: 0.45, uMax: 3.65, vMin: 0.45, vMax: 4.55 },
      { uMin: 3.0, uMax: 5.55, vMin: 0.45, vMax: 2.55 },
    ],
    isCollected: callbacks.isCollected,
  });

  const lights: IsoLightSpec[] = [
    { u: 2.0, v: 0.2, lift: 36, radiusScale: 0.95, color: 0x6f94b8, alpha: 0.16 },
    { u: 4.75, v: 0.85, lift: 32, radiusScale: 1.35, color: 0xd4a259, alpha: 0.24 },
  ];

  const lighting = new IsoLightRig(
    scene,
    worldBounds,
    originX,
    originY,
    lights,
    props
      .filter((p) => Boolean(p.interactive))
      .map((p) => ({ id: p.id, u: p.u, v: p.v, lift: p.lift })),
    callbacks.isCollected,
    0.38,
  );

  return {
    originX,
    originY,
    worldBounds,
    env,
    lighting,
    spawn: { u: 1.85, v: 2.4 },
    zoom: 1.12,
  };
}

/**
 * Chapter 2 — Panvel Junction (T-Shaped Brick Railway Platform & Station Concierge Hall)
 */
export function buildCh2PanvelStationIso(
  scene: Phaser.Scene,
  callbacks: {
    collectClue: (
      objectId: string,
      title: string,
      lines: Array<{ speaker: 'CASE FILE' | 'THE INVESTIGATOR'; text: string }>,
    ) => void;
    openPuzzle: (puzzleId: PuzzleId) => void;
    isCollected: (id: string) => boolean;
  },
): IsoChapterBuildResult {
  const originX = 490;
  const originY = 200;
  const worldBounds = { x: 0, y: 10, width: 1240, height: 820 };
  const tint = 0x8e9cb2;
  const wallTint = 0x8491a6;

  // T-shape: Long Brick Platform along v=0..1 (u=0..9) + Checkered Concierge Room v=2..6 (u=2..7)
  const floors: IsoTilePlacement[] = [];
  for (let u = 0; u < 10; u += 1) {
    for (let v = 0; v <= 1; v += 1) {
      floors.push({
        tile: (u + v) % 2 === 0 ? 'floor_paving_clean' : 'floor_paving_aged',
        u,
        v,
        tint,
      });
    }
  }
  for (let u = 2; u <= 7; u += 1) {
    for (let v = 2; v <= 6; v += 1) {
      floors.push({
        tile: (u + v) % 2 === 0 ? 'floor_tile_clean' : 'floor_tile_aged',
        u,
        v,
        tint,
      });
    }
  }

  const walls: IsoTilePlacement[] = [
    // Long north railway platform parapet (v=0)
    { tile: 'wall_half_height_u', u: 0, v: 0, tint: wallTint },
    { tile: 'wall_half_height_u', u: 1, v: 0, tint: wallTint },
    { tile: 'wall_half_height_u', u: 2, v: 0, tint: wallTint },
    { tile: 'wall_primary_u', u: 3, v: 0, tint: wallTint },
    { tile: 'wall_window_u', u: 4, v: 0, tint: wallTint },
    { tile: 'wall_archway_u', u: 5, v: 0, tint: wallTint },
    { tile: 'wall_primary_u', u: 6, v: 0, tint: wallTint },
    { tile: 'wall_half_height_u', u: 7, v: 0, tint: wallTint },
    { tile: 'wall_half_height_u', u: 8, v: 0, tint: wallTint },
    { tile: 'wall_half_height_u', u: 9, v: 0, tint: wallTint },

    // Platform ends & concierge hall side wall
    { tile: 'garden_gate_v', u: 0, v: 0, tint: wallTint },
    { tile: 'garden_fence_v', u: 0, v: 1, tint: wallTint },
    { tile: 'wall_primary_v', u: 2, v: 2, tint: wallTint },
    { tile: 'wall_doorway_v', u: 2, v: 3, tint: wallTint },
    { tile: 'wall_primary_v', u: 2, v: 4, tint: wallTint },
    { tile: 'wall_primary_v', u: 2, v: 5, tint: wallTint },
    { tile: 'wall_primary_v', u: 2, v: 6, tint: wallTint },

    // Platform barrier edge between platform & void at v=2 (u=0..1 and u=8..9)
    { tile: 'garden_fence_u', u: 0, v: 2, tint: wallTint },
    { tile: 'garden_fence_u', u: 1, v: 2, tint: wallTint },
    { tile: 'garden_fence_u', u: 8, v: 2, tint: wallTint },
    { tile: 'garden_fence_u', u: 9, v: 2, tint: wallTint },
  ];

  const fixtures: IsoTilePlacement[] = [
    { tile: 'corner_pilaster', u: 2, v: 2, tint: wallTint },
    { tile: 'door_closed_v', u: 2, v: 3, tint: wallTint },
    { tile: 'door_threshold_v', u: 2, v: 3, tint: wallTint },
    { tile: 'window_fixture_u', u: 4, v: 0, tint: wallTint },
    { tile: 'foundation_edge_u', u: 0, v: 2, tint },
    { tile: 'foundation_edge_u', u: 1, v: 2, tint },
    { tile: 'foundation_edge_u', u: 8, v: 2, tint },
    { tile: 'foundation_edge_u', u: 9, v: 2, tint },
  ];
  for (let u = 2; u <= 7; u += 1) {
    fixtures.push({ tile: 'foundation_edge_u', u, v: 7, tint });
  }
  for (let v = 2; v <= 6; v += 1) {
    fixtures.push({ tile: 'foundation_edge_v', u: 8, v, tint });
  }

  const props: IsoPropPlacement[] = [
    // Platform Concourse Props
    {
      id: 'ch2-trolley',
      assetId: 'luggage:brass_luggage_trolley',
      u: 1.2,
      v: 0.9,
      tint: 0xadb7c6,
      solidFootprint: { halfU: 0.42, halfV: 0.38 },
    },
    {
      id: 'ch2-ticket',
      assetId: 'luggage:luggage_tag_bundle',
      u: 1.85,
      v: 1.2,
      scale: 0.2,
      tint: 0xdad2c4,
      interactive: {
        label: 'Punched Platform Ticket',
        collectible: true,
        maxDistIso: 1.15,
        onInteract: () => {
          callbacks.collectClue('ch2-ticket', 'Platform Ticket', [
            {
              speaker: 'CASE FILE',
              text: 'Ticket stamped 22:08 at Panvel Platform 3. Witness #1 claims someone in a dark coat dropped it beside the trolley.',
            },
          ]);
        },
      },
    },
    {
      id: 'ch2-violin',
      assetId: 'luggage:violin_case',
      u: 8.1,
      v: 1.1,
      scale: 0.24,
      tint: 0xa6b0be,
    },

    // Checkered Concierge Hall
    {
      id: 'ch2-counter',
      assetId: 'luggage:luggage_sorting_counter',
      u: 4.5,
      v: 2.35,
      tint: 0xb2bccb,
      solidFootprint: { halfU: 0.56, halfV: 0.42 },
    },
    {
      id: 'ch2-typewriter',
      assetId: 'sorting:typewriter',
      u: 4.25,
      v: 2.3,
      lift: 30,
      depthBias: 1.5,
      tint: 0xcdd5e0,
    },
    {
      id: 'ch2-logbook',
      assetId: 'sorting:ledger_book',
      u: 4.82,
      v: 2.35,
      scale: 0.21,
      lift: 30,
      depthBias: 1.8,
      tint: 0xe0d8c8,
      interactive: {
        label: 'Station Master Logbook',
        collectible: true,
        maxDistIso: 1.45,
        onInteract: () => {
          callbacks.collectClue('ch2-logbook', 'Station Logbook', [
            {
              speaker: 'THE INVESTIGATOR',
              text: 'Wait… this manifest is logged at 22:14—over an hour BEFORE my first transmission even arrived at 23:40.',
            },
          ]);
        },
      },
    },
    {
      id: 'ch2-locker',
      assetId: 'luggage:stacked_suitcase_cabinet',
      u: 2.7,
      v: 5.7,
      tint: 0xaab4c4,
      solidFootprint: { halfU: 0.48, halfV: 0.4 },
      interactive: {
        label: 'Symbol Lock Relay (5 Symbols)',
        maxDistIso: 1.35,
        onInteract: () => {
          gameEvents.emit('phaser:play-sfx', { key: 'interact' });
          callbacks.openPuzzle('ch2-memory');
        },
      },
    },
    {
      id: 'ch2-board',
      assetId: 'sorting:blank_notice_easel',
      u: 6.95,
      v: 2.9,
      tint: 0xb6c0ce,
      solidFootprint: { halfU: 0.36, halfV: 0.36 },
      interactive: {
        label: 'Witness & Evidence Board',
        maxDistIso: 1.3,
        onInteract: () => {
          gameEvents.emit('phaser:play-sfx', { key: 'interact' });
          callbacks.openPuzzle('ch2-matching');
        },
      },
    },
    {
      id: 'ch2-trunk-table',
      assetId: 'luggage:leather_trunk_table',
      u: 6.7,
      v: 5.5,
      tint: 0xaab5c5,
      solidFootprint: { halfU: 0.45, halfV: 0.38 },
    },
    {
      id: 'ch2-cctv',
      assetId: 'luggage:old_camera_bag',
      u: 6.72,
      v: 5.5,
      scale: 0.22,
      lift: 22,
      depthBias: 1.5,
      tint: 0xd0d7e2,
      interactive: {
        label: 'CCTV Printout Frame',
        collectible: true,
        maxDistIso: 1.35,
        onInteract: () => {
          callbacks.collectClue('ch2-cctv', 'CCTV Still', [
            {
              speaker: 'CASE FILE',
              text: 'Grainy security frame showing a parcel placed inside Locker B at 22:20. Nobody broke in—they had the code.',
            },
          ]);
        },
      },
    },
    {
      id: 'ch2-clock',
      assetId: 'sorting:wall_clock',
      u: 5.5,
      v: 0.08,
      lift: 58,
      tint: 0xb8c2cf,
    },
  ];

  const env = buildIsoEnvironment(scene, {
    originX,
    originY,
    floors,
    walls,
    fixtures,
    props,
    walkableZones: [
      { uMin: 0.45, uMax: 9.45, vMin: 0.45, vMax: 2.05 },
      { uMin: 2.35, uMax: 7.55, vMin: 1.35, vMax: 6.55 },
    ],
    isCollected: callbacks.isCollected,
  });

  const lights: IsoLightSpec[] = [
    { u: 1.3, v: 0.9, lift: 30, radiusScale: 1.0, color: 0x7ea8be, alpha: 0.17 },
    { u: 4.5, v: 2.35, lift: 32, radiusScale: 1.35, color: 0xd4a259, alpha: 0.22 },
    { u: 7.0, v: 3.1, lift: 30, radiusScale: 1.15, color: 0x7ea8be, alpha: 0.17, flicker: true },
  ];

  const lighting = new IsoLightRig(
    scene,
    worldBounds,
    originX,
    originY,
    lights,
    props
      .filter((p) => Boolean(p.interactive))
      .map((p) => ({ id: p.id, u: p.u, v: p.v, lift: p.lift })),
    callbacks.isCollected,
    0.42,
  );

  return {
    originX,
    originY,
    worldBounds,
    env,
    lighting,
    spawn: { u: 4.7, v: 4.4 },
    watcher: { u: 8.85, v: 0.95 },
    zoom: 1.06,
  };
}

/**
 * Chapter 3 — Dead Signal (Open-Air Outskirts Dirt Crossroads & Relay Compound)
 */
export function buildCh3OutskirtsIso(
  scene: Phaser.Scene,
  callbacks: {
    collectClue: (
      objectId: string,
      title: string,
      lines: Array<{ speaker: 'CASE FILE' | 'THE UNKNOWN'; text: string }>,
    ) => void;
    openPuzzle: (puzzleId: PuzzleId) => void;
    startTimedChallenge: () => void;
    isCollected: (id: string) => boolean;
  },
): IsoChapterBuildResult {
  const originX = 480;
  const originY = 215;
  const worldBounds = { x: 0, y: 15, width: 1220, height: 780 };
  const tint = 0x8696ab;
  const wallTint = 0x7b899f;

  // Exposed outdoor dirt crossroads (u:0..9, v:0..5)
  const floors: IsoTilePlacement[] = [];
  for (let u = 0; u < 10; u += 1) {
    for (let v = 0; v < 6; v += 1) {
      let tile = 'floor_grass_aged';
      if (v === 2 || v === 3 || u === 4 || u === 5) {
        tile = (u + v) % 2 === 0 ? 'floor_earth_aged' : 'floor_earth_cracked';
      } else if (u >= 4 && u <= 5 && v >= 1 && v <= 4) {
        tile = 'floor_stone_aged';
      }
      floors.push({ tile, u, v, tint });
    }
  }

  const walls: IsoTilePlacement[] = [];
  for (let u = 0; u < 10; u += 1) {
    if (u !== 4 && u !== 5) {
      walls.push({ tile: 'garden_fence_u', u, v: 0, tint: wallTint });
      walls.push({ tile: 'garden_fence_u', u, v: 6, tint: wallTint });
    }
  }
  for (let v = 0; v < 6; v += 1) {
    if (v !== 2 && v !== 3) {
      walls.push({ tile: 'garden_fence_v', u: 0, v, tint: wallTint });
      walls.push({ tile: 'garden_fence_v', u: 10, v, tint: wallTint });
    } else if (v === 2) {
      walls.push({ tile: 'garden_gate_v', u: 10, v, tint: wallTint });
    }
  }

  const fixtures: IsoTilePlacement[] = [];
  for (let u = 0; u < 10; u += 1) {
    fixtures.push({ tile: 'foundation_edge_u', u, v: 6, tint });
  }
  for (let v = 0; v < 6; v += 1) {
    fixtures.push({ tile: 'foundation_edge_v', u: 10, v, tint });
  }

  const props: IsoPropPlacement[] = [
    {
      id: 'ch3-desk',
      assetId: 'luggage:leather_trunk_table',
      u: 1.5,
      v: 4.4,
      tint: 0xa5b0c0,
      solidFootprint: { halfU: 0.46, halfV: 0.38 },
    },
    {
      id: 'ch3-tuner',
      assetId: 'luggage:portable_gramophone_case',
      u: 1.5,
      v: 4.4,
      scale: 0.27,
      lift: 22,
      depthBias: 1.6,
      tint: 0xd0d8e2,
      interactive: {
        label: 'Corrupted Signal Tuner',
        maxDistIso: 1.35,
        onInteract: () => {
          gameEvents.emit('phaser:play-sfx', { key: 'interact' });
          callbacks.openPuzzle('ch3-frequency');
        },
      },
    },
    {
      id: 'ch3-beacon-console',
      assetId: 'sorting:oil_desk_lamp',
      u: 4.8,
      v: 1.15,
      scale: 0.28,
      tint: 0xeddcb8,
      interactive: {
        label: 'Timed Signal-Recovery Trigger',
        maxDistIso: 1.25,
        onInteract: () => {
          callbacks.startTimedChallenge();
        },
      },
    },
    {
      id: 'ch3-telescope',
      assetId: 'treasures:brass_telescope',
      u: 4.9,
      v: 4.75,
      scale: 0.26,
      tint: 0xb2bccb,
      solidFootprint: { halfU: 0.32, halfV: 0.32 },
    },
    {
      id: 'ch3-repeater',
      assetId: 'luggage:strapped_map_tube',
      u: 8.65,
      v: 1.1,
      scale: 0.24,
      tint: 0xd6cfc2,
      interactive: {
        label: 'Hidden Buried Repeater',
        collectible: true,
        maxDistIso: 1.2,
        onInteract: () => {
          gameEvents.emit('phaser:play-sfx', { key: 'clue' });
          callbacks.collectClue('ch3-repeater', 'Hidden Signal Source', [
            {
              speaker: 'THE UNKNOWN',
              text: '"You’re closer than you think, {{NAME}}. Every beacon kept you on the safe road—keep heading east."',
            },
            {
              speaker: 'THE UNKNOWN',
              text: '(Static clears—they are not hunting you. Someone has been guiding you step by step.)',
            },
          ]);
        },
      },
    },
  ];

  const env = buildIsoEnvironment(scene, {
    originX,
    originY,
    floors,
    walls,
    fixtures,
    props,
    walkableZones: [{ uMin: 0.45, uMax: 9.45, vMin: 0.45, vMax: 5.45 }],
    isCollected: callbacks.isCollected,
  });

  const lights: IsoLightSpec[] = [
    { u: 1.5, v: 4.4, lift: 24, radiusScale: 1.15, color: 0x5aa397, alpha: 0.18 },
    { u: 4.8, v: 1.15, lift: 20, radiusScale: 1.3, color: 0xd4a259, alpha: 0.22, flicker: true },
    { u: 8.65, v: 1.1, lift: 12, radiusScale: 0.9, color: 0x5aa397, alpha: 0.14 },
  ];

  const lighting = new IsoLightRig(
    scene,
    worldBounds,
    originX,
    originY,
    lights,
    props
      .filter((p) => Boolean(p.interactive))
      .map((p) => ({ id: p.id, u: p.u, v: p.v, lift: p.lift })),
    callbacks.isCollected,
    0.45,
  );

  return {
    originX,
    originY,
    worldBounds,
    env,
    lighting,
    spawn: { u: 1.2, v: 2.6 },
    watcher: { u: 8.95, v: 4.4 },
    zoom: 1.1,
  };
}

/**
 * Chapter 4 — The Missing File (Two-Wing Interconnected Storage & Hidden Archive Bridge)
 */
export function buildCh4FacilityIso(
  scene: Phaser.Scene,
  callbacks: {
    collectClue: (
      objectId: string,
      title: string,
      lines: Array<{ speaker: 'CASE FILE'; text: string }>,
    ) => void;
    openPuzzle: (puzzleId: PuzzleId) => void;
    startSecurityBoss: () => void;
    isCollected: (id: string) => boolean;
  },
): IsoChapterBuildResult {
  const originX = 480;
  const originY = 205;
  const worldBounds = { x: 0, y: 10, width: 1300, height: 820 };
  const tint = 0x8e99ad;
  const wallTint = 0x828ea3;

  // Room A (West Forgotten Storage: u=0..4, v=0..5) + Bridge (u=5, v=2..3) + Room B (East Archive: u=6..10, v=0..5)
  const floors: IsoTilePlacement[] = [];
  for (let u = 0; u <= 4; u += 1) {
    for (let v = 0; v <= 5; v += 1) {
      floors.push({
        tile: (u + v) % 2 === 0 ? 'floor_timber_aged' : 'floor_timber_stained',
        u,
        v,
        tint,
      });
    }
  }
  floors.push({ tile: 'floor_stone_aged', u: 5, v: 2, tint });
  floors.push({ tile: 'floor_stone_cracked', u: 5, v: 3, tint });
  for (let u = 6; u <= 10; u += 1) {
    for (let v = 0; v <= 5; v += 1) {
      floors.push({
        tile: (u + v) % 2 === 0 ? 'floor_tile_clean' : 'floor_tile_aged',
        u,
        v,
        tint,
      });
    }
  }

  const walls: IsoTilePlacement[] = [
    // West Room Walls
    { tile: 'wall_panel_v', u: 0, v: 0, tint: wallTint },
    { tile: 'wall_panel_v', u: 0, v: 1, tint: wallTint },
    { tile: 'wall_doorway_v', u: 0, v: 2, tint: wallTint },
    { tile: 'wall_panel_v', u: 0, v: 3, tint: wallTint },
    { tile: 'wall_panel_v', u: 0, v: 4, tint: wallTint },
    { tile: 'wall_panel_v', u: 0, v: 5, tint: wallTint },
    { tile: 'wall_panel_u', u: 0, v: 0, tint: wallTint },
    { tile: 'wall_panel_u', u: 1, v: 0, tint: wallTint },
    { tile: 'wall_window_u', u: 2, v: 0, tint: wallTint },
    { tile: 'wall_panel_u', u: 3, v: 0, tint: wallTint },
    { tile: 'wall_panel_u', u: 4, v: 0, tint: wallTint },

    // Bridge Archway & East Room Walls
    { tile: 'wall_half_height_u', u: 5, v: 2, tint: wallTint },
    { tile: 'wall_archway_v', u: 5, v: 2, tint: wallTint },
    { tile: 'wall_panel_u', u: 6, v: 0, tint: wallTint },
    { tile: 'wall_panel_u', u: 7, v: 0, tint: wallTint },
    { tile: 'wall_window_u', u: 8, v: 0, tint: wallTint },
    { tile: 'wall_panel_u', u: 9, v: 0, tint: wallTint },
    { tile: 'wall_panel_u', u: 10, v: 0, tint: wallTint },
    { tile: 'wall_panel_v', u: 6, v: 0, tint: wallTint },
    { tile: 'wall_panel_v', u: 6, v: 1, tint: wallTint },
    { tile: 'wall_half_height_v', u: 6, v: 4, tint: wallTint },
    { tile: 'wall_half_height_v', u: 6, v: 5, tint: wallTint },
  ];

  const fixtures: IsoTilePlacement[] = [
    { tile: 'corner_pilaster', u: 0, v: 0, tint: wallTint },
    { tile: 'corner_pilaster', u: 6, v: 0, tint: wallTint },
    { tile: 'door_closed_v', u: 0, v: 2, tint: wallTint },
    { tile: 'window_fixture_u', u: 2, v: 0, tint: wallTint },
    { tile: 'window_fixture_u', u: 8, v: 0, tint: wallTint },
  ];
  for (let u = 0; u <= 4; u += 1) {
    fixtures.push({ tile: 'foundation_edge_u', u, v: 6, tint });
  }
  for (let u = 6; u <= 10; u += 1) {
    fixtures.push({ tile: 'foundation_edge_u', u, v: 6, tint });
  }
  fixtures.push({ tile: 'foundation_edge_u', u: 5, v: 4, tint });
  for (let v = 0; v <= 5; v += 1) {
    fixtures.push({ tile: 'foundation_edge_v', u: 11, v, tint });
  }

  const props: IsoPropPlacement[] = [
    {
      id: 'ch4-toy-cupboard',
      assetId: 'toys:toy_display_cupboard',
      u: 1.2,
      v: 0.85,
      tint: 0xa4afbe,
      solidFootprint: { halfU: 0.45, halfV: 0.38 },
    },
    {
      id: 'ch4-dollhouse',
      assetId: 'toys:dollhouse_cabinet',
      u: 3.3,
      v: 0.85,
      tint: 0xa4afbe,
      solidFootprint: { halfU: 0.45, halfV: 0.38 },
    },
    {
      id: 'ch4-rocking-horse',
      assetId: 'toys:wooden_rocking_horse',
      u: 1.4,
      v: 4.6,
      scale: 0.36,
      tint: 0xaab5c5,
      solidFootprint: { halfU: 0.35, halfV: 0.32 },
    },
    {
      id: 'ch4-music-box',
      assetId: 'toys:music_box',
      u: 2.35,
      v: 4.5,
      scale: 0.22,
      tint: 0xc2cbd6,
    },
    {
      id: 'ch4-keycard',
      assetId: 'treasures:sealed_letter_bundle',
      u: 2.0,
      v: 1.45,
      scale: 0.21,
      tint: 0xe0d6c6,
      interactive: {
        label: 'Facility Access Keycard',
        collectible: true,
        maxDistIso: 1.15,
        onInteract: () => {
          callbacks.collectClue('ch4-keycard', 'Facility Keycard', [
            {
              speaker: 'CASE FILE',
              text: 'Keycard issued for "OBSERVATION TRAIL — EAST VALLEY". No staff ID, only tonight’s date.',
            },
          ]);
        },
      },
    },
    {
      id: 'ch4-chronology-desk',
      assetId: 'treasures:antique_appraisal_desk',
      u: 3.6,
      v: 4.45,
      tint: 0xb0bac9,
      solidFootprint: { halfU: 0.5, halfV: 0.4 },
      interactive: {
        label: 'Timeline Logic Terminal',
        maxDistIso: 1.35,
        onInteract: () => {
          gameEvents.emit('phaser:play-sfx', { key: 'interact' });
          callbacks.openPuzzle('ch4-chronology');
        },
      },
    },

    // East Hidden Archive Room
    {
      id: 'ch4-pigeonhole',
      assetId: 'sorting:pigeonhole_cabinet',
      u: 6.7,
      v: 0.8,
      tint: 0xaab5c5,
      solidFootprint: { halfU: 0.45, halfV: 0.38 },
    },
    {
      id: 'ch4-glass-cabinet',
      assetId: 'treasures:glass_display_cabinet',
      u: 8.8,
      v: 0.85,
      tint: 0xb0bac9,
      solidFootprint: { halfU: 0.45, halfV: 0.38 },
    },
    {
      id: 'ch4-mirror',
      assetId: 'treasures:ornate_standing_mirror',
      u: 9.85,
      v: 1.0,
      tint: 0xaab5c5,
      solidFootprint: { halfU: 0.35, halfV: 0.35 },
    },
    {
      id: 'ch4-blueprint',
      assetId: 'sorting:rolled_inventory_chart',
      u: 6.8,
      v: 1.55,
      scale: 0.22,
      tint: 0xddd4c5,
      interactive: {
        label: 'Security Grid Schematic',
        collectible: true,
        maxDistIso: 1.15,
        onInteract: () => {
          callbacks.collectClue('ch4-blueprint', 'Grid Schematic', [
            {
              speaker: 'CASE FILE',
              text: 'Three security nodes lock the final vault. Disarm order printed in bold: ALPHA → BETA → GAMMA.',
            },
          ]);
        },
      },
    },
    {
      id: 'ch4-security-trigger',
      assetId: 'treasures:secure_deposit_drawers',
      u: 9.8,
      v: 3.1,
      tint: 0xc2c9d4,
      solidFootprint: { halfU: 0.45, halfV: 0.42 },
      interactive: {
        label: '3-Node Security Override',
        maxDistIso: 1.4,
        onInteract: () => {
          callbacks.startSecurityBoss();
        },
      },
    },
  ];

  const env = buildIsoEnvironment(scene, {
    originX,
    originY,
    floors,
    walls,
    fixtures,
    props,
    walkableZones: [
      { uMin: 0.45, uMax: 4.65, vMin: 0.45, vMax: 5.45 },
      { uMin: 4.0, uMax: 6.75, vMin: 2.25, vMax: 3.75 },
      { uMin: 6.1, uMax: 10.45, vMin: 0.45, vMax: 5.45 },
    ],
    isCollected: callbacks.isCollected,
  });

  const lights: IsoLightSpec[] = [
    { u: 2.2, v: 1.2, lift: 34, radiusScale: 1.15, color: 0xc97f4c, alpha: 0.18 },
    { u: 3.6, v: 4.45, lift: 28, radiusScale: 1.1, color: 0xd4a259, alpha: 0.18 },
    { u: 8.8, v: 1.2, lift: 36, radiusScale: 1.25, color: 0xc97f4c, alpha: 0.2, flicker: true },
    { u: 9.8, v: 3.1, lift: 26, radiusScale: 1.15, color: 0xd9534f, alpha: 0.16 },
  ];

  const lighting = new IsoLightRig(
    scene,
    worldBounds,
    originX,
    originY,
    lights,
    props
      .filter((p) => Boolean(p.interactive))
      .map((p) => ({ id: p.id, u: p.u, v: p.v, lift: p.lift })),
    callbacks.isCollected,
    0.42,
  );

  return {
    originX,
    originY,
    worldBounds,
    env,
    lighting,
    spawn: { u: 1.1, v: 2.6 },
    watcher: { u: 4.2, v: 1.2 },
    zoom: 1.06,
  };
}
