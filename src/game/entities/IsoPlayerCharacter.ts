import Phaser from 'phaser';
import {
  isoDepth,
  isoToScreen,
  moveIsoWithCollision,
  screenToIso,
  type IsoBoxCollider,
} from '../iso/isoMath';
import type { IsoWalkableZone } from '../iso/IsoRoomBuilder';

export type FacingDir = 'down' | 'left' | 'right' | 'up';

/**
 * Modular isometric player controller.
 *
 * Uses a clean, replaceable dark hooded silhouette calibrated to the 128x64
 * isometric floor grid. Kept separate from room/environment builders so a
 * multi-direction animated isometric character spritesheet can swap in later.
 */
export class IsoPlayerCharacter {
  public u: number;
  public v: number;
  public facing: FacingDir = 'right';
  public readonly sprite: Phaser.GameObjects.Sprite;

  private readonly originX: number;
  private readonly originY: number;
  private readonly radiusIso = 0.24;
  private bobTime = 0;

  constructor(
    scene: Phaser.Scene,
    startU: number,
    startV: number,
    originX: number,
    originY: number,
  ) {
    this.u = startU;
    this.v = startV;
    this.originX = originX;
    this.originY = originY;

    ensureIsoSilhouetteTexture(scene);
    const { x, y } = isoToScreen(startU, startV, originX, originY);

    this.sprite = scene.add
      .sprite(x, y, 'hoodie-iso-silhouette')
      .setOrigin(0.5, 0.9)
      .setScale(1.05)
      .setDepth(isoDepth(startU, startV, 100, 0));
  }

  get screenX(): number {
    return this.sprite.x;
  }

  get screenY(): number {
    return this.sprite.y;
  }

  updateMovement(
    dtSeconds: number,
    vxScreen: number,
    vyScreen: number,
    walkableZones: IsoWalkableZone[],
    colliders: IsoBoxCollider[],
  ): boolean {
    const moving = vxScreen !== 0 || vyScreen !== 0;

    if (moving) {
      if (Math.abs(vxScreen) >= Math.abs(vyScreen)) {
        this.facing = vxScreen < 0 ? 'left' : 'right';
      } else {
        this.facing = vyScreen < 0 ? 'up' : 'down';
      }
      this.sprite.setFlipX(this.facing === 'left');

      // Convert desired screen delta into isometric (du, dv) and resolve collisions
      const speed = 185;
      const dx = vxScreen * speed * dtSeconds;
      const dy = vyScreen * speed * dtSeconds;

      const curScreen = isoToScreen(this.u, this.v, this.originX, this.originY);
      const targetIso = screenToIso(
        curScreen.x + dx,
        curScreen.y + dy,
        this.originX,
        this.originY,
      );

      const resolved = moveIsoWithCollision(
        this.u,
        this.v,
        targetIso.u - this.u,
        targetIso.v - this.v,
        this.radiusIso,
        walkableZones,
        colliders,
      );

      this.u = resolved.u;
      this.v = resolved.v;

      this.bobTime += dtSeconds * 11;
    } else {
      this.bobTime = 0;
    }

    const { x, y } = isoToScreen(this.u, this.v, this.originX, this.originY);
    const bobOffset = moving ? Math.abs(Math.sin(this.bobTime)) * 2.5 : 0;

    this.sprite.setPosition(x, y - bobOffset);
    this.sprite.setDepth(isoDepth(this.u, this.v, 100, 0.1));

    return moving;
  }
}

function ensureIsoSilhouetteTexture(scene: Phaser.Scene): void {
  if (scene.textures.exists('hoodie-iso-silhouette')) return;

  const c = scene.textures.createCanvas('hoodie-iso-silhouette', 44, 72);
  if (!c) return;
  const ctx = c.getContext();

  // Isometric elliptical contact shadow
  ctx.fillStyle = 'rgba(4, 6, 10, 0.62)';
  ctx.beginPath();
  ctx.ellipse(22, 65, 13, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Dark boots / lower coat hem
  ctx.fillStyle = '#0d1118';
  ctx.fillRect(15, 53, 5, 11);
  ctx.fillRect(24, 53, 5, 11);

  // Tapered dark charcoal trench/hoodie silhouette
  ctx.fillStyle = '#18202c';
  ctx.beginPath();
  ctx.moveTo(12, 55);
  ctx.lineTo(14, 24);
  ctx.lineTo(30, 24);
  ctx.lineTo(32, 55);
  ctx.closePath();
  ctx.fill();

  // Subtle shoulder & hood highlight so silhouette reads cleanly against dark stone
  ctx.strokeStyle = '#4f6278';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Hood & shadowed profile
  ctx.fillStyle = '#141b25';
  ctx.beginPath();
  ctx.ellipse(22, 16, 9, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#60758e';
  ctx.stroke();

  // Subtle pale face recess + warm pocket collar hint
  ctx.fillStyle = '#0a0d12';
  ctx.beginPath();
  ctx.ellipse(23, 17, 5, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#cbb79e';
  ctx.fillRect(22, 15, 4, 5);

  ctx.fillStyle = '#d4a259';
  ctx.fillRect(21, 27, 2, 7);

  c.refresh();
}
