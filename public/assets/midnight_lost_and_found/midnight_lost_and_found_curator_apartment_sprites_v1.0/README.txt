PtDesigns — Curator Apartment v1.0

24 static 2D Midnight Lost and Found props (a vintage railway lost-and-found
office after midnight). The curator's flat: walnut bed, wardrobe, cast-iron
stove, supper table, velvet armchair, writing desk, teapot, quilt chest,
reading lamp, cat basket, soup pot and folding screen.

Designed by PtDesigns, Packaged with AI tools. Released under CC0 1.0 (see
LICENSE.txt) — free for personal and commercial use, no attribution required.

WHAT THESE ARE (AND ARE NOT)
- Individual transparent PNG props (RGBA), mixed sizes (120–265 px wide,
  146–258 px tall).
- Painted pixel-art style with soft, anti-aliased edges and an
  isometric-inspired viewpoint.
- Not a tile set or grid-aligned, and not animated (single frame per prop).
- Every prop was generated at roughly the same pixel size (about 120–270 px),
  so relative scale is not coordinated: small items are as large as furniture.
  Scale individual props down in-engine (the furnished example does this).

CONTENTS
- sprites/ — 24 trimmed PNGs, 8 px transparent padding on every side, named
  NN_name.png.
- atlas.png — all sprites in one sheet (1060×1548).
- manifest.json — per sprite: file, size, suggested pivot, atlas_rect [x, y,
  w, h] (top-left origin), sha256.
- asset_index.csv — same data as a spreadsheet.
- previews/ — labelled contact sheets on dark and light backgrounds (1x and 2x
  nearest-neighbour).
- examples/05_curator_apartment_furnished.png — a rendered preview of these
  props placed in a room built from the separate free Midnight Lost and Found
  Foundations tile pack (the floor/wall tiles are not included here).
- source/source_sheet.png — the original generated sheet the sprites were cut
  from (alpha-cleaned).
- LICENSE.txt, README.txt.

SPRITES
  No.  name                     size (px)
  01   walnut_bed               265×246
  02   wardrobe                 180×254
  03   cast_iron_stove          161×252
  04   round_supper_table       244×203
  05   velvet_armchair          199×238
  06   writing_desk             218×249
  07   ceramic_teapot           221×185
  08   tea_cup_saucer           180×146
  09   patchwork_quilt_chest    255×214
  10   slippers                 200×164
  11   reading_lamp             181×236
  12   book_stack               211×204
  13   cat_basket               230×186
  14   small_fern               208×215
  15   bread_board              240×165
  16   soup_pot                 225×198
  17   folding_screen           228×238
  18   coat_stand               120×252
  19   mantel_clock             195×226
  20   framed_station_portrait  208×253
  21   knitting_basket          254×241
  22   watering_jug             202×190
  23   bedside_cabinet          186×258
  24   travel_memory_shelf      250×242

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
- Every prop was generated at roughly the same pixel size (about 120–270 px),
  so relative scale is not coordinated: small items are as large as furniture.
  Scale individual props down in-engine (the furnished example does this).
- 04 round_supper_table, 14 small_fern: thin, glassy or leafy parts keep some
  soft semi-transparent pixels (anti-aliasing / translucency), visible when
  zoomed over a contrasting background.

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

CURATOR APARTMENT (24 PROPS)
The curator's flat: walnut bed, wardrobe, cast-iron stove, supper table,
velvet armchair, writing desk, teapot, quilt chest, reading lamp, cat basket,
soup pot and folding screen.
Includes: walnut bed, wardrobe, cast iron stove, round supper table, velvet
armchair, writing desk, ceramic teapot, tea cup saucer, patchwork quilt chest,
slippers, reading lamp, book stack, cat basket, small fern, bread board, soup
pot, folding screen, coat stand, mantel clock, framed station portrait,
knitting basket, watering jug, bedside cabinet, travel memory shelf.
Notes: 04 round_supper_table, 14 small_fern: thin, glassy or leafy parts keep
some soft semi-transparent pixels (anti-aliasing / translucency), visible when
zoomed over a contrasting background.
Download: midnight_lost_and_found_curator_apartment_sprites_v1.0.zip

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
