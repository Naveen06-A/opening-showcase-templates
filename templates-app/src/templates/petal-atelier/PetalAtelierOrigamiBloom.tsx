import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
  OpeningPhase,
  RsvpSubmission,
  SupportedLanguage,
} from '../../types/invitation';
import { PETAL_ATELIER_WATERCOLOR_ASSETS } from '../registry';
import { useInvitationAudio } from '../../hooks/useInvitationAudio';
import {
  AmbientPetalLayer,
  CornerBlossomCluster,
  GoldFiligreeDivider,
  OuterCornerBloomAccent,
  ScallopedInvitationFrame,
} from './PetalAtelierArtwork';
import { PetalAtelierChapters } from './PetalAtelierChapters';

interface PetalAtelierOrigamiBloomProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  /** Increment to replay the opening animation from the beginning */
  replayKey?: number;
  /** When true, skips directly to the bloomed invitation */
  skipOpening?: boolean;
  /** Opens the quick RSVP modal/sheet */
  onOpenRsvp: () => void;
  /** Saves inline RSVP submissions directly into shared state */
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  /** Kept for compatibility; template renders strictly in English */
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  /** Replays the 5-second origami opening animation */
  onReplayOpening?: () => void;
  /** Optional phase observer for host studio controls */
  onPhaseChange?: (phase: OpeningPhase) => void;
  /** Optional subtle utility trigger rendered at top-left without obstructing invitation */
  topLeftSlot?: React.ReactNode;
}

/**
 * Formats pure uppercase words like "SOFIA" to graceful Title Case ("Sofia")
 * so connected luxury calligraphy script renders smoothly while preserving
 * intentional mixed-case edits like "De Luca".
 */
