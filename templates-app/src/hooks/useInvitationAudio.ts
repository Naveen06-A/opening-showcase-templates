import { useCallback, useEffect, useRef, useState } from 'react';

interface UseInvitationAudioOptions {
  musicUrl: string;
  musicEnabled: boolean;
}

export interface InvitationAudioController {
  isPlaying: boolean;
  isAvailable: boolean;
  toggle: () => Promise<boolean>;
  play: () => Promise<boolean>;
  pause: () => void;
}

/**
 * Manages optional ambient wedding music cleanly while honoring browser autoplay
 * policies. Never reports `isPlaying: true` unless audio playback actually succeeded
 * and a valid audio source is configured.
 */
export function useInvitationAudio({
  musicUrl,
  musicEnabled,
}: UseInvitationAudioOptions): InvitationAudioController {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const normalizedUrl = musicUrl.trim();
  const isAvailable = Boolean(musicEnabled && normalizedUrl);

  useEffect(() => {
    if (!isAvailable) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
        audioRef.current = null;
      }
      setIsPlaying(false);
      return;
    }

    const audio = new Audio(normalizedUrl);
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = 0.42;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleError = () => setIsPlaying(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('error', handleError);

    audioRef.current = audio;

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('error', handleError);
      audio.pause();
      audio.src = '';
      if (audioRef.current === audio) {
        audioRef.current = null;
      }
      setIsPlaying(false);
    };
  }, [isAvailable, normalizedUrl]);

  const play = useCallback(async (): Promise<boolean> => {
    if (!isAvailable || !audioRef.current) {
      setIsPlaying(false);
      return false;
    }
    try {
      await audioRef.current.play();
      setIsPlaying(true);
      return true;
    } catch {
      setIsPlaying(false);
      return false;
    }
  }, [isAvailable]);

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
  }, []);

  const toggle = useCallback(async (): Promise<boolean> => {
    if (!isAvailable || !audioRef.current) {
      setIsPlaying(false);
      return false;
    }
    if (!audioRef.current.paused) {
      audioRef.current.pause();
      setIsPlaying(false);
      return false;
    }
    return play();
  }, [isAvailable, play]);

  return {
    isPlaying: isAvailable && isPlaying,
    isAvailable,
    toggle,
    play,
    pause,
  };
}
