import Phaser from 'phaser';

/**
 * Generates cohesive dark pixel-art exterior textures for Ballard Alley
 * (wet asphalt, drainage channels, puddles, garbage bin, abandoned sedan,
 * streetlights, physical clue items, and soft radial/cone light brushes)
 * to complement `Inside_C.png`.
 */
export function ensureAlleyTextures(scene: Phaser.Scene): void {
  createWetAsphaltTile(scene);
  createDrainChannelTile(scene);
  createPuddleTextures(scene);
  createGarbageBinAndDebris(scene);
  createAbandonedVehicle(scene);
  createStreetlightAndSign(scene);
  createPhysicalClueTextures(scene);
  createLightBrushes(scene);
}

function createWetAsphaltTile(scene: Phaser.Scene): void {
  if (scene.textures.exists('alley-asphalt')) return;
  const c = scene.textures.createCanvas('alley-asphalt', 96, 96);
  if (!c) return;
  const ctx = c.getContext();

  ctx.fillStyle = '#181e26';
  ctx.fillRect(0, 0, 96, 96);

  // Subtle asphalt grain & damp stone variation (no gridlines)
  const specks = [
    [6, 10], [18, 28], [41, 14], [63, 22], [82, 8],
    [12, 54], [33, 48], [56, 62], [77, 45], [88, 74],
    [22, 81], [46, 86], [68, 79], [9, 36], [71, 12],
  ];
  specks.forEach(([x, y], i) => {
    ctx.fillStyle = i % 2 === 0 ? '#1f2732' : '#12171e';
    ctx.fillRect(x, y, 3, 2);
  });

  // Faint weathered crack
  ctx.strokeStyle = '#11161d';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(14, 18);
  ctx.lineTo(28, 26);
  ctx.lineTo(34, 40);
  ctx.stroke();

  c.refresh();
}

function createDrainChannelTile(scene: Phaser.Scene): void {
  if (scene.textures.exists('alley-drain')) return;
  const c = scene.textures.createCanvas('alley-drain', 48, 22);
  if (!c) return;
  const ctx = c.getContext();

  ctx.fillStyle = '#10151c';
  ctx.fillRect(0, 0, 48, 22);
  ctx.fillStyle = '#252f3d';
  ctx.fillRect(0, 0, 48, 3);
  ctx.fillRect(0, 19, 48, 3);

  // Iron grate slots
  ctx.fillStyle = '#080b10';
  for (let x = 4; x < 44; x += 6) {
    ctx.fillRect(x, 5, 3, 12);
  }
  c.refresh();
}

