import type Phaser from 'phaser';
import { gameEvents } from '../../bridge/gameEvents';
import { IsoLightRig, type IsoLightSpec } from '../iso/IsoLightRig';
import {
  buildIsoEnvironment,
  type IsoEnvironmentResult,
  type IsoPropPlacement,
  type IsoTilePlacement,
} from '../iso/IsoRoomBuilder';

export const CH1_ISO_ORIGIN_X = 430;
export const CH1_ISO_ORIGIN_Y = 265;
export const CH1_WORLD_BOUNDS = { x: -40, y: 40, width: 1320, height: 740 };

export interface Chapter1IsoSceneResult {
  env: IsoEnvironmentResult;
  lighting: IsoLightRig;
  spawn: { u: number; v: number };
  watcher: { u: number; v: number };
}

/**
 * Chapter 1 — Mumbai, Ballard Alley (Distinct Narrow Stepped Outdoor Cobble Corridor)
 *
 * Designed as an authentic outdoor service alleyway & loading courtyard:
 * - Narrow stepped corridor (u: 0..11, v: 0..3) widening at a mid-alley cargo bay (v: 0..4)
 * - Uses mossy cobblestones + damp slate paving + weathered timber/brick loading facades
 * - Zero indoor wallpaper or residential office chairs; strictly outdoor cargo, trunks & ledgers
 */
