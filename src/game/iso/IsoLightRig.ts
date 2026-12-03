import Phaser from 'phaser';
import { isoToScreen } from './isoMath';

export interface IsoLightSpec {
  u: number;
  v: number;
  lift?: number;
  radiusScale: number;
  color: number;
  alpha: number;
  flicker?: boolean;
}

export class IsoLightRig {
  private readonly darknessRt: Phaser.GameObjects.RenderTexture;
  private readonly radialBrush: Phaser.GameObjects.Image;
  private readonly coneBrush: Phaser.GameObjects.Image;
  private readonly halos: Array<{
    sprite: Phaser.GameObjects.Image;
    spec: IsoLightSpec;
    screenX: number;
    screenY: number;
  }>;
  private readonly flashlightAdd: Phaser.GameObjects.Image;
  private readonly ambientAlpha: number;
  private readonly clueCoords: Array<{ id: string; x: number; y: number }>;
  private readonly isCollected: (id: string) => boolean;

  constructor(
    scene: Phaser.Scene,
    bounds: { x: number; y: number; width: number; height: number },
    originX: number,
    originY: number,
    lights: IsoLightSpec[],
    cluePoints: Array<{ id: string; u: number; v: number; lift?: number }>,
    isCollected: (id: string) => boolean,
    ambientAlpha = 0.56,
  ) {
    this.ambientAlpha = ambientAlpha;
    this.isCollected = isCollected;

    this.darknessRt = scene.add
      .renderTexture(bounds.x, bounds.y, bounds.width, bounds.height)
      .setOrigin(0, 0)
      .setDepth(450);

    this.radialBrush = scene.make.image({ key: 'light-radial', add: false });
    this.coneBrush = scene.make.image({ key: 'light-cone', add: false });
    this.coneBrush.setOrigin(0.08, 0.5);

    this.halos = lights.map((spec) => {
      const pos = isoToScreen(spec.u, spec.v, originX, originY);
      const sy = pos.y - (spec.lift ?? 0);
      const sprite = scene.add
        .image(pos.x, sy, 'light-radial')
        .setScale(spec.radiusScale * 0.95)
        .setTint(spec.color)
        .setAlpha(spec.alpha)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(455);
      return { sprite, spec, screenX: pos.x, screenY: sy };
    });

    this.flashlightAdd = scene.add
      .image(originX, originY, 'light-cone')
      .setOrigin(0.08, 0.5)
      .setScale(0.85)
      .setTint(0x9fc2e0)
      .setAlpha(0.11)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setDepth(455);

    this.clueCoords = cluePoints.map((c) => {
      const p = isoToScreen(c.u, c.v, originX, originY);
      return { id: c.id, x: p.x, y: p.y - (c.lift ?? 0) };
    });
  }

  update(
    time: number,
    playerX: number,
    playerY: number,
    facing: 'down' | 'left' | 'right' | 'up',
  ): void {
    const rtX = this.darknessRt.x;
    const rtY = this.darknessRt.y;

    this.darknessRt.fill(0x050912, this.ambientAlpha);

    const flickerPulse =
      Math.sin(time * 0.017) * Math.sin(time * 0.041) > 0.6 ? 0.42 : 1;

    this.halos.forEach((h) => {
      const mult = h.spec.flicker ? flickerPulse : 1;
      this.radialBrush.setScale(h.spec.radiusScale * mult);
      this.darknessRt.erase(this.radialBrush, h.screenX - rtX, h.screenY - rtY);
      h.sprite.setAlpha(h.spec.alpha * mult);
    });

    // Discovery light pinpoints on uncollected interactive props & clues
    this.clueCoords.forEach((c) => {
      if (!this.isCollected(c.id)) {
        this.radialBrush.setScale(0.52);
        this.darknessRt.erase(this.radialBrush, c.x - rtX, c.y - rtY);
      }
    });

    // Player aura + directional flashlight cone
    this.radialBrush.setScale(0.75);
    this.darknessRt.erase(this.radialBrush, playerX - rtX, playerY - 22 - rtY);

    const angleMap = {
      right: 0,
      down: Math.PI / 2,
      left: Math.PI,
      up: -Math.PI / 2,
    };
    const rot = angleMap[facing];
    this.coneBrush.setRotation(rot).setScale(0.85);
    this.darknessRt.erase(this.coneBrush, playerX - rtX, playerY - 24 - rtY);
    this.flashlightAdd.setPosition(playerX, playerY - 24).setRotation(rot);
  }

  destroy(): void {
    this.darknessRt.destroy();
    this.radialBrush.destroy();
    this.coneBrush.destroy();
    this.flashlightAdd.destroy();
    this.halos.forEach((h) => h.sprite.destroy());
  }
}
