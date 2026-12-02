import type { MissionDefinition, MissionId } from '../types/game';

export const MISSIONS: MissionDefinition[] = [
  {
    id: 'prologue',
    chapterLabel: 'PROLOGUE',
    title: 'The First Transmission',
    mapLabel: 'Panvel — Residence 4B',
    regionTag: 'Panvel Sector',
    mapPosition: { x: 565, y: 372 },
    coordinatesLabel: '18.9894° N · 73.1175° E',
    operatorBrief:
      'Your home terminal in Panvel intercepted an unlogged packet at 23:40. Inspect the desk console to review the recording and photograph.',
    objectiveSummary: 'Examine the encrypted transmission on your apartment desk.',
    sceneSize: { width: 1024, height: 640 },
    theme: {
      floorColor: 0x161c24,
      wallColor: 0x0b0f14,
      accentColor: 0xd4a259,
      rainIntensity: 'none',
      fogAlpha: 0.08,
      ambientLabel: 'PANVEL RESIDENCE 4B · 23:40 HRS',
    },
  },
  {
    id: 'ch1',
    chapterLabel: 'CHAPTER 01',
    title: 'The Origin',
    mapLabel: 'Mumbai — Ballard Alley',
    regionTag: 'Mumbai Coast',
    mapPosition: { x: 172, y: 428 },
    coordinatesLabel: '18.9388° N · 72.8354° E',
    operatorBrief:
      'Origin ping traced to a rain-swept backstreet near the old docks. Recover three dropped items, inspect the notebook, and crack the cipher.',
    objectiveSummary:
      'Find 3 hidden objects, inspect the field notebook, and decode the Caesar cipher.',
    sceneSize: { width: 1024, height: 640 },
    theme: {
      floorColor: 0x141a22,
      wallColor: 0x090d12,
      accentColor: 0xd4a259,
      rainIntensity: 'heavy',
      fogAlpha: 0.2,
      ambientLabel: 'MUMBAI SECTOR · RAINFALL ADVISORY',
    },
  },
  {
    id: 'ch2',
    chapterLabel: 'CHAPTER 02',
    title: 'The Panvel Anomaly',
    mapLabel: 'Panvel Junction — Platform 3',
    regionTag: 'Rail Corridor',
    mapPosition: { x: 585, y: 318 },
    coordinatesLabel: '18.9912° N · 73.1204° E',
    operatorBrief:
      'A late-night commuter station holds two witness leads and a locked relay locker. Reconstruct what happened before your transmission even arrived.',
    objectiveSummary:
      'Collect station evidence, solve the 5-symbol memory lock, and match witness logs.',
    sceneSize: { width: 1024, height: 640 },
    theme: {
      floorColor: 0x181f27,
      wallColor: 0x0c1016,
      accentColor: 0x7ea8be,
      rainIntensity: 'light',
      fogAlpha: 0.16,
      ambientLabel: 'PANVEL STATION · PLATFORM 03',
    },
  },
  {
    id: 'ch3',
    chapterLabel: 'CHAPTER 03',
    title: 'Dead Signal',
    mapLabel: 'Outskirts — Highway KM 14',
    regionTag: 'Panvel Outskirts',
    mapPosition: { x: 698, y: 308 },
    coordinatesLabel: '18.9721° N · 73.2140° E',
    operatorBrief:
      'Radio interference spikes past the outskirts toll road. Tune the corrupted carrier wave, run the timed beacon loop, and locate the buried repeater.',
    objectiveSummary:
      'Match 3 frequencies, complete the timed beacon recovery, and inspect the hidden repeater.',
    sceneSize: { width: 1024, height: 640 },
    theme: {
      floorColor: 0x13191e,
      wallColor: 0x090d10,
      accentColor: 0x5aa397,
      rainIntensity: 'heavy',
      fogAlpha: 0.24,
      ambientLabel: 'OUTSKIRTS ROAD · SIGNAL INTERFERENCE',
    },
  },
  {
    id: 'ch4',
    chapterLabel: 'CHAPTER 04',
    title: 'The Missing File',
    mapLabel: 'East Valley — Abandoned Facility',
    regionTag: 'Eastern Foothills',
    concealedOnMap: false,
    mapPosition: { x: 805, y: 266 },
    coordinatesLabel: '18.9107° N · 73.3282° E',
    operatorBrief:
      'A decommissioned research outpost tucked deep in the valley trees. Order the timeline, bypass the 3-node security grid, and claim the missing file.',
    objectiveSummary:
      'Collect facility evidence, solve the chronological logic puzzle, and disable 3 security nodes.',
    sceneSize: { width: 1024, height: 640 },
    theme: {
      floorColor: 0x131b18,
      wallColor: 0x090d0b,
      accentColor: 0xc97f4c,
      rainIntensity: 'light',
      fogAlpha: 0.26,
      ambientLabel: 'VALLEY FOREST & RESEARCH WING',
    },
  },
  {
    id: 'ch5',
    chapterLabel: 'CHAPTER 05',
    title: 'The Final Transmission',
    mapLabel: '[SIGNAL ZERO // CLASSIFIED]',
    regionTag: 'Concealed Coordinates',
    concealedOnMap: true,
    mapPosition: { x: 874, y: 208 },
    coordinatesLabel: '██.████° N · ██.████° E',
    operatorBrief:
      'Final encrypted beacon active. Combine evidence recovered across every sector to unlock the final transmission.',
    objectiveSummary: 'Enter the final decryption key to reveal the truth.',
    sceneSize: { width: 1024, height: 640 },
    theme: {
      floorColor: 0x15131c,
      wallColor: 0x09080d,
      accentColor: 0x9e3b3b,
      rainIntensity: 'none',
      fogAlpha: 0.2,
      ambientLabel: 'FINAL TRANSMISSION · SEALED',
    },
  },
];

export const MISSION_MAP: Record<MissionId, MissionDefinition> = MISSIONS.reduce(
  (acc, mission) => {
    acc[mission.id] = mission;
    return acc;
  },
  {} as Record<MissionId, MissionDefinition>,
);

export function personalizeText(text: string, playerName: string): string {
  const safeName = playerName.trim() || 'Investigator';
  return text.replace(/\{\{NAME\}\}/g, safeName);
}
