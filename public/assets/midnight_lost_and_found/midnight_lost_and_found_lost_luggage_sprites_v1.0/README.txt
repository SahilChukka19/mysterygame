PtDesigns — Lost Luggage v1.0

24 static 2D Midnight Lost and Found props (a vintage railway lost-and-found
office after midnight). Lost luggage: a sorting counter, brass trolley,
suitcase cabinet, trunks, hatbox, wicker basket, duffel, violin case, birdcage
case, key tray, tags, map tube and gramophone case.

Designed by PtDesigns, Packaged with AI tools. Released under CC0 1.0 (see
LICENSE.txt) — free for personal and commercial use, no attribution required.

WHAT THESE ARE (AND ARE NOT)
- Individual transparent PNG props (RGBA), mixed sizes (148–272 px wide,
  172–262 px tall).
- Painted pixel-art style with soft, anti-aliased edges and an
  isometric-inspired viewpoint.
- Not a tile set or grid-aligned, and not animated (single frame per prop).
- Every prop was generated at roughly the same pixel size (about 140–280 px),
  so relative scale is not coordinated: small items are as large as furniture.
  Scale individual props down in-engine (the furnished example does this).

CONTENTS
- sprites/ — 24 trimmed PNGs, 8 px transparent padding on every side, named
  NN_name.png.
- atlas.png — all sprites in one sheet (1088×1572).
- manifest.json — per sprite: file, size, suggested pivot, atlas_rect [x, y,
  w, h] (top-left origin), sha256.
- asset_index.csv — same data as a spreadsheet.
- previews/ — labelled contact sheets on dark and light backgrounds (1x and 2x
  nearest-neighbour).
- examples/01_lost_luggage_furnished.png — a rendered preview of these props
  placed in a room built from the separate free Midnight Lost and Found
  Foundations tile pack (the floor/wall tiles are not included here).
- source/source_sheet.png — the original generated sheet the sprites were cut
  from (alpha-cleaned).
- LICENSE.txt, README.txt.

SPRITES
  No.  name                      size (px)
  01   luggage_sorting_counter   231×236
  02   brass_luggage_trolley     170×253
  03   stacked_suitcase_cabinet  206×240
  04   leather_trunk_table       238×200
  05   porter_stool              157×207
  06   umbrella_stand            148×249
  07   round_hatbox              187×189
  08   wicker_travel_basket      223×215
  09   leather_suitcase          214×201
  10   steamer_trunk             249×219
  11   patched_duffel            245×207
  12   violin_case               224×188
  13   birdcage_suitcase         185×225
  14   key_tray                  272×193
  15   luggage_tag_bundle        213×187
  16   travel_blanket_roll       234×184
  17   strapped_map_tube         246×172
  18   old_camera_bag            229×202
  19   shoe_shine_box            220×217
  20   locked_valise             231×185
  21   portable_gramophone_case  225×262
  22   folded_railway_map        224×214
  23   brass_desk_lamp           174×230
  24   abandoned_walking_stick   187×260

USING IN GODOT 4
Tested in Godot 4.7.2 (Compatibility renderer): all 24 sprites import, match
their atlas regions pixel-for-pixel and display correctly.
- Set Project Settings → Rendering → Textures → Default Texture Filter =
  Nearest; leave mipmaps off.
- Sprite2D: centered = false, offset = -pivot_pixels (from manifest.json), so
  the node position is the prop's ground point.
- Atlas: AtlasTexture with atlas = atlas.png and region = Rect2(atlas_rect).
- Scale by whole numbers (or scale individual props down) for a crisp look.

PIVOTS
Suggested pivot is bottom-centre (width/2, height−8) — the bottom of the 8 px
padding. It is not a measured ground-contact point: wall decor, rugs and items
placed on tables need adjustment.

KNOWN LIMITATIONS
- Every prop was generated at roughly the same pixel size (about 140–280 px),
  so relative scale is not coordinated: small items are as large as furniture.
  Scale individual props down in-engine (the furnished example does this).
- 24 abandoned_walking_stick: thin, glassy or leafy parts keep some soft
  semi-transparent pixels (anti-aliasing / translucency), visible when zoomed
  over a contrasting background.

