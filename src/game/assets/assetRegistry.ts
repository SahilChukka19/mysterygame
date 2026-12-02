import Phaser from 'phaser';
import {
  ASSET_PACKS,
  type AssetEntryMeta,
  type PackKey,
} from './assetManifestData';

const PROP_SCALE_OVERRIDES: Record<string, number> = {
  // Lost Luggage calibrated scales (referenced against 01_lost_luggage_layout.json)
  'luggage:luggage_sorting_counter': 0.52,
  'luggage:brass_luggage_trolley': 0.55,
  'luggage:stacked_suitcase_cabinet': 0.58,
  'luggage:leather_trunk_table': 0.46,
  'luggage:porter_stool': 0.39,
  'luggage:umbrella_stand': 0.35,
  'luggage:round_hatbox': 0.25,
  'luggage:wicker_travel_basket': 0.24,
  'luggage:leather_suitcase': 0.25,
  'luggage:steamer_trunk': 0.30,
  'luggage:patched_duffel': 0.25,
  'luggage:violin_case': 0.24,
  'luggage:birdcage_suitcase': 0.25,
  'luggage:key_tray': 0.20,
  'luggage:luggage_tag_bundle': 0.19,
  'luggage:travel_blanket_roll': 0.22,
  'luggage:strapped_map_tube': 0.21,
  'luggage:old_camera_bag': 0.22,
  'luggage:shoe_shine_box': 0.22,
  'luggage:locked_valise': 0.24,
  'luggage:portable_gramophone_case': 0.26,
  'luggage:folded_railway_map': 0.20,
  'luggage:brass_desk_lamp': 0.22,
  'luggage:abandoned_walking_stick': 0.28,

  // Sorting Office calibrated scales (referenced against 04_sorting_office_layout.json)
  'sorting:sorting_desk': 0.52,
  'sorting:pigeonhole_cabinet': 0.60,
  'sorting:parcel_shelving': 0.62,
  'sorting:stamping_workbench': 0.50,
  'sorting:swivel_office_chair': 0.40,
  'sorting:paper_trolley': 0.36,
  'sorting:typewriter': 0.22,
  'sorting:date_stamp': 0.20,
  'sorting:ink_pad': 0.18,
  'sorting:twine_dispenser': 0.22,
  'sorting:blank_claim_form_stack': 0.19,
  'sorting:ledger_book': 0.20,
  'sorting:desk_bell': 0.16,
  'sorting:ink_bottle_quill': 0.18,
  'sorting:rubber_stamp_rack': 0.20,
  'sorting:brass_weighing_scale': 0.24,
  'sorting:wire_document_basket': 0.21,
  'sorting:canvas_mail_sack': 0.28,
  'sorting:rolled_inventory_chart': 0.21,
  'sorting:wall_clock': 0.32,
  'sorting:oil_desk_lamp': 0.21,
  'sorting:wooden_step_ladder': 0.40,
  'sorting:key_cabinet': 0.34,
  'sorting:blank_notice_easel': 0.40,

  // Forgotten Toys
  'toys:toy_repair_workbench': 0.52,
  'toys:toy_display_cupboard': 0.58,
  'toys:dollhouse_cabinet': 0.54,
  'toys:wooden_play_table': 0.46,
  'toys:child_rocking_chair': 0.38,
  'toys:toy_chest': 0.34,
  'toys:wooden_rocking_horse': 0.38,
  'toys:doll_carriage': 0.38,

  // Unclaimed Treasures
  'treasures:glass_display_cabinet': 0.58,
  'treasures:secure_deposit_drawers': 0.54,
  'treasures:antique_appraisal_desk': 0.52,
  'treasures:velvet_display_table': 0.46,
  'treasures:curator_stool': 0.39,
  'treasures:ornate_standing_mirror': 0.54,

  // Curator Apartment
  'curator:walnut_bed': 0.58,
  'curator:wardrobe': 0.58,
  'curator:cast_iron_stove': 0.54,
  'curator:round_supper_table': 0.48,
  'curator:velvet_armchair': 0.42,
  'curator:writing_desk': 0.52,
  'curator:patchwork_quilt_chest': 0.40,
  'curator:folding_screen': 0.54,
  'curator:coat_stand': 0.50,
  'curator:bedside_cabinet': 0.44,
  'curator:travel_memory_shelf': 0.44,
};

const ASSET_BY_ID = new Map<string, AssetEntryMeta>();
Object.values(ASSET_PACKS).forEach((pack) => {
  pack.assets.forEach((asset) => {
    ASSET_BY_ID.set(asset.id, asset);
  });
});

export function getAtlasTextureKey(pack: PackKey): string {
  return `mlf-atlas-${pack}`;
}

export function getAssetMeta(id: string): AssetEntryMeta {
  const entry = ASSET_BY_ID.get(id);
  if (!entry) {
    throw new Error(`Unknown asset id in registry: ${id}`);
  }
  return entry;
}

export function getCalibratedScale(id: string, overrideScale?: number): number {
  if (overrideScale !== undefined) return overrideScale;
  if (id in PROP_SCALE_OVERRIDES) return PROP_SCALE_OVERRIDES[id];
  return getAssetMeta(id).defaultScale;
}

export function getNormalizedPivot(meta: AssetEntryMeta): { ox: number; oy: number } {
  return {
    ox: meta.pivot[0] / meta.width,
    oy: meta.pivot[1] / meta.height,
  };
}

export function preloadPackAtlases(scene: Phaser.Scene, packs: PackKey[]): void {
  packs.forEach((packKey) => {
    const texKey = getAtlasTextureKey(packKey);
    if (!scene.textures.exists(texKey)) {
      scene.load.image(texKey, ASSET_PACKS[packKey].atlasUrl);
    }
  });
}

export function registerPackAtlasFrames(scene: Phaser.Scene, packs: PackKey[]): void {
  packs.forEach((packKey) => {
    const texKey = getAtlasTextureKey(packKey);
    const tex = scene.textures.get(texKey);
    if (!tex || tex.key === '__MISSING') return;

    // Nearest-neighbour for Foundations tiles (1:1 crisp grid); crisp filter on props
    if (packKey === 'foundations') {
      tex.setFilter(Phaser.Textures.FilterMode.NEAREST);
    }

    ASSET_PACKS[packKey].assets.forEach((entry) => {
      if (!tex.has(entry.name)) {
        const [x, y, w, h] = entry.atlasRect;
        tex.add(entry.name, 0, x, y, w, h);
      }
    });
  });
}
