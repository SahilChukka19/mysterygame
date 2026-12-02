/**
 * Exact Midnight Lost and Found Foundations 128x64 Isometric Projection Helpers.
 *
 * From Foundations README:
 *   screen_x   = origin_x + 64 * (u - v)
 *   screen_y   = origin_y + 32 * (u + v)
 *   image_left = screen_x - 66
 *   image_top  = screen_y - 130
 */

export const ISO_TILE_W = 128;
export const ISO_TILE_H = 64;
export const ISO_TILE_CANVAS_W = 132;
export const ISO_TILE_CANVAS_H = 196;
export const ISO_ORIGIN_PX_X = 66;
export const ISO_ORIGIN_PX_Y = 130;

export interface IsoCoord {
  u: number;
  v: number;
}

export interface ScreenCoord {
  x: number;
  y: number;
}

export interface IsoBoxCollider {
  id: string;
  uMin: number;
  uMax: number;
  vMin: number;
  vMax: number;
}

export function isoToScreen(
  u: number,
  v: number,
  originX: number,
  originY: number,
): ScreenCoord {
  return {
    x: originX + 64 * (u - v),
    y: originY + 32 * (u + v),
  };
}

export function screenToIso(
  x: number,
  y: number,
  originX: number,
  originY: number,
): IsoCoord {
  const dx = (x - originX) / 64;
  const dy = (y - originY) / 32;
  return {
    u: (dx + dy) / 2,
    v: (dy - dx) / 2,
  };
}

/**
 * Depth sort key based on isometric ground-contact sum (u + v).
 * Larger (u + v) is closer to the viewer (drawn later / on top).
 */
export function isoDepth(u: number, v: number, base = 100, bias = 0): number {
  return base + (u + v) * 10 + bias;
}

/**
 * Checks whether point (u, v) with radius r falls inside at least one walkable zone
 * and outside all solid isometric boxes.
 */
export function isIsoWalkable(
  u: number,
  v: number,
  radius: number,
  walkableZones: Array<{ uMin: number; uMax: number; vMin: number; vMax: number }>,
  obstacles: IsoBoxCollider[],
): boolean {
  const inZone = walkableZones.some(
    (z) =>
      u - radius >= z.uMin &&
      u + radius <= z.uMax &&
      v - radius >= z.vMin &&
      v + radius <= z.vMax,
  );
  if (!inZone) return false;

  for (const box of obstacles) {
    if (
      u + radius > box.uMin &&
      u - radius < box.uMax &&
      v + radius > box.vMin &&
      v - radius < box.vMax
    ) {
      return false;
    }
  }
  return true;
}

/**
 * Smooth axis-separated isometric collision resolution in (u, v) space
 * so the player slides cleanly along diagonal isometric walls and furniture.
 */
export function moveIsoWithCollision(
  curU: number,
  curV: number,
  du: number,
  dv: number,
  radius: number,
  walkableZones: Array<{ uMin: number; uMax: number; vMin: number; vMax: number }>,
  obstacles: IsoBoxCollider[],
): IsoCoord {
  let nextU = curU;
  let nextV = curV;

  if (du !== 0 && isIsoWalkable(curU + du, curV, radius, walkableZones, obstacles)) {
    nextU = curU + du;
  }
  if (dv !== 0 && isIsoWalkable(nextU, curV + dv, radius, walkableZones, obstacles)) {
    nextV = curV + dv;
  }

  return { u: nextU, v: nextV };
}