function createPuddleTextures(scene: Phaser.Scene): void {
  if (scene.textures.exists('alley-puddle')) return;
  const c = scene.textures.createCanvas('alley-puddle', 110, 56);
  if (!c) return;
  const ctx = c.getContext();

  ctx.fillStyle = 'rgba(26, 44, 62, 0.58)';
  ctx.beginPath();
  ctx.ellipse(55, 28, 48, 20, -0.08, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(104, 138, 168, 0.25)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(55, 28, 47, 19, -0.08, 0, Math.PI * 2);
  ctx.stroke();

  // Subtle wet specular sheen
  ctx.fillStyle = 'rgba(180, 198, 218, 0.12)';
  ctx.beginPath();
  ctx.ellipse(44, 24, 18, 6, -0.1, 0, Math.PI * 2);
  ctx.fill();

  c.refresh();
}

function createGarbageBinAndDebris(scene: Phaser.Scene): void {
  if (!scene.textures.exists('alley-bin')) {
    const g = scene.add.graphics();
    // Shadow
    g.fillStyle(0x05070a, 0.55);
    g.fillEllipse(24, 46, 38, 12);
    // Dented metal dumpster/bin
    g.fillStyle(0x28323c, 1);
    g.fillRoundedRect(6, 12, 36, 32, 3);
    g.fillStyle(0x1b222a, 1);
    g.fillRect(4, 8, 40, 7);
    g.lineStyle(1.5, 0x455364, 0.9);
    g.strokeRoundedRect(6, 12, 36, 32, 3);
    // Rib lines
    g.lineBetween(14, 17, 14, 40);
    g.lineBetween(24, 17, 24, 40);
    g.lineBetween(34, 17, 34, 40);
    // Overflowing trash bag beside bin
    g.fillStyle(0x161a20, 1);
    g.fillCircle(42, 41, 7);
    g.generateTexture('alley-bin', 52, 54);
    g.destroy();
  }

  if (!scene.textures.exists('alley-debris')) {
    const d = scene.add.graphics();
    d.fillStyle(0x2d3540, 0.85);
    d.fillRect(4, 10, 14, 8);
    d.fillStyle(0x4a4338, 0.85);
    d.fillRect(22, 6, 10, 12);
    d.fillStyle(0x1e242c, 0.9);
    d.fillCircle(14, 22, 5);
    d.generateTexture('alley-debris', 38, 30);
    d.destroy();
  }
}

function createAbandonedVehicle(scene: Phaser.Scene): void {
  if (scene.textures.exists('alley-sedan')) return;
  const c = scene.textures.createCanvas('alley-sedan', 164, 82);
  if (!c) return;
  const ctx = c.getContext();

  // Ground shadow
  ctx.fillStyle = 'rgba(4, 6, 10, 0.7)';
  ctx.fillRect(6, 16, 152, 60);

  // Tires
  ctx.fillStyle = '#0c0e12';
  ctx.fillRect(22, 8, 24, 8);
  ctx.fillRect(114, 8, 24, 8);
  ctx.fillRect(22, 66, 24, 8);
  ctx.fillRect(114, 66, 24, 8);

  // Body (weathered Mumbai dark blue-grey taxi/sedan silhouette)
  ctx.fillStyle = '#242d38';
  ctx.fillRect(10, 14, 142, 54);
  ctx.strokeStyle = '#3d4b5c';
  ctx.lineWidth = 2;
  ctx.strokeRect(10, 14, 142, 54);

  // Hood & trunk lines
  ctx.fillStyle = '#1b222b';
  ctx.fillRect(112, 18, 34, 46);
  ctx.fillRect(14, 18, 24, 46);

  // Cabin roof & dark rain-streaked glass
  ctx.fillStyle = '#11161d';
  ctx.fillRect(42, 18, 68, 46);
  ctx.fillStyle = '#2d3846';
  ctx.fillRect(52, 22, 46, 38);

  // Cracked taillight & faded hazard stripe
  ctx.fillStyle = '#7e3030';
  ctx.fillRect(8, 18, 4, 10);
  ctx.fillRect(8, 54, 4, 10);
  ctx.fillStyle = 'rgba(212, 162, 89, 0.32)';
  ctx.fillRect(12, 39, 138, 3);

  c.refresh();
}

function createStreetlightAndSign(scene: Phaser.Scene): void {
  if (!scene.textures.exists('alley-lamp-post')) {
    const g = scene.add.graphics();
    // Base & iron pole
    g.fillStyle(0x161b22, 1);
    g.fillRect(10, 84, 12, 10);
    g.fillStyle(0x28313d, 1);
    g.fillRect(14, 12, 4, 74);
    // Angled lamp arm & hood
    g.fillRect(14, 10, 22, 4);
    g.fillStyle(0x1b2129, 1);
    g.fillRoundedRect(26, 12, 16, 7, 2);
    // Warm bulb glass
    g.fillStyle(0xf0be6f, 0.95);
    g.fillRect(29, 18, 10, 4);
    g.generateTexture('alley-lamp-post', 48, 96);
    g.destroy();
  }

  if (!scene.textures.exists('alley-sign-board')) {
    const s = scene.add.graphics();
    s.fillStyle(0x1a222c, 1);
    s.fillRect(0, 0, 56, 22);
    s.lineStyle(1.5, 0x4b5c70, 0.85);
    s.strokeRect(1, 1, 54, 20);
    s.fillStyle(0x8ea0b5, 0.75);
    s.fillRect(6, 6, 44, 3);
    s.fillStyle(0x637387, 0.75);
    s.fillRect(6, 13, 30, 3);
    s.generateTexture('alley-sign-board', 56, 22);
    s.destroy();
  }
}

function createPhysicalClueTextures(scene: Phaser.Scene): void {
  // 1. Damp Microcassette Tape
  if (!scene.textures.exists('clue-cassette')) {
    const g = scene.add.graphics();
    g.fillStyle(0x05070a, 0.55);
    g.fillEllipse(14, 18, 22, 8);
    g.fillStyle(0x1e242e, 1);
    g.fillRoundedRect(3, 5, 22, 14, 2);
    g.lineStyle(1, 0x627388, 0.9);
    g.strokeRoundedRect(3, 5, 22, 14, 2);
    g.fillStyle(0xd4a259, 0.9);
    g.fillRect(6, 8, 16, 4);
    g.fillStyle(0x0b0e12, 1);
    g.fillCircle(9, 14, 2);
    g.fillCircle(19, 14, 2);
    g.generateTexture('clue-cassette', 28, 24);
    g.destroy();
  }

  // 2. Torn Signal Slip
  if (!scene.textures.exists('clue-paper-slip')) {
    const g = scene.add.graphics();
    g.fillStyle(0x05070a, 0.5);
    g.fillEllipse(14, 18, 20, 7);
    g.fillStyle(0xcfc6b4, 0.95);
    g.fillRect(5, 5, 17, 13);
    g.fillStyle(0x524b41, 0.8);
    g.fillRect(7, 8, 11, 2);
    g.fillRect(7, 12, 8, 2);
    g.generateTexture('clue-paper-slip', 26, 24);
    g.destroy();
  }

  // 3. Brass Transit Tag
  if (!scene.textures.exists('clue-transit-tag')) {
    const g = scene.add.graphics();
    g.fillStyle(0x05070a, 0.55);
    g.fillEllipse(13, 18, 18, 7);
    g.fillStyle(0xc9964c, 1);
    g.fillRoundedRect(5, 6, 16, 11, 2);
    g.lineStyle(1, 0xf0ca86, 0.9);
    g.strokeRoundedRect(5, 6, 16, 11, 2);
    g.fillStyle(0x1b1610, 1);
    g.fillCircle(8, 11, 1.5);
    g.generateTexture('clue-transit-tag', 26, 24);
    g.destroy();
  }

  // 4. Physical Leather Field Notebook (rests on desk)
  if (!scene.textures.exists('clue-notebook')) {
    const g = scene.add.graphics();
    g.fillStyle(0x05070a, 0.55);
    g.fillRect(5, 6, 24, 18);
    // Open leather cover
    g.fillStyle(0x4b2f21, 1);
    g.fillRoundedRect(3, 3, 24, 18, 2);
    // Cream pages
    g.fillStyle(0xdfd5c3, 1);
    g.fillRect(5, 5, 9, 14);
    g.fillRect(16, 5, 9, 14);
    // Ink scribble lines
    g.fillStyle(0x2a3340, 0.85);
    g.fillRect(6, 7, 7, 1.5);
    g.fillRect(6, 10, 6, 1.5);
    g.fillRect(17, 7, 7, 1.5);
    g.fillStyle(0x9e3b3b, 0.9);
    g.fillRect(17, 11, 5, 2);
    g.generateTexture('clue-notebook', 30, 24);
    g.destroy();
  }

  // Bright luminous '+' marker above interactive clues and terminals
  if (!scene.textures.exists('clue-glint')) {
    const c = scene.textures.createCanvas('clue-glint', 36, 36);
    if (c) {
      const ctx = c.getContext();
      const glow = ctx.createRadialGradient(18, 18, 2, 18, 18, 17);
      glow.addColorStop(0, 'rgba(255, 240, 150, 0.82)');
      glow.addColorStop(0.45, 'rgba(255, 212, 82, 0.42)');
      glow.addColorStop(1, 'rgba(255, 196, 54, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 36, 36);

      // Subtle dark contrast backing so the '+' pops on both dark and lit surfaces
      ctx.fillStyle = 'rgba(8, 12, 18, 0.72)';
      ctx.fillRect(14, 4, 8, 28);
      ctx.fillRect(4, 14, 28, 8);

      // Vivid bright amber-gold '+' arms
      ctx.fillStyle = '#ffe05c';
      ctx.fillRect(15, 5, 6, 26);
      ctx.fillRect(5, 15, 26, 6);

      // Luminous cream-white inner highlight for high contrast
      ctx.fillStyle = '#fffbe0';
      ctx.fillRect(16.5, 7, 3, 22);
      ctx.fillRect(7, 16.5, 22, 3);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(16, 16, 4, 4);
      c.refresh();
    }
  }

  // Distinct padlock marker above locked future-step objects
  if (!scene.textures.exists('clue-lock')) {
    const c = scene.textures.createCanvas('clue-lock', 36, 36);
    if (c) {
      const ctx = c.getContext();
      const glow = ctx.createRadialGradient(18, 19, 2, 18, 19, 17);
      glow.addColorStop(0, 'rgba(235, 96, 96, 0.56)');
      glow.addColorStop(0.55, 'rgba(195, 58, 58, 0.24)');
      glow.addColorStop(1, 'rgba(160, 36, 36, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 36, 36);

      // Dark outline backing for crisp legibility
      ctx.strokeStyle = 'rgba(8, 12, 18, 0.88)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(18, 15, 6, Math.PI, 0);
      ctx.lineTo(24, 17);
      ctx.moveTo(12, 15);
      ctx.lineTo(12, 17);
      ctx.stroke();

      ctx.fillStyle = 'rgba(8, 12, 18, 0.88)';
      ctx.fillRect(9, 15, 18, 15);

      // Shackle
      ctx.strokeStyle = '#ffd2d2';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(18, 15, 6, Math.PI, 0);
      ctx.lineTo(24, 17);
      ctx.moveTo(12, 15);
      ctx.lineTo(12, 17);
      ctx.stroke();

      // Lock body
      ctx.fillStyle = '#e55c5c';
      ctx.fillRect(10, 16, 16, 13);
      ctx.fillStyle = '#ff9c9c';
      ctx.fillRect(10, 16, 16, 2);

      // Keyhole
      ctx.fillStyle = '#16090b';
      ctx.beginPath();
      ctx.arc(18, 21.5, 2.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(17, 22, 2, 4.2);

      c.refresh();
    }
  }
}

function createLightBrushes(scene: Phaser.Scene): void {
  if (!scene.textures.exists('light-radial')) {
    const c = scene.textures.createCanvas('light-radial', 256, 256);
    if (c) {
      const ctx = c.getContext();
      const grad = ctx.createRadialGradient(128, 128, 6, 128, 128, 126);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.45, 'rgba(255,255,255,0.65)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);
      c.refresh();
    }
  }

  // Directional flashlight cone pointing RIGHT (+X) from left-center (24, 128)
  if (!scene.textures.exists('light-cone')) {
    const c = scene.textures.createCanvas('light-cone', 280, 220);
    if (c) {
      const ctx = c.getContext();
      const grad = ctx.createRadialGradient(20, 110, 8, 160, 110, 240);
      grad.addColorStop(0, 'rgba(255,255,255,0.95)');
      grad.addColorStop(0.55, 'rgba(255,255,255,0.45)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(16, 110);
      ctx.lineTo(276, 18);
      ctx.lineTo(276, 202);
      ctx.closePath();
      ctx.fill();
      c.refresh();
    }
  }
}
