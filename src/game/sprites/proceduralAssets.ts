import Phaser from 'phaser';

/**
 * Generates crisp pixel-art-inspired sprite sheets and environmental textures
 * directly onto Phaser's TextureManager so no manual animation authoring is needed.
 */
export function ensureGameTextures(scene: Phaser.Scene, accentColor: number): void {
  generateHoodieSpriteSheet(scene);
  generateWatcherTexture(scene);
  generateRainAndFogTextures(scene);
  generatePropTextures(scene, accentColor);
}

function generateHoodieSpriteSheet(scene: Phaser.Scene): void {
  if (scene.textures.exists('hoodie-player')) return;

  const fw = 32;
  const fh = 36;
  const cols = 4;
  const rows = 4;

  const canvasTex = scene.textures.createCanvas('hoodie-player', fw * cols, fh * rows);
  if (!canvasTex) return;
  const ctx = canvasTex.getContext();

  // 4 directions: 0=down, 1=left, 2=right, 3=up
  // 4 frames: 0=idle, 1=stepL, 2=idle, 3=stepR
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const ox = col * fw;
      const oy = row * fh;
      const bob = col === 1 || col === 3 ? -1 : 0;
      const legOffset = col === 1 ? -2 : col === 3 ? 2 : 0;

      // Ground shadow
      ctx.fillStyle = 'rgba(0,0,0,0.48)';
      ctx.beginPath();
      ctx.ellipse(ox + 16, oy + 33, 9, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Legs / boots
      ctx.fillStyle = '#141820';
      if (row === 1 || row === 2) {
        ctx.fillRect(ox + 13 + legOffset, oy + 26, 4, 6);
        ctx.fillRect(ox + 16 - legOffset, oy + 26, 4, 6);
      } else {
        ctx.fillRect(ox + 11, oy + 26 + (col === 1 ? -1 : 0), 4, 6);
        ctx.fillRect(ox + 17, oy + 26 + (col === 3 ? -1 : 0), 4, 6);
      }

      // Dark hoodie torso
      ctx.fillStyle = '#252d3b';
      ctx.fillRect(ox + 8, oy + 14 + bob, 16, 13);

      // Hoodie pocket & zipper highlight
      ctx.fillStyle = '#1a202b';
      ctx.fillRect(ox + 10, oy + 20 + bob, 12, 6);
      if (row === 0) {
        ctx.fillStyle = '#5f6f85';
        ctx.fillRect(ox + 15, oy + 15 + bob, 2, 10);
      }

      // Sleeves / shoulders
      ctx.fillStyle = '#1f2633';
      ctx.fillRect(ox + 6, oy + 15 + bob, 3, 10);
      ctx.fillRect(ox + 23, oy + 15 + bob, 3, 10);

      // Hood & face
      ctx.fillStyle = '#1d2430';
      ctx.fillRect(ox + 8, oy + 3 + bob, 16, 12);

      // Inner hood / face depending on facing direction
      if (row === 0) {
        // Facing down: pale face inside dark hood + amber rim
        ctx.fillStyle = '#11151d';
        ctx.fillRect(ox + 10, oy + 6 + bob, 12, 8);
        ctx.fillStyle = '#d8c3aa';
        ctx.fillRect(ox + 12, oy + 8 + bob, 8, 6);
        ctx.fillStyle = '#181c24';
        ctx.fillRect(ox + 13, oy + 10 + bob, 2, 2);
        ctx.fillRect(ox + 17, oy + 10 + bob, 2, 2);
      } else if (row === 1) {
        // Facing left
        ctx.fillStyle = '#11151d';
        ctx.fillRect(ox + 8, oy + 6 + bob, 9, 8);
        ctx.fillStyle = '#d8c3aa';
        ctx.fillRect(ox + 9, oy + 8 + bob, 5, 5);
      } else if (row === 2) {
        // Facing right
        ctx.fillStyle = '#11151d';
        ctx.fillRect(ox + 15, oy + 6 + bob, 9, 8);
        ctx.fillStyle = '#d8c3aa';
        ctx.fillRect(ox + 18, oy + 8 + bob, 5, 5);
      } else {
        // Facing up: back of hood
        ctx.fillStyle = '#2e3848';
        ctx.fillRect(ox + 10, oy + 5 + bob, 12, 9);
      }
    }
  }

  canvasTex.refresh();
  scene.textures.addSpriteSheet('hoodie-player', canvasTex, {
    frameWidth: fw,
    frameHeight: fh,
  });

  const dirs = ['down', 'left', 'right', 'up'] as const;
  dirs.forEach((dir, row) => {
    const start = row * 4;
    if (!scene.anims.exists(`walk-${dir}`)) {
      scene.anims.create({
        key: `walk-${dir}`,
        frames: scene.anims.generateFrameNumbers('hoodie-player', {
          start,
          end: start + 3,
        }),
        frameRate: 8,
        repeat: -1,
      });
    }
    if (!scene.anims.exists(`idle-${dir}`)) {
      scene.anims.create({
        key: `idle-${dir}`,
        frames: [{ key: 'hoodie-player', frame: start }],
        frameRate: 1,
      });
    }
  });
}

