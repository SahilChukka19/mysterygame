# Midnight Lost and Found — Complete Asset Inventory

Generated directly from the six extracted `manifest.json` files under `public/assets/midnight_lost_and_found/`.

- **Total Foundations Architectural Pieces:** 51 (`132×196` canvas, `128×64` isometric diamond grid, origin `[66, 130]`)
- **Total Static Prop Sprites:** 120 (24 per pack across 5 themed packs)
- **License:** CC0 1.0 Universal (PtDesigns)

## Placement Formula (Foundations 128×64 Isometric Grid)

```text
screen_x   = origin_x + 64 * (u - v)
screen_y   = origin_y + 32 * (u + v)
image_left = screen_x - 66
image_top  = screen_y - 130
```

## Foundations Tiles (`midnight_lost_and_found_foundations_tiles_v1.0` — 51 assets)

| # | Asset Name | Filename | Category | Dimensions | Pivot / Origin | Atlas Rect `[x,y,w,h]` | Intended Usage | Chapters |
|---|---|---|---|---|---|---|---|---|
| 1 | `floor_timber_clean` | `tiles/floor_timber_clean.png` | floor | 132×196 | `[66, 130]` | `[0, 0, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 2 | `floor_timber_aged` | `tiles/floor_timber_aged.png` | floor | 132×196 | `[66, 130]` | `[132, 0, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 3 | `floor_timber_cracked` | `tiles/floor_timber_cracked.png` | floor | 132×196 | `[66, 130]` | `[264, 0, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 4 | `floor_timber_stained` | `tiles/floor_timber_stained.png` | floor | 132×196 | `[66, 130]` | `[396, 0, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 5 | `floor_stone_clean` | `tiles/floor_stone_clean.png` | floor | 132×196 | `[66, 130]` | `[528, 0, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 6 | `floor_stone_aged` | `tiles/floor_stone_aged.png` | floor | 132×196 | `[66, 130]` | `[660, 0, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 7 | `floor_stone_cracked` | `tiles/floor_stone_cracked.png` | floor | 132×196 | `[66, 130]` | `[792, 0, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 8 | `floor_stone_stained` | `tiles/floor_stone_stained.png` | floor | 132×196 | `[66, 130]` | `[0, 196, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 9 | `floor_tile_clean` | `tiles/floor_tile_clean.png` | floor | 132×196 | `[66, 130]` | `[132, 196, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 10 | `floor_tile_aged` | `tiles/floor_tile_aged.png` | floor | 132×196 | `[66, 130]` | `[264, 196, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 11 | `floor_tile_cracked` | `tiles/floor_tile_cracked.png` | floor | 132×196 | `[66, 130]` | `[396, 196, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 12 | `floor_tile_stained` | `tiles/floor_tile_stained.png` | floor | 132×196 | `[66, 130]` | `[528, 196, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 13 | `floor_grass_clean` | `tiles/floor_grass_clean.png` | floor | 132×196 | `[66, 130]` | `[660, 196, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 14 | `floor_grass_aged` | `tiles/floor_grass_aged.png` | floor | 132×196 | `[66, 130]` | `[792, 196, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 15 | `floor_grass_cracked` | `tiles/floor_grass_cracked.png` | floor | 132×196 | `[66, 130]` | `[0, 392, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 16 | `floor_grass_stained` | `tiles/floor_grass_stained.png` | floor | 132×196 | `[66, 130]` | `[132, 392, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 17 | `floor_earth_clean` | `tiles/floor_earth_clean.png` | floor | 132×196 | `[66, 130]` | `[264, 392, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 18 | `floor_earth_aged` | `tiles/floor_earth_aged.png` | floor | 132×196 | `[66, 130]` | `[396, 392, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 19 | `floor_earth_cracked` | `tiles/floor_earth_cracked.png` | floor | 132×196 | `[66, 130]` | `[528, 392, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 20 | `floor_earth_stained` | `tiles/floor_earth_stained.png` | floor | 132×196 | `[66, 130]` | `[660, 392, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 21 | `floor_paving_clean` | `tiles/floor_paving_clean.png` | floor | 132×196 | `[66, 130]` | `[792, 392, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 22 | `floor_paving_aged` | `tiles/floor_paving_aged.png` | floor | 132×196 | `[66, 130]` | `[0, 588, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 23 | `floor_paving_cracked` | `tiles/floor_paving_cracked.png` | floor | 132×196 | `[66, 130]` | `[132, 588, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 24 | `floor_paving_stained` | `tiles/floor_paving_stained.png` | floor | 132×196 | `[66, 130]` | `[264, 588, 132, 196]` | floor (-) | All Chapters (Ch0–Ch5) |
| 25 | `wall_primary_u` | `tiles/wall_primary_u.png` | wall | 132×196 | `[66, 130]` | `[396, 588, 132, 196]` | wall (u) | All Chapters (Ch0–Ch5) |
| 26 | `wall_primary_v` | `tiles/wall_primary_v.png` | wall | 132×196 | `[66, 130]` | `[528, 588, 132, 196]` | wall (v) | All Chapters (Ch0–Ch5) |
| 27 | `wall_accent_u` | `tiles/wall_accent_u.png` | wall | 132×196 | `[66, 130]` | `[660, 588, 132, 196]` | wall (u) | All Chapters (Ch0–Ch5) |
| 28 | `wall_accent_v` | `tiles/wall_accent_v.png` | wall | 132×196 | `[66, 130]` | `[792, 588, 132, 196]` | wall (v) | All Chapters (Ch0–Ch5) |
| 29 | `wall_panel_u` | `tiles/wall_panel_u.png` | wall | 132×196 | `[66, 130]` | `[0, 784, 132, 196]` | wall (u) | All Chapters (Ch0–Ch5) |
| 30 | `wall_panel_v` | `tiles/wall_panel_v.png` | wall | 132×196 | `[66, 130]` | `[132, 784, 132, 196]` | wall (v) | All Chapters (Ch0–Ch5) |
| 31 | `wall_doorway_u` | `tiles/wall_doorway_u.png` | wall | 132×196 | `[66, 130]` | `[264, 784, 132, 196]` | wall (u) | All Chapters (Ch0–Ch5) |
| 32 | `wall_doorway_v` | `tiles/wall_doorway_v.png` | wall | 132×196 | `[66, 130]` | `[396, 784, 132, 196]` | wall (v) | All Chapters (Ch0–Ch5) |
| 33 | `wall_window_u` | `tiles/wall_window_u.png` | wall | 132×196 | `[66, 130]` | `[528, 784, 132, 196]` | wall (u) | All Chapters (Ch0–Ch5) |
| 34 | `wall_window_v` | `tiles/wall_window_v.png` | wall | 132×196 | `[66, 130]` | `[660, 784, 132, 196]` | wall (v) | All Chapters (Ch0–Ch5) |
| 35 | `wall_half_height_u` | `tiles/wall_half_height_u.png` | wall | 132×196 | `[66, 130]` | `[792, 784, 132, 196]` | wall (u) | All Chapters (Ch0–Ch5) |
| 36 | `wall_half_height_v` | `tiles/wall_half_height_v.png` | wall | 132×196 | `[66, 130]` | `[0, 980, 132, 196]` | wall (v) | All Chapters (Ch0–Ch5) |
| 37 | `wall_archway_u` | `tiles/wall_archway_u.png` | wall | 132×196 | `[66, 130]` | `[132, 980, 132, 196]` | wall (u) | All Chapters (Ch0–Ch5) |
| 38 | `wall_archway_v` | `tiles/wall_archway_v.png` | wall | 132×196 | `[66, 130]` | `[264, 980, 132, 196]` | wall (v) | All Chapters (Ch0–Ch5) |
| 39 | `door_closed_u` | `tiles/door_closed_u.png` | fixture | 132×196 | `[66, 130]` | `[396, 980, 132, 196]` | fixture (u) | All Chapters (Ch0–Ch5) |
| 40 | `window_fixture_u` | `tiles/window_fixture_u.png` | fixture | 132×196 | `[66, 130]` | `[528, 980, 132, 196]` | fixture (u) | All Chapters (Ch0–Ch5) |
| 41 | `foundation_edge_u` | `tiles/foundation_edge_u.png` | edge | 132×196 | `[66, 130]` | `[660, 980, 132, 196]` | edge (u) | All Chapters (Ch0–Ch5) |
| 42 | `door_threshold_u` | `tiles/door_threshold_u.png` | fixture | 132×196 | `[66, 130]` | `[792, 980, 132, 196]` | fixture (u) | All Chapters (Ch0–Ch5) |
| 43 | `door_closed_v` | `tiles/door_closed_v.png` | fixture | 132×196 | `[66, 130]` | `[0, 1176, 132, 196]` | fixture (v) | All Chapters (Ch0–Ch5) |
| 44 | `window_fixture_v` | `tiles/window_fixture_v.png` | fixture | 132×196 | `[66, 130]` | `[132, 1176, 132, 196]` | fixture (v) | All Chapters (Ch0–Ch5) |
| 45 | `foundation_edge_v` | `tiles/foundation_edge_v.png` | edge | 132×196 | `[66, 130]` | `[264, 1176, 132, 196]` | edge (v) | All Chapters (Ch0–Ch5) |
| 46 | `door_threshold_v` | `tiles/door_threshold_v.png` | fixture | 132×196 | `[66, 130]` | `[396, 1176, 132, 196]` | fixture (v) | All Chapters (Ch0–Ch5) |
| 47 | `corner_pilaster` | `tiles/corner_pilaster.png` | column | 132×196 | `[66, 130]` | `[528, 1176, 132, 196]` | column (-) | All Chapters (Ch0–Ch5) |
| 48 | `garden_fence_u` | `tiles/garden_fence_u.png` | fence | 132×196 | `[66, 130]` | `[660, 1176, 132, 196]` | fence (u) | All Chapters (Ch0–Ch5) |
| 49 | `garden_gate_u` | `tiles/garden_gate_u.png` | fence | 132×196 | `[66, 130]` | `[792, 1176, 132, 196]` | fence (u) | All Chapters (Ch0–Ch5) |
| 50 | `garden_fence_v` | `tiles/garden_fence_v.png` | fence | 132×196 | `[66, 130]` | `[0, 1372, 132, 196]` | fence (v) | All Chapters (Ch0–Ch5) |
| 51 | `garden_gate_v` | `tiles/garden_gate_v.png` | fence | 132×196 | `[66, 130]` | `[132, 1372, 132, 196]` | fence (v) | All Chapters (Ch0–Ch5) |

## Lost Luggage (`midnight_lost_and_found_lost_luggage_sprites_v1.0` — 24 assets)

| # | Asset Name | Filename | Category | Dimensions | Pivot / Origin | Atlas Rect `[x,y,w,h]` | Intended Usage | Chapters |
|---|---|---|---|---|---|---|---|---|
| 1 | `luggage_sorting_counter` | `sprites/01_luggage_sorting_counter.png` | furniture | 231×236 | `[115, 228]` | `[20, 13, 231, 236]` | Luggage Sorting Counter | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 2 | `brass_luggage_trolley` | `sprites/02_brass_luggage_trolley.png` | medium_prop | 170×253 | `[85, 245]` | `[323, 4, 170, 253]` | Brass Luggage Trolley | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 3 | `stacked_suitcase_cabinet` | `sprites/03_stacked_suitcase_cabinet.png` | furniture | 206×240 | `[103, 232]` | `[577, 11, 206, 240]` | Stacked Suitcase Cabinet | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 4 | `leather_trunk_table` | `sprites/04_leather_trunk_table.png` | furniture | 238×200 | `[119, 192]` | `[833, 31, 238, 200]` | Leather Trunk Table | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 5 | `porter_stool` | `sprites/05_porter_stool.png` | seating | 157×207 | `[78, 199]` | `[57, 289, 157, 207]` | Porter Stool | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 6 | `umbrella_stand` | `sprites/06_umbrella_stand.png` | medium_prop | 148×249 | `[74, 241]` | `[334, 268, 148, 249]` | Umbrella Stand | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 7 | `round_hatbox` | `sprites/07_round_hatbox.png` | small_prop | 187×189 | `[93, 181]` | `[586, 298, 187, 189]` | Round Hatbox | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 8 | `wicker_travel_basket` | `sprites/08_wicker_travel_basket.png` | small_prop | 223×215 | `[111, 207]` | `[840, 285, 223, 215]` | Wicker Travel Basket | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 9 | `leather_suitcase` | `sprites/09_leather_suitcase.png` | small_prop | 214×201 | `[107, 193]` | `[29, 554, 214, 201]` | Leather Suitcase | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 10 | `steamer_trunk` | `sprites/10_steamer_trunk.png` | medium_prop | 249×219 | `[124, 211]` | `[283, 545, 249, 219]` | Steamer Trunk | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 11 | `patched_duffel` | `sprites/11_patched_duffel.png` | small_prop | 245×207 | `[122, 199]` | `[557, 551, 245, 207]` | Patched Duffel | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 12 | `violin_case` | `sprites/12_violin_case.png` | small_prop | 224×188 | `[112, 180]` | `[840, 561, 224, 188]` | Violin Case | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 13 | `birdcage_suitcase` | `sprites/13_birdcage_suitcase.png` | small_prop | 185×225 | `[92, 217]` | `[43, 804, 185, 225]` | Birdcage Suitcase | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 14 | `key_tray` | `sprites/14_key_tray.png` | small_prop | 272×193 | `[136, 185]` | `[272, 820, 272, 193]` | Key Tray | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 15 | `luggage_tag_bundle` | `sprites/15_luggage_tag_bundle.png` | small_prop | 213×187 | `[106, 179]` | `[573, 823, 213, 187]` | Luggage Tag Bundle | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 16 | `travel_blanket_roll` | `sprites/16_travel_blanket_roll.png` | small_prop | 234×184 | `[117, 176]` | `[835, 825, 234, 184]` | Travel Blanket Roll | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 17 | `strapped_map_tube` | `sprites/17_strapped_map_tube.png` | small_prop | 246×172 | `[123, 164]` | `[13, 1093, 246, 172]` | Strapped Map Tube | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 18 | `old_camera_bag` | `sprites/18_old_camera_bag.png` | small_prop | 229×202 | `[114, 194]` | `[293, 1078, 229, 202]` | Old Camera Bag | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 19 | `shoe_shine_box` | `sprites/19_shoe_shine_box.png` | small_prop | 220×217 | `[110, 209]` | `[570, 1070, 220, 217]` | Shoe Shine Box | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 20 | `locked_valise` | `sprites/20_locked_valise.png` | small_prop | 231×185 | `[115, 177]` | `[836, 1086, 231, 185]` | Locked Valise | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 21 | `portable_gramophone_case` | `sprites/21_portable_gramophone_case.png` | furniture | 225×262 | `[112, 254]` | `[23, 1310, 225, 262]` | Portable Gramophone Case | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 22 | `folded_railway_map` | `sprites/22_folded_railway_map.png` | small_prop | 224×214 | `[112, 206]` | `[296, 1334, 224, 214]` | Folded Railway Map | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 23 | `brass_desk_lamp` | `sprites/23_brass_desk_lamp.png` | furniture | 174×230 | `[87, 222]` | `[593, 1326, 174, 230]` | Brass Desk Lamp | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |
| 24 | `abandoned_walking_stick` | `sprites/24_abandoned_walking_stick.png` | small_prop | 187×260 | `[93, 252]` | `[858, 1311, 187, 260]` | Abandoned Walking Stick | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive) |

## Forgotten Toys (`midnight_lost_and_found_forgotten_toys_sprites_v1.0` — 24 assets)

| # | Asset Name | Filename | Category | Dimensions | Pivot / Origin | Atlas Rect `[x,y,w,h]` | Intended Usage | Chapters |
|---|---|---|---|---|---|---|---|---|
| 1 | `toy_repair_workbench` | `sprites/01_toy_repair_workbench.png` | furniture | 229×259 | `[114, 251]` | `[7, 2, 229, 259]` | Toy Repair Workbench | Ch4 (The Missing File) |
| 2 | `toy_display_cupboard` | `sprites/02_toy_display_cupboard.png` | furniture | 195×264 | `[97, 256]` | `[268, 0, 195, 264]` | Toy Display Cupboard | Ch4 (The Missing File) |
| 3 | `dollhouse_cabinet` | `sprites/03_dollhouse_cabinet.png` | furniture | 206×257 | `[103, 249]` | `[507, 3, 206, 257]` | Dollhouse Cabinet | Ch4 (The Missing File) |
| 4 | `wooden_play_table` | `sprites/04_wooden_play_table.png` | furniture | 232×203 | `[116, 195]` | `[738, 30, 232, 203]` | Wooden Play Table | Ch4 (The Missing File) |
| 5 | `child_rocking_chair` | `sprites/05_child_rocking_chair.png` | seating | 197×237 | `[98, 229]` | `[23, 277, 197, 237]` | Child Rocking Chair | Ch4 (The Missing File) |
| 6 | `toy_chest` | `sprites/06_toy_chest.png` | furniture | 218×186 | `[109, 178]` | `[257, 303, 218, 186]` | Toy Chest | Ch4 (The Missing File) |
| 7 | `patched_teddy_bear` | `sprites/07_patched_teddy_bear.png` | small_prop | 207×236 | `[103, 228]` | `[506, 278, 207, 236]` | Patched Teddy Bear | Ch4 (The Missing File) |
| 8 | `wooden_rocking_horse` | `sprites/08_wooden_rocking_horse.png` | medium_prop | 243×240 | `[121, 232]` | `[732, 276, 243, 240]` | Wooden Rocking Horse | Ch4 (The Missing File) |
| 9 | `tin_robot` | `sprites/09_tin_robot.png` | small_prop | 158×252 | `[79, 244]` | `[43, 534, 158, 252]` | Tin Robot | Ch4 (The Missing File) |
| 10 | `clockwork_duck` | `sprites/10_clockwork_duck.png` | small_prop | 201×200 | `[100, 192]` | `[265, 560, 201, 200]` | Clockwork Duck | Ch4 (The Missing File) |
| 11 | `doll_carriage` | `sprites/11_doll_carriage.png` | medium_prop | 233×235 | `[116, 227]` | `[493, 542, 233, 235]` | Doll Carriage | Ch4 (The Missing File) |
| 12 | `wooden_train` | `sprites/12_wooden_train.png` | small_prop | 244×189 | `[122, 181]` | `[732, 565, 244, 189]` | Wooden Train | Ch4 (The Missing File) |
| 13 | `spinning_top` | `sprites/13_spinning_top.png` | small_prop | 170×210 | `[85, 202]` | `[37, 819, 170, 210]` | Spinning Top | Ch4 (The Missing File) |
| 14 | `jack_in_box_closed` | `sprites/14_jack_in_box_closed.png` | small_prop | 216×195 | `[108, 187]` | `[258, 826, 216, 195]` | Jack In Box Closed | Ch4 (The Missing File) |
| 15 | `marble_jar` | `sprites/15_marble_jar.png` | small_prop | 152×230 | `[76, 222]` | `[534, 809, 152, 230]` | Marble Jar | Ch4 (The Missing File) |
| 16 | `toy_drum` | `sprites/16_toy_drum.png` | small_prop | 213×209 | `[106, 201]` | `[747, 819, 213, 209]` | Toy Drum | Ch4 (The Missing File) |
| 17 | `rag_doll` | `sprites/17_rag_doll.png` | small_prop | 216×237 | `[108, 229]` | `[14, 1069, 216, 237]` | Rag Doll | Ch4 (The Missing File) |
| 18 | `paper_kite` | `sprites/18_paper_kite.png` | small_prop | 210×246 | `[105, 238]` | `[261, 1065, 210, 246]` | Paper Kite | Ch4 (The Missing File) |
| 19 | `wooden_blocks_pile` | `sprites/19_wooden_blocks_pile.png` | small_prop | 232×202 | `[116, 194]` | `[494, 1087, 232, 202]` | Wooden Blocks Pile | Ch4 (The Missing File) |
| 20 | `toy_sailboat` | `sprites/20_toy_sailboat.png` | small_prop | 216×240 | `[108, 232]` | `[746, 1068, 216, 240]` | Toy Sailboat | Ch4 (The Missing File) |
| 21 | `pull_along_rabbit` | `sprites/21_pull_along_rabbit.png` | small_prop | 230×211 | `[115, 203]` | `[7, 1346, 230, 211]` | Pull Along Rabbit | Ch4 (The Missing File) |
| 22 | `puppet_theater_box` | `sprites/22_puppet_theater_box.png` | small_prop | 202×249 | `[101, 241]` | `[265, 1327, 202, 249]` | Puppet Theater Box | Ch4 (The Missing File) |
| 23 | `music_box` | `sprites/23_music_box.png` | small_prop | 181×247 | `[90, 239]` | `[519, 1328, 181, 247]` | Music Box | Ch4 (The Missing File) |
| 24 | `winding_key_tray` | `sprites/24_winding_key_tray.png` | small_prop | 243×216 | `[121, 208]` | `[732, 1344, 243, 216]` | Winding Key Tray | Ch4 (The Missing File) |

## Unclaimed Treasures (`midnight_lost_and_found_unclaimed_treasures_sprites_v1.0` — 24 assets)

| # | Asset Name | Filename | Category | Dimensions | Pivot / Origin | Atlas Rect `[x,y,w,h]` | Intended Usage | Chapters |
|---|---|---|---|---|---|---|---|---|
| 1 | `glass_display_cabinet` | `sprites/01_glass_display_cabinet.png` | furniture | 175×253 | `[87, 245]` | `[36, 4, 175, 253]` | Glass Display Cabinet | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 2 | `secure_deposit_drawers` | `sprites/02_secure_deposit_drawers.png` | small_prop | 198×226 | `[99, 218]` | `[273, 17, 198, 226]` | Secure Deposit Drawers | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 3 | `antique_appraisal_desk` | `sprites/03_antique_appraisal_desk.png` | furniture | 246×229 | `[123, 221]` | `[497, 16, 246, 229]` | Antique Appraisal Desk | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 4 | `velvet_display_table` | `sprites/04_velvet_display_table.png` | furniture | 229×200 | `[114, 192]` | `[753, 30, 229, 200]` | Velvet Display Table | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 5 | `curator_stool` | `sprites/05_curator_stool.png` | seating | 161×210 | `[80, 202]` | `[43, 286, 161, 210]` | Curator Stool | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 6 | `ornate_standing_mirror` | `sprites/06_ornate_standing_mirror.png` | furniture | 180×261 | `[90, 253]` | `[282, 261, 180, 261]` | Ornate Standing Mirror | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 7 | `silver_pocket_watch` | `sprites/07_silver_pocket_watch.png` | small_prop | 215×206 | `[107, 198]` | `[512, 288, 215, 206]` | Silver Pocket Watch | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 8 | `sealed_letter_bundle` | `sprites/08_sealed_letter_bundle.png` | small_prop | 216×164 | `[108, 156]` | `[760, 309, 216, 164]` | Sealed Letter Bundle | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 9 | `pearl_jewelry_box` | `sprites/09_pearl_jewelry_box.png` | small_prop | 214×206 | `[107, 198]` | `[17, 549, 214, 206]` | Pearl Jewelry Box | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 10 | `antique_compass` | `sprites/10_antique_compass.png` | small_prop | 219×225 | `[109, 217]` | `[262, 540, 219, 225]` | Antique Compass | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 11 | `carved_ivory_colored_fan` | `sprites/11_carved_ivory_colored_fan.png` | small_prop | 248×219 | `[124, 211]` | `[496, 543, 248, 219]` | Carved Ivory Colored Fan | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 12 | `crystal_decanter` | `sprites/12_crystal_decanter.png` | small_prop | 128×240 | `[64, 232]` | `[804, 532, 128, 240]` | Crystal Decanter | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 13 | `golden_spectacle_case` | `sprites/13_golden_spectacle_case.png` | small_prop | 227×195 | `[113, 187]` | `[10, 816, 227, 195]` | Golden Spectacle Case | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 14 | `brass_telescope` | `sprites/14_brass_telescope.png` | small_prop | 231×201 | `[115, 193]` | `[256, 813, 231, 201]` | Brass Telescope | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 15 | `framed_miniature_portrait` | `sprites/15_framed_miniature_portrait.png` | wall_decor | 169×249 | `[84, 241]` | `[535, 789, 169, 249]` | Framed Miniature Portrait | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 16 | `ceramic_lucky_cat` | `sprites/16_ceramic_lucky_cat.png` | small_prop | 168×214 | `[84, 206]` | `[784, 806, 168, 214]` | Ceramic Lucky Cat | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 17 | `ornate_hand_bell` | `sprites/17_ornate_hand_bell.png` | small_prop | 190×207 | `[95, 199]` | `[29, 1071, 190, 207]` | Ornate Hand Bell | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 18 | `antique_hourglass` | `sprites/18_antique_hourglass.png` | small_prop | 146×246 | `[73, 238]` | `[299, 1051, 146, 246]` | Antique Hourglass | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 19 | `sealed_perfume_bottle` | `sprites/19_sealed_perfume_bottle.png` | small_prop | 147×228 | `[73, 220]` | `[546, 1060, 147, 228]` | Sealed Perfume Bottle | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 20 | `silver_candelabra` | `sprites/20_silver_candelabra.png` | small_prop | 185×247 | `[92, 239]` | `[775, 1051, 185, 247]` | Silver Candelabra | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 21 | `travel_chess_set` | `sprites/21_travel_chess_set.png` | small_prop | 243×220 | `[121, 212]` | `[2, 1325, 243, 220]` | Travel Chess Set | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 22 | `embroidered_purse` | `sprites/22_embroidered_purse.png` | small_prop | 210×224 | `[105, 216]` | `[267, 1323, 210, 224]` | Embroidered Purse | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 23 | `rare_shell_display` | `sprites/23_rare_shell_display.png` | small_prop | 207×222 | `[103, 214]` | `[516, 1324, 207, 222]` | Rare Shell Display | Ch4 (The Missing File), Ch5 (Final Transmission) |
| 24 | `locked_book` | `sprites/24_locked_book.png` | small_prop | 230×228 | `[115, 220]` | `[753, 1321, 230, 228]` | Locked Book | Ch4 (The Missing File), Ch5 (Final Transmission) |

## Sorting Office (`midnight_lost_and_found_sorting_office_sprites_v1.0` — 24 assets)

| # | Asset Name | Filename | Category | Dimensions | Pivot / Origin | Atlas Rect `[x,y,w,h]` | Intended Usage | Chapters |
|---|---|---|---|---|---|---|---|---|
| 1 | `sorting_desk` | `sprites/01_sorting_desk.png` | furniture | 231×235 | `[115, 227]` | `[6, 17, 231, 235]` | Sorting Desk | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 2 | `pigeonhole_cabinet` | `sprites/02_pigeonhole_cabinet.png` | furniture | 177×246 | `[88, 238]` | `[277, 12, 177, 246]` | Pigeonhole Cabinet | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 3 | `parcel_shelving` | `sprites/03_parcel_shelving.png` | furniture | 191×239 | `[95, 231]` | `[514, 15, 191, 239]` | Parcel Shelving | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 4 | `stamping_workbench` | `sprites/04_stamping_workbench.png` | furniture | 221×236 | `[110, 228]` | `[743, 17, 221, 236]` | Stamping Workbench | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 5 | `swivel_office_chair` | `sprites/05_swivel_office_chair.png` | seating | 155×228 | `[77, 220]` | `[44, 291, 155, 228]` | Swivel Office Chair | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 6 | `paper_trolley` | `sprites/06_paper_trolley.png` | medium_prop | 187×235 | `[93, 227]` | `[272, 287, 187, 235]` | Paper Trolley | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 7 | `typewriter` | `sprites/07_typewriter.png` | small_prop | 212×207 | `[106, 199]` | `[504, 301, 212, 207]` | Typewriter | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 8 | `date_stamp` | `sprites/08_date_stamp.png` | small_prop | 142×222 | `[71, 214]` | `[783, 294, 142, 222]` | Date Stamp | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 9 | `ink_pad` | `sprites/09_ink_pad.png` | small_prop | 205×193 | `[102, 185]` | `[19, 578, 205, 193]` | Ink Pad | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 10 | `twine_dispenser` | `sprites/10_twine_dispenser.png` | small_prop | 208×190 | `[104, 182]` | `[262, 580, 208, 190]` | Twine Dispenser | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 11 | `blank_claim_form_stack` | `sprites/11_blank_claim_form_stack.png` | small_prop | 221×190 | `[110, 182]` | `[499, 580, 221, 190]` | Blank Claim Form Stack | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 12 | `ledger_book` | `sprites/12_ledger_book.png` | small_prop | 238×213 | `[119, 205]` | `[735, 568, 238, 213]` | Ledger Book | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 13 | `desk_bell` | `sprites/13_desk_bell.png` | furniture | 183×181 | `[91, 173]` | `[30, 854, 183, 181]` | Desk Bell | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 14 | `ink_bottle_quill` | `sprites/14_ink_bottle_quill.png` | small_prop | 169×239 | `[84, 231]` | `[281, 825, 169, 239]` | Ink Bottle Quill | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 15 | `rubber_stamp_rack` | `sprites/15_rubber_stamp_rack.png` | small_prop | 233×188 | `[116, 180]` | `[493, 851, 233, 188]` | Rubber Stamp Rack | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 16 | `brass_weighing_scale` | `sprites/16_brass_weighing_scale.png` | small_prop | 237×220 | `[118, 212]` | `[735, 835, 237, 220]` | Brass Weighing Scale | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 17 | `wire_document_basket` | `sprites/17_wire_document_basket.png` | small_prop | 234×173 | `[117, 165]` | `[5, 1128, 234, 173]` | Wire Document Basket | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 18 | `canvas_mail_sack` | `sprites/18_canvas_mail_sack.png` | small_prop | 178×227 | `[89, 219]` | `[277, 1101, 178, 227]` | Canvas Mail Sack | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 19 | `rolled_inventory_chart` | `sprites/19_rolled_inventory_chart.png` | small_prop | 244×163 | `[122, 155]` | `[488, 1133, 244, 163]` | Rolled Inventory Chart | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 20 | `wall_clock` | `sprites/20_wall_clock.png` | wall_decor | 179×228 | `[89, 220]` | `[764, 1101, 179, 228]` | Wall Clock | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 21 | `oil_desk_lamp` | `sprites/21_oil_desk_lamp.png` | furniture | 147×270 | `[73, 262]` | `[48, 1350, 147, 270]` | Oil Desk Lamp | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 22 | `wooden_step_ladder` | `sprites/22_wooden_step_ladder.png` | medium_prop | 212×265 | `[106, 257]` | `[260, 1352, 212, 265]` | Wooden Step Ladder | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 23 | `key_cabinet` | `sprites/23_key_cabinet.png` | wall_decor | 205×235 | `[102, 227]` | `[507, 1367, 205, 235]` | Key Cabinet | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |
| 24 | `blank_notice_easel` | `sprites/24_blank_notice_easel.png` | medium_prop | 184×263 | `[92, 255]` | `[762, 1353, 184, 263]` | Blank Notice Easel | Ch1 (Alley), Ch2 (Station), Ch3 (Outskirts), Ch4 (Archive), Ch5 |

## Curator Apartment (`midnight_lost_and_found_curator_apartment_sprites_v1.0` — 24 assets)

| # | Asset Name | Filename | Category | Dimensions | Pivot / Origin | Atlas Rect `[x,y,w,h]` | Intended Usage | Chapters |
|---|---|---|---|---|---|---|---|---|
| 1 | `walnut_bed` | `sprites/01_walnut_bed.png` | furniture | 265×246 | `[132, 238]` | `[0, 6, 265, 246]` | Walnut Bed | Ch0 (Selectively), Ch5 (Final Transmission) |
| 2 | `wardrobe` | `sprites/02_wardrobe.png` | furniture | 180×254 | `[90, 246]` | `[307, 2, 180, 254]` | Wardrobe | Ch0 (Selectively), Ch5 (Final Transmission) |
| 3 | `cast_iron_stove` | `sprites/03_cast_iron_stove.png` | furniture | 161×252 | `[80, 244]` | `[582, 3, 161, 252]` | Cast Iron Stove | Ch0 (Selectively), Ch5 (Final Transmission) |
| 4 | `round_supper_table` | `sprites/04_round_supper_table.png` | furniture | 244×203 | `[122, 195]` | `[805, 27, 244, 203]` | Round Supper Table | Ch0 (Selectively), Ch5 (Final Transmission) |
| 5 | `velvet_armchair` | `sprites/05_velvet_armchair.png` | seating | 199×238 | `[99, 230]` | `[33, 268, 199, 238]` | Velvet Armchair | Ch0 (Selectively), Ch5 (Final Transmission) |
| 6 | `writing_desk` | `sprites/06_writing_desk.png` | furniture | 218×249 | `[109, 241]` | `[288, 262, 218, 249]` | Writing Desk | Ch0 (Selectively), Ch5 (Final Transmission) |
| 7 | `ceramic_teapot` | `sprites/07_ceramic_teapot.png` | small_prop | 221×185 | `[110, 177]` | `[552, 294, 221, 185]` | Ceramic Teapot | Ch0 (Selectively), Ch5 (Final Transmission) |
| 8 | `tea_cup_saucer` | `sprites/08_tea_cup_saucer.png` | small_prop | 180×146 | `[90, 138]` | `[837, 314, 180, 146]` | Tea Cup Saucer | Ch0 (Selectively), Ch5 (Final Transmission) |
| 9 | `patchwork_quilt_chest` | `sprites/09_patchwork_quilt_chest.png` | furniture | 255×214 | `[127, 206]` | `[5, 538, 255, 214]` | Patchwork Quilt Chest | Ch0 (Selectively), Ch5 (Final Transmission) |
| 10 | `slippers` | `sprites/10_slippers.png` | small_prop | 200×164 | `[100, 156]` | `[297, 563, 200, 164]` | Slippers | Ch0 (Selectively), Ch5 (Final Transmission) |
| 11 | `reading_lamp` | `sprites/11_reading_lamp.png` | small_prop | 181×236 | `[90, 228]` | `[572, 527, 181, 236]` | Reading Lamp | Ch0 (Selectively), Ch5 (Final Transmission) |
| 12 | `book_stack` | `sprites/12_book_stack.png` | small_prop | 211×204 | `[105, 196]` | `[822, 543, 211, 204]` | Book Stack | Ch0 (Selectively), Ch5 (Final Transmission) |
| 13 | `cat_basket` | `sprites/13_cat_basket.png` | small_prop | 230×186 | `[115, 178]` | `[17, 810, 230, 186]` | Cat Basket | Ch0 (Selectively), Ch5 (Final Transmission) |
| 14 | `small_fern` | `sprites/14_small_fern.png` | small_prop | 208×215 | `[104, 207]` | `[293, 795, 208, 215]` | Small Fern | Ch0 (Selectively), Ch5 (Final Transmission) |
| 15 | `bread_board` | `sprites/15_bread_board.png` | small_prop | 240×165 | `[120, 157]` | `[542, 820, 240, 165]` | Bread Board | Ch0 (Selectively), Ch5 (Final Transmission) |
| 16 | `soup_pot` | `sprites/16_soup_pot.png` | small_prop | 225×198 | `[112, 190]` | `[815, 804, 225, 198]` | Soup Pot | Ch0 (Selectively), Ch5 (Final Transmission) |
| 17 | `folding_screen` | `sprites/17_folding_screen.png` | furniture | 228×238 | `[114, 230]` | `[18, 1042, 228, 238]` | Folding Screen | Ch0 (Selectively), Ch5 (Final Transmission) |
| 18 | `coat_stand` | `sprites/18_coat_stand.png` | medium_prop | 120×252 | `[60, 244]` | `[337, 1035, 120, 252]` | Coat Stand | Ch0 (Selectively), Ch5 (Final Transmission) |
| 19 | `mantel_clock` | `sprites/19_mantel_clock.png` | small_prop | 195×226 | `[97, 218]` | `[565, 1048, 195, 226]` | Mantel Clock | Ch0 (Selectively), Ch5 (Final Transmission) |
| 20 | `framed_station_portrait` | `sprites/20_framed_station_portrait.png` | wall_decor | 208×253 | `[104, 245]` | `[823, 1034, 208, 253]` | Framed Station Portrait | Ch0 (Selectively), Ch5 (Final Transmission) |
| 21 | `knitting_basket` | `sprites/21_knitting_basket.png` | small_prop | 254×241 | `[127, 233]` | `[5, 1298, 254, 241]` | Knitting Basket | Ch0 (Selectively), Ch5 (Final Transmission) |
| 22 | `watering_jug` | `sprites/22_watering_jug.png` | small_prop | 202×190 | `[101, 182]` | `[296, 1324, 202, 190]` | Watering Jug | Ch0 (Selectively), Ch5 (Final Transmission) |
| 23 | `bedside_cabinet` | `sprites/23_bedside_cabinet.png` | furniture | 186×258 | `[93, 250]` | `[569, 1290, 186, 258]` | Bedside Cabinet | Ch0 (Selectively), Ch5 (Final Transmission) |
| 24 | `travel_memory_shelf` | `sprites/24_travel_memory_shelf.png` | wall_decor | 250×242 | `[125, 234]` | `[802, 1298, 250, 242]` | Travel Memory Shelf | Ch0 (Selectively), Ch5 (Final Transmission) |

## Missing Asset Categories (Not Included in Supplied Packs)

1. **Animated Playable Character (Dark Hoodie)** — Supplied packs contain static props & architectural tiles only (no character spritesheet). Current implementation keeps a modular placeholder hooded silhouette separate from the environment so a 4/8-direction isometric character sheet can drop in later.
2. **Watcher NPC Spritesheet** — No human/NPC character sprites exist in the packs; handled as a distinct atmospheric silhouette.
3. **Modern Exterior Street Infrastructure** — No modern asphalt streets, rainwater drains, overhead power cables, metal street shutters, or vehicles exist in the vintage lost-and-found packs; Chapter 1 uses Foundations stone/mossy cobbles + fences + crates/sorting props, plus restrained atmospheric rain/shadows/streetlamp light pools without incompatible art.
4. **Modern Panvel Residential Furniture & Highway/Forest Props** — No modern apartment electronics, railway train cars, road guardrails, or pine trees exist; mapped selectively via Foundations earth/stone/fences and restrained fallback silhouettes where needed.
