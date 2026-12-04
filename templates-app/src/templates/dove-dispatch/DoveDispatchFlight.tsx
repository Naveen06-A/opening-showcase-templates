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
  DoveFeatherDriftLayer,
  OliveLaurelDivider,
  SoaringDoveCrest,
} from './DoveDispatchArtwork';
import { DoveDispatchChapters } from './DoveDispatchChapters';

interface DoveDispatchFlightProps {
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

const EASE_DOVE = [0.22, 1, 0.36, 1] as const;

/**
 * Target duration for the soaring white dove delivery & envelope unsealing sequence
 * (~10.03s video paced gracefully to ~5.6s so every beat breathes cleanly).
 */
const TARGET_OPENING_SECONDS = 5.6;

/**
 * Pure text-only cue — zero button border/fill/chrome, crisp readability against sunlit golden sky & marble.
 */
const PRIMARY_TEXT_CTA_CLASS =
  'font-editorial inline-flex items-center justify-center whitespace-nowrap bg-transparent border-0 p-1 text-[13px] font-semibold tracking-[0.2em] uppercase text-[#2D2820] [text-shadow:0_1px_12px_rgba(255,253,246,0.98),0_0_20px_rgba(250,242,222,0.94)] transition-all duration-200 hover:opacity-75 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4963F]';

export const DoveDispatchFlight: React.FC<DoveDispatchFlightProps> = ({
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

  // Subtle 3D tilt parallax for the risen marble-pedestal invitation card
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothRotateY = useSpring(pointerX, { stiffness: 120, damping: 20 });
  const smoothRotateX = useSpring(pointerY, { stiffness: 120, damping: 20 });

  const handleHeroPointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || phase !== 'invitation') return;
      const rect = event.currentTarget.getBoundingClientRect();
      const relX = (event.clientX - rect.left) / rect.width - 0.5;
      const relY = (event.clientY - rect.top) / rect.height - 0.5;
      pointerX.set(relX * 8);
      pointerY.set(-relY * 6);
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
    }, 340);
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
    }, (TARGET_OPENING_SECONDS + 0.55) * 1000);
  }, [beginSeamlessReveal]);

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
      if (effectiveRemaining <= 0.16) {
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
  const isBloomExpanded = phase === 'invitation';
  const revealDelay = (seconds: number) => (prefersReducedMotion ? 0 : seconds);
  const revealDuration = (seconds: number) =>
    prefersReducedMotion ? 0.01 : seconds;

  return (
    <div className="relative h-[100dvh] w-full max-w-full overflow-hidden bg-[#EFE8DA] select-none">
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
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C9A865] bg-[#FFFDF8]/88 text-[#355138] shadow-[0_6px_18px_rgba(68,54,30,0.2)] backdrop-blur-md transition-all duration-200 hover:bg-[#FFFDF8] active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963F]"
          >
            {soundOn ? (
              <span className="flex items-center gap-0.5" aria-hidden="true">
                <Volume2 className="h-4 w-4 text-[#4A6648]" />
                <span className="ml-0.5 flex h-3 items-end gap-[2px]">
                  <span
                    className="animate-eq-bar h-full w-[2px] rounded-full bg-[#B48735]"
                    style={{ animationDelay: '0s' }}
                  />
                  <span
                    className="animate-eq-bar h-full w-[2px] rounded-full bg-[#B48735]"
                    style={{ animationDelay: '0.25s' }}
                  />
                </span>
              </span>
            ) : (
              <VolumeX className="h-4 w-4 text-[#746B5A]" />
            )}
          </button>
        </div>
      )}

      {/* Vertical-only Scrollable Invitation Wrapper */}
      <div
        ref={scrollContainerRef}
        onClick={handleContainerClick}
        className={`relative h-full w-full max-w-full overflow-x-hidden overscroll-x-none touch-pan-y ${
          isBloomExpanded ? 'animate-bloom-burst' : ''
        } ${showChapters ? 'overflow-y-auto scroll-smooth' : 'overflow-y-hidden'}`}
      >
        {/* ================================================================
            FULL-SCREEN WHITE DOVE FLIGHT & RISEN PEDESTAL CARD HERO
           ================================================================ */}
        <section
          aria-label="Dove Dispatch Wedding Invitation Cover"
          onPointerMove={handleHeroPointerMove}
          onPointerLeave={handleHeroPointerLeave}
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#EFE8DA]"
        >
          {/* Desktop ambient warm sunlit travertine backdrop */}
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
                  'radial-gradient(circle at 50% 50%, rgba(255,252,244,0.1) 0%, rgba(236,227,208,0.28) 68%, rgba(210,196,166,0.34) 100%)',
              }}
            />
          </div>

          {/* LAYER 1: Full-Height Botanical Invitation Card Expanding Smoothly From the Risen Envelope Card (ZERO bottom seal showing) */}
          <motion.div
            className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.7))]"
            initial={false}
            animate={
              prefersReducedMotion
                ? { opacity: 1, scale: 1, y: '0%' }
                : showCoverTypography
                  ? { opacity: 1, scale: 1, y: '0%' }
                  : { opacity: 0.92, scale: 0.86, y: '-3%' }
            }
            transition={{ duration: 0.48, ease: EASE_DOVE }}
          >
            {!finalFrameFailed ? (
              <img
                src={template.finalBloomFrameUrl}
                alt="Full gilded white-blossom and olive-leaf wedding invitation card"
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
                    'radial-gradient(circle at 50% 48%, #FFFDF8 0%, #F2EADB 58%, #E1D5BE 100%)',
                }}
              />
            )}
          </motion.div>

          {/* LAYER 2: Opening Soaring White Dove & Marble Pedestal Video */}
          {!skipOpening && !prefersReducedMotion && phase !== 'invitation' && (
            <motion.div
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
              initial={{ opacity: 1, scale: 1 }}
              animate={{
                opacity: phase === 'opening' ? 1 : 0,
                scale: phase === 'opening' ? 1 : 1.12,
              }}
              transition={{ duration: 0.36, ease: EASE_DOVE }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity, transform',
              }}
            >
              <video
                key={`dove-opening-video-${replayKey}`}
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
                aria-label="White dove delivering a wax-sealed wedding envelope onto a marble pedestal"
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
                  key="dove-tap-to-open"
                  type="button"
                  onClick={handleTapToOpen}
                  aria-label="Tap anywhere on screen to open the wedding invitation"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.24, ease: EASE_DOVE }}
                  className="absolute inset-0 z-20 flex cursor-pointer items-center justify-center bg-transparent focus-visible:outline-none"
                >
                  <motion.span
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: [0.8, 1, 0.8] }
                    }
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className={`${PRIMARY_TEXT_CTA_CLASS} pointer-events-none absolute top-[70%] left-1/2 -translate-x-1/2 -translate-y-1/2`}
                  >
                    Tap to Open
                  </motion.span>
                </motion.button>
              )}
          </AnimatePresence>

          {/* Subtle golden sunlight veil during seamless handoff */}
          <AnimatePresence>
            {phase === 'transitioning' && !prefersReducedMotion && (
              <motion.div
                key="dove-sunlight-handoff"
                initial={{ opacity: 0.42 }}
                animate={{ opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.34, ease: EASE_DOVE }}
                className="pointer-events-none absolute inset-0 z-20"
                style={{
                  background:
                    'radial-gradient(circle at 50% 44%, rgba(255,250,232,0.9) 0%, rgba(235,204,132,0.4) 55%, rgba(235,204,132,0) 84%)',
                }}
                aria-hidden="true"
              />
            )}
          </AnimatePresence>

          {/* LAYER 3: Drifting White Dove Feathers & Sunlit Gold Dust */}
          {showCoverTypography && (
            <motion.div
              className="pointer-events-none absolute inset-0 z-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: revealDelay(0.1),
                duration: revealDuration(0.55),
                ease: EASE_DOVE,
              }}
            >
              <DoveFeatherDriftLayer />
            </motion.div>
          )}

          {/* LAYER 4: 3D COVER TYPOGRAPHY CENTERED CLEANLY INSIDE THE FULL BOTANICAL CARD */}
          {showCoverTypography && (
            <div className="origami-3d-stage pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-6 pt-[max(3.4rem,env(safe-area-inset-top))] pb-[max(4.2rem,env(safe-area-inset-bottom))]">
              <article
                key={`dove-cover-${replayKey}`}
                aria-label="Wedding Invitation Cover"
                className="animate-dove-rise-in origami-preserve-3d pointer-events-auto relative flex max-h-[70dvh] w-full max-w-[min(78vw,340px)] flex-col items-center justify-center px-4 py-6 text-center"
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
                    prefersReducedMotion ? undefined : { y: [0, -3, 0] }
                  }
                  transition={{
                    duration: 6.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  {/* Seamless feather-soft parchment glow behind text */}
                  <div
                    className="pointer-events-none absolute -inset-x-6 -inset-y-6 rounded-full"
                    aria-hidden="true"
                    style={{
                      background:
                        'radial-gradient(ellipse 74% 70% at 50% 50%, rgba(244,239,227,0.52) 0%, rgba(244,239,227,0.22) 52%, rgba(244,239,227,0) 78%)',
                    }}
                  />

                  <motion.div
                    initial={{ opacity: 0, scale: 0.88 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: revealDelay(0.05),
                      duration: revealDuration(0.42),
                      ease: EASE_DOVE,
                    }}
                    className="relative z-10"
                  >
                    <SoaringDoveCrest className="h-10 w-10" />
                  </motion.div>

                  {content.monogram.trim() && (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: revealDelay(0.1),
                        duration: revealDuration(0.36),
                        ease: EASE_DOVE,
                      }}
                      className="font-ui relative z-10 mt-1 text-[10px] font-semibold tracking-[0.26em] text-[#4A6648] uppercase"
                    >
                      {content.monogram}
                    </motion.p>
                  )}

                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: revealDelay(0.14),
                      duration: revealDuration(0.4),
                      ease: EASE_DOVE,
                    }}
                    className="font-editorial relative z-10 mt-1.5 max-w-[250px] text-[13px] leading-snug whitespace-pre-line italic text-[#5B5446]"
                  >
                    {content.introStanzaOne}
                  </motion.p>

                  {/* Couple Names */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{
                      delay: revealDelay(0.22),
                      duration: revealDuration(0.46),
                      ease: EASE_DOVE,
                    }}
                    className="relative z-10 mt-2 flex flex-col items-center"
                  >
                    <h1 className="font-editorial text-[clamp(1.55rem,5vw,2.05rem)] font-semibold leading-none tracking-[0.16em] text-[#2D2820] uppercase">
                      {content.partnerOne}
                    </h1>
                    <span className="font-script -my-1 text-[1.7rem] leading-none text-[#4A6648]">
                      &amp;
                    </span>
                    <p className="font-editorial text-[clamp(1.55rem,5vw,2.05rem)] font-semibold leading-none tracking-[0.16em] text-[#2D2820] uppercase">
                      {content.partnerTwo}
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scaleX: 0.7 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    transition={{
                      delay: revealDelay(0.3),
                      duration: revealDuration(0.38),
                      ease: EASE_DOVE,
                    }}
                    className="relative z-10 my-2"
                  >
                    <OliveLaurelDivider className="h-3.5 w-36" />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: revealDelay(0.34),
                      duration: revealDuration(0.4),
                      ease: EASE_DOVE,
                    }}
                    className="relative z-10 space-y-0.5"
                  >
                    <p className="font-editorial text-[14.5px] font-semibold tracking-[0.04em] text-[#2D2820]">
                      {content.weddingDate}
                    </p>
                    <p className="font-editorial text-[12.5px] italic text-[#665E4F]">
                      {content.weddingTime}
                    </p>
                    <p className="font-editorial pt-1 text-[13.5px] font-semibold text-[#355138]">
                      {content.venueName}
                    </p>
                    <p className="font-ui text-[10px] tracking-[0.16em] text-[#8E6C2A] uppercase">
                      {content.venueLocation}
                    </p>
                  </motion.div>
                </motion.div>
              </article>
            </div>
          )}
        </section>

        {/* ================================================================
            FULL VERTICAL MARBLE & OLIVE EDITORIAL CHAPTERS
           ================================================================ */}
        {showChapters && (
          <DoveDispatchChapters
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
            key="dove-scroll-cue"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.24, ease: EASE_DOVE }}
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
