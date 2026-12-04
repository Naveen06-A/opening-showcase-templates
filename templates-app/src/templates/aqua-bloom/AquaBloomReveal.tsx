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
import {
  AquaDropletDriftLayer,
  AquaLotusCrest,
  AquaRippleDivider,
} from './AquaBloomArtwork';
import { AquaBloomChapters } from './AquaBloomChapters';

interface AquaBloomRevealProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  replayKey: number;
  skipOpening?: boolean;
  onOpenRsvp: () => void;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
  onPhaseChange?: (phase: OpeningPhase) => void;
  topLeftSlot?: React.ReactNode;
}

const EASE_AQUA = [0.22, 1, 0.36, 1] as const;

/**
 * Target duration for the crystal water-droplet ripple, underwater turquoise & coral
 * watercolor ink bloom, and scalloped porcelain card reveal (~10.03s paced cleanly to ~5.8s).
 */
const TARGET_OPENING_SECONDS = 5.8;

/**
 * Pure text-only cue — zero button chrome, serene translucent lagoon contrast against bright water.
 */
const PRIMARY_TEXT_CTA_CLASS =
  'font-editorial inline-flex items-center justify-center whitespace-nowrap bg-transparent border-0 p-1 text-[13px] font-semibold tracking-[0.2em] uppercase text-[#163C40] [text-shadow:0_1px_12px_rgba(255,255,255,0.98),0_0_22px_rgba(232,246,245,0.96)] transition-all duration-200 hover:opacity-75 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4F9697]';

