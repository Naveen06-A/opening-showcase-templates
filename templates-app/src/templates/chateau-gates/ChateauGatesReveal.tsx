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
  ChateauLilyCrest,
  ChateauPetalMistLayer,
  EstateIronDivider,
} from './ChateauGatesArtwork';
import { ChateauGatesChapters } from './ChateauGatesChapters';

interface ChateauGatesRevealProps {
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

const EASE_MANOR = [0.22, 1, 0.36, 1] as const;
const TARGET_OPENING_SECONDS = 5.8;

const PRIMARY_TEXT_CTA_CLASS =
  'font-editorial inline-flex items-center justify-center whitespace-nowrap bg-transparent border-0 p-1 text-[13px] font-semibold tracking-[0.2em] uppercase text-[#24382E] [text-shadow:0_1px_12px_rgba(255,255,255,0.98),0_0_20px_rgba(244,247,243,0.95)] transition-all duration-200 hover:opacity-75 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4E725E]';

export const ChateauGatesReveal: React.FC<ChateauGatesRevealProps> = ({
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
  const scrollCueTimerRef = useRef<number | null>(null);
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

  // True 3D spatial tilt parallax on cover calligraphy
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothRotateY = useSpring(pointerX, { stiffness: 115, damping: 18 });
  const smoothRotateX = useSpring(pointerY, { stiffness: 115, damping: 18 });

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
      video.playbackRate = Math.min(
        2.4,
        Math.max(1.0, rawDuration / TARGET_OPENING_SECONDS),
      );
    }
  }, []);

  const armSafetyCap = useCallback(() => {
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
    }
    safetyTimerRef.current = window.setTimeout(() => {
      if (!hasEndedRef.current) beginSeamlessReveal();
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
            .catch(() => beginSeamlessReveal());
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

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      videoRef.current.muted = false;
      setVideoMuted(false);
    }

    return () => clearTimers();
  }, [replayKey, skipOpening, prefersReducedMotion, clearTimers]);

  const handleVideoTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (!video || hasEndedRef.current || awaitingTapToOpen) return;
    if (Number.isFinite(video.duration) && video.duration > 1) {
      const remaining =
        (video.duration - video.currentTime) / (video.playbackRate || 1);
      if (remaining <= 0.14) beginSeamlessReveal();
    }
  }, [awaitingTapToOpen, beginSeamlessReveal]);

  const handleToggleSound = useCallback(() => {
    const next = !soundOn;
    setSoundOn(next);
    soundOnRef.current = next;
    if (phase === 'opening' && videoRef.current) {
      videoRef.current.muted = !next;
      setVideoMuted(!next);
      return;
    }
    if (audioRef.current) {
      if (next) {
        audioRef.current.volume = 0.28;
        audioRef.current.loop = true;
        void audioRef.current.play().catch(() => {});
      } else {
        audioRef.current.pause();
      }
    }
  }, [soundOn, phase]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      if (scrollTop > 28) setHasScrolled(true);
      setIsAtBottom(
        scrollHeight > clientHeight + 48 &&
          scrollTop + clientHeight >= scrollHeight - 72,
      );
    };
    onScroll();
    container.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      container.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [phase]);

  const revealScrollCueTemporarily = useCallback(() => {
    setScrollCueRevealed(true);
    if (scrollCueTimerRef.current !== null) {
      window.clearTimeout(scrollCueTimerRef.current);
    }
    scrollCueTimerRef.current = window.setTimeout(
      () => setScrollCueRevealed(false),
      3200,
    );
  }, []);

  const handleScrollNavigation = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    if (isAtBottom) {
      container.scrollTo({ top: 0, behavior: 'smooth' });
      setScrollCueRevealed(false);
    } else {
      const step = Math.max(container.clientHeight * 0.88, 520);
      container.scrollTo({
        top: Math.min(
          container.scrollTop + step,
          container.scrollHeight - container.clientHeight,
        ),
        behavior: 'smooth',
      });
      if (hasScrolled) revealScrollCueTemporarily();
    }
  }, [isAtBottom, hasScrolled, revealScrollCueTemporarily]);

  const isScrollCueVisible = !hasScrolled || isAtBottom || scrollCueRevealed;
  const showCoverTypography =
    phase === 'transitioning' || phase === 'invitation';
  const showChapters = phase === 'invitation';

  return (
    <div className="relative h-[100dvh] w-full max-w-full overflow-hidden bg-[#E9EDE8] select-none">
      {content.musicEnabled && (
        <audio
          ref={audioRef}
          src={content.musicUrl}
          preload="auto"
          loop
          aria-label={content.musicTitle}
        />
      )}

      {topLeftSlot && (
        <div className="pointer-events-auto fixed top-[max(0.9rem,env(safe-area-inset-top))] left-[max(0.9rem,env(safe-area-inset-left))] z-30">
          {topLeftSlot}
        </div>
      )}

      {content.musicEnabled && (
        <div className="pointer-events-auto fixed top-[max(0.9rem,env(safe-area-inset-top))] right-[max(0.9rem,env(safe-area-inset-right))] z-30">
          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={soundOn ? 'Mute ambient music' : 'Play ambient music'}
            aria-pressed={soundOn}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#A9C0AE] bg-[#FAFBF8]/90 text-[#24382E] shadow-[0_6px_18px_rgba(36,56,46,0.16)] backdrop-blur-md transition-all hover:bg-white active:scale-[0.95]"
          >
            {soundOn ? (
              <span className="flex items-center gap-0.5" aria-hidden="true">
                <Volume2 className="h-4 w-4 text-[#3D5F4D]" />
                <span className="ml-0.5 flex h-3 items-end gap-[2px]">
                  <span className="animate-eq-bar h-full w-[2px] rounded-full bg-[#4E725E]" />
                  <span
                    className="animate-eq-bar h-full w-[2px] rounded-full bg-[#B89352]"
                    style={{ animationDelay: '0.25s' }}
                  />
                </span>
              </span>
            ) : (
              <VolumeX className="h-4 w-4 text-[#5D7267]" />
            )}
          </button>
        </div>
      )}

      {/* Vertical-only Scrollable Invitation Wrapper */}
      <div
        ref={scrollContainerRef}
        data-invitation-scroll="true"
        onClick={(e) => {
          if (phase === 'opening' || !hasScrolled || isAtBottom) return;
          const target = e.target as HTMLElement | null;
          if (target?.closest('button, a, input, textarea, select, label')) return;
          const rect = e.currentTarget.getBoundingClientRect();
          if (e.clientY >= rect.top + rect.height * 0.62) {
            revealScrollCueTemporarily();
          }
        }}
        className={`relative h-full w-full max-w-full overflow-x-hidden overscroll-x-none touch-pan-y ${
          showChapters ? 'overflow-y-auto scroll-smooth' : 'overflow-y-hidden'
        }`}
      >
        {/* FULL-SCREEN CHATEAU GATES & LILY CARD HERO */}
        <section
          aria-label="Château Gates Wedding Invitation Cover"
          onPointerMove={(e) => {
            if (prefersReducedMotion || phase !== 'invitation') return;
            const r = e.currentTarget.getBoundingClientRect();
            pointerX.set(((e.clientX - r.left) / r.width - 0.5) * 10);
            pointerY.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
          }}
          onPointerLeave={() => {
            pointerX.set(0);
            pointerY.set(0);
          }}
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#E9EDE8]"
        >
          {/* Ambient feathered desktop backdrop */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <img
              src={
                showCoverTypography
                  ? template.finalBloomFrameUrl
                  : template.openingPosterUrl
              }
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full scale-125 object-cover opacity-55 blur-3xl saturate-105 transition-opacity duration-500"
            />
          </div>

          {/* LAYER 1: Pixel-Aligned Final Embossed White Lily Card */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]">
            {!finalFrameFailed ? (
              <img
                src={template.finalBloomFrameUrl}
                alt="Embossed ivory wedding invitation card adorned with white lilies and soft celadon scrollwork"
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setFinalFrameFailed(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="h-full w-full bg-[#F5F7F3]" />
            )}
          </div>

          {/* LAYER 2: Pixel-Aligned Opening Estate Gates Video (pure opacity crossfade — zero jump) */}
          {!skipOpening && !prefersReducedMotion && phase !== 'invitation' && (
            <motion.div
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
              initial={{ opacity: 1 }}
              animate={{ opacity: phase === 'opening' ? 1 : 0 }}
              transition={{ duration: 0.42, ease: EASE_MANOR }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
              }}
            >
              <video
                key={`chateau-gates-video-${replayKey}`}
                ref={videoRef}
                src={template.openingVideoUrl}
                poster={template.openingPosterUrl}
                muted={videoMuted}
                playsInline
                preload="auto"
                onLoadedMetadata={() =>
                  videoRef.current && syncOpeningPlaybackRate(videoRef.current)
                }
                onPlay={() => {
                  if (videoRef.current) syncOpeningPlaybackRate(videoRef.current);
                  armSafetyCap();
                }}
                onTimeUpdate={handleVideoTimeUpdate}
                onEnded={beginSeamlessReveal}
                onError={beginSeamlessReveal}
                className="h-full w-full object-cover object-center"
                aria-label="French wrought-iron estate gates opening through rose arches and a marble fountain to an embossed lily invitation"
              />
            </motion.div>
          )}

          {/* Tap-Anywhere Trigger with pure text-only "Tap to Open" */}
          <AnimatePresence>
            {!skipOpening &&
              !prefersReducedMotion &&
              awaitingTapToOpen &&
              phase === 'opening' && (
                <motion.button
                  key="chateau-tap-to-open"
                  type="button"
                  onClick={handleTapToOpen}
                  aria-label="Tap anywhere on screen to open the Château Gates wedding invitation"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24, ease: EASE_MANOR }}
                  className="absolute inset-0 z-20 flex cursor-pointer items-center justify-center bg-transparent focus-visible:outline-none"
                >
                  <motion.span
                    animate={{ opacity: [0.84, 1, 0.84] }}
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

          {/* 3D Swinging Translucent Filigree Double-Gate Handoff Veil */}
          <AnimatePresence>
            {phase === 'transitioning' && !prefersReducedMotion && (
              <div
                key="chateau-gate-veil"
                className="origami-3d-stage pointer-events-none absolute inset-0 z-20 flex overflow-hidden"
                aria-hidden="true"
              >
                <motion.div
                  initial={{ rotateY: 0, opacity: 0.55 }}
                  animate={{ rotateY: -78, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.46, ease: EASE_MANOR }}
                  style={{ transformOrigin: 'left center' }}
                  className="h-full w-1/2 border-r border-[#8CA897]/70 bg-gradient-to-r from-[#DCE6DC]/40 to-[#FAFBF8]/25"
                />
                <motion.div
                  initial={{ rotateY: 0, opacity: 0.55 }}
                  animate={{ rotateY: 78, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.46, ease: EASE_MANOR }}
                  style={{ transformOrigin: 'right center' }}
                  className="h-full w-1/2 border-l border-[#8CA897]/70 bg-gradient-to-l from-[#DCE6DC]/40 to-[#FAFBF8]/25"
                />
              </div>
            )}
          </AnimatePresence>

          {showCoverTypography && (
            <div className="pointer-events-none absolute inset-0 z-20">
              <ChateauPetalMistLayer />
            </div>
          )}

          {/* LAYER 4: 3D SPATIAL COVER CALLIGRAPHY CENTERED CLEANLY INSIDE THE EMBOSSED LILY CARD */}
          {showCoverTypography && (
            <div className="origami-3d-stage pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-6 pt-[max(3rem,env(safe-area-inset-top))] pb-[max(3.6rem,env(safe-area-inset-bottom))]">
              <article
                key={`chateau-cover-${replayKey}`}
                data-edit-section="cover"
                aria-label="Wedding Invitation Cover"
                className="animate-chateau-gate-in origami-preserve-3d pointer-events-auto relative flex w-full max-w-[min(64vw,264px)] flex-col items-center justify-center px-3 py-4 text-center"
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
                >
                  <div style={{ transform: 'translateZ(24px)' }}>
                    <ChateauLilyCrest className="h-10 w-10" />
                  </div>

                  {content.monogram.trim() && (
                    <p
                      className="font-ui mt-1 text-[10px] font-semibold tracking-[0.26em] text-[#4E725E] uppercase"
                      style={{ transform: 'translateZ(20px)' }}
                    >
                      {content.monogram}
                    </p>
                  )}

                  <p
                    className="font-editorial mt-1.5 max-w-[228px] text-[12.5px] leading-snug whitespace-pre-line italic text-[#4A6256]"
                    style={{ transform: 'translateZ(18px)' }}
                  >
                    {content.introStanzaOne}
                  </p>

                  <div
                    className="mt-2.5 flex flex-col items-center"
                    style={{ transform: 'translateZ(34px)' }}
                  >
                    <h1 className="font-editorial text-[clamp(1.45rem,4.6vw,1.98rem)] font-semibold leading-none tracking-[0.16em] text-[#24382E] uppercase">
                      {content.partnerOne}
                    </h1>
                    <span className="font-script -my-1 text-[1.6rem] leading-none text-[#B89352]">
                      &amp;
                    </span>
                    <p className="font-editorial text-[clamp(1.45rem,4.6vw,1.98rem)] font-semibold leading-none tracking-[0.16em] text-[#24382E] uppercase">
                      {content.partnerTwo}
                    </p>
                  </div>

                  <div className="my-2" style={{ transform: 'translateZ(20px)' }}>
                    <EstateIronDivider className="h-3.5 w-32" />
                  </div>

                  <div
                    className="space-y-0.5"
                    style={{ transform: 'translateZ(16px)' }}
                  >
                    <p className="font-editorial text-[14px] font-semibold tracking-[0.04em] text-[#24382E]">
                      {content.weddingDate}
                    </p>
                    <p className="font-editorial text-[12px] italic text-[#4A6256]">
                      {content.weddingTime}
                    </p>
                    <p className="font-editorial pt-1 text-[13px] font-semibold text-[#385746]">
                      {content.venueName}
                    </p>
                    <p className="font-ui text-[9.5px] tracking-[0.15em] text-[#9A7840] uppercase">
                      {content.venueLocation}
                    </p>
                  </div>
                </motion.div>
              </article>
            </div>
          )}
        </section>

        {showChapters && (
          <ChateauGatesChapters
            templateId={template.id}
            content={content}
            onOpenRsvp={onOpenRsvp}
            onSubmitRsvp={onSubmitRsvp}
            onChangeLanguage={onChangeLanguage}
            onReplayOpening={onReplayOpening}
          />
        )}
      </div>

      <AnimatePresence>
        {showChapters && isScrollCueVisible && (
          <motion.div
            key="chateau-scroll-cue"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.24, ease: EASE_MANOR }}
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
