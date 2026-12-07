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
import { ArcanaOfTwoChapters } from './ArcanaOfTwoChapters';

interface ArcanaOfTwoRevealProps {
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

const EASE_TAROT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const STARDUST_PARTICLES = [
  { id: 1, left: '16%', bottom: '18%', size: 6, drift: '14px', duration: '6.6s', delay: '0.2s' },
  { id: 2, left: '84%', bottom: '20%', size: 5, drift: '-14px', duration: '7.4s', delay: '1.1s' },
  { id: 3, left: '26%', bottom: '10%', size: 4, drift: '10px', duration: '5.8s', delay: '2.0s' },
  { id: 4, left: '75%', bottom: '12%', size: 6, drift: '-12px', duration: '6.9s', delay: '0.7s' },
  { id: 5, left: '50%', bottom: '8%', size: 5, drift: '8px', duration: '7.8s', delay: '1.7s' },
];

export const ArcanaOfTwoReveal: React.FC<ArcanaOfTwoRevealProps> = ({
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
      .then(() => {
        setIsPlaying(true);
      })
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
    const onScroll = () => {
      setIsPastCover(el.scrollTop > 140);
    };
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
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#190B1F]">
      {/* Ambient Wedding Soundtrack */}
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
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E0B866]/85 bg-[#1C0C23]/88 text-[#F2D28B] shadow-[0_6px_18px_rgba(8,2,12,0.45)] backdrop-blur-md transition-transform active:scale-95"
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
        className={`relative h-[100dvh] w-full overflow-x-hidden overscroll-x-none touch-pan-y bg-gradient-to-b from-[#1A0B21] via-[#17091D] to-[#120718] ${
          showChapters ? 'overflow-y-auto' : 'overflow-y-hidden'
        }`}
      >
        {/* PERSISTENT PIXEL-ALIGNED HERO STAGE */}
        <section
          aria-label="Arcana of Two Wedding Invitation Cover"
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#16081C]"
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
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(224,184,102,0.08)_0%,rgba(22,8,28,0.68)_65%,rgba(14,4,19,0.92)_100%)]" />
          </div>

          {/* LAYER 1: Pixel-Aligned Final Tarot Card Artwork (Always Mounted Underneath Video) */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]">
            <img
              src={template.finalBloomFrameUrl}
              alt="Gilded plum-velvet and ivory tarot wedding invitation frame"
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* LAYER 2: Pixel-Aligned Opening Tarot Video (Pure Opacity Crossfade Into Layer 1) */}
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
              aria-label="Tap anywhere to open the Arcana of Two wedding invitation"
              initial={{ opacity: 1 }}
              animate={{ opacity: phase === 'opening' ? 1 : 0 }}
              transition={{ duration: 0.46, ease: EASE_TAROT }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
              }}
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 cursor-pointer lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <video
                key={`arcana-opening-video-${replayKey}`}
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
                  <span className="font-editorial animate-pulse text-sm font-medium tracking-[0.26em] text-[#FAF0DC] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                    Tap to Open
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {/* LAYER 3: Embedded Celestial Gold Starlight Veil During Handoff + Ambient Stardust */}
          {showCoverTypography && (
            <>
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0.55, scale: 0.94 }}
                animate={{ opacity: 0, scale: 1.08 }}
                transition={{ duration: 0.78, ease: EASE_TAROT }}
                className="pointer-events-none absolute inset-0 z-15 bg-[radial-gradient(circle_at_50%_46%,rgba(242,210,139,0.38)_0%,rgba(199,157,78,0.14)_36%,transparent_70%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-15 overflow-hidden"
              >
                {STARDUST_PARTICLES.map((p) => (
                  <span
                    key={p.id}
                    style={
                      {
                        left: p.left,
                        bottom: p.bottom,
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        '--star-drift-x': p.drift,
                        '--star-duration': p.duration,
                        '--star-delay': p.delay,
                      } as React.CSSProperties
                    }
                    className="animate-tarot-stardust absolute rounded-full bg-[#F2D28B] shadow-[0_0_12px_#E0B866]"
                  />
                ))}
              </div>
            </>
          )}

          {/* LAYER 4: Calibrated Parchment Safe-Area Editorial Typography */}
          {showCoverTypography && (
            <div
              data-edit-section="cover"
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-20 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <div className="animate-tarot-reveal-in absolute inset-x-[15.5%] top-[34.5%] bottom-[25.5%] flex flex-col items-center justify-between text-center">
                <p className="font-editorial whitespace-pre-line text-[11px] leading-[1.42] italic text-[#4E323D] sm:text-[12px]">
                  {content.introStanzaOne}
                </p>

                <div className="my-0.5 flex flex-col items-center">
                  <h1 className="font-editorial text-[24px] leading-none font-semibold tracking-[0.14em] text-[#28122B] uppercase sm:text-[27px]">
                    {content.partnerOne}
                  </h1>
                  <span className="font-script my-0.5 text-[22px] leading-none text-[#A37425]">
                    &amp;
                  </span>
                  <h1 className="font-editorial text-[24px] leading-none font-semibold tracking-[0.14em] text-[#28122B] uppercase sm:text-[27px]">
                    {content.partnerTwo}
                  </h1>
                </div>

                <p className="font-editorial whitespace-pre-line text-[10.5px] leading-[1.4] italic text-[#5B3B47] sm:text-[11.5px]">
                  {content.introStanzaTwo}
                </p>

                <div className="w-full space-y-0.5 border-y border-[#C79D4E]/45 py-1.5">
                  <p className="font-editorial text-[12px] font-semibold tracking-[0.06em] text-[#2B142E] sm:text-[13px]">
                    {content.weddingDate}
                  </p>
                  <p className="font-ui text-[10px] font-medium text-[#6B4B35]">
                    {content.weddingTime}
                  </p>
                </div>

                <div className="flex flex-col items-center">
                  <a
                    href={venueMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-editorial text-[12px] font-semibold text-[#2B142E] underline decoration-[#C79D4E]/60 underline-offset-2 transition-opacity hover:opacity-75 sm:text-[13px]"
                  >
                    {content.venueName}
                  </a>
                  <span className="font-ui text-[10px] tracking-[0.08em] text-[#6B4B35]">
                    {content.venueLocation}
                  </span>
                </div>
              </div>

              {/* Bottom Ornate Tarot Ribbon Plaque (Monogram & Celebration Note) */}
              <div className="pointer-events-none absolute inset-x-[25%] bottom-[15.2%] flex h-[5.2%] items-center justify-center text-center">
                <span className="font-editorial truncate text-[11px] font-semibold tracking-[0.22em] text-[#2B142E] uppercase">
                  {content.monogram} · THE LOVERS
                </span>
              </div>
            </div>
          )}
        </section>

        {/* Full Multi-Chapter 3D Tarot Suite */}
        {showChapters && (
          <ArcanaOfTwoChapters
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
          className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-medium tracking-[0.2em] text-[#F0CE84] uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] transition-opacity hover:opacity-80"
        >
          {isPastCover ? 'Scroll Up' : 'Scroll Down'}
        </button>
      )}
    </div>
  );
};
