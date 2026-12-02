import type { MissionId } from '../../types/game';
import type { PackKey } from './assetManifestData';

export interface ChapterAssetAllocation {
  missionId: MissionId;
  packs: PackKey[];
  floorMaterial: string;
  wallStyle: string;
  keyProps: string[];
  notes: string;
  missingCategories: string[];
}

/**
 * Whole-game asset allocation mapping all six chapters to the Midnight Lost and Found
 * collection while keeping non-existent asset categories explicitly documented.
 */
export const CHAPTER_ASSET_MAP: Record<MissionId, ChapterAssetAllocation> = {
  prologue: {
    missionId: 'prologue',
    packs: ['foundations', 'sorting', 'curator'],
    floorMaterial: 'floor_timber_* / floor_stone_*',
    wallStyle: 'wall_primary_u/v, wall_window_u, door_closed_v',
    keyProps: [
      'sorting:writing / sorting_desk (terminal surface)',
      'sorting:oil_desk_lamp',
      'curator:velvet_armchair (selective minimal seating)',
      'curator:mantel_clock',
    ],
    notes:
      'Isolated Panvel opening room. Uses Foundations architecture selectively without overloading vintage parlor clutter.',
    missingCategories: ['Modern apartment desk computer, smartphone, modern sofa'],
  },
  ch1: {
    missionId: 'ch1',
    packs: ['foundations', 'luggage', 'sorting'],
    floorMaterial: 'floor_stone_* (wet cobbles), floor_grass_* (mossy edges), floor_paving_*',
    wallStyle: 'wall_primary_u/v, wall_panel_u, wall_doorway_v, wall_archway_u, garden_fence_u',
    keyProps: [
      'luggage:old_camera_bag (Hidden Clue 1)',
      'sorting:blank_claim_form_stack (Hidden Clue 2)',
      'luggage:luggage_tag_bundle (Hidden Clue 3)',
      'sorting:ledger_book on sorting:stamping_workbench (Field Notebook / Cipher)',
      'luggage:steamer_trunk, luggage:patched_duffel, sorting:parcel_shelving, sorting:canvas_mail_sack, luggage:brass_luggage_trolley',
    ],
    notes:
      'Abandoned wet stone passage & sorting yard behind Ballard Docks. Restrained exterior monsoon atmosphere without incompatible modern/cartoon assets.',
    missingCategories: [
      'Modern Mumbai asphalt street tiles, parked vehicles, overhead power lines, corrugated roll-up shutters, animated hooded player sprite',
    ],
  },
  ch2: {
    missionId: 'ch2',
    packs: ['foundations', 'luggage', 'sorting'],
    floorMaterial: 'floor_paving_* (brick platform), floor_stone_* (station paving), floor_tile_*',
    wallStyle: 'wall_accent_u/v, wall_doorway_v, wall_window_u, foundation_edge_*',
    keyProps: [
      'luggage:luggage_sorting_counter',
      'luggage:stacked_suitcase_cabinet',
      'luggage:brass_luggage_trolley',
      'sorting:typewriter, sorting:date_stamp, sorting:ledger_book, sorting:wall_clock',
      'luggage:folded_railway_map, luggage:luggage_tag_bundle, luggage:locked_valise',
    ],
    notes:
      'Unsettling late-night railway lost-and-found platform office with witness boards, symbol locker, and timestamped manifests.',
    missingCategories: ['Railway train cars, steel tracks, modern digital CCTV monitor'],
  },
  ch3: {
    missionId: 'ch3',
    packs: ['foundations', 'luggage', 'sorting', 'treasures'],
    floorMaterial: 'floor_earth_* (outskirts road), floor_grass_* (verge), floor_stone_*',
    wallStyle: 'garden_fence_u/v, garden_gate_u/v, wall_half_height_u/v',
    keyProps: [
      'luggage:strapped_map_tube, luggage:old_camera_bag',
      'sorting:oil_desk_lamp, sorting:wire_document_basket, sorting:rolled_inventory_chart',
    ],
    notes:
      'Dark isolated roadside relay corridor built with packed earth, mossy cobbles, and wooden barriers under heavy rain.',
    missingCategories: ['Paved highway asphalt, streetlights, roadside radio masts, trees'],
  },
  ch4: {
    missionId: 'ch4',
    packs: ['foundations', 'sorting', 'treasures', 'toys'],
    floorMaterial: 'floor_grass_* (approach), floor_tile_* (archive hall), floor_timber_*',
    wallStyle: 'wall_panel_u/v, wall_archway_u/v, wall_doorway_u/v, corner_pilaster',
    keyProps: [
      'sorting:pigeonhole_cabinet, sorting:key_cabinet, sorting:parcel_shelving',
      'treasures:glass_display_cabinet, treasures:secure_deposit_drawers, treasures:locked_book, treasures:antique_hourglass',
      'toys:patched_teddy_bear, toys:rag_doll, toys:music_box, toys:clockwork_duck, toys:toy_display_cupboard',
    ],
    notes:
      'Interconnected archive & forgotten storage rooms creating quiet psychological unease without supernatural fantasy.',
    missingCategories: ['Karjat forest trees, electronic security laser emitters'],
  },
  ch5: {
    missionId: 'ch5',
    packs: ['foundations', 'curator', 'treasures', 'sorting'],
    floorMaterial: 'floor_timber_* (walnut boards), floor_tile_*',
    wallStyle: 'wall_accent_u/v, wall_panel_u/v, wall_window_u',
    keyProps: [
      'curator:writing_desk, curator:velvet_armchair, curator:mantel_clock, curator:framed_station_portrait',
      'treasures:sealed_letter_bundle, treasures:silver_pocket_watch, treasures:antique_compass',
      'sorting:ledger_book, sorting:typewriter',
    ],
    notes:
      'Carefully composed final curator space holding personal documents, clocks, and stored evidence leading into the final decryption & reveal.',
    missingCategories: ['Modern celebration/party props (intentionally handled by FinalRevealScreen)'],
  },
};