function formatScriptDisplayName(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (trimmed === trimmed.toUpperCase() && /[A-Z]/.test(trimmed)) {
    return trimmed
      .toLowerCase()
      .replace(
        /(^|[\s'-])([a-z])/g,
        (_, sep: string, char: string) => `${sep}${char.toUpperCase()}`,
      );
  }
  return trimmed;
}

const EASE_BLOOM: [number, number, number, number] = [0.22, 1, 0.36, 1];
/** Target playback duration so the full opening animation always completes within 5 seconds */
const TARGET_OPENING_SECONDS = 4.6;
const MAX_OPENING_CAP_MS = 5000;
/** Shared pure text-only editorial trigger styling for Tap to Open, Scroll Down, and Scroll Up */
const PRIMARY_CTA_BUTTON_CLASS =
  'font-editorial inline-flex min-h-[44px] cursor-pointer items-center justify-center bg-transparent px-4 text-xs font-semibold tracking-[0.22em] whitespace-nowrap text-[#8C4F50] uppercase [text-shadow:0_1px_10px_rgba(252,248,242,0.98),0_0_2px_rgba(252,248,242,0.95)] transition-all duration-200 hover:text-[#6B5147] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A56B]';

export const PetalAtelierOrigamiBloom: React.FC<PetalAtelierOrigamiBloomProps> = ({
  template,
  content,
  replayKey = 0,
  skipOpening = false,
  onOpenRsvp,
  onSubmitRsvp,
  onReplayOpening,
  onPhaseChange,
  topLeftSlot,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const initialPhase: OpeningPhase =
    skipOpening || prefersReducedMotion ? 'invitation' : 'opening';

  const [phase, setPhase] = useState<OpeningPhase>(initialPhase);
  const [crossFadeWarming, setCrossFadeWarming] = useState(false);
  const [awaitingTapToOpen, setAwaitingTapToOpen] = useState(
    initialPhase === 'opening',
  );
  const [videoMuted, setVideoMuted] = useState(true);
  const [videoEnded, setVideoEnded] = useState(initialPhase !== 'opening');
  const [isAtTop, setIsAtTop] = useState(true);
  const [isAtBottom, setIsAtBottom] = useState(false);
  const [scrollCuePeeked, setScrollCuePeeked] = useState(false);
  const [finalFrameFailed, setFinalFrameFailed] = useState(false);
  const [crestFailed, setCrestFailed] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const transitionTimerRef = useRef<number | null>(null);
  const openingCapTimerRef = useRef<number | null>(null);
  const peekTimerRef = useRef<number | null>(null);
  const wantsMusicAfterVideoRef = useRef(false);

  // Subtle interactive 3D tilt for the central scalloped paper cover
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const smoothRotateX = useSpring(rawRotateX, { stiffness: 160, damping: 20, mass: 0.6 });
  const smoothRotateY = useSpring(rawRotateY, { stiffness: 160, damping: 20, mass: 0.6 });

  const audio = useInvitationAudio({
    musicUrl: content.musicUrl,
    musicEnabled: content.musicEnabled,
  });

  const updatePhase = useCallback(
    (next: OpeningPhase) => {
      setPhase(next);
      onPhaseChange?.(next);
    },
    [onPhaseChange],
  );

  const clearTimers = useCallback(() => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
    if (openingCapTimerRef.current !== null) {
      window.clearTimeout(openingCapTimerRef.current);
      openingCapTimerRef.current = null;
    }
    if (peekTimerRef.current !== null) {
      window.clearTimeout(peekTimerRef.current);
      peekTimerRef.current = null;
    }
  }, []);

  /**
   * Scales video playback rate dynamically so the complete origami unfolding sequence
   * finishes gracefully in ~4.6 seconds (strictly within the 5-second window).
   */
  const syncFiveSecondPlaybackRate = useCallback((videoEl: HTMLVideoElement) => {
    if (
      videoEl.duration &&
      !Number.isNaN(videoEl.duration) &&
      Number.isFinite(videoEl.duration) &&
      videoEl.duration > TARGET_OPENING_SECONDS
    ) {
      videoEl.playbackRate = Math.min(1.6, videoEl.duration / TARGET_OPENING_SECONDS);
    } else {
      videoEl.playbackRate = 1;
    }
  }, []);

  /**
   * Executes the seamless soft cross-fade transition from the final frame of the
   * opening video into the 3D textured ivory paper React invitation panel.
   */
  const beginBloomHandoff = useCallback(() => {
    if (transitionTimerRef.current !== null) return;
    if (openingCapTimerRef.current !== null) {
      window.clearTimeout(openingCapTimerRef.current);
      openingCapTimerRef.current = null;
    }
    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.pause();
    }

    setVideoEnded(true);
    setCrossFadeWarming(true);
    updatePhase('transitioning');

    if (wantsMusicAfterVideoRef.current && audio.isAvailable) {
      void audio.play();
    }

    transitionTimerRef.current = window.setTimeout(() => {
      transitionTimerRef.current = null;
      setCrossFadeWarming(false);
      updatePhase('invitation');
    }, 420);
  }, [audio, updatePhase]);

  const armFiveSecondSafetyCap = useCallback(() => {
    if (openingCapTimerRef.current !== null) {
      window.clearTimeout(openingCapTimerRef.current);
    }
    openingCapTimerRef.current = window.setTimeout(() => {
      openingCapTimerRef.current = null;
      beginBloomHandoff();
    }, MAX_OPENING_CAP_MS);
  }, [beginBloomHandoff]);

  useEffect(() => {
    clearTimers();

    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }

    if (skipOpening || prefersReducedMotion) {
      setVideoEnded(true);
      setCrossFadeWarming(false);
      setAwaitingTapToOpen(false);
      updatePhase('invitation');
      return;
    }

    setVideoEnded(false);
    setCrossFadeWarming(false);
    setAwaitingTapToOpen(true);
    setIsAtTop(true);
    setIsAtBottom(false);
    setScrollCuePeeked(false);
    setVideoMuted(true);
    wantsMusicAfterVideoRef.current = false;
    audio.pause();
    updatePhase('opening');

    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.pause();
      videoEl.currentTime = 0;
      videoEl.muted = true;
      syncFiveSecondPlaybackRate(videoEl);
    }

    return () => {
      clearTimers();
    };
    // Intentionally keyed on replayKey, skipOpening, prefersReducedMotion
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [replayKey, skipOpening, prefersReducedMotion]);

  // Smart scroll tracking: hide button cleanly once scrolling starts, reveal on bottom peek or at end
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || phase !== 'invitation') {
      setIsAtTop(true);
      setIsAtBottom(false);
      setScrollCuePeeked(false);
      return;
    }

    const updateScrollState = () => {
      const top = container.scrollTop;
      const maxScroll = container.scrollHeight - container.clientHeight;
      const nearTop = top < 40;
      const nearBottom = maxScroll > 40 && top >= maxScroll - 72;

      setIsAtTop(nearTop);
      setIsAtBottom(nearBottom);

      // Automatically hide the peeked button as soon as the guest scrolls into the body
      if (!nearTop && !nearBottom) {
        setScrollCuePeeked(false);
        if (peekTimerRef.current !== null) {
          window.clearTimeout(peekTimerRef.current);
          peekTimerRef.current = null;
        }
      }
    };

    updateScrollState();
    const rafId = window.requestAnimationFrame(updateScrollState);
    container.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      container.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [phase]);

  // Prevent scrolling strictly during opening & cross-fade handoff
  useEffect(() => {
    const lockScroll = phase === 'opening' || phase === 'transitioning';
    if (!lockScroll) return;

    const prevOverflow = document.body.style.overflow;
    const prevTouchAction = document.body.style.touchAction;
    document.body.style.overflow = 'hidden';
    document.body.style.touchAction = 'none';

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.touchAction = prevTouchAction;
    };
  }, [phase]);

  useEffect(() => {
    const videoEl = videoRef.current;
    return () => {
      clearTimers();
      if (videoEl) {
        videoEl.pause();
      }
    };
  }, [clearTimers]);

  const handleTapToOpen = useCallback(() => {
    const videoEl = videoRef.current;
    setAwaitingTapToOpen(false);
    if (!videoEl) {
      beginBloomHandoff();
      return;
    }
    videoEl.currentTime = 0;
    syncFiveSecondPlaybackRate(videoEl);
    if (content.musicEnabled) {
      videoEl.muted = false;
      setVideoMuted(false);
      wantsMusicAfterVideoRef.current = true;
    }
    videoEl
      .play()
      .then(() => {
        syncFiveSecondPlaybackRate(videoEl);
        armFiveSecondSafetyCap();
      })
      .catch(() => {
        videoEl.muted = true;
        setVideoMuted(true);
        videoEl
          .play()
          .then(() => {
            syncFiveSecondPlaybackRate(videoEl);
            armFiveSecondSafetyCap();
          })
          .catch(() => {
            beginBloomHandoff();
          });
      });
  }, [
    armFiveSecondSafetyCap,
    beginBloomHandoff,
    content.musicEnabled,
    syncFiveSecondPlaybackRate,
  ]);

  // Start the portrait opening automatically, muted, just like the original showcase previews.
  // If the browser blocks autoplay, keep the Tap to Open control available as a fallback.
  useEffect(() => {
    if (skipOpening || prefersReducedMotion || phase !== 'opening' || !awaitingTapToOpen) return;
    const videoEl = videoRef.current;
    if (!videoEl) return;

    let cancelled = false;
    const startMutedPlayback = () => {
      if (cancelled || videoEl.error || !videoEl.paused) return;
      videoEl.muted = true;
      setVideoMuted(true);
      syncFiveSecondPlaybackRate(videoEl);
      videoEl.play()
        .then(() => {
          if (!cancelled) setAwaitingTapToOpen(false);
        })
        .catch(() => {
          if (!cancelled) setAwaitingTapToOpen(true);
        });
    };

    videoEl.addEventListener('canplay', startMutedPlayback);
    if (videoEl.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
      startMutedPlayback();
    }

    return () => {
      cancelled = true;
      videoEl.removeEventListener('canplay', startMutedPlayback);
    };
  }, [awaitingTapToOpen, phase, prefersReducedMotion, replayKey, skipOpening, syncFiveSecondPlaybackRate]);

  const revealPeekButton = useCallback(() => {
    setScrollCuePeeked(true);
    if (peekTimerRef.current !== null) {
      window.clearTimeout(peekTimerRef.current);
    }
    peekTimerRef.current = window.setTimeout(() => {
      peekTimerRef.current = null;
      setScrollCuePeeked(false);
    }, 3400);
  }, []);

  const handleScrollNavigation = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    if (peekTimerRef.current !== null) {
      window.clearTimeout(peekTimerRef.current);
      peekTimerRef.current = null;
    }
    setScrollCuePeeked(false);

    if (isAtBottom) {
      container.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
      return;
    }

    if (container.scrollTop < container.clientHeight * 0.45) {
      const firstChapter = container.querySelector('#chapter-countdown');
      if (firstChapter instanceof HTMLElement) {
        firstChapter.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }

    const step = Math.max(360, Math.round(container.clientHeight * 0.78));
    container.scrollTo({
      top: Math.min(container.scrollHeight, container.scrollTop + step),
      behavior: 'smooth',
    });
  }, [isAtBottom]);

  const handleLoadedMetadata = useCallback(() => {
    if (videoRef.current) {
      syncFiveSecondPlaybackRate(videoRef.current);
    }
  }, [syncFiveSecondPlaybackRate]);

  const handleVideoTimeUpdate = useCallback(() => {
    const videoEl = videoRef.current;
    if (!videoEl || !videoEl.duration || Number.isNaN(videoEl.duration)) return;
    const rate = videoEl.playbackRate || 1;
    const realRemaining = (videoEl.duration - videoEl.currentTime) / rate;
    if (realRemaining <= 0.38 && !crossFadeWarming && phase === 'opening') {
      setCrossFadeWarming(true);
    }
    // Begin the brisk card bloom right as the final plaque settles to prevent end-of-video stall
    if (realRemaining <= 0.22 && phase === 'opening') {
      beginBloomHandoff();
    }
  }, [beginBloomHandoff, crossFadeWarming, phase]);

  const handleVideoEnded = useCallback(() => {
    beginBloomHandoff();
  }, [beginBloomHandoff]);

  const handleVideoError = useCallback(() => {
    beginBloomHandoff();
  }, [beginBloomHandoff]);

  const handleMusicToggle = useCallback(async () => {
    if (!content.musicEnabled) return;

    if (phase === 'opening' && videoRef.current && !videoEnded) {
      const nextMuted = !videoMuted;
      videoRef.current.muted = nextMuted;
      setVideoMuted(nextMuted);
      wantsMusicAfterVideoRef.current = !nextMuted;
      return;
    }

    if (audio.isAvailable) {
      await audio.toggle();
    }
  }, [audio, content.musicEnabled, phase, videoEnded, videoMuted]);

  const handleCoverPointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion) return;
      const rect = event.currentTarget.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      rawRotateY.set(px * 13);
      rawRotateX.set(-py * 13);
    },
    [prefersReducedMotion, rawRotateX, rawRotateY],
  );

  const handleCoverPointerLeave = useCallback(() => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  }, [rawRotateX, rawRotateY]);

  const isMusicActive =
    content.musicEnabled &&
    (phase === 'opening' && !videoEnded ? !videoMuted : audio.isPlaying);

  const showInvitation = phase === 'transitioning' || phase === 'invitation';
  const isScrollable = phase === 'invitation';

  const partnerOneDisplay = formatScriptDisplayName(content.partnerOne) || 'Sofia';
  const partnerTwoDisplay = formatScriptDisplayName(content.partnerTwo) || 'Matteo';

  const revealDelay = (seconds: number) => (prefersReducedMotion ? 0 : seconds);
  const revealDuration = (seconds: number) => (prefersReducedMotion ? 0.01 : seconds);

  return (
    <div
      className="relative h-[100dvh] w-full overflow-hidden bg-[#E6D3C9] select-none"
      data-template-id={template.id}
      data-opening-phase={phase}
    >
      {/* Full-viewport edge-to-edge main content wrapper (bloomBurst fires when origami fully expands) */}
      <div
        ref={scrollContainerRef}
        className={`relative h-full w-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          isScrollable
            ? 'animate-bloom-burst overflow-y-auto scroll-smooth'
            : 'overflow-hidden touch-none'
        }`}
      >
        {/* ==========================================================
            FULL-SCREEN HERO VIEWPORT (100vw x 100dvh)
            5-Second Full-Screen Origami Opening -> Soft Cross-Fade ->
            3D Blooming & Interactive Parallax Scalloped Invitation Cover
           ========================================================== */}
        <div
          onPointerMove={showInvitation ? handleCoverPointerMove : undefined}
          onPointerLeave={showInvitation ? handleCoverPointerLeave : undefined}
          className="origami-3d-stage relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#E6D3C9]"
        >
          {/* Sunlit Full-Bleed Edge Extension Backdrop (zero dark bars on wide displays) */}
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            aria-hidden="true"
          >
            <img
              src={
                phase === 'opening'
                  ? template.openingPosterUrl
                  : template.finalBloomFrameUrl
              }
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full scale-115 object-cover object-center opacity-95 blur-2xl brightness-[1.03] saturate-[0.96]"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 50%, rgba(246,238,229,0.08) 0%, rgba(234,205,180,0.18) 65%, rgba(223,168,164,0.22) 100%)',
              }}
            />
          </div>

          {/* LAYER 1: Preloaded Full-Screen Final Bloomed Origami Flower Backdrop */}
          <motion.div
            className="full-screen-feathered-stage absolute inset-y-0 left-1/2 h-full w-full -translate-x-1/2 "
            initial={false}
            animate={{
              scale: showInvitation && !prefersReducedMotion ? 1.02 : 1,
            }}
            transition={{ duration: 0.48, ease: EASE_BLOOM }}
          >
            {!finalFrameFailed ? (
              <img
                src={template.finalBloomFrameUrl}
                alt="Fully bloomed blush pink and ivory origami paper flower"
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setFinalFrameFailed(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div
                className="h-full w-full"
                style={{
                  background:
                    'radial-gradient(circle at 50% 48%, #F6EEE5 0%, #EACDB4 36%, #DFA8A4 68%, #C68B87 100%)',
                }}
              />
            )}

            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 50%, rgba(246,238,229,0.05) 30%, rgba(107,81,71,0.12) 100%)',
              }}
            />
          </motion.div>

          {/* LAYER 2: 5-Second Full-Screen Opening Origami Envelope Video */}
          {!skipOpening && !prefersReducedMotion && phase !== 'invitation' && (
            <motion.div
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 h-full w-full -translate-x-1/2 "
              initial={{ opacity: 1 }}
              animate={{
                opacity: phase === 'opening' ? 1 : 0,
              }}
              transition={{ duration: 0.28, ease: EASE_BLOOM }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
              }}
            >
              <video
                key={`opening-video-${replayKey}`}
                ref={videoRef}
                src={template.openingVideoUrl}
                poster={template.openingPosterUrl}
                muted={videoMuted}
                playsInline
                preload="auto"
                onLoadedMetadata={handleLoadedMetadata}
                onPlay={() => {
                  if (videoRef.current) {
                    syncFiveSecondPlaybackRate(videoRef.current);
                  }
                  armFiveSecondSafetyCap();
                }}
                onTimeUpdate={handleVideoTimeUpdate}
                onEnded={handleVideoEnded}
                onError={handleVideoError}
                className="h-full w-full object-cover object-center"
                aria-label="Origami envelope unfolding into a blooming paper flower"
              />

              {/* Pure text-only "Tap to Open" trigger positioned cleanly below the blush pink origami rose */}
              <AnimatePresence>
                {awaitingTapToOpen && phase === 'opening' && (
                  <motion.div
                    key="tap-to-open-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.28, ease: EASE_BLOOM }}
                    className="absolute inset-0 z-20"
                  >
                    <div className="absolute top-[68%] left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <motion.button
                        type="button"
                        onClick={handleTapToOpen}
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : { opacity: [0.78, 1, 0.78] }
                        }
                        transition={{
                          duration: 2.2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        whileHover={
                          prefersReducedMotion ? undefined : { scale: 1.05 }
                        }
                        whileTap={
                          prefersReducedMotion ? undefined : { scale: 0.96 }
                        }
                        className={PRIMARY_CTA_BUTTON_CLASS}
                      >
                        Tap to Open
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* LAYER 3: FAST, SILKY IVORY-PAPER CROSS-FADE TRANSITION OVERLAY */}
          <AnimatePresence>
            {(crossFadeWarming || phase === 'transitioning') &&
              !prefersReducedMotion && (
                <motion.div
                  key="ivory-crossfade-overlay"
                  className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: phase === 'transitioning' ? [0.28, 0.85, 0] : 0.28,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: phase === 'transitioning' ? 0.4 : 0.2,
                    times: phase === 'transitioning' ? [0, 0.3, 1] : undefined,
                    ease: EASE_BLOOM,
                  }}
                >
                  <motion.div
                    className="absolute inset-0"
                    initial={{ scale: 0.72 }}
                    animate={{
                      scale: phase === 'transitioning' ? 1.12 : 0.86,
                    }}
                    transition={{ duration: 0.4, ease: EASE_BLOOM }}
                    style={{
                      background:
                        'radial-gradient(ellipse 68% 60% at 50% 49%, rgba(252,248,242,0.95) 0%, rgba(246,238,229,0.78) 42%, rgba(234,205,180,0.32) 68%, rgba(223,168,164,0) 88%)',
                    }}
                  />
                </motion.div>
              )}
          </AnimatePresence>

          {/* Soft central luminescence resting behind the scalloped paper medallion */}
          <motion.div
            className="pointer-events-none absolute inset-0 z-10"
            aria-hidden="true"
            initial={false}
            animate={{
              opacity: showInvitation ? 0.36 : 0,
            }}
            transition={{ duration: 0.42, ease: EASE_BLOOM }}
            style={{
              background:
                'radial-gradient(circle at 50% 49%, rgba(252,248,242,0.85) 0%, rgba(246,238,229,0.45) 36%, rgba(232,213,165,0) 70%)',
            }}
          />

          {/* LAYER 4: 3D Tumbling Ambient Petals, Golden Motes & Outer Floral Finish */}
          {showInvitation && (
            <motion.div
              className="pointer-events-none absolute inset-0 z-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: revealDelay(0.18),
                duration: revealDuration(0.45),
                ease: EASE_BLOOM,
              }}
            >
              <AmbientPetalLayer />
              <OuterCornerBloomAccent className="absolute right-0 bottom-0 h-24 w-24 translate-x-2 translate-y-2 sm:h-28 sm:w-28" />
            </motion.div>
          )}

          {/* LAYER 5: 3D BLOOMING & INTERACTIVE PARALLAX SCALLOPED IVORY PAPER COVER */}
          {showInvitation && (
            <div className="origami-3d-stage absolute inset-0 z-20 flex items-center justify-center px-6 pt-[max(3.8rem,env(safe-area-inset-top))] pb-[max(5.2rem,env(safe-area-inset-bottom))]">
              <article
                key={`origami-panel-${replayKey}`}
                aria-label="Wedding Invitation Cover"
                className="animate-origami-bloom-in origami-preserve-3d relative flex aspect-[36/55] max-h-[73dvh] w-full max-w-[360px] flex-col items-center justify-center"
              >
                {/* 3D Interactive Tilt + Gentle Living Breath Float */}
                <motion.div
                  className="origami-preserve-3d relative flex h-full w-full flex-col items-center justify-center"
                  style={
                    prefersReducedMotion
                      ? undefined
                      : {
                          rotateX: smoothRotateX,
                          rotateY: smoothRotateY,
                          transformStyle: 'preserve-3d',
                        }
                  }
                  animate={
                    prefersReducedMotion ? undefined : { y: [0, -4, 0] }
                  }
                  transition={{
                    duration: 6.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  {/* Base Layer (Z=0): Scalloped SVG ivory cotton-paper silhouette */}
                  <ScallopedInvitationFrame className="pointer-events-none absolute inset-0 h-full w-full" />

                  {/* Subtle cotton-paper grain + sweeping champagne-gold foil shimmer */}
                  <div
                    className="paper-grain pointer-events-none absolute inset-5 overflow-hidden rounded-[40px] opacity-70"
                    aria-hidden="true"
                  >
                    {!prefersReducedMotion && (
                      <div
                        className="animate-gold-sweep absolute inset-y-0 w-1/3"
                        style={{
                          background:
                            'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(232,213,165,0.34) 50%, rgba(255,255,255,0) 100%)',
                        }}
                      />
                    )}
                  </div>

                  {/* Mid-Depth 3D Layer (Z=16px): Animated Watercolor Floral Wreath */}
                  {!crestFailed && (
                    <motion.div
                      className="pointer-events-none absolute inset-x-[9%] top-[10%] aspect-square overflow-hidden rounded-full mix-blend-multiply"
                      aria-hidden="true"
                      initial={{ opacity: 0, scale: 0.92, rotate: -3 }}
                      animate={
                        prefersReducedMotion
                          ? { opacity: 0.72, scale: 1, rotate: 0 }
                          : {
                              opacity: 0.76,
                              scale: [1, 1.032, 1],
                              rotate: [-1.8, 1.8, -1.8],
                            }
                      }
                      transition={{
                        opacity: {
                          delay: revealDelay(0.06),
                          duration: revealDuration(0.42),
                          ease: EASE_BLOOM,
                        },
                        scale: {
                          duration: 8.5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        },
                        rotate: {
                          duration: 13,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        },
                      }}
                      style={{
                        transform: 'translateZ(16px)',
                        WebkitMaskImage:
                          'radial-gradient(circle, rgba(0,0,0,1) 52%, rgba(0,0,0,0) 72%)',
                        maskImage:
                          'radial-gradient(circle, rgba(0,0,0,1) 52%, rgba(0,0,0,0) 72%)',
                      }}
                    >
                      <img
                        src={PETAL_ATELIER_WATERCOLOR_ASSETS.floralCrest}
                        alt=""
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => setCrestFailed(true)}
                        className="h-full w-full scale-[1.24] object-cover"
                      />
                    </motion.div>
                  )}

                  {/* Elevated 3D Layer (Z=28px): Corner floral clusters gently floating */}
                  <motion.div
                    className="pointer-events-none absolute -top-2 -left-1.5 z-10 h-[20%] max-h-[96px] w-[27%] max-w-[96px]"
                    style={{ transform: 'translateZ(28px)' }}
                    initial={{ opacity: 0, scale: 0.88 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: revealDelay(0.16),
                      duration: revealDuration(0.38),
                      ease: EASE_BLOOM,
                    }}
                  >
                    <CornerBlossomCluster position="top-left" className="h-full w-full" />
                  </motion.div>

                  <motion.div
                    className="pointer-events-none absolute -right-1.5 -bottom-2 z-10 h-[20%] max-h-[96px] w-[27%] max-w-[96px]"
                    style={{ transform: 'translateZ(28px)' }}
                    initial={{ opacity: 0, scale: 0.88 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: revealDelay(0.2),
                      duration: revealDuration(0.38),
                      ease: EASE_BLOOM,
                    }}
                  >
                    <CornerBlossomCluster position="bottom-right" className="h-full w-full" />
                  </motion.div>

                  {/* Foreground 3D Layer (Z=38px): PURE COVER TYPOGRAPHY — Couple Names · Date · Place ONLY */}
                  <div
                    className="relative z-10 flex w-full flex-col items-center justify-center px-[14%] text-center"
                    style={{ transform: 'translateZ(38px)' }}
                  >
                    {/* Couple Names */}
                    <motion.header
                      className="flex w-full flex-col items-center"
                      initial={{ opacity: 0, scale: 0.94, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{
                        delay: revealDelay(0.08),
                        duration: revealDuration(0.38),
                        ease: EASE_BLOOM,
                      }}
                    >
                      <h1 className="font-script flex flex-col items-center leading-[0.94] text-[#8C4F50] drop-shadow-[0_2px_4px_rgba(252,248,243,0.95)]">
                        <motion.span
                          className="max-w-full break-words text-[clamp(2.85rem,7dvh,3.9rem)]"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: revealDelay(0.1),
                            duration: revealDuration(0.34),
                            ease: EASE_BLOOM,
                          }}
                        >
                          {partnerOneDisplay}
                        </motion.span>
                        <motion.span
                          className="font-editorial my-[0.06em] text-[clamp(1.15rem,2.6dvh,1.5rem)] font-normal italic text-[#C7A56B]"
                          initial={{ opacity: 0, scale: 0.84 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{
                            delay: revealDelay(0.16),
                            duration: revealDuration(0.3),
                            ease: EASE_BLOOM,
                          }}
                        >
                          &amp;
                        </motion.span>
                        <motion.span
                          className="max-w-full break-words text-[clamp(2.85rem,7dvh,3.9rem)]"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: revealDelay(0.2),
                            duration: revealDuration(0.34),
                            ease: EASE_BLOOM,
                          }}
                        >
                          {partnerTwoDisplay}
                        </motion.span>
                      </h1>
                    </motion.header>

                    {/* Animated Gold Filigree Divider */}
                    <motion.div
                      className="my-[clamp(0.95rem,2.6dvh,1.55rem)] flex w-full justify-center"
                      initial={{ opacity: 0, scaleX: 0.55 }}
                      animate={{ opacity: 1, scaleX: 1 }}
                      transition={{
                        delay: revealDelay(0.24),
                        duration: revealDuration(0.34),
                        ease: EASE_BLOOM,
                      }}
                    >
                      <GoldFiligreeDivider className="h-3.5 w-[72%] max-w-[190px]" />
                    </motion.div>

                    {/* Wedding Date */}
                    <motion.p
                      className="font-editorial text-[clamp(1.08rem,2.35dvh,1.32rem)] font-semibold tracking-[0.08em] text-[#6B5147] tabular-nums"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: revealDelay(0.28),
                        duration: revealDuration(0.34),
                        ease: EASE_BLOOM,
                      }}
                    >
                      {content.weddingDate}
                    </motion.p>

                    {/* Wedding Place */}
                    <motion.div
                      className="mt-[clamp(0.65rem,1.8dvh,1.1rem)] flex flex-col items-center"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: revealDelay(0.33),
                        duration: revealDuration(0.34),
                        ease: EASE_BLOOM,
                      }}
                    >
                      <p className="font-editorial text-[clamp(1.1rem,2.4dvh,1.34rem)] font-semibold tracking-[0.05em] text-[#8C4F50]">
                        {content.venueName}
                      </p>
                      {content.venueLocation.trim() && (
                        <p className="font-editorial mt-0.5 text-[clamp(0.86rem,1.85dvh,1.04rem)] tracking-[0.12em] text-[#7D6156] uppercase">
                          {content.venueLocation}
                        </p>
                      )}
                    </motion.div>
                  </div>
                </motion.div>
              </article>
            </div>
          )}
        </div>

        {/* ==========================================================
            SCROLLABLE MULTI-CHAPTER 3D ORIGAMI & WATERCOLOR SUITE (ENGLISH ONLY)
           ========================================================== */}
        {phase === 'invitation' && (
          <PetalAtelierChapters
            templateId={template.id}
            content={content}
            onOpenRsvp={onOpenRsvp}
            onSubmitRsvp={onSubmitRsvp}
            onReplayOpening={onReplayOpening}
          />
        )}
      </div>

      {/* Smart Auto-Hide & Tap-to-Peek Pure Text "Scroll Down" / "Scroll Up" Trigger */}
      {phase === 'invitation' && (
        <div
          onMouseEnter={() => {
            if (!isAtTop && !isAtBottom) revealPeekButton();
          }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex flex-col items-center pb-[max(0.6rem,env(safe-area-inset-bottom))]"
        >
          <AnimatePresence mode="wait">
            {isAtTop || isAtBottom || scrollCuePeeked ? (
              <motion.div
                key={isAtBottom ? 'scroll-up-text' : 'scroll-down-text'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{
                  duration: revealDuration(0.26),
                  ease: EASE_BLOOM,
                }}
                className="pointer-events-auto"
              >
                <motion.button
                  type="button"
                  onClick={handleScrollNavigation}
                  aria-label={
                    isAtBottom
                      ? 'Scroll up to the top of the invitation'
                      : 'Scroll down to the next section'
                  }
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: isAtBottom ? [0, -2, 0] : [0, 2, 0] }
                  }
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  whileHover={
                    prefersReducedMotion ? undefined : { scale: 1.05 }
                  }
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  className={PRIMARY_CTA_BUTTON_CLASS}
                >
                  {isAtBottom ? 'Scroll Up' : 'Scroll Down'}
                </motion.button>
              </motion.div>
            ) : (
              /* Invisible bottom edge touch zone with a hairline champagne indicator;
                 tapping or hovering cleanly reveals the "Scroll Down" text */
              <motion.button
                key="bottom-peek-trigger"
                type="button"
                onClick={revealPeekButton}
                aria-label="Show Scroll Down"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="group pointer-events-auto flex h-9 w-36 cursor-pointer items-end justify-center pb-1.5 focus-visible:outline-none"
              >
                <span className="h-[2px] w-8 rounded-full bg-[#C7A56B]/70 transition-all duration-200 group-hover:w-12 group-hover:bg-[#8C4F50]" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Top-left unobtrusive host/studio action slot */}
      {topLeftSlot && (
        <div className="pt-safe absolute top-0 left-3 z-30">{topLeftSlot}</div>
      )}

      {/* Discreet circular champagne-gold Music Toggle (top-right) */}
      <div className="pt-safe absolute top-0 right-3 z-30 flex items-center gap-2">
        {phase === 'opening' && !awaitingTapToOpen && (
          <button
            type="button"
            onClick={beginBloomHandoff}
            className="font-ui inline-flex min-h-[44px] items-center rounded-full border border-[#E8D5A5]/50 bg-[#3C2925]/45 px-3.5 text-xs font-medium whitespace-nowrap text-[#F6EEE5]/95 backdrop-blur-md transition-colors duration-200 hover:bg-[#3C2925]/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D5A5]"
          >
            Skip
          </button>
        )}

        {content.musicEnabled && (
          <button
            type="button"
            onClick={() => void handleMusicToggle()}
            disabled={phase !== 'opening' && !audio.isAvailable}
            aria-label={
              !audio.isAvailable && phase !== 'opening'
                ? 'Music unavailable'
                : isMusicActive
                  ? 'Mute wedding music'
                  : 'Play wedding music'
            }
            aria-pressed={isMusicActive}
            title={
              !audio.isAvailable && phase !== 'opening'
                ? 'No soundtrack configured'
                : isMusicActive
                  ? `Playing: ${content.musicTitle}`
                  : 'Play music'
            }
            className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#C7A56B]/85 bg-[#F6EEE5]/88 text-[#6B5147] shadow-[0_6px_18px_rgba(60,41,37,0.22)] backdrop-blur-md transition-all duration-200 hover:bg-[#F6EEE5] active:scale-[0.95] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A56B]"
          >
            {isMusicActive ? (
              <span className="flex items-center gap-0.5" aria-hidden="true">
                <Volume2 className="h-4 w-4 text-[#8C4F50]" />
                <span className="flex h-3 items-end gap-[2px]">
                  <span
                    className="animate-eq-bar w-[2px] rounded-full bg-[#C7A56B]"
                    style={{ height: '7px', animationDelay: '0ms' }}
                  />
                  <span
                    className="animate-eq-bar w-[2px] rounded-full bg-[#8C4F50]"
                    style={{ height: '11px', animationDelay: '180ms' }}
                  />
                </span>
              </span>
            ) : (
              <VolumeX className="h-4 w-4 text-[#6B5147]" />
            )}
          </button>
        )}
      </div>
    </div>
  );
};
