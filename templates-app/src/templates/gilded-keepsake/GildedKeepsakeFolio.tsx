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
import { useInvitationAudio } from '../../hooks/useInvitationAudio';
import {
  AntiqueSkeletonKeySvg,
  GildedFireflyLayer,
  HeirloomFolioDivider,
} from './GildedKeepsakeArtwork';
import { GildedKeepsakeChapters } from './GildedKeepsakeChapters';

interface GildedKeepsakeFolioProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  replayKey?: number;
  skipOpening?: boolean;
  onOpenRsvp: () => void;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
  onPhaseChange?: (phase: OpeningPhase) => void;
  topLeftSlot?: React.ReactNode;
}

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

const EASE_FOLIO: [number, number, number, number] = [0.22, 1, 0.36, 1];
/** Scales the 10s key-unlock & double-door opening sequence smoothly into ~4.6s */
const TARGET_OPENING_SECONDS = 4.6;
const MAX_OPENING_CAP_MS = 5100;
/** Shared pure text-only editorial trigger styling matching Template 1 */
const PRIMARY_TEXT_CTA_CLASS =
  'font-editorial inline-flex min-h-[44px] cursor-pointer items-center justify-center bg-transparent px-4 text-xs font-semibold tracking-[0.22em] whitespace-nowrap text-[#4A392B] uppercase [text-shadow:0_1px_12px_rgba(255,252,245,0.98),0_0_4px_rgba(255,252,245,0.96)] transition-all duration-200 hover:text-[#9E7834] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8934A]';

