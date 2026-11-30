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
  EmeraldLilyDivider,
  EmeraldPollenLayer,
  ImperialFiligreeCrest,
} from './EmeraldIrisArtwork';
import { EmeraldIrisChapters } from './EmeraldIrisChapters';

interface EmeraldIrisApertureProps {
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

const EASE_IRIS: [number, number, number, number] = [0.22, 1, 0.36, 1];
/** Scales the 8.35s mechanical iris opening smoothly into ~4.6s */
const TARGET_OPENING_SECONDS = 4.6;
const MAX_OPENING_CAP_MS = 5100;

/** Pure text-only editorial trigger matching the refined zero-box requirement */
const PRIMARY_TEXT_CTA_CLASS =
  'font-editorial inline-flex min-h-[44px] cursor-pointer items-center justify-center bg-transparent px-4 text-xs font-semibold tracking-[0.24em] whitespace-nowrap text-[#123D2B] uppercase [text-shadow:0_1px_12px_rgba(255,252,244,0.98),0_0_4px_rgba(255,252,244,0.96)] transition-all duration-200 hover:text-[#9A7428] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A048]';

export const EmeraldIrisAperture: React.FC<EmeraldIrisApertureProps> = ({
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

  // Interactive 3D parallax tilt for the porcelain lily cover typography
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const smoothRotateX = useSpring(rawRotateX, { stiffness: 150, damping: 20, mass: 0.6 });
  const smoothRotateY = useSpring(rawRotateY, { stiffness: 150, damping: 20, mass: 0.6 });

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
      videoEl.playbackRate = Math.min(2.1, videoEl.duration / TARGET_OPENING_SECONDS);
    } else {
      videoEl.playbackRate = 1;
    }
  }, []);

  /**
   * Pixel-locked 1:1 handoff from the final porcelain white-lily card frame
   * into the interactive cover with zero scale shift or flash jump.
   */
  const beginIrisHandoff = useCallback(() => {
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
      beginIrisHandoff();
    }, MAX_OPENING_CAP_MS);
  }, [beginIrisHandoff]);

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

  // Strict vertical scroll tracking for auto-hiding Scroll Down / Scroll Up trigger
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
    if (!awaitingTapToOpen) return;
    const videoEl = videoRef.current;
    setAwaitingTapToOpen(false);
    if (!videoEl) {
      beginIrisHandoff();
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
            beginIrisHandoff();
          });
      });
  }, [
    armFiveSecondSafetyCap,
    awaitingTapToOpen,
    beginIrisHandoff,
    content.musicEnabled,
    syncFiveSecondPlaybackRate,
  ]);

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

    // Right as the rising porcelain lily card settles (~76% of the 8.35s video),
    // bloom the couple's imperial emerald & gold typography seamlessly inside it
    if (progress >= 0.76 && !coverRevealed && phase === 'opening') {
      setCoverRevealed(true);
    }

    // Complete pixel-locked dissolve cleanly before end-of-stream stall
    if (progress >= 0.93 && phase === 'opening') {
      beginIrisHandoff();
    }
  }, [beginIrisHandoff, coverRevealed, phase]);

  const handleVideoEnded = useCallback(() => {
    beginIrisHandoff();
  }, [beginIrisHandoff]);

  const handleVideoError = useCallback(() => {
    beginIrisHandoff();
  }, [beginIrisHandoff]);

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
      rawRotateY.set(px * 10);
      rawRotateX.set(-py * 10);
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

  const partnerOneDisplay = formatScriptDisplayName(content.partnerOne) || 'Eleanor';
  const partnerTwoDisplay = formatScriptDisplayName(content.partnerTwo) || 'Sebastian';

  const revealDelay = (seconds: number) => (prefersReducedMotion ? 0 : seconds);
  const revealDuration = (seconds: number) => (prefersReducedMotion ? 0.01 : seconds);

  return (
    <div
      className="relative h-[100dvh] w-full overflow-hidden bg-[#0E2E21] select-none"
      data-template-id={template.id}
      data-opening-phase={phase}
    >
      {/* Ultra-thin emerald & 24k gold vertical reading progress bar */}
      {phase === 'invitation' && (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-40 h-[2.5px] bg-[#164632]/40"
          aria-hidden="true"
        >
          <div
            className="h-full origin-left bg-gradient-to-r from-[#C9A048] via-[#F5DFA0] to-[#266B4F] transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      )}

      {/* Strict Vertical-Only Scroll Container (NO horizontal/side scroll) */}
      <div
        ref={scrollContainerRef}
        className={`relative h-full w-full min-h-0 overflow-x-clip overscroll-x-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          isScrollable
            ? 'animate-bloom-burst touch-pan-y overflow-y-auto overscroll-y-contain scroll-smooth'
            : 'touch-none overflow-y-hidden'
        }`}
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {/* ==========================================================
            FULL-SCREEN HERO VIEWPORT (100vw x 100dvh)
            Tap/Touch Anywhere -> 5-Second Mechanical Iris Opening ->
            Zero-Jump Pixel-Locked Dissolve -> Imperial Lily Cover
           ========================================================== */}
        <div
          onPointerMove={showCoverTypography ? handleCoverPointerMove : undefined}
          onPointerLeave={showCoverTypography ? handleCoverPointerLeave : undefined}
          className="origami-3d-stage relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#0E2E21]"
        >
          {/* Ambient Emerald & Porcelain Edge Extension Backdrop for wide displays */}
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
              className="h-full w-full scale-115 object-cover object-center opacity-85 blur-2xl brightness-[0.88] saturate-[1.05] transition-opacity duration-500"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 50%, rgba(250,245,234,0.06) 0%, rgba(14,46,33,0.45) 72%, rgba(8,29,20,0.72) 100%)',
              }}
            />
          </div>

          {/* LAYER 1: Preloaded Pixel-Locked Opened Porcelain Lily Card (1:1 scale) */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.64))]">
            {!finalFrameFailed ? (
              <img
                src={template.finalBloomFrameUrl}
                alt="Sculpted ivory porcelain wedding card framed by antique gold trim and white lilies"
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
                    'radial-gradient(circle at 50% 48%, #FAF5EA 0%, #EFE5D1 60%, #D9C7A3 100%)',
                }}
              />
            )}
          </div>

          {/* LAYER 2: Opening video layer is visual-only; only the explicit tap trigger starts playback. */}
          {!skipOpening && !prefersReducedMotion && phase !== 'invitation' && (
            <motion.div
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.64))]"
              initial={{ opacity: 1 }}
              animate={{
                opacity: phase === 'opening' ? 1 : 0,
              }}
              transition={{ duration: 0.19, ease: 'easeOut' }}
              style={{
                pointerEvents: 'none', // Video must never intercept unrelated user clicks.
                willChange: 'opacity',
              }}
            >
              <video
                key={`emerald-opening-video-${replayKey}`}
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
                aria-label="Gilded mechanical iris opening over emerald velvet to reveal a white lily invitation card"
              />
            </motion.div>
          )}

          {/* FULL-SCREEN TOUCH/TAP-ANYWHERE OPENING TRIGGER (covers entire viewport while waiting) */}
          <AnimatePresence>
            {awaitingTapToOpen && phase === 'opening' && (
              <motion.button
                key="emerald-tap-anywhere-open"
                type="button"
                onClick={handleTapToOpen}
                aria-label="Tap anywhere on screen to open the wedding invitation"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 1.03 }}
                transition={{ duration: 0.24, ease: EASE_IRIS }}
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
                  className={`${PRIMARY_TEXT_CTA_CLASS} pointer-events-none absolute top-[74%] left-1/2 -translate-x-1/2 -translate-y-1/2`}
                >
                  Tap to Open
                </motion.span>
              </motion.button>
            )}
          </AnimatePresence>

          {/* LAYER 3: Rising Golden Pollen & Emerald Sparkle Atmosphere */}
          {showCoverTypography && (
            <motion.div
              className="pointer-events-none absolute inset-0 z-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: revealDelay(0.08),
                duration: revealDuration(0.5),
                ease: EASE_IRIS,
              }}
            >
              <EmeraldPollenLayer />
            </motion.div>
          )}

          {/* LAYER 4: 3D IMPERIAL EMERALD & GOLD COVER TYPOGRAPHY INSIDE THE PORCELAIN LILY CARD */}
          {showCoverTypography && (
            <div className="origami-3d-stage pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-6 pt-[max(3.8rem,env(safe-area-inset-top))] pb-[max(4.6rem,env(safe-area-inset-bottom))]">
              <article
                key={`emerald-cover-${replayKey}`}
                aria-label="Wedding Invitation Cover"
                className="animate-gilded-folio-in origami-preserve-3d pointer-events-auto relative flex max-h-[60dvh] w-full max-w-[min(68vw,310px)] flex-col items-center justify-center px-4 py-6 text-center"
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
                  {/* Soft porcelain radial halo for razor-sharp readability */}
                  <div
                    className="pointer-events-none absolute -inset-x-4 -inset-y-5 rounded-[32px]"
                    aria-hidden="true"
                    style={{
                      background:
                        'radial-gradient(ellipse 76% 72% at 50% 50%, rgba(250,245,234,0.78) 0%, rgba(250,245,234,0.34) 58%, rgba(250,245,234,0) 100%)',
                    }}
                  />

                  {/* Elevated 3D Imperial Emerald & Gold Medallion Crest */}
                  <motion.div
                    className="relative z-10 mb-[clamp(0.5rem,1.6dvh,0.95rem)]"
                    style={{ transform: 'translateZ(24px)' }}
                    initial={{ opacity: 0, scale: 0.85, rotate: -24 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{
                      delay: revealDelay(0.04),
                      duration: revealDuration(0.52),
                      ease: EASE_IRIS,
                    }}
                  >
                    <ImperialFiligreeCrest className="h-12 w-12 drop-shadow-[0_6px_12px_rgba(14,52,36,0.22)]" />
                  </motion.div>

                  {/* Foreground 3D Layer: Couple Names · Date · Venue */}
                  <div
                    className="relative z-10 flex w-full flex-col items-center text-center"
                    style={{ transform: 'translateZ(34px)' }}
                  >
                    <motion.header
                      className="flex w-full flex-col items-center"
                      initial={{ opacity: 0, scale: 0.95, y: 7 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{
                        delay: revealDelay(0.1),
                        duration: revealDuration(0.42),
                        ease: EASE_IRIS,
                      }}
                    >
                      <h1 className="font-script flex flex-col items-center leading-[0.94] text-[#123D2B] drop-shadow-[0_2px_6px_rgba(255,252,244,0.95)]">
                        <span className="max-w-full break-words text-[clamp(2.65rem,6.4dvh,3.65rem)]">
                          {partnerOneDisplay}
                        </span>
                        <span className="font-editorial my-[0.04em] text-[clamp(1.1rem,2.4dvh,1.4rem)] font-normal italic text-[#B58D3D]">
                          &amp;
                        </span>
                        <span className="max-w-full break-words text-[clamp(2.65rem,6.4dvh,3.65rem)]">
                          {partnerTwoDisplay}
                        </span>
                      </h1>
                    </motion.header>

                    {/* Florentine Lily Divider */}
                    <motion.div
                      className="my-[clamp(0.7rem,2dvh,1.25rem)] flex w-full justify-center"
                      initial={{ opacity: 0, scaleX: 0.5 }}
                      animate={{ opacity: 1, scaleX: 1 }}
                      transition={{
                        delay: revealDelay(0.22),
                        duration: revealDuration(0.38),
                        ease: EASE_IRIS,
                      }}
                    >
                      <EmeraldLilyDivider className="h-3.5 w-[76%] max-w-[180px]" variant="light" />
                    </motion.div>

                    {/* Wedding Date */}
                    <motion.p
                      className="font-editorial text-[clamp(1rem,2.15dvh,1.22rem)] font-semibold tracking-[0.07em] text-[#123D2B] tabular-nums"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: revealDelay(0.28),
                        duration: revealDuration(0.36),
                        ease: EASE_IRIS,
                      }}
                    >
                      {content.weddingDate}
                    </motion.p>

                    {/* Venue & City */}
                    <motion.div
                      className="mt-[clamp(0.45rem,1.4dvh,0.85rem)] flex flex-col items-center"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: revealDelay(0.34),
                        duration: revealDuration(0.36),
                        ease: EASE_IRIS,
                      }}
                    >
                      <p className="font-editorial text-[clamp(1.02rem,2.2dvh,1.24rem)] font-semibold tracking-[0.05em] text-[#284D3C]">
                        {content.venueName}
                      </p>
                      {content.venueLocation.trim() && (
                        <p className="font-editorial mt-0.5 text-[clamp(0.8rem,1.65dvh,0.96rem)] tracking-[0.13em] text-[#9A7428] uppercase">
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
            SCROLLABLE 9-CHAPTER IMPERIAL EMERALD & FLORENTINE LILY SUITE
           ========================================================== */}
        {phase === 'invitation' && (
          <EmeraldIrisChapters
            templateId={template.id}
            content={content}
            onOpenRsvp={onOpenRsvp}
            onSubmitRsvp={onSubmitRsvp}
            onReplayOpening={onReplayOpening}
          />
        )}
      </div>

      {/* Smart Auto-Hide Pure Text "Scroll Down" / "Scroll Up" Navigation */}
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
                key={isAtBottom ? 'emerald-scroll-up' : 'emerald-scroll-down'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{
                  duration: revealDuration(0.24),
                  ease: EASE_IRIS,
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
                  className={
                    isAtBottom
                      ? 'font-editorial inline-flex min-h-[44px] cursor-pointer items-center justify-center bg-transparent px-4 text-xs font-semibold tracking-[0.24em] whitespace-nowrap text-[#F5DFA0] uppercase [text-shadow:0_2px_12px_rgba(8,29,20,0.95)] transition-all duration-200 hover:text-[#FFF8E2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A048]'
                      : PRIMARY_TEXT_CTA_CLASS
                  }
                >
                  {isAtBottom ? 'Scroll Up' : 'Scroll Down'}
                </motion.button>
              </motion.div>
            ) : (
              <motion.button
                key="emerald-bottom-peek"
                type="button"
                onClick={revealPeekButton}
                aria-label="Show Scroll Down"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="group pointer-events-auto flex h-9 w-36 cursor-pointer items-end justify-center pb-1.5 focus-visible:outline-none"
              >
                <span className="h-[2px] w-8 rounded-full bg-[#D6B05B]/80 transition-all duration-200 group-hover:w-12 group-hover:bg-[#F5DFA0]" />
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
            onClick={beginIrisHandoff}
            className="font-ui inline-flex min-h-[44px] items-center rounded-full border border-[#E4C476]/60 bg-[#0B2A1E]/65 px-3.5 text-xs font-medium whitespace-nowrap text-[#FAF5EA] backdrop-blur-md transition-colors duration-200 hover:bg-[#0B2A1E]/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C476]"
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
            className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#D6B05B]/90 bg-[#0F3526]/88 text-[#F5DFA0] shadow-[0_6px_18px_rgba(6,22,15,0.34)] backdrop-blur-md transition-all duration-200 hover:bg-[#164632] active:scale-[0.95] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C476]"
          >
            {isMusicActive ? (
              <span className="flex items-center gap-0.5" aria-hidden="true">
                <Volume2 className="h-4 w-4 text-[#F5DFA0]" />
                <span className="flex h-3 items-end gap-[2px]">
                  <span
                    className="animate-eq-bar w-[2px] rounded-full bg-[#F5DFA0]"
                    style={{ height: '7px', animationDelay: '0ms' }}
                  />
                  <span
                    className="animate-eq-bar w-[2px] rounded-full bg-[#C9A048]"
                    style={{ height: '11px', animationDelay: '180ms' }}
                  />
                </span>
              </span>
            ) : (
              <VolumeX className="h-4 w-4 text-[#E4C476]" />
            )}
          </button>
        )}
      </div>
    </div>
  );
};
