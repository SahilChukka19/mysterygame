/**
 * Prerecorded Howler.js audio track configuration under `public/audio/`.
 *
 * Set a track's path when the prerecorded `.mp3` / `.ogg` file is placed in
 * `public/audio/`. Leaving a path as `null` skips network loading cleanly so
 * the reveal and gameplay work without 404 console errors when files are absent.
 */
export interface AudioFileConfig {
  prologueTransmissionVoice: string | null;
  finalVoiceRecording: string | null;
  radioStaticLoop: string | null;
  suspenseMusic: string | null;
  celebrationMusic: string | null;
  interactionSfx: string | null;
}

export const PRERECORDED_AUDIO_TRACKS: AudioFileConfig = {
  prologueTransmissionVoice: '/audio/prologue_transmission.ogg',
  // Example: '/audio/final_transmission_voice.mp3'
  finalVoiceRecording: null,
  // Example: '/audio/radio_static.mp3'
  radioStaticLoop: null,
  // Example: '/audio/suspense_bgm.mp3'
  suspenseMusic: null,
  // Example: '/audio/celebration_bgm.mp3'
  celebrationMusic: null,
  // Example: '/audio/ui_click.mp3'
  interactionSfx: null,
};