export const AquaBloomReveal: React.FC<AquaBloomRevealProps> = ({
  template,
  content,
  replayKey,
  skipOpening = false,
  onOpenRsvp,
  onSubmitRsvp,
  onChangeLanguage,
  onReplayOpening,
  onPhaseChange,
  topLeftSlot,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const safetyTimerRef = useRef<number | null>(null);
  const transitionTimerRef = useRef<number | null>(null);
  const soundOnRef = useRef(false);
  const hasEndedRef = useRef(false);

  const [phase, setPhase] = useState<OpeningPhase>(() =>
    skipOpening || prefersReducedMotion ? 'invitation' : 'opening',
  );
  const [awaitingTapToOpen, setAwaitingTapToOpen] = useState(
    () => !(skipOpening || prefersReducedMotion),
  );
  const [videoMuted, setVideoMuted] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [finalFrameFailed, setFinalFrameFailed] = useState(false);
  const [isAtBottom, setIsAtBottom] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [scrollCueRevealed, setScrollCueRevealed] = useState(false);
  const scrollCueTimerRef = useRef<number | null>(null);

  // True 3D spatial tilt parallax for the settled scalloped watercolour card calligraphy
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothRotateY = useSpring(pointerX, { stiffness: 115, damping: 18 });
  const smoothRotateX = useSpring(pointerY, { stiffness: 115, damping: 18 });

  const handleHeroPointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || phase !== 'invitation') return;
      const rect = event.currentTarget.getBoundingClientRect();
      const relX = (event.clientX - rect.left) / rect.width - 0.5;
      const relY = (event.clientY - rect.top) / rect.height - 0.5;
      pointerX.set(relX * 11);
      pointerY.set(-relY * 8);
    },
    [prefersReducedMotion, phase, pointerX, pointerY],
  );

  const handleHeroPointerLeave = useCallback(() => {
    pointerX.set(0);
    pointerY.set(0);
  }, [pointerX, pointerY]);

  useEffect(() => {
    soundOnRef.current = soundOn;
  }, [soundOn]);

  useEffect(() => {
    onPhaseChange?.(phase);
  }, [phase, onPhaseChange]);

  const clearTimers = useCallback(() => {
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
  }, []);

  const startAmbientThemeIfEnabled = useCallback(() => {
    if (!soundOnRef.current || !content.musicEnabled) return;
    const audioEl = audioRef.current;
    if (!audioEl) return;
    audioEl.volume = 0.28;
    audioEl.loop = true;
    void audioEl.play().catch(() => {});
  }, [content.musicEnabled]);

  const beginSeamlessReveal = useCallback(() => {
    if (hasEndedRef.current) return;
    hasEndedRef.current = true;
    clearTimers();
    setPhase('transitioning');
    startAmbientThemeIfEnabled();

    transitionTimerRef.current = window.setTimeout(() => {
      setPhase('invitation');
    }, 420);
  }, [clearTimers, startAmbientThemeIfEnabled]);

  const syncOpeningPlaybackRate = useCallback((video: HTMLVideoElement) => {
    const rawDuration = video.duration;
    if (Number.isFinite(rawDuration) && rawDuration > 0.5) {
      const rate = Math.min(
        2.4,
        Math.max(1.0, rawDuration / TARGET_OPENING_SECONDS),
      );
      video.playbackRate = rate;
    }
  }, []);

  const armSafetyCap = useCallback(() => {
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
    }
    safetyTimerRef.current = window.setTimeout(() => {
      if (!hasEndedRef.current) {
        beginSeamlessReveal();
      }
    }, (TARGET_OPENING_SECONDS + 0.6) * 1000);
  }, [beginSeamlessReveal]);

  // Gallery launches should play the opening immediately when browser policy allows it.
  useEffect(() => {
    if (skipOpening) return;
    const video = videoRef.current;
    if (!video) return;
    let cancelled = false;
    const startMutedGalleryPlayback = () => {
      if (cancelled || videoRef.current !== video) return;
      video.muted = true;
      void video.play().then(() => {
        if (cancelled) return;
        setVideoMuted(true);
        setAwaitingTapToOpen(false);
        syncOpeningPlaybackRate(video);
        armSafetyCap();
      }).catch(() => {
        // Keep the visible Tap to Open control as the browser-policy fallback.
      });
    };
    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) startMutedGalleryPlayback();
    else video.addEventListener('canplay', startMutedGalleryPlayback, { once: true });
    return () => {
      cancelled = true;
      video.removeEventListener('canplay', startMutedGalleryPlayback);
    };
  }, [skipOpening, replayKey]);

  const handleTapToOpen = useCallback(() => {
    const video = videoRef.current;
    if (!video || !awaitingTapToOpen) return;

    setAwaitingTapToOpen(false);
    video.currentTime = 0;
    syncOpeningPlaybackRate(video);

    if (content.musicEnabled) {
      video.muted = false;
      setVideoMuted(false);
      setSoundOn(true);
      soundOnRef.current = true;
    } else {
      video.muted = true;
      setVideoMuted(true);
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          syncOpeningPlaybackRate(video);
          armSafetyCap();
        })
        .catch(() => {
          video.muted = true;
          setVideoMuted(true);
          void video
            .play()
            .then(() => {
              syncOpeningPlaybackRate(video);
              armSafetyCap();
            })
            .catch(() => {
              beginSeamlessReveal();
            });
        });
    } else {
      armSafetyCap();
    }
  }, [
    awaitingTapToOpen,
    content.musicEnabled,
    syncOpeningPlaybackRate,
    armSafetyCap,
    beginSeamlessReveal,
  ]);

  useEffect(() => {
    clearTimers();
    hasEndedRef.current = false;
    setFinalFrameFailed(false);
    setIsAtBottom(false);
    setHasScrolled(false);
    setScrollCueRevealed(false);

    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }

    if (skipOpening || prefersReducedMotion) {
      setAwaitingTapToOpen(false);
      setPhase('invitation');
      return;
    }

    setPhase('opening');
    setAwaitingTapToOpen(true);

    const audioEl = audioRef.current;
    if (audioEl) {
      audioEl.pause();
      audioEl.currentTime = 0;
    }

    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
      video.muted = false;
      setVideoMuted(false);
    }

    return () => {
      clearTimers();
    };
  }, [replayKey, skipOpening, prefersReducedMotion, clearTimers]);

  const handleLoadedMetadata = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    syncOpeningPlaybackRate(video);
  }, [syncOpeningPlaybackRate]);

  const handleVideoTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (!video || hasEndedRef.current || awaitingTapToOpen) return;
    const duration = video.duration;
    if (Number.isFinite(duration) && duration > 1) {
      const effectiveRemaining =
        (duration - video.currentTime) / (video.playbackRate || 1);
      if (effectiveRemaining <= 0.14) {
        beginSeamlessReveal();
      }
    }
  }, [awaitingTapToOpen, beginSeamlessReveal]);

  const handleVideoEnded = useCallback(() => {
    beginSeamlessReveal();
  }, [beginSeamlessReveal]);

  const handleVideoError = useCallback(() => {
    beginSeamlessReveal();
  }, [beginSeamlessReveal]);

  const handleToggleSound = useCallback(() => {
    const nextSoundOn = !soundOn;
    setSoundOn(nextSoundOn);
    soundOnRef.current = nextSoundOn;

    const video = videoRef.current;
    const audioEl = audioRef.current;

    if (phase === 'opening' && video) {
      video.muted = !nextSoundOn;
      setVideoMuted(!nextSoundOn);
      return;
    }

    if (audioEl) {
      if (nextSoundOn) {
        audioEl.volume = 0.28;
        audioEl.loop = true;
        void audioEl.play().catch(() => {});
      } else {
        audioEl.pause();
      }
    }
  }, [soundOn, phase]);

  useEffect(() => {
    if (!content.musicEnabled) {
      setSoundOn(false);
      soundOnRef.current = false;
      if (audioRef.current) audioRef.current.pause();
      if (videoRef.current) {
        videoRef.current.muted = true;
        setVideoMuted(true);
      }
    }
  }, [content.musicEnabled]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const updateScrollState = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      if (scrollTop > 28) {
        setHasScrolled(true);
      }
      const atEnd =
        scrollHeight > clientHeight + 48 &&
        scrollTop + clientHeight >= scrollHeight - 72;
      setIsAtBottom(atEnd);
    };

    updateScrollState();
    container.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => {
      container.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [phase]);

  useEffect(() => {
    return () => {
      if (scrollCueTimerRef.current !== null) {
        window.clearTimeout(scrollCueTimerRef.current);
      }
    };
  }, []);

  const revealScrollCueTemporarily = useCallback(() => {
    setScrollCueRevealed(true);
    if (scrollCueTimerRef.current !== null) {
      window.clearTimeout(scrollCueTimerRef.current);
    }
    scrollCueTimerRef.current = window.setTimeout(() => {
      setScrollCueRevealed(false);
    }, 3200);
  }, []);

  const handleContainerClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (phase === 'opening' || !hasScrolled || isAtBottom) return;
      const target = event.target as HTMLElement | null;
      if (
        target?.closest(
          'button, a, input, textarea, select, label, [role="button"]',
        )
      ) {
        return;
      }
      const rect = event.currentTarget.getBoundingClientRect();
      if (event.clientY >= rect.top + rect.height * 0.62) {
        revealScrollCueTemporarily();
      }
    },
    [phase, hasScrolled, isAtBottom, revealScrollCueTemporarily],
  );

  const handleScrollNavigation = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    if (isAtBottom) {
      container.scrollTo({ top: 0, behavior: 'smooth' });
      setScrollCueRevealed(false);
    } else {
      const step = Math.max(container.clientHeight * 0.88, 520);
      const nextTop = Math.min(
        container.scrollTop + step,
        container.scrollHeight - container.clientHeight,
      );
      container.scrollTo({ top: nextTop, behavior: 'smooth' });
      if (hasScrolled) {
        revealScrollCueTemporarily();
      }
    }
  }, [isAtBottom, hasScrolled, revealScrollCueTemporarily]);

  const isScrollCueVisible = !hasScrolled || isAtBottom || scrollCueRevealed;
  const showCoverTypography =
    phase === 'transitioning' || phase === 'invitation';
  const showChapters = phase === 'invitation';
  const revealDelay = (seconds: number) => (prefersReducedMotion ? 0 : seconds);
  const revealDuration = (seconds: number) =>
    prefersReducedMotion ? 0.01 : seconds;

  return (
    <div className="relative h-[100dvh] w-full max-w-full overflow-hidden bg-[#DFEEED] select-none">
      {/* Ambient music loop */}
      {content.musicEnabled && (
        <audio
          ref={audioRef}
          src={content.musicUrl}
          preload="auto"
          loop
          aria-label={content.musicTitle}
        />
      )}

      {/* Top-Left Slot (Customize Invitation & Templates) */}
      {topLeftSlot && (
        <div className="pointer-events-auto fixed top-[max(0.9rem,env(safe-area-inset-top))] left-[max(0.9rem,env(safe-area-inset-left))] z-30">
          {topLeftSlot}
        </div>
      )}

      {/* Top-Right Ambient Audio Toggle */}
      {content.musicEnabled && (
        <div className="pointer-events-auto fixed top-[max(0.9rem,env(safe-area-inset-top))] right-[max(0.9rem,env(safe-area-inset-right))] z-30">
          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={soundOn ? 'Mute ambient music' : 'Play ambient music'}
            aria-pressed={soundOn}
            title={soundOn ? 'Mute sound' : 'Unmute sound'}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#A8D1D0] bg-[#F8FCFB]/88 text-[#163C40] shadow-[0_6px_18px_rgba(22,60,64,0.16)] backdrop-blur-md transition-all duration-200 hover:bg-[#FFFFFF] active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F9697]"
          >
            {soundOn ? (
              <span className="flex items-center gap-0.5" aria-hidden="true">
                <Volume2 className="h-4 w-4 text-[#2C7274]" />
                <span className="ml-0.5 flex h-3 items-end gap-[2px]">
                  <span
                    className="animate-eq-bar h-full w-[2px] rounded-full bg-[#4F9697]"
                    style={{ animationDelay: '0s' }}
                  />
                  <span
                    className="animate-eq-bar h-full w-[2px] rounded-full bg-[#E48A78]"
                    style={{ animationDelay: '0.25s' }}
                  />
                </span>
              </span>
            ) : (
              <VolumeX className="h-4 w-4 text-[#557477]" />
            )}
          </button>
        </div>
      )}

      {/* Vertical-only Scrollable Invitation Wrapper */}
      <div
        ref={scrollContainerRef}
        onClick={handleContainerClick}
        className={`relative h-full w-full max-w-full overflow-x-hidden overscroll-x-none touch-pan-y ${
          showChapters ? 'overflow-y-auto scroll-smooth' : 'overflow-y-hidden'
        }`}
      >
        {/* ================================================================
            FULL-SCREEN WATER DROPLET, FLUID INK & SCALLOPED LOTUS HERO
           ================================================================ */}
        <section
          aria-label="Aqua Bloom Wedding Invitation Cover"
          onPointerMove={handleHeroPointerMove}
          onPointerLeave={handleHeroPointerLeave}
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#DFEEED]"
        >
          {/* Ambient seafoam-mist & coral-lotus feathered desktop backdrop */}
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            aria-hidden="true"
          >
            <img
              src={
                showCoverTypography
                  ? template.finalBloomFrameUrl
                  : template.openingPosterUrl
              }
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full scale-125 object-cover opacity-55 blur-3xl saturate-110 transition-opacity duration-500"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 48%, rgba(255,255,255,0.18) 0%, rgba(220,240,239,0.28) 65%, rgba(182,216,215,0.34) 100%)',
              }}
            />
          </div>

          {/* LAYER 1: Pixel-Aligned Final Scalloped Porcelain & Lotus Card (exact same stage box as video for zero-jump fit) */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]">
            {!finalFrameFailed ? (
              <img
                src={template.finalBloomFrameUrl}
                alt="Scalloped porcelain wedding invitation card framed in celadon-aqua ripples and coral-peach lotus blossoms"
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
                    'radial-gradient(circle at 50% 48%, #FAFDFC 0%, #E7F4F3 58%, #CBE5E4 100%)',
                }}
              />
            )}
          </div>

          {/* LAYER 2: Pixel-Matched Opening Water-Droplet & Fluid Ink Video (pure opacity crossfade — zero scale/position shift) */}
          {!skipOpening && !prefersReducedMotion && phase !== 'invitation' && (
            <motion.div
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
              initial={{ opacity: 1 }}
              animate={{
                opacity: phase === 'opening' ? 1 : 0,
              }}
              transition={{ duration: 0.42, ease: EASE_AQUA }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
              }}
            >
              <video
                key={`aqua-bloom-video-${replayKey}`}
                ref={videoRef}
                src={template.openingVideoUrl}
                poster={template.openingPosterUrl}
                muted={videoMuted}
                playsInline
                preload="auto"
                onLoadedMetadata={handleLoadedMetadata}
                onPlay={() => {
                  if (videoRef.current) {
                    syncOpeningPlaybackRate(videoRef.current);
                  }
                  armSafetyCap();
                }}
                onTimeUpdate={handleVideoTimeUpdate}
                onEnded={handleVideoEnded}
                onError={handleVideoError}
                className="h-full w-full object-cover object-center"
                aria-label="Crystal water droplet rippling into swirling turquoise and coral watercolor ink that blooms into a scalloped lotus invitation"
              />
            </motion.div>
          )}

          {/* Full-screen touch/tap-anywhere trigger with pure text-only "Tap to Open" cue */}
          <AnimatePresence>
            {!skipOpening &&
              !prefersReducedMotion &&
              awaitingTapToOpen &&
              phase === 'opening' && (
                <motion.button
                  key="aqua-tap-to-open"
                  type="button"
                  onClick={handleTapToOpen}
                  aria-label="Tap anywhere on screen to open the Aqua Bloom wedding invitation"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.24, ease: EASE_AQUA }}
                  className="absolute inset-0 z-20 flex cursor-pointer items-center justify-center bg-transparent focus-visible:outline-none"
                >
                  <motion.span
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: [0.82, 1, 0.82] }
                    }
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className={`${PRIMARY_TEXT_CTA_CLASS} pointer-events-none absolute top-[72%] left-1/2 -translate-x-1/2 -translate-y-1/2`}
                  >
                    Tap to Open
                  </motion.span>
                </motion.button>
              )}
          </AnimatePresence>

          {/* Expanding 3D Concentric Crystal Water-Ripple Transition Veil */}
          <AnimatePresence>
            {phase === 'transitioning' && !prefersReducedMotion && (
              <div
                key="aqua-ripple-handoff"
                className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden"
                aria-hidden="true"
              >
                {[0, 0.1, 0.2].map((delay, idx) => (
                  <motion.span
                    key={`handoff-ring-${idx}`}
                    initial={{ scale: 0.24, opacity: 0.72 }}
                    animate={{ scale: 2.4, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: 0.56,
                      delay,
                      ease: EASE_AQUA,
                    }}
                    className="absolute h-48 w-48 rounded-full border-2"
                    style={{
                      borderColor:
                        idx === 1
                          ? 'rgba(228,138,120,0.58)'
                          : 'rgba(116,185,184,0.68)',
                      boxShadow:
                        '0 0 22px rgba(255,255,255,0.65), inset 0 0 14px rgba(212,243,242,0.48)',
                    }}
                  />
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* LAYER 3: 3D Ascending Crystal Water Bubbles & Floating Blush Lotus Petals */}
          {showCoverTypography && (
            <motion.div
              className="pointer-events-none absolute inset-0 z-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: revealDelay(0.1),
                duration: revealDuration(0.55),
                ease: EASE_AQUA,
              }}
            >
              <AquaDropletDriftLayer />
            </motion.div>
          )}

          {/* LAYER 4: 3D SPATIAL COVER TYPOGRAPHY CENTERED CLEANLY INSIDE THE SCALLOPED PORCELAIN CARD */}
          {showCoverTypography && (
            <div className="origami-3d-stage pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-6 pt-[max(3.6rem,env(safe-area-inset-top))] pb-[max(4.4rem,env(safe-area-inset-bottom))]">
              <article
                key={`aqua-cover-${replayKey}`}
                aria-label="Wedding Invitation Cover"
                className="animate-aqua-ripple-in origami-preserve-3d pointer-events-auto relative flex max-h-[50dvh] w-full max-w-[min(60vw,258px)] flex-col items-center justify-center px-3 py-4 text-center"
              >
                <motion.div
                  className="origami-preserve-3d relative flex w-full flex-col items-center justify-center"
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
                    prefersReducedMotion ? undefined : { y: [0, -3.5, 0] }
                  }
                  transition={{
                    duration: 6.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  {/* Soft porcelain dew glow behind calligraphy */}
                  <div
                    className="pointer-events-none absolute -inset-x-5 -inset-y-5 rounded-full"
                    aria-hidden="true"
                    style={{
                      background:
                        'radial-gradient(ellipse 78% 72% at 50% 50%, rgba(252,250,245,0.54) 0%, rgba(252,250,245,0.2) 55%, rgba(252,250,245,0) 80%)',
                    }}
                  />

                  <motion.div
                    initial={{ opacity: 0, scale: 0.88 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: revealDelay(0.06),
                      duration: revealDuration(0.42),
                      ease: EASE_AQUA,
                    }}
                    className="relative z-10"
                    style={{ transform: 'translateZ(24px)' }}
                  >
                    <AquaLotusCrest className="h-10 w-10" />
                  </motion.div>

                  {content.monogram.trim() && (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: revealDelay(0.11),
                        duration: revealDuration(0.36),
                        ease: EASE_AQUA,
                      }}
                      className="font-ui relative z-10 mt-1 text-[10px] font-semibold tracking-[0.26em] text-[#2F7375] uppercase"
                      style={{ transform: 'translateZ(20px)' }}
                    >
                      {content.monogram}
                    </motion.p>
                  )}

                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: revealDelay(0.15),
                      duration: revealDuration(0.4),
                      ease: EASE_AQUA,
                    }}
                    className="font-editorial relative z-10 mt-1 max-w-[222px] text-[12.5px] leading-snug whitespace-pre-line italic text-[#3F6265]"
                    style={{ transform: 'translateZ(18px)' }}
                  >
                    {content.introStanzaOne}
                  </motion.p>

                  {/* Couple Names floating forward in 3D Z-depth */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{
                      delay: revealDelay(0.22),
                      duration: revealDuration(0.46),
                      ease: EASE_AQUA,
                    }}
                    className="relative z-10 mt-2 flex flex-col items-center"
                    style={{ transform: 'translateZ(34px)' }}
                  >
                    <h1 className="font-editorial text-[clamp(1.45rem,4.6vw,1.95rem)] font-semibold leading-none tracking-[0.16em] text-[#163C40] uppercase">
                      {content.partnerOne}
                    </h1>
                    <span className="font-script -my-1 text-[1.6rem] leading-none text-[#D97362]">
                      &amp;
                    </span>
                    <p className="font-editorial text-[clamp(1.45rem,4.6vw,1.95rem)] font-semibold leading-none tracking-[0.16em] text-[#163C40] uppercase">
                      {content.partnerTwo}
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scaleX: 0.7 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    transition={{
                      delay: revealDelay(0.3),
                      duration: revealDuration(0.38),
                      ease: EASE_AQUA,
                    }}
                    className="relative z-10 my-2"
                    style={{ transform: 'translateZ(20px)' }}
                  >
                    <AquaRippleDivider className="h-3.5 w-32" />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: revealDelay(0.34),
                      duration: revealDuration(0.4),
                      ease: EASE_AQUA,
                    }}
                    className="relative z-10 space-y-0.5"
                    style={{ transform: 'translateZ(16px)' }}
                  >
                    <p className="font-editorial text-[14px] font-semibold tracking-[0.04em] text-[#163C40]">
                      {content.weddingDate}
                    </p>
                    <p className="font-editorial text-[12px] italic text-[#426669]">
                      {content.weddingTime}
                    </p>
                    <p className="font-editorial pt-1 text-[13px] font-semibold text-[#2B6E70]">
                      {content.venueName}
                    </p>
                    <p className="font-ui text-[9.5px] tracking-[0.15em] text-[#C66B5A] uppercase">
                      {content.venueLocation}
                    </p>
                  </motion.div>
                </motion.div>
              </article>
            </div>
          )}
        </section>

        {/* ================================================================
            FULL VERTICAL 3D WATERCOLOUR & RIPPLE CHAPTERS
           ================================================================ */}
        {showChapters && (
          <AquaBloomChapters
            templateId={template.id}
            content={content}
            onOpenRsvp={onOpenRsvp}
            onSubmitRsvp={onSubmitRsvp}
            onChangeLanguage={onChangeLanguage}
            onReplayOpening={onReplayOpening}
          />
        )}
      </div>

      {/* Smart auto-hiding pure text-only "Scroll Down" / "Scroll Up" control */}
      <AnimatePresence>
        {showChapters && isScrollCueVisible && (
          <motion.div
            key="aqua-scroll-cue"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.24, ease: EASE_AQUA }}
            className="pointer-events-none fixed inset-x-0 bottom-[max(1.1rem,env(safe-area-inset-bottom))] z-30 flex justify-center"
          >
            <button
              type="button"
              onClick={handleScrollNavigation}
              aria-label={
                isAtBottom
                  ? 'Scroll back to top of wedding invitation'
                  : 'Scroll down to read the wedding invitation details'
              }
              className={`${PRIMARY_TEXT_CTA_CLASS} pointer-events-auto cursor-pointer`}
            >
              {isAtBottom ? 'Scroll Up' : 'Scroll Down'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