function generateWatcherTexture(scene: Phaser.Scene): void {
  if (scene.textures.exists('watcher-figure')) return;
  const g = scene.add.graphics();
  g.fillStyle(0x05070a, 0.88);
  g.fillRoundedRect(7, 10, 18, 24, 4);
  g.fillCircle(16, 8, 6);
  // Subtle eerie pale eye slits
  g.fillStyle(0x9fb8cc, 0.8);
  g.fillRect(12, 7, 2, 2);
  g.fillRect(18, 7, 2, 2);
  g.generateTexture('watcher-figure', 32, 38);
  g.destroy();
}

function generateRainAndFogTextures(scene: Phaser.Scene): void {
  if (!scene.textures.exists('raindrop')) {
    const r = scene.add.graphics();
    r.lineStyle(1.5, 0x8fb4d4, 0.55);
    r.lineBetween(2, 0, 0, 12);
    r.generateTexture('raindrop', 4, 14);
    r.destroy();
  }

  if (!scene.textures.exists('fog-wisp')) {
    const f = scene.add.graphics();
    f.fillStyle(0x8aa3b8, 0.08);
    f.fillCircle(48, 48, 44);
    f.fillStyle(0x8aa3b8, 0.05);
    f.fillCircle(48, 48, 30);
    f.generateTexture('fog-wisp', 96, 96);
    f.destroy();
  }
}

function generatePropTextures(scene: Phaser.Scene, accentColor: number): void {
  const dynamicKeys = [
    'clue-item',
    'terminal-console',
    'relay-beacon',
    'security-node',
    'crate-prop',
    'tree-prop',
  ];
  dynamicKeys.forEach((k) => {
    if (scene.textures.exists(k)) scene.textures.remove(k);
  });

  // Glowing clue / evidence pickup
  const c = scene.add.graphics();
  c.fillStyle(0x1b232e, 1);
  c.fillRoundedRect(2, 4, 28, 22, 4);
  c.lineStyle(2, accentColor, 0.95);
  c.strokeRoundedRect(2, 4, 28, 22, 4);
  c.fillStyle(0xe6dfd3, 0.95);
  c.fillRect(7, 9, 12, 10);
  c.fillStyle(accentColor, 1);
  c.fillCircle(23, 14, 3);
  c.generateTexture('clue-item', 32, 30);
  c.destroy();

  // Terminal / Desk console
  const t = scene.add.graphics();
  t.fillStyle(0x161d26, 1);
  t.fillRoundedRect(0, 0, 48, 36, 4);
  t.lineStyle(2, 0x35465b, 1);
  t.strokeRoundedRect(1, 1, 46, 34, 4);
  t.fillStyle(0x0b1620, 1);
  t.fillRect(8, 6, 32, 16);
  t.fillStyle(accentColor, 0.9);
  t.fillRect(11, 9, 18, 3);
  t.fillRect(11, 15, 11, 2);
  t.generateTexture('terminal-console', 48, 36);
  t.destroy();

  // Roadside Relay Beacon (Ch3)
  const b = scene.add.graphics();
  b.fillStyle(0x1d2730, 1);
  b.fillRoundedRect(6, 10, 20, 22, 3);
  b.lineStyle(2, 0x5aa397, 1);
  b.strokeRoundedRect(6, 10, 20, 22, 3);
  b.lineStyle(2, 0x9fb8cc, 1);
  b.lineBetween(16, 10, 16, 2);
  b.fillStyle(0xd4a259, 1);
  b.fillCircle(16, 3, 3);
  b.generateTexture('relay-beacon', 32, 34);
  b.destroy();

  // Security Node (Ch4)
  const s = scene.add.graphics();
  s.fillStyle(0x1c171b, 1);
  s.fillRoundedRect(2, 2, 32, 32, 5);
  s.lineStyle(2, 0xc97f4c, 1);
  s.strokeRoundedRect(2, 2, 32, 32, 5);
  s.fillStyle(0xd9534f, 1);
  s.fillCircle(18, 18, 6);
  s.generateTexture('security-node', 36, 36);
  s.destroy();

  // Crate / Storage Obstacle (riveted dark industrial crate)
  const cr = scene.add.graphics();
  cr.fillStyle(0x1b222b, 1);
  cr.fillRoundedRect(0, 0, 44, 44, 3);
  cr.lineStyle(2, 0x334050, 1);
  cr.strokeRoundedRect(1, 1, 42, 42, 3);
  cr.lineStyle(1, 0x26313e, 1);
  cr.lineBetween(4, 14, 40, 14);
  cr.lineBetween(4, 30, 40, 30);
  cr.generateTexture('crate-prop', 44, 44);
  cr.destroy();

  // Forest tree canopy (Ch4)
  const tr = scene.add.graphics();
  tr.fillStyle(0x0f1a15, 1);
  tr.fillCircle(28, 28, 25);
  tr.fillStyle(0x172921, 1);
  tr.fillCircle(25, 24, 18);
  tr.lineStyle(1.5, 0x264135, 0.8);
  tr.strokeCircle(28, 28, 25);
  tr.generateTexture('tree-prop', 56, 56);
  tr.destroy();
}
