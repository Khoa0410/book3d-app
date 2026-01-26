import { useCallback, useEffect, useState } from 'react';
import { AudioPlayer, useAudioPlayer } from 'expo-audio';

// Sound map for local assets
const SOUND_MAP: Record<string, any> = {
  'page-flip.mp3': require('../../assets/sounds/page-flip.mp3'),
};

export function useSound(path: string, volume = 0.5) {
  const soundSource = SOUND_MAP[path];
  const player = useAudioPlayer(soundSource);

  useEffect(() => {
    // Set volume when player is ready
    if (player) {
      player.volume = volume;
    }
  }, [player, volume]);

  const play = useCallback(async () => {
    try {
      if (!soundSource) {
        console.warn(`Sound not found in map: ${path}`);
        return;
      }

      // Play or replay from start
      player.seekTo(0);
      player.play();
    } catch (error) {
      console.error('Audio play failed', error);
    }
  }, [path, soundSource, player]);

  return play;
}
