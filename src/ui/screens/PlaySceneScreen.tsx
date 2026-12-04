import { useEffect } from 'react';
import { soundManager } from '../../audio/soundManager';
import { gameEvents } from '../../bridge/gameEvents';
import { MISSION_MAP, personalizeText } from '../../data/missions';
import { PhaserGame } from '../../game/PhaserGame';
import { useGameStore } from '../../store/useGameStore';
import { DialogueBox } from '../components/DialogueBox';
import { EvidenceDrawer } from '../components/EvidenceDrawer';
import { HudOverlay } from '../components/HudOverlay';
import { PauseModal } from '../components/PauseModal';
import { ChronologyPuzzle } from '../puzzles/ChronologyPuzzle';
import { CipherPuzzle } from '../puzzles/CipherPuzzle';
import { EvidenceMatchPuzzle } from '../puzzles/EvidenceMatchPuzzle';
import { FrequencyPuzzle } from '../puzzles/FrequencyPuzzle';
import { MemoryPuzzle } from '../puzzles/MemoryPuzzle';
import { PrologueTransmissionModal } from '../puzzles/PrologueTransmissionModal';

export function PlaySceneScreen() {
  const activeMissionId = useGameStore((s) => s.activeMissionId);
  const playerName = useGameStore((s) => s.playerName) || 'Investigator';
  const collectedObjectIds = useGameStore((s) => s.collectedObjectIds);
  const solvedPuzzles = useGameStore((s) => s.solvedPuzzles);
  const completedChallenges = useGameStore((s) => s.completedChallenges);

  const activeDialogue = useGameStore((s) => s.activeDialogue);
  const activePuzzle = useGameStore((s) => s.activePuzzle);
  const activeDrawer = useGameStore((s) => s.activeDrawer);
  const isPaused = useGameStore((s) => s.isPaused);

  const setInteractPrompt = useGameStore((s) => s.setInteractPrompt);
  const setPlayerCoords = useGameStore((s) => s.setPlayerCoords);
  const setChallengeHud = useGameStore((s) => s.setChallengeHud);
  const showStatusBanner = useGameStore((s) => s.showStatusBanner);
  const openDialogue = useGameStore((s) => s.openDialogue);
  const openPuzzle = useGameStore((s) => s.openPuzzle);
  const recordObjectCollected = useGameStore((s) => s.recordObjectCollected);
  const markChallengeComplete = useGameStore((s) => s.markChallengeComplete);
  const toggleDrawer = useGameStore((s) => s.toggleDrawer);
  const closeDrawer = useGameStore((s) => s.closeDrawer);
  const togglePaused = useGameStore((s) => s.togglePaused);
  const returnToMap = useGameStore((s) => s.returnToMap);

  const mission = MISSION_MAP[activeMissionId];

  // Subscribe to Phaser -> React bridge events
  useEffect(() => {
    const unsubs = [
      gameEvents.on('phaser:interact-prompt', (payload) => {
        setInteractPrompt(payload);
      }),
      gameEvents.on('phaser:player-moved', ({ x, y }) => {
        setPlayerCoords(x, y);
      }),
      gameEvents.on('phaser:play-sfx', ({ key }) => {
        soundManager.play(key);
      }),
      gameEvents.on('phaser:open-puzzle', ({ puzzleId }) => {
        openPuzzle(puzzleId);
      }),
      gameEvents.on('phaser:challenge-hud', (hud) => {
        setChallengeHud(hud.active ? hud : null);
      }),
      gameEvents.on('phaser:watcher-glimpse', ({ message }) => {
        showStatusBanner(message);
      }),
      gameEvents.on('phaser:challenge-complete', ({ challengeType }) => {
        markChallengeComplete(challengeType);
        if (challengeType === 'ch3-timed') {
          openDialogue({
            title: 'Roadside Array Synchronized',
            lines: [
              {
                speaker: 'THE OPERATOR',
                text: personalizeText(
                  'Beacons locked, {{NAME}}. Inspect the buried repeater at the northeast edge of the road.',
                  playerName,
                ),
              },
            ],
            currentIndex: 0,
          });
        } else if (challengeType === 'ch4-security') {
          openDialogue({
            title: 'Missing File Recovered',
            lines: [
              {
                speaker: 'CASE FILE',
                text: personalizeText(
                  'Vault unsealed. Inside sits a single folder labeled "SUBJECT: {{NAME}}". Every clue from Panvel to Mumbai was crafted specifically for you.',
                  playerName,
                ),
              },
              {
                speaker: 'THE OPERATOR',
                text: 'Signal Zero is now open on your World Map [M]. Decrypt the final transmission.',
              },
            ],
            currentIndex: 0,
          });
        }
      }),
      gameEvents.on('phaser:dialogue', (payload) => {
        if (payload.collectObjectId) {
          recordObjectCollected(payload.collectObjectId);
        }
        openDialogue({
          title: payload.title,
          lines: payload.lines,
          currentIndex: 0,
          onCompleteEvent: payload.openPuzzle
            ? { openPuzzle: payload.openPuzzle }
            : undefined,
        });
      }),
    ];

    return () => unsubs.forEach((u) => u());
  }, [
    markChallengeComplete,
    openDialogue,
    openPuzzle,
    playerName,
    recordObjectCollected,
    setChallengeHud,
    setInteractPrompt,
    setPlayerCoords,
    showStatusBanner,
  ]);

  // Keep Phaser synced with React progress & pause state
  useEffect(() => {
    const paused = Boolean(
      activeDialogue || activePuzzle || activeDrawer || isPaused,
    );
    gameEvents.emit('scene:pause', { paused });
  }, [activeDialogue, activePuzzle, activeDrawer, isPaused]);

  useEffect(() => {
    gameEvents.emit('scene:sync-progress', {
      collectedIds: collectedObjectIds,
      solvedPuzzles,
      completedChallenges,
    });
  }, [collectedObjectIds, solvedPuzzles, completedChallenges]);

  // Global keyboard shortcuts: V (evidence), G / I (gear/inventory), M (world map), ESC (pause)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeDialogue || activePuzzle) {
        if (e.code === 'Escape' && isPaused) {
          togglePaused();
        }
        return;
      }

      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }

      if (e.code === 'Escape') {
        e.preventDefault();
        soundManager.play('ui_click');
        if (activeDrawer) {
          closeDrawer();
        } else {
          togglePaused();
        }
      } else if (e.code === 'KeyV' && !isPaused) {
        e.preventDefault();
        soundManager.play('ui_click');
        toggleDrawer('evidence');
      } else if ((e.code === 'KeyG' || e.code === 'KeyI') && !isPaused) {
        e.preventDefault();
        soundManager.play('ui_click');
        toggleDrawer('inventory');
      } else if (e.code === 'KeyM' && !isPaused) {
        e.preventDefault();
        soundManager.play('ui_click');
        returnToMap();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeDialogue,
    activeDrawer,
    activePuzzle,
    closeDrawer,
    isPaused,
    returnToMap,
    toggleDrawer,
    togglePaused,
  ]);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#080b10]">
      <PhaserGame
        mission={mission}
        playerName={playerName}
        collectedObjectIds={collectedObjectIds}
        solvedPuzzles={solvedPuzzles}
        completedChallenges={completedChallenges}
      />

      <HudOverlay mission={mission} />
      <EvidenceDrawer />
      <DialogueBox />

      {activePuzzle === 'prologue-transmission' && <PrologueTransmissionModal />}
      {activePuzzle === 'ch1-cipher' && <CipherPuzzle />}
      {activePuzzle === 'ch2-memory' && <MemoryPuzzle />}
      {activePuzzle === 'ch2-matching' && <EvidenceMatchPuzzle />}
      {activePuzzle === 'ch3-frequency' && <FrequencyPuzzle />}
      {activePuzzle === 'ch4-chronology' && <ChronologyPuzzle />}

      {isPaused && <PauseModal />}
    </div>
  );
}