export function buildChapter1BallardAlleyIso(
  scene: Phaser.Scene,
  callbacks: {
    collectClue: (
      objectId: string,
      title: string,
      lines: Array<{ speaker: 'CASE FILE' | 'THE INVESTIGATOR'; text: string }>,
    ) => void;
    openNotebookCipher: () => void;
    isCollected: (id: string) => boolean;
  },
): Chapter1IsoSceneResult {
  const wetStoneTint = 0x8796ad;
  const facadeTint = 0x7b89a0;

  // 1. Irregular Stepped Outdoor Corridor Floor Plan
  const floors: IsoTilePlacement[] = [];
  const rowRanges: Array<{ u: number; vMin: number; vMax: number }> = [
    { u: 0, vMin: 0, vMax: 2 },
    { u: 1, vMin: 0, vMax: 2 },
    { u: 2, vMin: 0, vMax: 2 },
    { u: 3, vMin: 0, vMax: 3 },
    { u: 4, vMin: 0, vMax: 3 },
    { u: 5, vMin: 0, vMax: 4 },
    { u: 6, vMin: 0, vMax: 4 },
    { u: 7, vMin: 0, vMax: 4 },
    { u: 8, vMin: 0, vMax: 3 },
    { u: 9, vMin: 0, vMax: 3 },
    { u: 10, vMin: 1, vMax: 3 },
    { u: 11, vMin: 1, vMax: 3 },
  ];

  rowRanges.forEach(({ u, vMin, vMax }) => {
    for (let v = vMin; v <= vMax; v += 1) {
      let tile = 'floor_stone_aged';
      if (v === vMin || v === vMax) {
        tile = (u + v) % 2 === 0 ? 'floor_grass_aged' : 'floor_grass_stained';
      } else if (u >= 5 && u <= 7 && v === 1) {
        tile = 'floor_paving_stained';
      } else {
        tile = (u + v) % 3 === 0 ? 'floor_stone_cracked' : 'floor_stone_stained';
      }
      floors.push({ tile, u, v, tint: wetStoneTint });
    }
  });

  // 2. Exterior Alley Facades, Archways & Yard Fences (NO domestic wallpaper!)
  const walls: IsoTilePlacement[] = [
    // West entrance gate boundary (u=0)
    { tile: 'wall_panel_v', u: 0, v: 0, tint: facadeTint },
    { tile: 'garden_gate_v', u: 0, v: 1, tint: facadeTint },
    { tile: 'wall_half_height_v', u: 0, v: 2, tint: facadeTint },

    // North dark timber/brick warehouse wall (v=0 from u=0..9)
    { tile: 'wall_panel_u', u: 0, v: 0, tint: facadeTint },
    { tile: 'wall_panel_u', u: 1, v: 0, tint: facadeTint },
    { tile: 'wall_archway_u', u: 2, v: 0, tint: facadeTint },
    { tile: 'wall_panel_u', u: 3, v: 0, tint: facadeTint },
    { tile: 'wall_panel_u', u: 4, v: 0, tint: facadeTint },
    { tile: 'wall_doorway_u', u: 5, v: 0, tint: facadeTint },
    { tile: 'wall_panel_u', u: 6, v: 0, tint: facadeTint },
    { tile: 'wall_panel_u', u: 7, v: 0, tint: facadeTint },
    { tile: 'wall_half_height_u', u: 8, v: 0, tint: facadeTint },
    { tile: 'wall_half_height_u', u: 9, v: 0, tint: facadeTint },

    // Stepped east alley blind wall (v=1 at u=10..11, and u=10 at v=0)
    { tile: 'wall_panel_v', u: 10, v: 0, tint: facadeTint },
    { tile: 'wall_archway_u', u: 10, v: 1, tint: facadeTint },
    { tile: 'wall_panel_u', u: 11, v: 1, tint: facadeTint },
    { tile: 'garden_fence_v', u: 12, v: 1, tint: facadeTint },
    { tile: 'garden_fence_v', u: 12, v: 2, tint: facadeTint },
    { tile: 'garden_fence_v', u: 12, v: 3, tint: facadeTint },

    // Southern alley yard fence edge (stepped)
    { tile: 'garden_fence_u', u: 1, v: 3, tint: facadeTint },
    { tile: 'garden_fence_u', u: 3, v: 4, tint: facadeTint },
    { tile: 'garden_fence_u', u: 5, v: 5, tint: facadeTint },
    { tile: 'garden_gate_u', u: 6, v: 5, tint: facadeTint },
    { tile: 'garden_fence_u', u: 7, v: 5, tint: facadeTint },
    { tile: 'garden_fence_u', u: 9, v: 4, tint: facadeTint },
    { tile: 'garden_fence_u', u: 10, v: 4, tint: facadeTint },
  ];

  // 3. Fixtures & Stepped Foundation Edges
  const fixtures: IsoTilePlacement[] = [
    { tile: 'corner_pilaster', u: 0, v: 0, tint: facadeTint },
    { tile: 'corner_pilaster', u: 10, v: 1, tint: facadeTint },
    { tile: 'door_closed_u', u: 5, v: 0, tint: facadeTint },
    { tile: 'door_threshold_u', u: 5, v: 0, tint: facadeTint },
  ];

  rowRanges.forEach(({ u, vMax }) => {
    fixtures.push({ tile: 'foundation_edge_u', u, v: vMax + 1, tint: wetStoneTint });
  });
  fixtures.push(
    { tile: 'foundation_edge_v', u: 3, v: 3, tint: wetStoneTint },
    { tile: 'foundation_edge_v', u: 5, v: 4, tint: wetStoneTint },
    { tile: 'foundation_edge_v', u: 12, v: 1, tint: wetStoneTint },
    { tile: 'foundation_edge_v', u: 12, v: 2, tint: wetStoneTint },
    { tile: 'foundation_edge_v', u: 12, v: 3, tint: wetStoneTint },
  );

  // 4. Outdoor Cargo, Abandoned Luggage & Alley Clues
  const props: IsoPropPlacement[] = [
    // West Alley Mouth
    {
      id: 'ch1-trunk',
      assetId: 'luggage:steamer_trunk',
      u: 1.25,
      v: 0.65,
      tint: 0x9eaaba,
      solidFootprint: { halfU: 0.4, halfV: 0.32 },
    },
    {
      id: 'ch1-ladder',
      assetId: 'sorting:wooden_step_ladder',
      u: 2.85,
      v: 0.65,
      tint: 0x9aa6b8,
      solidFootprint: { halfU: 0.34, halfV: 0.32 },
    },
    {
      id: 'ch1-umbrella-stand',
      assetId: 'luggage:umbrella_stand',
      u: 0.75,
      v: 2.15,
      tint: 0x98a4b5,
      solidFootprint: { halfU: 0.28, halfV: 0.28 },
    },

    // Hidden Clue 1/3: Damp Cassette Case tucked beside the archway shadow
    {
      id: 'ch1-tape',
      assetId: 'luggage:old_camera_bag',
      u: 2.05,
      v: 0.52,
      scale: 0.22,
      tint: 0xc2ccd8,
      interactive: {
        label: 'Damp Cassette Case',
        collectible: true,
        maxDistIso: 1.15,
        onInteract: () => {
          callbacks.collectClue('ch1-tape', 'Hidden Object 1/3', [
            {
              speaker: 'CASE FILE',
              text: 'Inside a rain-soaked camera pouch tucked beneath the alley archway lies a labeled microcassette.',
            },
          ]);
        },
      },
    },

    // Mid-Alley Loading Courtyard (outdoor cargo crates, sacks, & workbench)
    {
      id: 'ch1-shelving',
      assetId: 'sorting:parcel_shelving',
      u: 4.3,
      v: 0.68,
      tint: 0x9aa7b8,
      solidFootprint: { halfU: 0.48, halfV: 0.36 },
    },
    {
      id: 'ch1-bench',
      assetId: 'luggage:leather_trunk_table',
      u: 6.1,
      v: 0.85,
      tint: 0xaab5c5,
      solidFootprint: { halfU: 0.46, halfV: 0.36 },
    },
    {
      id: 'ch1-lamp',
      assetId: 'sorting:oil_desk_lamp',
      u: 5.88,
      v: 0.78,
      lift: 23,
      depthBias: 1.6,
      tint: 0xeddcb8,
    },
    // Physical Field Notebook on the weathered trunk table -> Caesar Cipher
    {
      id: 'ch1-notebook',
      assetId: 'sorting:ledger_book',
      u: 6.22,
      v: 0.9,
      scale: 0.21,
      lift: 22,
      depthBias: 1.8,
      tint: 0xe2dacb,
      interactive: {
        label: 'Field Notebook (Cipher)',
        maxDistIso: 1.35,
        onInteract: () => {
          gameEvents.emit('phaser:play-sfx', { key: 'interact' });
          callbacks.openNotebookCipher();
        },
      },
    },

    // South Cargo Bay Debris & Hidden Clue 2/3
    {
      id: 'ch1-basket',
      assetId: 'luggage:wicker_travel_basket',
      u: 5.3,
      v: 3.9,
      tint: 0x9aa6b8,
      solidFootprint: { halfU: 0.32, halfV: 0.3 },
    },
    {
      id: 'ch1-sack',
      assetId: 'sorting:canvas_mail_sack',
      u: 6.7,
      v: 4.05,
      tint: 0xa0acb8,
      solidFootprint: { halfU: 0.32, halfV: 0.3 },
    },
    {
      id: 'ch1-slip',
      assetId: 'sorting:blank_claim_form_stack',
      u: 6.0,
      v: 3.85,
      scale: 0.2,
      tint: 0xd0d6de,
      interactive: {
        label: 'Torn Signal Slip',
        collectible: true,
        maxDistIso: 1.1,
        onInteract: () => {
          callbacks.collectClue('ch1-slip', 'Hidden Object 2/3', [
            {
              speaker: 'CASE FILE',
              text: 'A folded signal slip tucked beside a soaked mail sack: "VWDWLRQ" (Shift -3 scribbled in wet ink).',
            },
          ]);
        },
      },
    },

    // East Dead-End Tunnel Approach & Hidden Clue 3/3
    {
      id: 'ch1-trolley',
      assetId: 'luggage:brass_luggage_trolley',
      u: 8.65,
      v: 1.25,
      tint: 0xa2aebf,
      solidFootprint: { halfU: 0.42, halfV: 0.38 },
    },
    {
      id: 'ch1-duffel',
      assetId: 'luggage:patched_duffel',
      u: 9.25,
      v: 3.05,
      tint: 0x9eaaba,
      solidFootprint: { halfU: 0.34, halfV: 0.3 },
    },
    {
      id: 'ch1-tag',
      assetId: 'luggage:luggage_tag_bundle',
      u: 8.75,
      v: 2.9,
      scale: 0.2,
      tint: 0xdcd3c5,
      interactive: {
        label: 'Chalked Transit Tag',
        collectible: true,
        maxDistIso: 1.1,
        onInteract: () => {
          callbacks.collectClue('ch1-tag', 'Hidden Object 3/3', [
            {
              speaker: 'CASE FILE',
              text: 'Recovered a bundle of stamped railway luggage tags near the east yard gate pointing toward Panvel Junction.',
            },
          ]);
        },
      },
    },
  ];

  const env = buildIsoEnvironment(scene, {
    originX: CH1_ISO_ORIGIN_X,
    originY: CH1_ISO_ORIGIN_Y,
    floors,
    walls,
    fixtures,
    props,
    walkableZones: [
      { uMin: 0.45, uMax: 2.75, vMin: 0.45, vMax: 2.55 },
      { uMin: 2.15, uMax: 4.75, vMin: 0.45, vMax: 3.55 },
      { uMin: 4.15, uMax: 7.75, vMin: 0.45, vMax: 4.55 },
      { uMin: 7.15, uMax: 9.75, vMin: 0.45, vMax: 3.55 },
      { uMin: 9.15, uMax: 11.45, vMin: 1.25, vMax: 3.55 },
    ],
    isCollected: callbacks.isCollected,
  });

  // 5. Cold Monsoon Night Lighting + Localized Amber Lanterns (flickering dead-end light)
  const lights: IsoLightSpec[] = [
    { u: 2.0, v: 0.5, lift: 36, radiusScale: 0.95, color: 0x5c82aa, alpha: 0.16 },
    { u: 5.9, v: 0.85, lift: 28, radiusScale: 1.3, color: 0xd4a259, alpha: 0.22 },
    { u: 10.4, v: 2.0, lift: 38, radiusScale: 1.1, color: 0xd4a259, alpha: 0.18, flicker: true },
  ];

  const lighting = new IsoLightRig(
    scene,
    CH1_WORLD_BOUNDS,
    CH1_ISO_ORIGIN_X,
    CH1_ISO_ORIGIN_Y,
    lights,
    props
      .filter((p) => Boolean(p.interactive))
      .map((p) => ({ id: p.id, u: p.u, v: p.v, lift: p.lift })),
    callbacks.isCollected,
    0.44,
  );

  return {
    env,
    lighting,
    spawn: { u: 1.1, v: 1.5 },
    watcher: { u: 10.6, v: 2.15 },
  };
}
