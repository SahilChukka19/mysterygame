import { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import { createPhaserConfig } from './config';
import { MissionScene } from './scenes/MissionScene';
import type { MissionDefinition, PuzzleId } from '../types/game';

interface PhaserGameProps {
  mission: MissionDefinition;
  playerName: string;
  collectedObjectIds: string[];
  solvedPuzzles: PuzzleId[];
  completedChallenges: Array<'ch3-timed' | 'ch4-security'>;
}

export function PhaserGame({
  mission,
  playerName,
  collectedObjectIds,
  solvedPuzzles,
  completedChallenges,
}: PhaserGameProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const gameRef = useRef<Phaser.Game | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Pass empty scene list so Phaser never auto-starts MissionScene without mission data
    const config = createPhaserConfig(container, []);
    const game = new Phaser.Game(config);
    gameRef.current = game;

    game.events.once(Phaser.Core.Events.READY, () => {
      game.scene.add('MissionScene', MissionScene, true, {
        mission,
        playerName,
        collectedObjectIds,
        solvedPuzzles,
        completedChallenges,
      });
    });

    return () => {
      game.destroy(true);
      gameRef.current = null;
    };
    // Re-initialize cleanly when switching active mission
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mission.id]);

  return (
    <div
      ref={containerRef}
      className="h-full w-full overflow-hidden bg-[#070a0f]"
      aria-label={`Playable scene for ${mission.title}`}
    />
  );
}
