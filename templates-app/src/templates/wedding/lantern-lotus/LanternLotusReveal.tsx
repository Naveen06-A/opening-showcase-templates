import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
  OpeningPhase,
  RsvpSubmission,
  SupportedLanguage,
} from '../../../types/invitation';
import { buildMapsUrl } from '../../registry';
import { LanternLotusChapters } from './LanternLotusChapters';

interface LanternLotusRevealProps {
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

const EASE_LANTERN: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FLOATING_LANTERNS = [
  { id: 1, left: '14%', bottom: '12%', size: 12, drift: '14px', duration: '7.4s', delay: '0.2s' },
  { id: 2, left: '84%', bottom: '16%', size: 10, drift: '-12px', duration: '8.2s', delay: '1.1s' },
  { id: 3, left: '24%', bottom: '6%', size: 9, drift: '10px', duration: '6.8s', delay: '2.1s' },
  { id: 4, left: '74%', bottom: '8%', size: 11, drift: '-14px', duration: '7.9s', delay: '0.7s' },
];

export const LanternLotusReveal: React.FC<LanternLotusRevealProps> = ({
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
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [phase, setPhase] = useState<OpeningPhase>(
    skipOpening ? 'invitation' : 'opening',
  );
  const [hasStarted, setHasStarted] = useState(skipOpening);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoDuration, setVideoDuration] = useState(10);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isPastCover, setIsPastCover] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const handoffTriggeredRef = useRef(false);
  const handoffTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setPrefersReducedMotion(mq.matches);
      if (mq.matches) {
        handoffTriggeredRef.current = true;
        setPhase('invitation');
        setHasStarted(true);
      }
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    onPhaseChange?.(phase);
  }, [phase, onPhaseChange]);

  useEffect(() => {
    if (skipOpening || prefersReducedMotion) {
      if (handoffTimerRef.current) window.clearTimeout(handoffTimerRef.current);
      handoffTriggeredRef.current = true;
      setPhase('invitation');
      setHasStarted(true);
      setIsPlaying(false);
    }
  }, [skipOpening, prefersReducedMotion]);

  useEffect(() => {
    if (skipOpening || prefersReducedMotion) return;
    if (handoffTimerRef.current) window.clearTimeout(handoffTimerRef.current);
    handoffTriggeredRef.current = false;
    setPhase('opening');
    setHasStarted(false);
    setIsPlaying(false);
    setIsPastCover(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    const video = videoRef.current;
    if (video) {
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        // Ignore seek before metadata ready
      }
    }
    return () => {
      if (handoffTimerRef.current) window.clearTimeout(handoffTimerRef.current);
    };
  }, [replayKey, skipOpening, prefersReducedMotion]);

  const beginSeamlessReveal = useCallback(() => {
    if (handoffTriggeredRef.current) return;
    handoffTriggeredRef.current = true;
    setPhase('transitioning');
    handoffTimerRef.current = window.setTimeout(() => {
      setPhase('invitation');
      setIsPlaying(false);
    }, 460);
  }, []);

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

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || handoffTriggeredRef.current) return;
    const duration =
      Number.isFinite(video.duration) && video.duration > 1
        ? video.duration
        : videoDuration;
    if (duration - video.currentTime <= 0.22) {
      beginSeamlessReveal();
    }
  };

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isMusicPlaying) {
      audio.pause();
      setIsMusicPlaying(false);
    } else {
      audio.volume = 0.42;
      audio
        .play()
        .then(() => setIsMusicPlaying(true))
        .catch(() => setIsMusicPlaying(false));
    }
  }, [isMusicPlaying]);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el || phase !== 'invitation') return;
    const onScroll = () => setIsPastCover(el.scrollTop > 140);
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [phase]);

  const handleScrollCue = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    if (isPastCover) {
      el.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      el.scrollTo({ top: el.clientHeight * 0.94, behavior: 'smooth' });
    }
  };

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  const showCoverTypography =
    phase === 'transitioning' || phase === 'invitation';
  const showChapters = phase === 'invitation';

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#0B172C]">
      {content.musicEnabled && content.musicUrl && (
        <audio ref={audioRef} src={content.musicUrl} loop preload="none" />
      )}

      {/* Top Floating Controls */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 pt-4">
        <div className="pointer-events-auto">{topLeftSlot}</div>

        {content.musicEnabled && showChapters && (
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={isMusicPlaying ? 'Mute ambient music' : 'Play ambient music'}
            title={content.musicTitle}
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F7B955]/85 bg-[#0D1A33]/90 text-[#FFDF9E] shadow-[0_6px_18px_rgba(4,9,20,0.55)] backdrop-blur-md transition-transform active:scale-95"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" />
            )}
          </button>
        )}
      </div>

      {/* SINGLE PERSISTENT CONTINUOUS STAGE + SCROLLABLE SUITE */}
      <div
        ref={scrollContainerRef}
        data-invitation-scroll
        className={`relative h-[100dvh] w-full overflow-x-hidden overscroll-x-none touch-pan-y bg-gradient-to-b from-[#0C1830] via-[#0A1529] to-[#07101F] ${
          showChapters ? 'overflow-y-auto' : 'overflow-y-hidden'
        }`}
      >
        {/* PERSISTENT PIXEL-ALIGNED HERO STAGE */}
        <section
          aria-label="Lantern Lotus Wedding Invitation Cover"
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#091325]"
        >
          {/* LAYER 0: Desktop Atmospheric Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <img
              src={
                showCoverTypography || hasStarted
                  ? template.finalBloomFrameUrl
                  : template.openingPosterUrl
              }
              alt=""
              className="h-full w-full scale-110 object-cover object-center opacity-40 blur-3xl saturate-125"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(247,185,85,0.1)_0%,rgba(9,19,37,0.68)_64%,rgba(5,12,24,0.92)_100%)]" />
          </div>

          {/* LAYER 1: Pixel-Aligned Final Lantern Lotus Artwork (Always Mounted Underneath Video) */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]">
            <img
              src={template.finalBloomFrameUrl}
              alt="Golden arched lotus parchment framed by floating sky lanterns"
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* LAYER 2: Pixel-Aligned Opening Floating Lantern Video (Pure Opacity Crossfade Into Layer 1) */}
          {!skipOpening && !prefersReducedMotion && phase !== 'invitation' && (
            <motion.div
              onClick={handleStartOpening}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleStartOpening();
                }
              }}
              aria-label="Tap anywhere to open the Lantern Lotus wedding invitation"
              initial={{ opacity: 1 }}
              animate={{ opacity: phase === 'opening' ? 1 : 0 }}
              transition={{ duration: 0.46, ease: EASE_LANTERN }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
              }}
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 cursor-pointer lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <video
                key={`lantern-opening-video-${replayKey}`}
                ref={videoRef}
                src={template.openingVideoUrl}
                poster={template.openingPosterUrl}
                playsInline
                preload="auto"
                onLoadedMetadata={(e) => {
                  const dur = e.currentTarget.duration;
                  if (Number.isFinite(dur) && dur > 1) setVideoDuration(dur);
                }}
                onTimeUpdate={handleTimeUpdate}
                onEnded={beginSeamlessReveal}
                className="h-full w-full object-cover object-center"
              />

              {/* Pure Text-Only Tap to Open Cue */}
              {!hasStarted && !isPlaying && (
                <div className="pointer-events-none absolute inset-x-0 bottom-[10%] flex justify-center">
                  <span className="font-editorial animate-pulse text-sm font-medium tracking-[0.26em] text-[#FAF0DA] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                    Tap to Open
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {/* LAYER 3: Embedded Lantern Golden Luminescence Veil + Ambient Rising Sky Lantern Orbs */}
          {showCoverTypography && (
            <>
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0.52, scale: 0.94 }}
                animate={{ opacity: 0, scale: 1.08 }}
                transition={{ duration: 0.78, ease: EASE_LANTERN }}
                className="pointer-events-none absolute inset-0 z-15 bg-[radial-gradient(circle_at_50%_62%,rgba(255,223,158,0.44)_0%,rgba(245,158,63,0.14)_36%,transparent_72%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-15 overflow-hidden"
              >
                {FLOATING_LANTERNS.map((l) => (
                  <span
                    key={l.id}
                    style={
                      {
                        left: l.left,
                        bottom: l.bottom,
                        width: `${l.size}px`,
                        height: `${Math.round(l.size * 1.3)}px`,
                        '--lantern-drift-x': l.drift,
                        '--lantern-duration': l.duration,
                        '--lantern-delay': l.delay,
                      } as React.CSSProperties
                    }
                    className="animate-sky-lantern-float absolute rounded-t-full rounded-b-md bg-gradient-to-b from-[#F59E3F] to-[#FFF4C9] shadow-[0_0_16px_#F7B955]"
                  />
                ))}
              </div>
            </>
          )}

          {/* LAYER 4: Exact Safe-Area Typography Above Floating Center Lantern & Below Top Lotus */}
          {showCoverTypography && (
            <div
              data-edit-section="cover"
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-20 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <div className="animate-lantern-reveal-in absolute inset-x-[15.5%] top-[24.5%] bottom-[35.5%] flex flex-col items-center justify-between text-center">
                <p className="font-editorial whitespace-pre-line text-[11px] leading-[1.42] italic text-[#634323] sm:text-[12px]">
                  {content.introStanzaOne}
                </p>

                <div className="my-0.5 flex flex-col items-center">
                  <h1 className="font-editorial text-[24px] leading-none font-semibold tracking-[0.14em] text-[#352010] uppercase sm:text-[27px]">
                    {content.partnerOne}
                  </h1>
                  <span className="font-script my-0.5 text-[22px] leading-none text-[#B87424]">
                    &amp;
                  </span>
                  <h1 className="font-editorial text-[24px] leading-none font-semibold tracking-[0.14em] text-[#352010] uppercase sm:text-[27px]">
                    {content.partnerTwo}
                  </h1>
                </div>

                <p className="font-editorial whitespace-pre-line text-[10.5px] leading-[1.38] italic text-[#6B4A27] sm:text-[11.5px]">
                  {content.introStanzaTwo}
                </p>

                <div className="w-full space-y-0.5 border-y border-[#C79346]/45 py-1.5">
                  <p className="font-editorial text-[12px] font-semibold tracking-[0.06em] text-[#382210] sm:text-[13px]">
                    {content.weddingDate}
                  </p>
                  <p className="font-ui text-[10px] font-medium text-[#7B552C]">
                    {content.weddingTime}
                  </p>
                </div>

                <div className="flex flex-col items-center">
                  <a
                    href={venueMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-editorial text-[12px] font-semibold text-[#352010] underline decoration-[#C79346]/65 underline-offset-2 transition-opacity hover:opacity-75 sm:text-[13px]"
                  >
                    {content.venueName}
                  </a>
                  <span className="font-ui text-[10px] tracking-[0.08em] text-[#7B552C]">
                    {content.venueLocation}
                  </span>
                </div>
              </div>
            </div>
          )}
        </section>

        {showChapters && (
          <LanternLotusChapters
            templateId={template.id}
            content={content}
            onSubmitRsvp={onSubmitRsvp}
            onOpenRsvp={onOpenRsvp}
            onChangeLanguage={onChangeLanguage}
            onReplayOpening={onReplayOpening}
          />
        )}
      </div>

      {/* Pure Text-Only Scroll Down / Scroll Up Cue */}
      {showChapters && (
        <button
          type="button"
          onClick={handleScrollCue}
          aria-label={isPastCover ? 'Scroll back to top' : 'Scroll down to details'}
          className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-medium tracking-[0.2em] text-[#FFDF9E] uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] transition-opacity hover:opacity-80"
        >
          {isPastCover ? 'Scroll Up' : 'Scroll Down'}
        </button>
      )}
    </div>
  );
};
