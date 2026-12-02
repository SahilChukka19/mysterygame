import { AnimatePresence, motion } from 'framer-motion';
import { useGameStore } from './store/useGameStore';
import { FinalDecryptionPuzzle } from './ui/puzzles/FinalDecryptionPuzzle';
import { FinalRevealScreen } from './ui/screens/FinalRevealScreen';
import { LandingScreen } from './ui/screens/LandingScreen';
import { NameEntryScreen } from './ui/screens/NameEntryScreen';
import { PlaySceneScreen } from './ui/screens/PlaySceneScreen';
import { WorldMapScreen } from './ui/screens/WorldMapScreen';

export function App() {
  const screen = useGameStore((s) => s.screen);
  const revealUnlocked = useGameStore((s) => s.revealUnlocked);

  return (
    <AnimatePresence mode="wait">
      {screen === 'landing' && (
        <motion.div
          key="landing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="h-screen w-screen"
        >
          <LandingScreen />
        </motion.div>
      )}

      {screen === 'name-entry' && (
        <motion.div
          key="name-entry"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="h-screen w-screen"
        >
          <NameEntryScreen />
        </motion.div>
      )}

      {screen === 'map' && (
        <motion.div
          key="map"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="h-screen w-screen"
        >
          <WorldMapScreen />
        </motion.div>
      )}

      {screen === 'scene' && (
        <motion.div
          key="scene"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="h-screen w-screen"
        >
          <PlaySceneScreen />
        </motion.div>
      )}

      {screen === 'final-chapter' && (
        <motion.div
          key="final-chapter"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="h-screen w-screen"
        >
          <FinalDecryptionPuzzle />
        </motion.div>
      )}

      {screen === 'final-reveal' && revealUnlocked && (
        <motion.div
          key="final-reveal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="h-screen w-screen"
        >
          <FinalRevealScreen />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;