export const GildedKeepsakeFolio: React.FC<GildedKeepsakeFolioProps> = ({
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
  /**
   * Begins blooming the cover typography right as the video's double doors finish
   * swinging open (~7.1s of the 10s clip), eliminating any pause or overlap jump.
   */
  const [coverRevealed, setCoverRevealed] = useState(initialPhase !== 'opening');
  const [awaitingTapToOpen, setAwaitingTapToOpen] = useState(
    initialPhase === 'opening',
  );
  const [videoMuted, setVideoMuted] = useState(true);
  const [videoEnded, setVideoEnded] = useState(initialPhase !== 'opening');
  const [isAtTop, setIsAtTop] = useState(true);
  const [isAtBottom, setIsAtBottom] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollCuePeeked, setScrollCuePeeked] = useState(false);
  const [finalFrameFailed, setFinalFrameFailed] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const transitionTimerRef = useRef<number | null>(null);
  const openingCapTimerRef = useRef<number | null>(null);
  const peekTimerRef = useRef<number | null>(null);
  const wantsMusicAfterVideoRef = useRef(false);

  // Interactive 3D tilt for the gilded baroque cover typography & floating key crest
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const smoothRotateX = useSpring(rawRotateX, { stiffness: 155, damping: 20, mass: 0.6 });
  const smoothRotateY = useSpring(rawRotateY, { stiffness: 155, damping: 20, mass: 0.6 });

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

  const syncFiveSecondPlaybackRate = useCallback((videoEl: HTMLVideoElement) => {
    if (
      videoEl.duration &&
      !Number.isNaN(videoEl.duration) &&
      Number.isFinite(videoEl.duration) &&
      videoEl.duration > TARGET_OPENING_SECONDS
    ) {
      videoEl.playbackRate = Math.min(2.2, videoEl.duration / TARGET_OPENING_SECONDS);
    } else {
      videoEl.playbackRate = 1;
    }
  }, []);

  /**
   * Pixel-aligned, zero-overlap handoff: keeps Layer 1 & Layer 2 at an identical
   * 1:1 scale so the video dissolves seamlessly onto the matching opened frame
   * without any double-edge ghosting or blinding flash.
   */
  const beginKeepsakeHandoff = useCallback(() => {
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
    setCoverRevealed(true);
    updatePhase('transitioning');

    if (wantsMusicAfterVideoRef.current && audio.isAvailable) {
      void audio.play();
    }

    // Crisp 190ms opacity dissolve onto the pixel-identical opened frame
    transitionTimerRef.current = window.setTimeout(() => {
      transitionTimerRef.current = null;
      updatePhase('invitation');
    }, 190);
  }, [audio, updatePhase]);

  const armFiveSecondSafetyCap = useCallback(() => {
    if (openingCapTimerRef.current !== null) {
      window.clearTimeout(openingCapTimerRef.current);
    }
    openingCapTimerRef.current = window.setTimeout(() => {
      openingCapTimerRef.current = null;
      beginKeepsakeHandoff();
    }, MAX_OPENING_CAP_MS);
  }, [beginKeepsakeHandoff]);

  useEffect(() => {
    clearTimers();

    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }

    if (skipOpening || prefersReducedMotion) {
      setVideoEnded(true);
      setCoverRevealed(true);
      setAwaitingTapToOpen(false);
      updatePhase('invitation');
      return;
    }

    setVideoEnded(false);
    setCoverRevealed(false);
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

  // Smart scroll tracking for auto-hiding Scroll Down / Scroll Up text trigger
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
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, top / maxScroll)) : 0);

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

  // Lock body scroll during opening & handoff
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
      beginKeepsakeHandoff();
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
            beginKeepsakeHandoff();
          });
      });
  }, [
    armFiveSecondSafetyCap,
    beginKeepsakeHandoff,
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
    const progress = videoEl.currentTime / videoEl.duration;

    // Right at ~72% of the clip, the embossed doors have swung wide open and the
    // gilded baroque arch has settled — start smoothly blooming the couple's cover
    // typography right inside the live video so there is zero pause or jump!
    if (progress >= 0.72 && !coverRevealed && phase === 'opening') {
      setCoverRevealed(true);
    }

    // Complete the pixel-locked dissolve smoothly before any end-of-stream stall
    if (progress >= 0.92 && phase === 'opening') {
      beginKeepsakeHandoff();
    }
  }, [beginKeepsakeHandoff, coverRevealed, phase]);

  const handleVideoEnded = useCallback(() => {
    beginKeepsakeHandoff();
  }, [beginKeepsakeHandoff]);

  const handleVideoError = useCallback(() => {
    beginKeepsakeHandoff();
  }, [beginKeepsakeHandoff]);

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
      rawRotateY.set(px * 12);
      rawRotateX.set(-py * 12);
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

  const showCoverTypography =
    coverRevealed || phase === 'transitioning' || phase === 'invitation';
  const isScrollable = phase === 'invitation';

  const partnerOneDisplay = formatScriptDisplayName(content.partnerOne) || 'Clara';
  const partnerTwoDisplay = formatScriptDisplayName(content.partnerTwo) || 'Julian';

  const revealDelay = (seconds: number) => (prefersReducedMotion ? 0 : seconds);
  const revealDuration = (seconds: number) => (prefersReducedMotion ? 0.01 : seconds);

  return (
    <div
      className="relative h-[100dvh] w-full overflow-hidden bg-[#EAE0D2] select-none"
      data-template-id={template.id}
      data-opening-phase={phase}
    >
      {/* Ultra-thin liquid champagne-gold reading progress ribbon */}
      {phase === 'invitation' && (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-40 h-[2.5px] bg-[#D9C298]/25"
          aria-hidden="true"
        >
          <div
            className="h-full origin-left bg-gradient-to-r from-[#C9A660] via-[#F2DFAA] to-[#9E7834] transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      )}

      {/* Full-viewport edge-to-edge main content wrapper (bloomBurst fires when folio fully expands) */}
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
            5-Second Key-Unlock Double-Door Opening -> Zero-Overlap
            Pixel-Locked Dissolve -> 3D Gilded Baroque Arch Cover
           ========================================================== */}
        <div
          onPointerMove={showCoverTypography ? handleCoverPointerMove : undefined}
          onPointerLeave={showCoverTypography ? handleCoverPointerLeave : undefined}
          className="origami-3d-stage relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#EAE0D2]"
        >
          {/* Sunlit Linen Edge Extension Backdrop (seamless full-width on desktop) */}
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
              className="h-full w-full scale-115 object-cover object-center opacity-95 blur-2xl brightness-[1.03] saturate-[0.95] transition-opacity duration-500"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 50%, rgba(251,247,239,0.08) 0%, rgba(234,224,210,0.22) 68%, rgba(212,193,164,0.28) 100%)',
              }}
            />
          </div>

          {/* LAYER 1: Preloaded Pixel-Locked Opened Gilded Keepsake Frame (1:1 scale — ZERO shift) */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 h-full w-full -translate-x-1/2 ">
            {!finalFrameFailed ? (
              <img
                src={template.finalBloomFrameUrl}
                alt="Opened embossed ivory keepsake book with baroque gilded frame and white gardenias"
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
                    'radial-gradient(circle at 50% 48%, #FBF7EF 0%, #EFE5D3 54%, #DDD0BA 100%)',
                }}
              />
            )}
          </div>

          {/* LAYER 2: 5-Second Full-Screen Key-Unlock & Double-Door Keepsake Video (identical 1:1 box) */}
          {!skipOpening && !prefersReducedMotion && phase !== 'invitation' && (
            <motion.div
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 h-full w-full -translate-x-1/2 "
              initial={{ opacity: 1 }}
              animate={{
                opacity: phase === 'opening' ? 1 : 0,
              }}
              transition={{ duration: 0.19, ease: 'easeOut' }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
              }}
            >
              <video
                key={`gilded-opening-video-${replayKey}`}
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
                aria-label="Antique golden key unlocking an embossed ivory keepsake book"
              />

              {/* Pure text-only "Tap to Open" positioned right below the antique brass keyhole */}
              <AnimatePresence>
                {awaitingTapToOpen && phase === 'opening' && (
                  <motion.div
                    key="gilded-tap-to-open"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.04 }}
                    transition={{ duration: 0.24, ease: EASE_FOLIO }}
                    className="absolute inset-0 z-20"
                  >
                    <div className="absolute top-[68%] left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <motion.button
                        type="button"
                        onClick={handleTapToOpen}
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
                        whileHover={
                          prefersReducedMotion ? undefined : { scale: 1.05 }
                        }
                        whileTap={
                          prefersReducedMotion ? undefined : { scale: 0.96 }
                        }
                        className={PRIMARY_TEXT_CTA_CLASS}
                      >
                        Tap to Open
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* LAYER 3: Floating Golden Firefly Sparks */}
          {showCoverTypography && (
            <motion.div
              className="pointer-events-none absolute inset-0 z-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: revealDelay(0.08),
                duration: revealDuration(0.5),
                ease: EASE_FOLIO,
              }}
            >
              <GildedFireflyLayer />
            </motion.div>
          )}

          {/* LAYER 4: 3D INTERACTIVE COVER TYPOGRAPHY BLOOMING ORGANICALLY INSIDE THE OPENED GILDED ARCH */}
          {showCoverTypography && (
            <div className="origami-3d-stage pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-6 pt-[max(3.6rem,env(safe-area-inset-top))] pb-[max(4.4rem,env(safe-area-inset-bottom))]">
              <article
                key={`gilded-cover-${replayKey}`}
                aria-label="Wedding Invitation Cover"
                className="animate-gilded-folio-in origami-preserve-3d pointer-events-auto relative mt-[2dvh] flex max-h-[54dvh] w-full max-w-[min(64vw,300px)] flex-col items-center justify-center px-4 py-6 text-center"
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
                    duration: 6.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  {/* Soft warm-parchment radial halo for crisp readability inside the arch */}
                  <div
                    className="pointer-events-none absolute -inset-x-4 -inset-y-5 rounded-[36px]"
                    aria-hidden="true"
                    style={{
                      background:
                        'radial-gradient(ellipse 75% 70% at 50% 50%, rgba(251,247,239,0.74) 0%, rgba(251,247,239,0.36) 56%, rgba(251,247,239,0) 100%)',
                    }}
                  />

                  {/* Sweeping champagne-gold foil shimmer across the parchment arch */}
                  {!prefersReducedMotion && (
                    <div
                      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]"
                      aria-hidden="true"
                    >
                      <div
                        className="animate-gold-sweep absolute inset-y-0 w-1/3"
                        style={{
                          background:
                            'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(232,208,154,0.36) 50%, rgba(255,255,255,0) 100%)',
                        }}
                      />
                    </div>
                  )}

                  {/* Elevated 3D Layer (Z=24px): Floating Antique Golden Key Crest */}
                  <motion.div
                    className="relative z-10 mb-[clamp(0.45rem,1.4dvh,0.85rem)]"
                    style={{ transform: 'translateZ(24px)' }}
                    initial={{ opacity: 0, y: -5, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      delay: revealDelay(0.04),
                      duration: revealDuration(0.42),
                      ease: EASE_FOLIO,
                    }}
                  >
                    <AntiqueSkeletonKeySvg className="h-7 w-20 drop-shadow-[0_4px_8px_rgba(98,74,34,0.22)]" />
                  </motion.div>

                  {/* Foreground 3D Layer (Z=36px): PURE COVER TYPOGRAPHY — Couple Names · Date · Venue */}
                  <div
                    className="relative z-10 flex w-full flex-col items-center text-center"
                    style={{ transform: 'translateZ(36px)' }}
                  >
                    <motion.header
                      className="flex w-full flex-col items-center"
                      initial={{ opacity: 0, scale: 0.95, y: 7 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{
                        delay: revealDelay(0.1),
                        duration: revealDuration(0.42),
                        ease: EASE_FOLIO,
                      }}
                    >
                      <h1 className="font-script flex flex-col items-center leading-[0.94] text-[#4A392B] drop-shadow-[0_2px_6px_rgba(255,252,245,0.95)]">
                        <motion.span
                          className="max-w-full break-words text-[clamp(2.65rem,6.4dvh,3.65rem)]"
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: revealDelay(0.12),
                            duration: revealDuration(0.38),
                            ease: EASE_FOLIO,
                          }}
                        >
                          {partnerOneDisplay}
                        </motion.span>
                        <motion.span
                          className="font-editorial my-[0.04em] text-[clamp(1.1rem,2.4dvh,1.4rem)] font-normal italic text-[#B8934A]"
                          initial={{ opacity: 0, scale: 0.86 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{
                            delay: revealDelay(0.18),
                            duration: revealDuration(0.32),
                            ease: EASE_FOLIO,
                          }}
                        >
                          &amp;
                        </motion.span>
                        <motion.span
                          className="max-w-full break-words text-[clamp(2.65rem,6.4dvh,3.65rem)]"
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: revealDelay(0.22),
                            duration: revealDuration(0.38),
                            ease: EASE_FOLIO,
                          }}
                        >
                          {partnerTwoDisplay}
                        </motion.span>
                      </h1>
                    </motion.header>

                    {/* Ornate Gold Keyhole Divider */}
                    <motion.div
                      className="my-[clamp(0.7rem,2dvh,1.25rem)] flex w-full justify-center"
                      initial={{ opacity: 0, scaleX: 0.55 }}
                      animate={{ opacity: 1, scaleX: 1 }}
                      transition={{
                        delay: revealDelay(0.26),
                        duration: revealDuration(0.38),
                        ease: EASE_FOLIO,
                      }}
                    >
                      <HeirloomFolioDivider className="h-3.5 w-[76%] max-w-[176px]" />
                    </motion.div>

                    {/* Wedding Date */}
                    <motion.p
                      className="font-editorial text-[clamp(1rem,2.15dvh,1.22rem)] font-semibold tracking-[0.07em] text-[#4A392B] tabular-nums"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: revealDelay(0.31),
                        duration: revealDuration(0.36),
                        ease: EASE_FOLIO,
                      }}
                    >
                      {content.weddingDate}
                    </motion.p>

                    {/* Wedding Venue & Place */}
                    <motion.div
                      className="mt-[clamp(0.45rem,1.4dvh,0.85rem)] flex flex-col items-center"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: revealDelay(0.36),
                        duration: revealDuration(0.36),
                        ease: EASE_FOLIO,
                      }}
                    >
                      <p className="font-editorial text-[clamp(1.02rem,2.2dvh,1.24rem)] font-semibold tracking-[0.05em] text-[#5C493A]">
                        {content.venueName}
                      </p>
                      {content.venueLocation.trim() && (
                        <p className="font-editorial mt-0.5 text-[clamp(0.8rem,1.65dvh,0.96rem)] tracking-[0.13em] text-[#9E7834] uppercase">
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
            SCROLLABLE 9-CHAPTER 3D GILDED KEEPSAKE & ANIME-CINEMA SUITE
           ========================================================== */}
        {phase === 'invitation' && (
          <GildedKeepsakeChapters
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
                key={isAtBottom ? 'gilded-scroll-up' : 'gilded-scroll-down'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{
                  duration: revealDuration(0.24),
                  ease: EASE_FOLIO,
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
                  className={PRIMARY_TEXT_CTA_CLASS}
                >
                  {isAtBottom ? 'Scroll Up' : 'Scroll Down'}
                </motion.button>
              </motion.div>
            ) : (
              <motion.button
                key="gilded-bottom-peek"
                type="button"
                onClick={revealPeekButton}
                aria-label="Show Scroll Down"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="group pointer-events-auto flex h-9 w-36 cursor-pointer items-end justify-center pb-1.5 focus-visible:outline-none"
              >
                <span className="h-[2px] w-8 rounded-full bg-[#B8934A]/75 transition-all duration-200 group-hover:w-12 group-hover:bg-[#4A392B]" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Top-left studio customization slot */}
      {topLeftSlot && (
        <div className="pt-safe absolute top-0 left-3 z-30">{topLeftSlot}</div>
      )}

      {/* Top-right Skip (during opening playback) & Music Toggle */}
      <div className="pt-safe absolute top-0 right-3 z-30 flex items-center gap-2">
        {phase === 'opening' && !awaitingTapToOpen && (
          <button
            type="button"
            onClick={beginKeepsakeHandoff}
            className="font-ui inline-flex min-h-[44px] items-center rounded-full border border-[#E4CCA0]/60 bg-[#3B2E22]/50 px-3.5 text-xs font-medium whitespace-nowrap text-[#FBF7EF]/95 backdrop-blur-md transition-colors duration-200 hover:bg-[#3B2E22]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4CCA0]"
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
            className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A660]/90 bg-[#FBF7EF]/88 text-[#4A392B] shadow-[0_6px_18px_rgba(62,50,40,0.22)] backdrop-blur-md transition-all duration-200 hover:bg-[#FBF7EF] active:scale-[0.95] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8934A]"
          >
            {isMusicActive ? (
              <span className="flex items-center gap-0.5" aria-hidden="true">
                <Volume2 className="h-4 w-4 text-[#9E7834]" />
                <span className="flex h-3 items-end gap-[2px]">
                  <span
                    className="animate-eq-bar w-[2px] rounded-full bg-[#B8934A]"
                    style={{ height: '7px', animationDelay: '0ms' }}
                  />
                  <span
                    className="animate-eq-bar w-[2px] rounded-full bg-[#4A392B]"
                    style={{ height: '11px', animationDelay: '180ms' }}
                  />
                </span>
              </span>
            ) : (
              <VolumeX className="h-4 w-4 text-[#5C493A]" />
            )}
          </button>
        )}
      </div>
    </div>
  );
};
