import { useCallback, useEffect, useRef, useState } from 'react';
import type { OpeningPhase } from '../types/invitation';

interface UseZeroLagOpeningOptions {
  finalFrameUrl: string;
  replayKey: number;
  skipOpening: boolean;
  onPhaseChange?: (phase: OpeningPhase) => void;
  crossfadeLeadSeconds?: number;
  crossfadeDurationMs?: number;
}

/**
 * High-precision 60fps zero-lag video-to-card handoff controller for birthday templates.
 * Pre-decodes the exact final frame into GPU texture memory and monitors video playback
 * via requestAnimationFrame (avoiding coarse 250ms timeupdate stutter) so the pure-opacity
 * crossfade happens seamlessly on the exact target frame.
 */
export function useZeroLagOpening({
  finalFrameUrl,
  replayKey,
  skipOpening,
  onPhaseChange,
  crossfadeLeadSeconds = 0.14,
  crossfadeDurationMs = 420,
}: UseZeroLagOpeningOptions) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [phase, setPhase] = useState<OpeningPhase>(
    skipOpening ? 'invitation' : 'opening',
  );
  const [hasStarted, setHasStarted] = useState(skipOpening);
  const [isPlaying, setIsPlaying] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const handoffTriggeredRef = useRef(false);
  const handoffTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  // Pre-decode final frame image immediately so GPU texture is hot before video ends
  useEffect(() => {
    const img = new Image();
    img.decoding = 'async';
    img.src = finalFrameUrl;
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {
        // Fallback silently if browser rejects eager decode
      });
    }
  }, [finalFrameUrl]);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setPrefersReducedMotion(mq.matches);
      if (mq.matches) {
        handoffTriggeredRef.current = true;
        setPhase('invitation');
        setHasStarted(true);
        setIsPlaying(false);
      }
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    onPhaseChange?.(phase);
  }, [phase, onPhaseChange]);

  const cancelMonitors = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (handoffTimerRef.current !== null) {
      window.clearTimeout(handoffTimerRef.current);
      handoffTimerRef.current = null;
    }
  }, []);

  const beginSeamlessReveal = useCallback(() => {
    if (handoffTriggeredRef.current) return;
    handoffTriggeredRef.current = true;
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setPhase('transitioning');
    handoffTimerRef.current = window.setTimeout(() => {
      setPhase('invitation');
      setIsPlaying(false);
    }, crossfadeDurationMs);
  }, [crossfadeDurationMs]);

  useEffect(() => {
    if (skipOpening || prefersReducedMotion) {
      cancelMonitors();
      handoffTriggeredRef.current = true;
      setPhase('invitation');
      setHasStarted(true);
      setIsPlaying(false);
    }
  }, [skipOpening, prefersReducedMotion, cancelMonitors]);

  useEffect(() => {
    if (skipOpening || prefersReducedMotion) return;
    cancelMonitors();
    handoffTriggeredRef.current = false;
    setPhase('opening');
    setHasStarted(false);
    setIsPlaying(false);
    const video = videoRef.current;
    if (video) {
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        // Ignore seek before metadata ready
      }
    }
    return cancelMonitors;
  }, [replayKey, skipOpening, prefersReducedMotion, cancelMonitors]);

  // 60fps requestAnimationFrame playback monitor for zero-lag frame-accurate crossfade
  useEffect(() => {
    if (!isPlaying || phase !== 'opening' || handoffTriggeredRef.current) return;

    const tick = () => {
      const video = videoRef.current;
      if (!video || handoffTriggeredRef.current) return;
      const duration = video.duration;
      if (Number.isFinite(duration) && duration > 0.5) {
        const remaining = duration - video.currentTime;
        if (remaining <= crossfadeLeadSeconds || video.ended) {
          beginSeamlessReveal();
          return;
        }
      }
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isPlaying, phase, crossfadeLeadSeconds, beginSeamlessReveal]);

  const handleStartOpening = useCallback(() => {
    if (hasStarted || phase !== 'opening') return;
    setHasStarted(true);
    const video = videoRef.current;
    if (!video) {
      beginSeamlessReveal();
      return;
    }
    video.muted = false;
    video
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        video.muted = true;
        video
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => beginSeamlessReveal());
      });
  }, [hasStarted, phase, beginSeamlessReveal]);

  return {
    videoRef,
    phase,
    hasStarted,
    isPlaying,
    prefersReducedMotion,
    showCoverTypography: phase === 'transitioning' || phase === 'invitation',
    showChapters: phase === 'invitation',
    handleStartOpening,
    beginSeamlessReveal,
  };
}
