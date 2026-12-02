PtDesigns — Forgotten Toys v1.0

24 static 2D Midnight Lost and Found props (a vintage railway lost-and-found
office after midnight). Forgotten toys: a repair bench, display cupboard,
dollhouse, rocking horse, teddy bear, tin robot, clockwork duck, wooden train,
spinning top, jack-in-the-box, rag doll, kite and music box.

Designed by PtDesigns, Packaged with AI tools. Released under CC0 1.0 (see
LICENSE.txt) — free for personal and commercial use, no attribution required.

WHAT THESE ARE (AND ARE NOT)
- Individual transparent PNG props (RGBA), mixed sizes (152–244 px wide,
  186–264 px tall).
- Painted pixel-art style with soft, anti-aliased edges and an
  isometric-inspired viewpoint.
- Not a tile set or grid-aligned, and not animated (single frame per prop).
- Every prop was generated at roughly the same pixel size (about 150–270 px),
  so relative scale is not coordinated: small items are as large as furniture.
  Scale individual props down in-engine (the furnished example does this).

CONTENTS
- sprites/ — 24 trimmed PNGs, 8 px transparent padding on every side, named
  NN_name.png.
- atlas.png — all sprites in one sheet (976×1584).
- manifest.json — per sprite: file, size, suggested pivot, atlas_rect [x, y,
  w, h] (top-left origin), sha256.
- asset_index.csv — same data as a spreadsheet.
- previews/ — labelled contact sheets on dark and light backgrounds (1x and 2x
  nearest-neighbour).
- examples/02_forgotten_toys_furnished.png — a rendered preview of these props
  placed in a room built from the separate free Midnight Lost and Found
  Foundations tile pack (the floor/wall tiles are not included here).
- source/source_sheet.png — the original generated sheet the sprites were cut
  from (alpha-cleaned).
- LICENSE.txt, README.txt.

SPRITES
  No.  name                  size (px)
  01   toy_repair_workbench  229×259
  02   toy_display_cupboard  195×264
  03   dollhouse_cabinet     206×257
  04   wooden_play_table     232×203
  05   child_rocking_chair   197×237
  06   toy_chest             218×186
  07   patched_teddy_bear    207×236
  08   wooden_rocking_horse  243×240
  09   tin_robot             158×252
  10   clockwork_duck        201×200
  11   doll_carriage         233×235
  12   wooden_train          244×189
  13   spinning_top          170×210
  14   jack_in_box_closed    216×195
  15   marble_jar            152×230
  16   toy_drum              213×209
  17   rag_doll              216×237
  18   paper_kite            210×246
  19   wooden_blocks_pile    232×202
  20   toy_sailboat          216×240
  21   pull_along_rabbit     230×211
  22   puppet_theater_box    202×249
  23   music_box             181×247
  24   winding_key_tray      243×216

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
- Every prop was generated at roughly the same pixel size (about 150–270 px),
  so relative scale is not coordinated: small items are as large as furniture.
  Scale individual props down in-engine (the furnished example does this).
- 05 child_rocking_chair, 11 doll_carriage, 20 toy_sailboat: thin, glassy or
  leafy parts keep some soft semi-transparent pixels (anti-aliasing /
  translucency), visible when zoomed over a contrasting background.

QC APPLIED FOR V1.0
- Opaque areas made fully opaque (body pixels were stored slightly below full
  alpha); edge anti-aliasing is kept.
- Invisible alpha haze removed around every sprite; hidden RGB under fully
  transparent pixels zeroed (prevents halos when filtering).
- Tiny detached specks removed where found; PNG metadata chunks stripped.
- Verified: every PNG opens, RGBA, consistent 8 px padding, no clipping, no
  empty or duplicate sprites, manifest/CSV sizes and atlas rects match the
  sprites pixel-for-pixel.
- 17: hair and heart recoloured to make the doll a generic design (sprite,
  atlas, source sheet and example).

PtDesigns


NOTES AND DETAILS FROM THE STORE PAGE

FORGOTTEN TOYS (24 PROPS)
Forgotten toys: a repair bench, display cupboard, dollhouse, rocking horse,
teddy bear, tin robot, clockwork duck, wooden train, spinning top,
jack-in-the-box, rag doll, kite and music box.
Includes: toy repair workbench, toy display cupboard, dollhouse cabinet,
wooden play table, child rocking chair, toy chest, patched teddy bear, wooden
rocking horse, tin robot, clockwork duck, doll carriage, wooden train,
spinning top, jack in box closed, marble jar, toy drum, rag doll, paper kite,
wooden blocks pile, toy sailboat, pull along rabbit, puppet theater box, music
box, winding key tray.
Notes: 17 hair and heart recoloured to make the doll a generic design (sprite,
atlas, source sheet and example). 05 child_rocking_chair, 11 doll_carriage, 20
toy_sailboat: thin, glassy or leafy parts keep some soft semi-transparent
pixels (anti-aliasing / translucency), visible when zoomed over a contrasting
background.
Download: midnight_lost_and_found_forgotten_toys_sprites_v1.0.zip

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