QC APPLIED FOR V1.0
- Opaque areas made fully opaque (body pixels were stored slightly below full
  alpha); edge anti-aliasing is kept.
- Invisible alpha haze removed around every sprite; hidden RGB under fully
  transparent pixels zeroed (prevents halos when filtering).
- Tiny detached specks removed where found; PNG metadata chunks stripped.
- Verified: every PNG opens, RGBA, consistent 8 px padding, no clipping, no
  empty or duplicate sprites, manifest/CSV sizes and atlas rects match the
  sprites pixel-for-pixel.

PtDesigns


NOTES AND DETAILS FROM THE STORE PAGE

LOST LUGGAGE (24 PROPS)
Lost luggage: a sorting counter, brass trolley, suitcase cabinet, trunks,
hatbox, wicker basket, duffel, violin case, birdcage case, key tray, tags, map
tube and gramophone case.
Includes: luggage sorting counter, brass luggage trolley, stacked suitcase
cabinet, leather trunk table, porter stool, umbrella stand, round hatbox,
wicker travel basket, leather suitcase, steamer trunk, patched duffel, violin
case, birdcage suitcase, key tray, luggage tag bundle, travel blanket roll,
strapped map tube, old camera bag, shoe shine box, locked valise, portable
gramophone case, folded railway map, brass desk lamp, abandoned walking stick.
Notes: 24 abandoned_walking_stick: thin, glassy or leafy parts keep some soft
semi-transparent pixels (anti-aliasing / translucency), visible when zoomed
over a contrasting background.
Download: midnight_lost_and_found_lost_luggage_sprites_v1.0.zip

ABOUT THE MIDNIGHT LOST AND FOUND SET
A vintage lost-and-found office after midnight: shelves of lost luggage,
forgotten toys, unclaimed treasures, a sorting office and the curator's
apartment upstairs.
A free Midnight Lost and Found set for 2D games: five themed prop packs (120
sprites in total), plus the Midnight Lost and Found Foundations pack of 51
isometric floor, wall, doorway, window, arch, door, edge and fence tiles on a
128x64 grid. Everything is released under CC0.
Each pack is a separate download on the PtDesigns itch.io page, so grab only
what you need. There is no all-in-one zip.

WHAT'S IN THE ZIPS (WHOLE SET)
- Individual transparent PNGs (sprites/ or tiles/)
- atlas.png: every asset in one sheet
- manifest.json: size, pivot / origin, atlas_rect and sha256 for each asset
- asset_index.csv: the same data as a spreadsheet
- Sprite packs: labelled contact sheets on dark and light backgrounds (1x and
  2x), a furnished example scene and the original source sheet
- Tiles pack: piece sheets, 2x2 and 6x6 join tests, a fence test, example
  scenes with layouts, and the source material board
- README.txt with Godot 4 import notes (Nearest filter, pivots, AtlasTexture
  regions) and LICENSE.txt

KNOWN LIMITATIONS (WHOLE SET)
- Every prop was generated at roughly the same pixel size, so relative scale
  is not coordinated: small items (cups, jars, small tools) are as large as
  furniture. Scale props individually in your engine; the example scenes do
  this.
- Props are a painted pixel-art style with soft, anti-aliased edges and an
  isometric-inspired viewpoint. Thin, glassy or leafy parts keep some
  semi-transparent edge pixels. Props are static (one frame each), not
  animated, and not grid-aligned.
- Tile geometry is exact, but textures are decorative and not guaranteed
  edge-seamless, and patterns repeat identically per tile. Floor tiles have a
  thin outline, so the grid stays visible. There are no autotile rules, and
  floor wear variants are subtle.
- Some item types repeat across packs (stools, lamps, crates, baskets, blank
  signs). Signs and boards are intentionally blank.
- Tested in Godot 4.7.2: everything imports cleanly with the Nearest texture
  filter and whole-number scaling. Works in any engine that reads PNG.

LICENSE
CC0 1.0 (public domain): use in personal and commercial projects, modify
freely, no attribution required (credit is appreciated but optional).

AI DISCLOSURE
Designed by PtDesigns, Packaged with AI tools.
