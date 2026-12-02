PtDesigns — Midnight Lost and Found Foundations v1.0

51 modular isometric pixel-art architecture pieces (floors, ground, walls,
doors, windows, edges and garden fences) on a fixed 128×64 isometric floor
grid. Built as the room shell for the PtDesigns Midnight Lost and Found sprite
packs — Lost Luggage, Forgotten Toys, Unclaimed Treasures, Sorting Office and
Curator Apartment — but usable on its own.

Designed by PtDesigns, Packaged with AI tools. Released under CC0 1.0 (see
LICENSE.txt): free for personal and commercial use, modification and
redistribution, no attribution required.

INCLUDED

- tiles/ — 51 transparent RGBA PNGs, every one on the same 132×196 canvas with
  the same origin:
  - 24 floor/ground tiles: aged walnut boards, slate station paving, cream
    navy checker tile, mossy cobblestones, dusty packed earth, brick platform
    × clean / aged / cracked / stained (files floor_timber_*, floor_stone_*,
    floor_tile_*, floor_grass_*, floor_earth_*, floor_paving_*)
  - 6 plain walls: faded cream plaster (wall_primary), navy striped wallpaper
    (wall_accent), walnut storage panels (wall_panel) × u / v
  - 8 special walls: doorway, window, half-height, archway × u / v (faded
    cream plaster)
  - 8 fixtures/edges: closed door, window fixture, foundation edge, door
    threshold × u / v
  - 1 corner pilaster
  - 4 garden pieces: fence and gate × u / v
- atlas.png — all 51 pieces in one sheet (924×1568). Exact rects in
  manifest.json (atlas_rect = [x, y, w, h], top-left origin).
- manifest.json — per piece: file, category, orientation, origin, atlas rect,
  sha256; plus the placement formula and material names.
- asset_index.csv — the same data as a spreadsheet.
- previews/ — labelled piece sheets (dark/light, 1x and 2x), a 2×2 join test,
  a 6×6 join test (1x/2x) mixing all six floor materials, and a fence/gate
  test.
- examples/ — five furnished example scenes (lost luggage, forgotten toys,
  unclaimed treasures, sorting office, curator apartment; 1x and 2x), the
  matching empty sets, and *_layout.json files listing every tile and prop
  placement.
- source/materials.png — the AI-generated material board the textures were
  sampled from.
- LICENSE.txt, README.txt.

The loose prop sprites seen in the example scenes are not in this download;
they are in the five separate free PtDesigns Midnight Lost and Found sprite
packs.

PLACEMENT FORMULA

Every piece uses a 132×196 canvas whose world origin is pixel (66,130). The
floor diamond's corners are (66,130), (130,162), (66,194), (2,162). Wall
height is 128 px.

For a piece at map position (u, v), with (origin_x, origin_y) the screen
position of map cell (0,0):

    screen_x   = origin_x + 64 * (u - v)
    screen_y   = origin_y + 32 * (u + v)
    image_left = screen_x - 66
    image_top  = screen_y - 130

- Floors: place at each (u, v) cell.
- u walls run along the +u edge of a cell (toward screen-right/down). A back
  wall along the top-right is wall_*_u at (k, 0).
- v walls run along the +v edge (toward screen-left/down). A back wall along
  the top-left is wall_*_v at (0, k).
- door_closed_*, window_fixture_* and door_threshold_* share the wall origin,
  so place them at the same (u, v) as the doorway / wall they belong to.
- corner_pilaster at the shared back corner (e.g. (0, 0)) hides the wall join.
- Foundation edges go along the open front boundary: foundation_edge_u at (k,
  N) and foundation_edge_v at (N, k) for an N×N room.
- Garden fences and gates use the same u/v edge rules as walls.

Draw order: floors (back to front), then back walls, fences and fixtures, then
props. Draw rugs first; sort other props by ground-contact depth (u + v).
Items on tables need a vertical offset. Rooms with front walls need your own
occlusion/layer rules.

GODOT 4

Tested in Godot 4.7.2 (Compatibility renderer): all 51 tiles and the atlas
import without errors and every tile matches its atlas region pixel-for-pixel.

- Set Project Settings → Rendering → Textures → Default Texture Filter =
  Nearest. Leave mipmaps off.
- Sprite2D: centered = false, offset = Vector2(-66, -130), position =
  Vector2(screen_x, screen_y).
- Atlas: AtlasTexture with atlas = atlas.png and region = Rect2(atlas_rect).
- Scale by whole numbers (2x, 3x) for the crispest look.

HONEST LIMITATIONS

- The grid geometry is exact (verified: no gaps in the 2×2 and 6×6 join tests
  and the fence test), but the textures are decorative and not guaranteed to
  tile seamlessly across edges, and each tile repeats the same pattern. Floor
  tiles have a thin dark outline, so the grid is visible on purpose.
- No autotile rules, terrain sets or TileSet resource are included; these are
  plain PNG pieces you place yourself.
- Special walls (doorway, window, half-height, archway) only come in faded
  cream plaster.
- Floor variants (clean / aged / cracked / stained) are subtle.
- Static raster art only: no animation, collision shapes, 3D models or engine
  project.
- Prop scales in the examples were chosen by eye; prop sprites are not
  calibrated to this grid.

QC FOR V1.0
- Every tile checked: RGBA, 132×196, shared origin, no alpha haze or stray
  pixels; atlas, manifest and CSV match the tiles.
- Empty example sets re-rendered from the layouts and compared with the
  shipped images (identical).
- Example scenes rendered with the cleaned v1.0 prop sprites; PNG metadata
  chunks stripped.

CREDITS

Designed by PtDesigns, Packaged with AI tools.


NOTES AND DETAILS FROM THE STORE PAGE

MIDNIGHT LOST AND FOUND FOUNDATIONS (51 TILES)
Isometric 128x64 tiles, each on the same 132x196 canvas with a shared origin,
so everything snaps together with one placement formula: 24 floor and ground
tiles (aged walnut, slate station paving, cream-and-navy checker tile, mossy
cobblestone, dusty earth and brick platform floors; faded cream plaster, navy
striped wallpaper and walnut storage panel walls; floors come clean / aged /
cracked / stained), 6 plain walls in u and v orientation, 8 special walls
(doorway, window, half-height and archway), closed doors, window fixtures,
door thresholds, foundation edges, a corner pilaster, and a fence and gate.
Includes 5 furnished example scenes (one per prop pack) with empty versions
and JSON layouts. The props in the example scenes come from the five packs
above and are not included in the tiles zip.
Download: midnight_lost_and_found_foundations_tiles_v1.0.zip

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
