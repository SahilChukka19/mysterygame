// Auto-generated from public/assets/midnight_lost_and_found/*/manifest.json
export type PackKey = 'foundations' | 'luggage' | 'toys' | 'treasures' | 'sorting' | 'curator';

export interface AssetEntryMeta {
  id: string;
  pack: PackKey;
  name: string;
  file: string;
  category: string;
  orientation: string | null;
  width: number;
  height: number;
  pivot: [number, number];
  atlasRect: [number, number, number, number];
  defaultScale: number;
}

export interface AssetPackMeta {
  packKey: PackKey;
  title: string;
  folder: string;
  atlasUrl: string;
  atlasSize: [number, number];
  assets: AssetEntryMeta[];
}

export const ASSET_PACKS: Record<PackKey, AssetPackMeta> = {
  "foundations": {
    "packKey": "foundations",
    "title": "Foundations Tiles",
    "folder": "midnight_lost_and_found_foundations_tiles_v1.0",
    "atlasUrl": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/atlas.png",
    "atlasSize": [
      924,
      1568
    ],
    "assets": [
      {
        "id": "foundations:floor_timber_clean",
        "pack": "foundations",
        "name": "floor_timber_clean",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_timber_clean.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          0,
          0,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_timber_aged",
        "pack": "foundations",
        "name": "floor_timber_aged",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_timber_aged.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          132,
          0,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_timber_cracked",
        "pack": "foundations",
        "name": "floor_timber_cracked",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_timber_cracked.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          264,
          0,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_timber_stained",
        "pack": "foundations",
        "name": "floor_timber_stained",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_timber_stained.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          396,
          0,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_stone_clean",
        "pack": "foundations",
        "name": "floor_stone_clean",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_stone_clean.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          528,
          0,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_stone_aged",
        "pack": "foundations",
        "name": "floor_stone_aged",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_stone_aged.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          660,
          0,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_stone_cracked",
        "pack": "foundations",
        "name": "floor_stone_cracked",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_stone_cracked.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          792,
          0,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_stone_stained",
        "pack": "foundations",
        "name": "floor_stone_stained",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_stone_stained.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          0,
          196,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_tile_clean",
        "pack": "foundations",
        "name": "floor_tile_clean",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_tile_clean.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          132,
          196,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_tile_aged",
        "pack": "foundations",
        "name": "floor_tile_aged",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_tile_aged.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          264,
          196,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_tile_cracked",
        "pack": "foundations",
        "name": "floor_tile_cracked",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_tile_cracked.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          396,
          196,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_tile_stained",
        "pack": "foundations",
        "name": "floor_tile_stained",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_tile_stained.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          528,
          196,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_grass_clean",
        "pack": "foundations",
        "name": "floor_grass_clean",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_grass_clean.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          660,
          196,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_grass_aged",
        "pack": "foundations",
        "name": "floor_grass_aged",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_grass_aged.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          792,
          196,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_grass_cracked",
        "pack": "foundations",
        "name": "floor_grass_cracked",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_grass_cracked.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          0,
          392,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_grass_stained",
        "pack": "foundations",
        "name": "floor_grass_stained",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_grass_stained.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          132,
          392,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_earth_clean",
        "pack": "foundations",
        "name": "floor_earth_clean",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_earth_clean.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          264,
          392,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_earth_aged",
        "pack": "foundations",
        "name": "floor_earth_aged",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_earth_aged.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          396,
          392,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_earth_cracked",
        "pack": "foundations",
        "name": "floor_earth_cracked",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_earth_cracked.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          528,
          392,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_earth_stained",
        "pack": "foundations",
        "name": "floor_earth_stained",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_earth_stained.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          660,
          392,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_paving_clean",
        "pack": "foundations",
        "name": "floor_paving_clean",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_paving_clean.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          792,
          392,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_paving_aged",
        "pack": "foundations",
        "name": "floor_paving_aged",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_paving_aged.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          0,
          588,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_paving_cracked",
        "pack": "foundations",
        "name": "floor_paving_cracked",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_paving_cracked.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          132,
          588,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:floor_paving_stained",
        "pack": "foundations",
        "name": "floor_paving_stained",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/floor_paving_stained.png",
        "category": "floor",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          264,
          588,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:wall_primary_u",
        "pack": "foundations",
        "name": "wall_primary_u",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/wall_primary_u.png",
        "category": "wall",
        "orientation": "u",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          396,
          588,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:wall_primary_v",
        "pack": "foundations",
        "name": "wall_primary_v",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/wall_primary_v.png",
        "category": "wall",
        "orientation": "v",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          528,
          588,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:wall_accent_u",
        "pack": "foundations",
        "name": "wall_accent_u",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/wall_accent_u.png",
        "category": "wall",
        "orientation": "u",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          660,
          588,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:wall_accent_v",
        "pack": "foundations",
        "name": "wall_accent_v",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/wall_accent_v.png",
        "category": "wall",
        "orientation": "v",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          792,
          588,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:wall_panel_u",
        "pack": "foundations",
        "name": "wall_panel_u",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/wall_panel_u.png",
        "category": "wall",
        "orientation": "u",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          0,
          784,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:wall_panel_v",
        "pack": "foundations",
        "name": "wall_panel_v",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/wall_panel_v.png",
        "category": "wall",
        "orientation": "v",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          132,
          784,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:wall_doorway_u",
        "pack": "foundations",
        "name": "wall_doorway_u",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/wall_doorway_u.png",
        "category": "wall",
        "orientation": "u",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          264,
          784,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:wall_doorway_v",
        "pack": "foundations",
        "name": "wall_doorway_v",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/wall_doorway_v.png",
        "category": "wall",
        "orientation": "v",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          396,
          784,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:wall_window_u",
        "pack": "foundations",
        "name": "wall_window_u",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/wall_window_u.png",
        "category": "wall",
        "orientation": "u",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          528,
          784,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:wall_window_v",
        "pack": "foundations",
        "name": "wall_window_v",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/wall_window_v.png",
        "category": "wall",
        "orientation": "v",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          660,
          784,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:wall_half_height_u",
        "pack": "foundations",
        "name": "wall_half_height_u",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/wall_half_height_u.png",
        "category": "wall",
        "orientation": "u",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          792,
          784,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:wall_half_height_v",
        "pack": "foundations",
        "name": "wall_half_height_v",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/wall_half_height_v.png",
        "category": "wall",
        "orientation": "v",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          0,
          980,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:wall_archway_u",
        "pack": "foundations",
        "name": "wall_archway_u",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/wall_archway_u.png",
        "category": "wall",
        "orientation": "u",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          132,
          980,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:wall_archway_v",
        "pack": "foundations",
        "name": "wall_archway_v",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/wall_archway_v.png",
        "category": "wall",
        "orientation": "v",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          264,
          980,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:door_closed_u",
        "pack": "foundations",
        "name": "door_closed_u",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/door_closed_u.png",
        "category": "fixture",
        "orientation": "u",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          396,
          980,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:window_fixture_u",
        "pack": "foundations",
        "name": "window_fixture_u",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/window_fixture_u.png",
        "category": "fixture",
        "orientation": "u",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          528,
          980,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:foundation_edge_u",
        "pack": "foundations",
        "name": "foundation_edge_u",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/foundation_edge_u.png",
        "category": "edge",
        "orientation": "u",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          660,
          980,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:door_threshold_u",
        "pack": "foundations",
        "name": "door_threshold_u",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/door_threshold_u.png",
        "category": "fixture",
        "orientation": "u",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          792,
          980,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:door_closed_v",
        "pack": "foundations",
        "name": "door_closed_v",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/door_closed_v.png",
        "category": "fixture",
        "orientation": "v",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          0,
          1176,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:window_fixture_v",
        "pack": "foundations",
        "name": "window_fixture_v",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/window_fixture_v.png",
        "category": "fixture",
        "orientation": "v",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          132,
          1176,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:foundation_edge_v",
        "pack": "foundations",
        "name": "foundation_edge_v",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/foundation_edge_v.png",
        "category": "edge",
        "orientation": "v",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          264,
          1176,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:door_threshold_v",
        "pack": "foundations",
        "name": "door_threshold_v",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/door_threshold_v.png",
        "category": "fixture",
        "orientation": "v",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          396,
          1176,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:corner_pilaster",
        "pack": "foundations",
        "name": "corner_pilaster",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/corner_pilaster.png",
        "category": "column",
        "orientation": null,
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          528,
          1176,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:garden_fence_u",
        "pack": "foundations",
        "name": "garden_fence_u",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/garden_fence_u.png",
        "category": "fence",
        "orientation": "u",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          660,
          1176,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:garden_gate_u",
        "pack": "foundations",
        "name": "garden_gate_u",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/garden_gate_u.png",
        "category": "fence",
        "orientation": "u",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          792,
          1176,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:garden_fence_v",
        "pack": "foundations",
        "name": "garden_fence_v",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/garden_fence_v.png",
        "category": "fence",
        "orientation": "v",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          0,
          1372,
          132,
          196
        ],
        "defaultScale": 1.0
      },
      {
        "id": "foundations:garden_gate_v",
        "pack": "foundations",
        "name": "garden_gate_v",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_foundations_tiles_v1.0/tiles/garden_gate_v.png",
        "category": "fence",
        "orientation": "v",
        "width": 132,
        "height": 196,
        "pivot": [
          66,
          130
        ],
        "atlasRect": [
          132,
          1372,
          132,
          196
        ],
        "defaultScale": 1.0
      }
    ]
  },
  "luggage": {
    "packKey": "luggage",
    "title": "Lost Luggage",
    "folder": "midnight_lost_and_found_lost_luggage_sprites_v1.0",
    "atlasUrl": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/atlas.png",
    "atlasSize": [
      1088,
      1572
    ],
    "assets": [
      {
        "id": "luggage:luggage_sorting_counter",
        "pack": "luggage",
        "name": "luggage_sorting_counter",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/01_luggage_sorting_counter.png",
        "category": "furniture",
        "orientation": null,
        "width": 231,
        "height": 236,
        "pivot": [
          115,
          228
        ],
        "atlasRect": [
          20,
          13,
          231,
          236
        ],
        "defaultScale": 0.54
      },
      {
        "id": "luggage:brass_luggage_trolley",
        "pack": "luggage",
        "name": "brass_luggage_trolley",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/02_brass_luggage_trolley.png",
        "category": "medium_prop",
        "orientation": null,
        "width": 170,
        "height": 253,
        "pivot": [
          85,
          245
        ],
        "atlasRect": [
          323,
          4,
          170,
          253
        ],
        "defaultScale": 0.45
      },
      {
        "id": "luggage:stacked_suitcase_cabinet",
        "pack": "luggage",
        "name": "stacked_suitcase_cabinet",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/03_stacked_suitcase_cabinet.png",
        "category": "furniture",
        "orientation": null,
        "width": 206,
        "height": 240,
        "pivot": [
          103,
          232
        ],
        "atlasRect": [
          577,
          11,
          206,
          240
        ],
        "defaultScale": 0.54
      },
      {
        "id": "luggage:leather_trunk_table",
        "pack": "luggage",
        "name": "leather_trunk_table",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/04_leather_trunk_table.png",
        "category": "furniture",
        "orientation": null,
        "width": 238,
        "height": 200,
        "pivot": [
          119,
          192
        ],
        "atlasRect": [
          833,
          31,
          238,
          200
        ],
        "defaultScale": 0.54
      },
      {
        "id": "luggage:porter_stool",
        "pack": "luggage",
        "name": "porter_stool",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/05_porter_stool.png",
        "category": "seating",
        "orientation": null,
        "width": 157,
        "height": 207,
        "pivot": [
          78,
          199
        ],
        "atlasRect": [
          57,
          289,
          157,
          207
        ],
        "defaultScale": 0.4
      },
      {
        "id": "luggage:umbrella_stand",
        "pack": "luggage",
        "name": "umbrella_stand",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/06_umbrella_stand.png",
        "category": "medium_prop",
        "orientation": null,
        "width": 148,
        "height": 249,
        "pivot": [
          74,
          241
        ],
        "atlasRect": [
          334,
          268,
          148,
          249
        ],
        "defaultScale": 0.45
      },
      {
        "id": "luggage:round_hatbox",
        "pack": "luggage",
        "name": "round_hatbox",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/07_round_hatbox.png",
        "category": "small_prop",
        "orientation": null,
        "width": 187,
        "height": 189,
        "pivot": [
          93,
          181
        ],
        "atlasRect": [
          586,
          298,
          187,
          189
        ],
        "defaultScale": 0.24
      },
      {
        "id": "luggage:wicker_travel_basket",
        "pack": "luggage",
        "name": "wicker_travel_basket",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/08_wicker_travel_basket.png",
        "category": "small_prop",
        "orientation": null,
        "width": 223,
        "height": 215,
        "pivot": [
          111,
          207
        ],
        "atlasRect": [
          840,
          285,
          223,
          215
        ],
        "defaultScale": 0.24
      },
      {
        "id": "luggage:leather_suitcase",
        "pack": "luggage",
        "name": "leather_suitcase",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/09_leather_suitcase.png",
        "category": "small_prop",
        "orientation": null,
        "width": 214,
        "height": 201,
        "pivot": [
          107,
          193
        ],
        "atlasRect": [
          29,
          554,
          214,
          201
        ],
        "defaultScale": 0.24
      },
      {
        "id": "luggage:steamer_trunk",
        "pack": "luggage",
        "name": "steamer_trunk",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/10_steamer_trunk.png",
        "category": "medium_prop",
        "orientation": null,
        "width": 249,
        "height": 219,
        "pivot": [
          124,
          211
        ],
        "atlasRect": [
          283,
          545,
          249,
          219
        ],
        "defaultScale": 0.45
      },
      {
        "id": "luggage:patched_duffel",
        "pack": "luggage",
        "name": "patched_duffel",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/11_patched_duffel.png",
        "category": "small_prop",
        "orientation": null,
        "width": 245,
        "height": 207,
        "pivot": [
          122,
          199
        ],
        "atlasRect": [
          557,
          551,
          245,
          207
        ],
        "defaultScale": 0.24
      },
      {
        "id": "luggage:violin_case",
        "pack": "luggage",
        "name": "violin_case",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/12_violin_case.png",
        "category": "small_prop",
        "orientation": null,
        "width": 224,
        "height": 188,
        "pivot": [
          112,
          180
        ],
        "atlasRect": [
          840,
          561,
          224,
          188
        ],
        "defaultScale": 0.24
      },
      {
        "id": "luggage:birdcage_suitcase",
        "pack": "luggage",
        "name": "birdcage_suitcase",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/13_birdcage_suitcase.png",
        "category": "small_prop",
        "orientation": null,
        "width": 185,
        "height": 225,
        "pivot": [
          92,
          217
        ],
        "atlasRect": [
          43,
          804,
          185,
          225
        ],
        "defaultScale": 0.24
      },
      {
        "id": "luggage:key_tray",
        "pack": "luggage",
        "name": "key_tray",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/14_key_tray.png",
        "category": "small_prop",
        "orientation": null,
        "width": 272,
        "height": 193,
        "pivot": [
          136,
          185
        ],
        "atlasRect": [
          272,
          820,
          272,
          193
        ],
        "defaultScale": 0.24
      },
      {
        "id": "luggage:luggage_tag_bundle",
        "pack": "luggage",
        "name": "luggage_tag_bundle",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/15_luggage_tag_bundle.png",
        "category": "small_prop",
        "orientation": null,
        "width": 213,
        "height": 187,
        "pivot": [
          106,
          179
        ],
        "atlasRect": [
          573,
          823,
          213,
          187
        ],
        "defaultScale": 0.24
      },
      {
        "id": "luggage:travel_blanket_roll",
        "pack": "luggage",
        "name": "travel_blanket_roll",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/16_travel_blanket_roll.png",
        "category": "small_prop",
        "orientation": null,
        "width": 234,
        "height": 184,
        "pivot": [
          117,
          176
        ],
        "atlasRect": [
          835,
          825,
          234,
          184
        ],
        "defaultScale": 0.24
      },
      {
        "id": "luggage:strapped_map_tube",
        "pack": "luggage",
        "name": "strapped_map_tube",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/17_strapped_map_tube.png",
        "category": "small_prop",
        "orientation": null,
        "width": 246,
        "height": 172,
        "pivot": [
          123,
          164
        ],
        "atlasRect": [
          13,
          1093,
          246,
          172
        ],
        "defaultScale": 0.24
      },
      {
        "id": "luggage:old_camera_bag",
        "pack": "luggage",
        "name": "old_camera_bag",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/18_old_camera_bag.png",
        "category": "small_prop",
        "orientation": null,
        "width": 229,
        "height": 202,
        "pivot": [
          114,
          194
        ],
        "atlasRect": [
          293,
          1078,
          229,
          202
        ],
        "defaultScale": 0.24
      },
      {
        "id": "luggage:shoe_shine_box",
        "pack": "luggage",
        "name": "shoe_shine_box",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/19_shoe_shine_box.png",
        "category": "small_prop",
        "orientation": null,
        "width": 220,
        "height": 217,
        "pivot": [
          110,
          209
        ],
        "atlasRect": [
          570,
          1070,
          220,
          217
        ],
        "defaultScale": 0.24
      },
      {
        "id": "luggage:locked_valise",
        "pack": "luggage",
        "name": "locked_valise",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/20_locked_valise.png",
        "category": "small_prop",
        "orientation": null,
        "width": 231,
        "height": 185,
        "pivot": [
          115,
          177
        ],
        "atlasRect": [
          836,
          1086,
          231,
          185
        ],
        "defaultScale": 0.24
      },
      {
        "id": "luggage:portable_gramophone_case",
        "pack": "luggage",
        "name": "portable_gramophone_case",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/21_portable_gramophone_case.png",
        "category": "furniture",
        "orientation": null,
        "width": 225,
        "height": 262,
        "pivot": [
          112,
          254
        ],
        "atlasRect": [
          23,
          1310,
          225,
          262
        ],
        "defaultScale": 0.54
      },
      {
        "id": "luggage:folded_railway_map",
        "pack": "luggage",
        "name": "folded_railway_map",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/22_folded_railway_map.png",
        "category": "small_prop",
        "orientation": null,
        "width": 224,
        "height": 214,
        "pivot": [
          112,
          206
        ],
        "atlasRect": [
          296,
          1334,
          224,
          214
        ],
        "defaultScale": 0.24
      },
      {
        "id": "luggage:brass_desk_lamp",
        "pack": "luggage",
        "name": "brass_desk_lamp",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/23_brass_desk_lamp.png",
        "category": "furniture",
        "orientation": null,
        "width": 174,
        "height": 230,
        "pivot": [
          87,
          222
        ],
        "atlasRect": [
          593,
          1326,
          174,
          230
        ],
        "defaultScale": 0.54
      },
      {
        "id": "luggage:abandoned_walking_stick",
        "pack": "luggage",
        "name": "abandoned_walking_stick",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_lost_luggage_sprites_v1.0/sprites/24_abandoned_walking_stick.png",
        "category": "small_prop",
        "orientation": null,
        "width": 187,
        "height": 260,
        "pivot": [
          93,
          252
        ],
        "atlasRect": [
          858,
          1311,
          187,
          260
        ],
        "defaultScale": 0.24
      }
    ]
  },
  "toys": {
    "packKey": "toys",
    "title": "Forgotten Toys",
    "folder": "midnight_lost_and_found_forgotten_toys_sprites_v1.0",
    "atlasUrl": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/atlas.png",
    "atlasSize": [
      976,
      1584
    ],
    "assets": [
      {
        "id": "toys:toy_repair_workbench",
        "pack": "toys",
        "name": "toy_repair_workbench",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/01_toy_repair_workbench.png",
        "category": "furniture",
        "orientation": null,
        "width": 229,
        "height": 259,
        "pivot": [
          114,
          251
        ],
        "atlasRect": [
          7,
          2,
          229,
          259
        ],
        "defaultScale": 0.54
      },
      {
        "id": "toys:toy_display_cupboard",
        "pack": "toys",
        "name": "toy_display_cupboard",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/02_toy_display_cupboard.png",
        "category": "furniture",
        "orientation": null,
        "width": 195,
        "height": 264,
        "pivot": [
          97,
          256
        ],
        "atlasRect": [
          268,
          0,
          195,
          264
        ],
        "defaultScale": 0.54
      },
      {
        "id": "toys:dollhouse_cabinet",
        "pack": "toys",
        "name": "dollhouse_cabinet",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/03_dollhouse_cabinet.png",
        "category": "furniture",
        "orientation": null,
        "width": 206,
        "height": 257,
        "pivot": [
          103,
          249
        ],
        "atlasRect": [
          507,
          3,
          206,
          257
        ],
        "defaultScale": 0.54
      },
      {
        "id": "toys:wooden_play_table",
        "pack": "toys",
        "name": "wooden_play_table",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/04_wooden_play_table.png",
        "category": "furniture",
        "orientation": null,
        "width": 232,
        "height": 203,
        "pivot": [
          116,
          195
        ],
        "atlasRect": [
          738,
          30,
          232,
          203
        ],
        "defaultScale": 0.54
      },
      {
        "id": "toys:child_rocking_chair",
        "pack": "toys",
        "name": "child_rocking_chair",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/05_child_rocking_chair.png",
        "category": "seating",
        "orientation": null,
        "width": 197,
        "height": 237,
        "pivot": [
          98,
          229
        ],
        "atlasRect": [
          23,
          277,
          197,
          237
        ],
        "defaultScale": 0.4
      },
      {
        "id": "toys:toy_chest",
        "pack": "toys",
        "name": "toy_chest",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/06_toy_chest.png",
        "category": "furniture",
        "orientation": null,
        "width": 218,
        "height": 186,
        "pivot": [
          109,
          178
        ],
        "atlasRect": [
          257,
          303,
          218,
          186
        ],
        "defaultScale": 0.54
      },
      {
        "id": "toys:patched_teddy_bear",
        "pack": "toys",
        "name": "patched_teddy_bear",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/07_patched_teddy_bear.png",
        "category": "small_prop",
        "orientation": null,
        "width": 207,
        "height": 236,
        "pivot": [
          103,
          228
        ],
        "atlasRect": [
          506,
          278,
          207,
          236
        ],
        "defaultScale": 0.24
      },
      {
        "id": "toys:wooden_rocking_horse",
        "pack": "toys",
        "name": "wooden_rocking_horse",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/08_wooden_rocking_horse.png",
        "category": "medium_prop",
        "orientation": null,
        "width": 243,
        "height": 240,
        "pivot": [
          121,
          232
        ],
        "atlasRect": [
          732,
          276,
          243,
          240
        ],
        "defaultScale": 0.45
      },
      {
        "id": "toys:tin_robot",
        "pack": "toys",
        "name": "tin_robot",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/09_tin_robot.png",
        "category": "small_prop",
        "orientation": null,
        "width": 158,
        "height": 252,
        "pivot": [
          79,
          244
        ],
        "atlasRect": [
          43,
          534,
          158,
          252
        ],
        "defaultScale": 0.24
      },
      {
        "id": "toys:clockwork_duck",
        "pack": "toys",
        "name": "clockwork_duck",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/10_clockwork_duck.png",
        "category": "small_prop",
        "orientation": null,
        "width": 201,
        "height": 200,
        "pivot": [
          100,
          192
        ],
        "atlasRect": [
          265,
          560,
          201,
          200
        ],
        "defaultScale": 0.24
      },
      {
        "id": "toys:doll_carriage",
        "pack": "toys",
        "name": "doll_carriage",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/11_doll_carriage.png",
        "category": "medium_prop",
        "orientation": null,
        "width": 233,
        "height": 235,
        "pivot": [
          116,
          227
        ],
        "atlasRect": [
          493,
          542,
          233,
          235
        ],
        "defaultScale": 0.45
      },
      {
        "id": "toys:wooden_train",
        "pack": "toys",
        "name": "wooden_train",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/12_wooden_train.png",
        "category": "small_prop",
        "orientation": null,
        "width": 244,
        "height": 189,
        "pivot": [
          122,
          181
        ],
        "atlasRect": [
          732,
          565,
          244,
          189
        ],
        "defaultScale": 0.24
      },
      {
        "id": "toys:spinning_top",
        "pack": "toys",
        "name": "spinning_top",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/13_spinning_top.png",
        "category": "small_prop",
        "orientation": null,
        "width": 170,
        "height": 210,
        "pivot": [
          85,
          202
        ],
        "atlasRect": [
          37,
          819,
          170,
          210
        ],
        "defaultScale": 0.24
      },
      {
        "id": "toys:jack_in_box_closed",
        "pack": "toys",
        "name": "jack_in_box_closed",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/14_jack_in_box_closed.png",
        "category": "small_prop",
        "orientation": null,
        "width": 216,
        "height": 195,
        "pivot": [
          108,
          187
        ],
        "atlasRect": [
          258,
          826,
          216,
          195
        ],
        "defaultScale": 0.24
      },
      {
        "id": "toys:marble_jar",
        "pack": "toys",
        "name": "marble_jar",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/15_marble_jar.png",
        "category": "small_prop",
        "orientation": null,
        "width": 152,
        "height": 230,
        "pivot": [
          76,
          222
        ],
        "atlasRect": [
          534,
          809,
          152,
          230
        ],
        "defaultScale": 0.24
      },
      {
        "id": "toys:toy_drum",
        "pack": "toys",
        "name": "toy_drum",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/16_toy_drum.png",
        "category": "small_prop",
        "orientation": null,
        "width": 213,
        "height": 209,
        "pivot": [
          106,
          201
        ],
        "atlasRect": [
          747,
          819,
          213,
          209
        ],
        "defaultScale": 0.24
      },
      {
        "id": "toys:rag_doll",
        "pack": "toys",
        "name": "rag_doll",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/17_rag_doll.png",
        "category": "small_prop",
        "orientation": null,
        "width": 216,
        "height": 237,
        "pivot": [
          108,
          229
        ],
        "atlasRect": [
          14,
          1069,
          216,
          237
        ],
        "defaultScale": 0.24
      },
      {
        "id": "toys:paper_kite",
        "pack": "toys",
        "name": "paper_kite",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/18_paper_kite.png",
        "category": "small_prop",
        "orientation": null,
        "width": 210,
        "height": 246,
        "pivot": [
          105,
          238
        ],
        "atlasRect": [
          261,
          1065,
          210,
          246
        ],
        "defaultScale": 0.24
      },
      {
        "id": "toys:wooden_blocks_pile",
        "pack": "toys",
        "name": "wooden_blocks_pile",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/19_wooden_blocks_pile.png",
        "category": "small_prop",
        "orientation": null,
        "width": 232,
        "height": 202,
        "pivot": [
          116,
          194
        ],
        "atlasRect": [
          494,
          1087,
          232,
          202
        ],
        "defaultScale": 0.24
      },
      {
        "id": "toys:toy_sailboat",
        "pack": "toys",
        "name": "toy_sailboat",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/20_toy_sailboat.png",
        "category": "small_prop",
        "orientation": null,
        "width": 216,
        "height": 240,
        "pivot": [
          108,
          232
        ],
        "atlasRect": [
          746,
          1068,
          216,
          240
        ],
        "defaultScale": 0.24
      },
      {
        "id": "toys:pull_along_rabbit",
        "pack": "toys",
        "name": "pull_along_rabbit",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/21_pull_along_rabbit.png",
        "category": "small_prop",
        "orientation": null,
        "width": 230,
        "height": 211,
        "pivot": [
          115,
          203
        ],
        "atlasRect": [
          7,
          1346,
          230,
          211
        ],
        "defaultScale": 0.24
      },
      {
        "id": "toys:puppet_theater_box",
        "pack": "toys",
        "name": "puppet_theater_box",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/22_puppet_theater_box.png",
        "category": "small_prop",
        "orientation": null,
        "width": 202,
        "height": 249,
        "pivot": [
          101,
          241
        ],
        "atlasRect": [
          265,
          1327,
          202,
          249
        ],
        "defaultScale": 0.24
      },
      {
        "id": "toys:music_box",
        "pack": "toys",
        "name": "music_box",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/23_music_box.png",
        "category": "small_prop",
        "orientation": null,
        "width": 181,
        "height": 247,
        "pivot": [
          90,
          239
        ],
        "atlasRect": [
          519,
          1328,
          181,
          247
        ],
        "defaultScale": 0.24
      },
      {
        "id": "toys:winding_key_tray",
        "pack": "toys",
        "name": "winding_key_tray",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_forgotten_toys_sprites_v1.0/sprites/24_winding_key_tray.png",
        "category": "small_prop",
        "orientation": null,
        "width": 243,
        "height": 216,
        "pivot": [
          121,
          208
        ],
        "atlasRect": [
          732,
          1344,
          243,
          216
        ],
        "defaultScale": 0.24
      }
    ]
  },
  "treasures": {
    "packKey": "treasures",
    "title": "Unclaimed Treasures",
    "folder": "midnight_lost_and_found_unclaimed_treasures_sprites_v1.0",
    "atlasUrl": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/atlas.png",
    "atlasSize": [
      992,
      1566
    ],
    "assets": [
      {
        "id": "treasures:glass_display_cabinet",
        "pack": "treasures",
        "name": "glass_display_cabinet",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/01_glass_display_cabinet.png",
        "category": "furniture",
        "orientation": null,
        "width": 175,
        "height": 253,
        "pivot": [
          87,
          245
        ],
        "atlasRect": [
          36,
          4,
          175,
          253
        ],
        "defaultScale": 0.54
      },
      {
        "id": "treasures:secure_deposit_drawers",
        "pack": "treasures",
        "name": "secure_deposit_drawers",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/02_secure_deposit_drawers.png",
        "category": "small_prop",
        "orientation": null,
        "width": 198,
        "height": 226,
        "pivot": [
          99,
          218
        ],
        "atlasRect": [
          273,
          17,
          198,
          226
        ],
        "defaultScale": 0.24
      },
      {
        "id": "treasures:antique_appraisal_desk",
        "pack": "treasures",
        "name": "antique_appraisal_desk",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/03_antique_appraisal_desk.png",
        "category": "furniture",
        "orientation": null,
        "width": 246,
        "height": 229,
        "pivot": [
          123,
          221
        ],
        "atlasRect": [
          497,
          16,
          246,
          229
        ],
        "defaultScale": 0.54
      },
      {
        "id": "treasures:velvet_display_table",
        "pack": "treasures",
        "name": "velvet_display_table",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/04_velvet_display_table.png",
        "category": "furniture",
        "orientation": null,
        "width": 229,
        "height": 200,
        "pivot": [
          114,
          192
        ],
        "atlasRect": [
          753,
          30,
          229,
          200
        ],
        "defaultScale": 0.54
      },
      {
        "id": "treasures:curator_stool",
        "pack": "treasures",
        "name": "curator_stool",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/05_curator_stool.png",
        "category": "seating",
        "orientation": null,
        "width": 161,
        "height": 210,
        "pivot": [
          80,
          202
        ],
        "atlasRect": [
          43,
          286,
          161,
          210
        ],
        "defaultScale": 0.4
      },
      {
        "id": "treasures:ornate_standing_mirror",
        "pack": "treasures",
        "name": "ornate_standing_mirror",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/06_ornate_standing_mirror.png",
        "category": "furniture",
        "orientation": null,
        "width": 180,
        "height": 261,
        "pivot": [
          90,
          253
        ],
        "atlasRect": [
          282,
          261,
          180,
          261
        ],
        "defaultScale": 0.54
      },
      {
        "id": "treasures:silver_pocket_watch",
        "pack": "treasures",
        "name": "silver_pocket_watch",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/07_silver_pocket_watch.png",
        "category": "small_prop",
        "orientation": null,
        "width": 215,
        "height": 206,
        "pivot": [
          107,
          198
        ],
        "atlasRect": [
          512,
          288,
          215,
          206
        ],
        "defaultScale": 0.24
      },
      {
        "id": "treasures:sealed_letter_bundle",
        "pack": "treasures",
        "name": "sealed_letter_bundle",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/08_sealed_letter_bundle.png",
        "category": "small_prop",
        "orientation": null,
        "width": 216,
        "height": 164,
        "pivot": [
          108,
          156
        ],
        "atlasRect": [
          760,
          309,
          216,
          164
        ],
        "defaultScale": 0.24
      },
      {
        "id": "treasures:pearl_jewelry_box",
        "pack": "treasures",
        "name": "pearl_jewelry_box",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/09_pearl_jewelry_box.png",
        "category": "small_prop",
        "orientation": null,
        "width": 214,
        "height": 206,
        "pivot": [
          107,
          198
        ],
        "atlasRect": [
          17,
          549,
          214,
          206
        ],
        "defaultScale": 0.24
      },
      {
        "id": "treasures:antique_compass",
        "pack": "treasures",
        "name": "antique_compass",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/10_antique_compass.png",
        "category": "small_prop",
        "orientation": null,
        "width": 219,
        "height": 225,
        "pivot": [
          109,
          217
        ],
        "atlasRect": [
          262,
          540,
          219,
          225
        ],
        "defaultScale": 0.24
      },
      {
        "id": "treasures:carved_ivory_colored_fan",
        "pack": "treasures",
        "name": "carved_ivory_colored_fan",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/11_carved_ivory_colored_fan.png",
        "category": "small_prop",
        "orientation": null,
        "width": 248,
        "height": 219,
        "pivot": [
          124,
          211
        ],
        "atlasRect": [
          496,
          543,
          248,
          219
        ],
        "defaultScale": 0.24
      },
      {
        "id": "treasures:crystal_decanter",
        "pack": "treasures",
        "name": "crystal_decanter",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/12_crystal_decanter.png",
        "category": "small_prop",
        "orientation": null,
        "width": 128,
        "height": 240,
        "pivot": [
          64,
          232
        ],
        "atlasRect": [
          804,
          532,
          128,
          240
        ],
        "defaultScale": 0.24
      },
      {
        "id": "treasures:golden_spectacle_case",
        "pack": "treasures",
        "name": "golden_spectacle_case",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/13_golden_spectacle_case.png",
        "category": "small_prop",
        "orientation": null,
        "width": 227,
        "height": 195,
        "pivot": [
          113,
          187
        ],
        "atlasRect": [
          10,
          816,
          227,
          195
        ],
        "defaultScale": 0.24
      },
      {
        "id": "treasures:brass_telescope",
        "pack": "treasures",
        "name": "brass_telescope",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/14_brass_telescope.png",
        "category": "small_prop",
        "orientation": null,
        "width": 231,
        "height": 201,
        "pivot": [
          115,
          193
        ],
        "atlasRect": [
          256,
          813,
          231,
          201
        ],
        "defaultScale": 0.24
      },
      {
        "id": "treasures:framed_miniature_portrait",
        "pack": "treasures",
        "name": "framed_miniature_portrait",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/15_framed_miniature_portrait.png",
        "category": "wall_decor",
        "orientation": null,
        "width": 169,
        "height": 249,
        "pivot": [
          84,
          241
        ],
        "atlasRect": [
          535,
          789,
          169,
          249
        ],
        "defaultScale": 0.36
      },
      {
        "id": "treasures:ceramic_lucky_cat",
        "pack": "treasures",
        "name": "ceramic_lucky_cat",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/16_ceramic_lucky_cat.png",
        "category": "small_prop",
        "orientation": null,
        "width": 168,
        "height": 214,
        "pivot": [
          84,
          206
        ],
        "atlasRect": [
          784,
          806,
          168,
          214
        ],
        "defaultScale": 0.24
      },
      {
        "id": "treasures:ornate_hand_bell",
        "pack": "treasures",
        "name": "ornate_hand_bell",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/17_ornate_hand_bell.png",
        "category": "small_prop",
        "orientation": null,
        "width": 190,
        "height": 207,
        "pivot": [
          95,
          199
        ],
        "atlasRect": [
          29,
          1071,
          190,
          207
        ],
        "defaultScale": 0.24
      },
      {
        "id": "treasures:antique_hourglass",
        "pack": "treasures",
        "name": "antique_hourglass",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/18_antique_hourglass.png",
        "category": "small_prop",
        "orientation": null,
        "width": 146,
        "height": 246,
        "pivot": [
          73,
          238
        ],
        "atlasRect": [
          299,
          1051,
          146,
          246
        ],
        "defaultScale": 0.24
      },
      {
        "id": "treasures:sealed_perfume_bottle",
        "pack": "treasures",
        "name": "sealed_perfume_bottle",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/19_sealed_perfume_bottle.png",
        "category": "small_prop",
        "orientation": null,
        "width": 147,
        "height": 228,
        "pivot": [
          73,
          220
        ],
        "atlasRect": [
          546,
          1060,
          147,
          228
        ],
        "defaultScale": 0.24
      },
      {
        "id": "treasures:silver_candelabra",
        "pack": "treasures",
        "name": "silver_candelabra",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/20_silver_candelabra.png",
        "category": "small_prop",
        "orientation": null,
        "width": 185,
        "height": 247,
        "pivot": [
          92,
          239
        ],
        "atlasRect": [
          775,
          1051,
          185,
          247
        ],
        "defaultScale": 0.24
      },
      {
        "id": "treasures:travel_chess_set",
        "pack": "treasures",
        "name": "travel_chess_set",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/21_travel_chess_set.png",
        "category": "small_prop",
        "orientation": null,
        "width": 243,
        "height": 220,
        "pivot": [
          121,
          212
        ],
        "atlasRect": [
          2,
          1325,
          243,
          220
        ],
        "defaultScale": 0.24
      },
      {
        "id": "treasures:embroidered_purse",
        "pack": "treasures",
        "name": "embroidered_purse",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/22_embroidered_purse.png",
        "category": "small_prop",
        "orientation": null,
        "width": 210,
        "height": 224,
        "pivot": [
          105,
          216
        ],
        "atlasRect": [
          267,
          1323,
          210,
          224
        ],
        "defaultScale": 0.24
      },
      {
        "id": "treasures:rare_shell_display",
        "pack": "treasures",
        "name": "rare_shell_display",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/23_rare_shell_display.png",
        "category": "small_prop",
        "orientation": null,
        "width": 207,
        "height": 222,
        "pivot": [
          103,
          214
        ],
        "atlasRect": [
          516,
          1324,
          207,
          222
        ],
        "defaultScale": 0.24
      },
      {
        "id": "treasures:locked_book",
        "pack": "treasures",
        "name": "locked_book",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_unclaimed_treasures_sprites_v1.0/sprites/24_locked_book.png",
        "category": "small_prop",
        "orientation": null,
        "width": 230,
        "height": 228,
        "pivot": [
          115,
          220
        ],
        "atlasRect": [
          753,
          1321,
          230,
          228
        ],
        "defaultScale": 0.24
      }
    ]
  },
  "sorting": {
    "packKey": "sorting",
    "title": "Sorting Office",
    "folder": "midnight_lost_and_found_sorting_office_sprites_v1.0",
    "atlasUrl": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/atlas.png",
    "atlasSize": [
      976,
      1620
    ],
    "assets": [
      {
        "id": "sorting:sorting_desk",
        "pack": "sorting",
        "name": "sorting_desk",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/01_sorting_desk.png",
        "category": "furniture",
        "orientation": null,
        "width": 231,
        "height": 235,
        "pivot": [
          115,
          227
        ],
        "atlasRect": [
          6,
          17,
          231,
          235
        ],
        "defaultScale": 0.54
      },
      {
        "id": "sorting:pigeonhole_cabinet",
        "pack": "sorting",
        "name": "pigeonhole_cabinet",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/02_pigeonhole_cabinet.png",
        "category": "furniture",
        "orientation": null,
        "width": 177,
        "height": 246,
        "pivot": [
          88,
          238
        ],
        "atlasRect": [
          277,
          12,
          177,
          246
        ],
        "defaultScale": 0.54
      },
      {
        "id": "sorting:parcel_shelving",
        "pack": "sorting",
        "name": "parcel_shelving",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/03_parcel_shelving.png",
        "category": "furniture",
        "orientation": null,
        "width": 191,
        "height": 239,
        "pivot": [
          95,
          231
        ],
        "atlasRect": [
          514,
          15,
          191,
          239
        ],
        "defaultScale": 0.54
      },
      {
        "id": "sorting:stamping_workbench",
        "pack": "sorting",
        "name": "stamping_workbench",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/04_stamping_workbench.png",
        "category": "furniture",
        "orientation": null,
        "width": 221,
        "height": 236,
        "pivot": [
          110,
          228
        ],
        "atlasRect": [
          743,
          17,
          221,
          236
        ],
        "defaultScale": 0.54
      },
      {
        "id": "sorting:swivel_office_chair",
        "pack": "sorting",
        "name": "swivel_office_chair",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/05_swivel_office_chair.png",
        "category": "seating",
        "orientation": null,
        "width": 155,
        "height": 228,
        "pivot": [
          77,
          220
        ],
        "atlasRect": [
          44,
          291,
          155,
          228
        ],
        "defaultScale": 0.4
      },
      {
        "id": "sorting:paper_trolley",
        "pack": "sorting",
        "name": "paper_trolley",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/06_paper_trolley.png",
        "category": "medium_prop",
        "orientation": null,
        "width": 187,
        "height": 235,
        "pivot": [
          93,
          227
        ],
        "atlasRect": [
          272,
          287,
          187,
          235
        ],
        "defaultScale": 0.45
      },
      {
        "id": "sorting:typewriter",
        "pack": "sorting",
        "name": "typewriter",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/07_typewriter.png",
        "category": "small_prop",
        "orientation": null,
        "width": 212,
        "height": 207,
        "pivot": [
          106,
          199
        ],
        "atlasRect": [
          504,
          301,
          212,
          207
        ],
        "defaultScale": 0.24
      },
      {
        "id": "sorting:date_stamp",
        "pack": "sorting",
        "name": "date_stamp",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/08_date_stamp.png",
        "category": "small_prop",
        "orientation": null,
        "width": 142,
        "height": 222,
        "pivot": [
          71,
          214
        ],
        "atlasRect": [
          783,
          294,
          142,
          222
        ],
        "defaultScale": 0.24
      },
      {
        "id": "sorting:ink_pad",
        "pack": "sorting",
        "name": "ink_pad",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/09_ink_pad.png",
        "category": "small_prop",
        "orientation": null,
        "width": 205,
        "height": 193,
        "pivot": [
          102,
          185
        ],
        "atlasRect": [
          19,
          578,
          205,
          193
        ],
        "defaultScale": 0.24
      },
      {
        "id": "sorting:twine_dispenser",
        "pack": "sorting",
        "name": "twine_dispenser",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/10_twine_dispenser.png",
        "category": "small_prop",
        "orientation": null,
        "width": 208,
        "height": 190,
        "pivot": [
          104,
          182
        ],
        "atlasRect": [
          262,
          580,
          208,
          190
        ],
        "defaultScale": 0.24
      },
      {
        "id": "sorting:blank_claim_form_stack",
        "pack": "sorting",
        "name": "blank_claim_form_stack",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/11_blank_claim_form_stack.png",
        "category": "small_prop",
        "orientation": null,
        "width": 221,
        "height": 190,
        "pivot": [
          110,
          182
        ],
        "atlasRect": [
          499,
          580,
          221,
          190
        ],
        "defaultScale": 0.24
      },
      {
        "id": "sorting:ledger_book",
        "pack": "sorting",
        "name": "ledger_book",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/12_ledger_book.png",
        "category": "small_prop",
        "orientation": null,
        "width": 238,
        "height": 213,
        "pivot": [
          119,
          205
        ],
        "atlasRect": [
          735,
          568,
          238,
          213
        ],
        "defaultScale": 0.24
      },
      {
        "id": "sorting:desk_bell",
        "pack": "sorting",
        "name": "desk_bell",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/13_desk_bell.png",
        "category": "furniture",
        "orientation": null,
        "width": 183,
        "height": 181,
        "pivot": [
          91,
          173
        ],
        "atlasRect": [
          30,
          854,
          183,
          181
        ],
        "defaultScale": 0.54
      },
      {
        "id": "sorting:ink_bottle_quill",
        "pack": "sorting",
        "name": "ink_bottle_quill",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/14_ink_bottle_quill.png",
        "category": "small_prop",
        "orientation": null,
        "width": 169,
        "height": 239,
        "pivot": [
          84,
          231
        ],
        "atlasRect": [
          281,
          825,
          169,
          239
        ],
        "defaultScale": 0.24
      },
      {
        "id": "sorting:rubber_stamp_rack",
        "pack": "sorting",
        "name": "rubber_stamp_rack",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/15_rubber_stamp_rack.png",
        "category": "small_prop",
        "orientation": null,
        "width": 233,
        "height": 188,
        "pivot": [
          116,
          180
        ],
        "atlasRect": [
          493,
          851,
          233,
          188
        ],
        "defaultScale": 0.24
      },
      {
        "id": "sorting:brass_weighing_scale",
        "pack": "sorting",
        "name": "brass_weighing_scale",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/16_brass_weighing_scale.png",
        "category": "small_prop",
        "orientation": null,
        "width": 237,
        "height": 220,
        "pivot": [
          118,
          212
        ],
        "atlasRect": [
          735,
          835,
          237,
          220
        ],
        "defaultScale": 0.24
      },
      {
        "id": "sorting:wire_document_basket",
        "pack": "sorting",
        "name": "wire_document_basket",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/17_wire_document_basket.png",
        "category": "small_prop",
        "orientation": null,
        "width": 234,
        "height": 173,
        "pivot": [
          117,
          165
        ],
        "atlasRect": [
          5,
          1128,
          234,
          173
        ],
        "defaultScale": 0.24
      },
      {
        "id": "sorting:canvas_mail_sack",
        "pack": "sorting",
        "name": "canvas_mail_sack",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/18_canvas_mail_sack.png",
        "category": "small_prop",
        "orientation": null,
        "width": 178,
        "height": 227,
        "pivot": [
          89,
          219
        ],
        "atlasRect": [
          277,
          1101,
          178,
          227
        ],
        "defaultScale": 0.24
      },
      {
        "id": "sorting:rolled_inventory_chart",
        "pack": "sorting",
        "name": "rolled_inventory_chart",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/19_rolled_inventory_chart.png",
        "category": "small_prop",
        "orientation": null,
        "width": 244,
        "height": 163,
        "pivot": [
          122,
          155
        ],
        "atlasRect": [
          488,
          1133,
          244,
          163
        ],
        "defaultScale": 0.24
      },
      {
        "id": "sorting:wall_clock",
        "pack": "sorting",
        "name": "wall_clock",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/20_wall_clock.png",
        "category": "wall_decor",
        "orientation": null,
        "width": 179,
        "height": 228,
        "pivot": [
          89,
          220
        ],
        "atlasRect": [
          764,
          1101,
          179,
          228
        ],
        "defaultScale": 0.36
      },
      {
        "id": "sorting:oil_desk_lamp",
        "pack": "sorting",
        "name": "oil_desk_lamp",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/21_oil_desk_lamp.png",
        "category": "furniture",
        "orientation": null,
        "width": 147,
        "height": 270,
        "pivot": [
          73,
          262
        ],
        "atlasRect": [
          48,
          1350,
          147,
          270
        ],
        "defaultScale": 0.54
      },
      {
        "id": "sorting:wooden_step_ladder",
        "pack": "sorting",
        "name": "wooden_step_ladder",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/22_wooden_step_ladder.png",
        "category": "medium_prop",
        "orientation": null,
        "width": 212,
        "height": 265,
        "pivot": [
          106,
          257
        ],
        "atlasRect": [
          260,
          1352,
          212,
          265
        ],
        "defaultScale": 0.45
      },
      {
        "id": "sorting:key_cabinet",
        "pack": "sorting",
        "name": "key_cabinet",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/23_key_cabinet.png",
        "category": "wall_decor",
        "orientation": null,
        "width": 205,
        "height": 235,
        "pivot": [
          102,
          227
        ],
        "atlasRect": [
          507,
          1367,
          205,
          235
        ],
        "defaultScale": 0.36
      },
      {
        "id": "sorting:blank_notice_easel",
        "pack": "sorting",
        "name": "blank_notice_easel",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_sorting_office_sprites_v1.0/sprites/24_blank_notice_easel.png",
        "category": "medium_prop",
        "orientation": null,
        "width": 184,
        "height": 263,
        "pivot": [
          92,
          255
        ],
        "atlasRect": [
          762,
          1353,
          184,
          263
        ],
        "defaultScale": 0.45
      }
    ]
  },
  "curator": {
    "packKey": "curator",
    "title": "Curator Apartment",
    "folder": "midnight_lost_and_found_curator_apartment_sprites_v1.0",
    "atlasUrl": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/atlas.png",
    "atlasSize": [
      1060,
      1548
    ],
    "assets": [
      {
        "id": "curator:walnut_bed",
        "pack": "curator",
        "name": "walnut_bed",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/01_walnut_bed.png",
        "category": "furniture",
        "orientation": null,
        "width": 265,
        "height": 246,
        "pivot": [
          132,
          238
        ],
        "atlasRect": [
          0,
          6,
          265,
          246
        ],
        "defaultScale": 0.54
      },
      {
        "id": "curator:wardrobe",
        "pack": "curator",
        "name": "wardrobe",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/02_wardrobe.png",
        "category": "furniture",
        "orientation": null,
        "width": 180,
        "height": 254,
        "pivot": [
          90,
          246
        ],
        "atlasRect": [
          307,
          2,
          180,
          254
        ],
        "defaultScale": 0.54
      },
      {
        "id": "curator:cast_iron_stove",
        "pack": "curator",
        "name": "cast_iron_stove",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/03_cast_iron_stove.png",
        "category": "furniture",
        "orientation": null,
        "width": 161,
        "height": 252,
        "pivot": [
          80,
          244
        ],
        "atlasRect": [
          582,
          3,
          161,
          252
        ],
        "defaultScale": 0.54
      },
      {
        "id": "curator:round_supper_table",
        "pack": "curator",
        "name": "round_supper_table",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/04_round_supper_table.png",
        "category": "furniture",
        "orientation": null,
        "width": 244,
        "height": 203,
        "pivot": [
          122,
          195
        ],
        "atlasRect": [
          805,
          27,
          244,
          203
        ],
        "defaultScale": 0.54
      },
      {
        "id": "curator:velvet_armchair",
        "pack": "curator",
        "name": "velvet_armchair",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/05_velvet_armchair.png",
        "category": "seating",
        "orientation": null,
        "width": 199,
        "height": 238,
        "pivot": [
          99,
          230
        ],
        "atlasRect": [
          33,
          268,
          199,
          238
        ],
        "defaultScale": 0.4
      },
      {
        "id": "curator:writing_desk",
        "pack": "curator",
        "name": "writing_desk",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/06_writing_desk.png",
        "category": "furniture",
        "orientation": null,
        "width": 218,
        "height": 249,
        "pivot": [
          109,
          241
        ],
        "atlasRect": [
          288,
          262,
          218,
          249
        ],
        "defaultScale": 0.54
      },
      {
        "id": "curator:ceramic_teapot",
        "pack": "curator",
        "name": "ceramic_teapot",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/07_ceramic_teapot.png",
        "category": "small_prop",
        "orientation": null,
        "width": 221,
        "height": 185,
        "pivot": [
          110,
          177
        ],
        "atlasRect": [
          552,
          294,
          221,
          185
        ],
        "defaultScale": 0.24
      },
      {
        "id": "curator:tea_cup_saucer",
        "pack": "curator",
        "name": "tea_cup_saucer",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/08_tea_cup_saucer.png",
        "category": "small_prop",
        "orientation": null,
        "width": 180,
        "height": 146,
        "pivot": [
          90,
          138
        ],
        "atlasRect": [
          837,
          314,
          180,
          146
        ],
        "defaultScale": 0.24
      },
      {
        "id": "curator:patchwork_quilt_chest",
        "pack": "curator",
        "name": "patchwork_quilt_chest",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/09_patchwork_quilt_chest.png",
        "category": "furniture",
        "orientation": null,
        "width": 255,
        "height": 214,
        "pivot": [
          127,
          206
        ],
        "atlasRect": [
          5,
          538,
          255,
          214
        ],
        "defaultScale": 0.54
      },
      {
        "id": "curator:slippers",
        "pack": "curator",
        "name": "slippers",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/10_slippers.png",
        "category": "small_prop",
        "orientation": null,
        "width": 200,
        "height": 164,
        "pivot": [
          100,
          156
        ],
        "atlasRect": [
          297,
          563,
          200,
          164
        ],
        "defaultScale": 0.24
      },
      {
        "id": "curator:reading_lamp",
        "pack": "curator",
        "name": "reading_lamp",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/11_reading_lamp.png",
        "category": "small_prop",
        "orientation": null,
        "width": 181,
        "height": 236,
        "pivot": [
          90,
          228
        ],
        "atlasRect": [
          572,
          527,
          181,
          236
        ],
        "defaultScale": 0.24
      },
      {
        "id": "curator:book_stack",
        "pack": "curator",
        "name": "book_stack",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/12_book_stack.png",
        "category": "small_prop",
        "orientation": null,
        "width": 211,
        "height": 204,
        "pivot": [
          105,
          196
        ],
        "atlasRect": [
          822,
          543,
          211,
          204
        ],
        "defaultScale": 0.24
      },
      {
        "id": "curator:cat_basket",
        "pack": "curator",
        "name": "cat_basket",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/13_cat_basket.png",
        "category": "small_prop",
        "orientation": null,
        "width": 230,
        "height": 186,
        "pivot": [
          115,
          178
        ],
        "atlasRect": [
          17,
          810,
          230,
          186
        ],
        "defaultScale": 0.24
      },
      {
        "id": "curator:small_fern",
        "pack": "curator",
        "name": "small_fern",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/14_small_fern.png",
        "category": "small_prop",
        "orientation": null,
        "width": 208,
        "height": 215,
        "pivot": [
          104,
          207
        ],
        "atlasRect": [
          293,
          795,
          208,
          215
        ],
        "defaultScale": 0.24
      },
      {
        "id": "curator:bread_board",
        "pack": "curator",
        "name": "bread_board",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/15_bread_board.png",
        "category": "small_prop",
        "orientation": null,
        "width": 240,
        "height": 165,
        "pivot": [
          120,
          157
        ],
        "atlasRect": [
          542,
          820,
          240,
          165
        ],
        "defaultScale": 0.24
      },
      {
        "id": "curator:soup_pot",
        "pack": "curator",
        "name": "soup_pot",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/16_soup_pot.png",
        "category": "small_prop",
        "orientation": null,
        "width": 225,
        "height": 198,
        "pivot": [
          112,
          190
        ],
        "atlasRect": [
          815,
          804,
          225,
          198
        ],
        "defaultScale": 0.24
      },
      {
        "id": "curator:folding_screen",
        "pack": "curator",
        "name": "folding_screen",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/17_folding_screen.png",
        "category": "furniture",
        "orientation": null,
        "width": 228,
        "height": 238,
        "pivot": [
          114,
          230
        ],
        "atlasRect": [
          18,
          1042,
          228,
          238
        ],
        "defaultScale": 0.54
      },
      {
        "id": "curator:coat_stand",
        "pack": "curator",
        "name": "coat_stand",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/18_coat_stand.png",
        "category": "medium_prop",
        "orientation": null,
        "width": 120,
        "height": 252,
        "pivot": [
          60,
          244
        ],
        "atlasRect": [
          337,
          1035,
          120,
          252
        ],
        "defaultScale": 0.45
      },
      {
        "id": "curator:mantel_clock",
        "pack": "curator",
        "name": "mantel_clock",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/19_mantel_clock.png",
        "category": "small_prop",
        "orientation": null,
        "width": 195,
        "height": 226,
        "pivot": [
          97,
          218
        ],
        "atlasRect": [
          565,
          1048,
          195,
          226
        ],
        "defaultScale": 0.24
      },
      {
        "id": "curator:framed_station_portrait",
        "pack": "curator",
        "name": "framed_station_portrait",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/20_framed_station_portrait.png",
        "category": "wall_decor",
        "orientation": null,
        "width": 208,
        "height": 253,
        "pivot": [
          104,
          245
        ],
        "atlasRect": [
          823,
          1034,
          208,
          253
        ],
        "defaultScale": 0.36
      },
      {
        "id": "curator:knitting_basket",
        "pack": "curator",
        "name": "knitting_basket",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/21_knitting_basket.png",
        "category": "small_prop",
        "orientation": null,
        "width": 254,
        "height": 241,
        "pivot": [
          127,
          233
        ],
        "atlasRect": [
          5,
          1298,
          254,
          241
        ],
        "defaultScale": 0.24
      },
      {
        "id": "curator:watering_jug",
        "pack": "curator",
        "name": "watering_jug",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/22_watering_jug.png",
        "category": "small_prop",
        "orientation": null,
        "width": 202,
        "height": 190,
        "pivot": [
          101,
          182
        ],
        "atlasRect": [
          296,
          1324,
          202,
          190
        ],
        "defaultScale": 0.24
      },
      {
        "id": "curator:bedside_cabinet",
        "pack": "curator",
        "name": "bedside_cabinet",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/23_bedside_cabinet.png",
        "category": "furniture",
        "orientation": null,
        "width": 186,
        "height": 258,
        "pivot": [
          93,
          250
        ],
        "atlasRect": [
          569,
          1290,
          186,
          258
        ],
        "defaultScale": 0.54
      },
      {
        "id": "curator:travel_memory_shelf",
        "pack": "curator",
        "name": "travel_memory_shelf",
        "file": "/assets/midnight_lost_and_found/midnight_lost_and_found_curator_apartment_sprites_v1.0/sprites/24_travel_memory_shelf.png",
        "category": "wall_decor",
        "orientation": null,
        "width": 250,
        "height": 242,
        "pivot": [
          125,
          234
        ],
        "atlasRect": [
          802,
          1298,
          250,
          242
        ],
        "defaultScale": 0.36
      }
    ]
  }
};
