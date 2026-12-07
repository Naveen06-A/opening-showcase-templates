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
import { GrandOvertureChapters } from './GrandOvertureChapters';

interface GrandOvertureRevealProps {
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

const EASE_OVERTURE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const GrandOvertureReveal: React.FC<GrandOvertureRevealProps> = ({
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
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#26080D]">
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
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E2BC6C]/85 bg-[#2A080F]/92 text-[#F3D792] shadow-[0_6px_18px_rgba(12,2,5,0.55)] backdrop-blur-md transition-transform active:scale-95"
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
        className={`relative h-[100dvh] w-full overflow-x-hidden overscroll-x-none touch-pan-y bg-gradient-to-b from-[#2A080E] via-[#22060B] to-[#170407] ${
          showChapters ? 'overflow-y-auto' : 'overflow-y-hidden'
        }`}
      >
        {/* PERSISTENT PIXEL-ALIGNED HERO STAGE */}
        <section
          aria-label="Grand Overture Wedding Invitation Cover"
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#1D0509]"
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
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(243,215,146,0.12)_0%,rgba(29,5,9,0.68)_65%,rgba(16,2,5,0.92)_100%)]" />
          </div>

          {/* LAYER 1: Pixel-Aligned Final Royal Opera Artwork (Always Mounted Underneath Video) */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]">
            <img
              src={template.finalBloomFrameUrl}
              alt="Royal crimson opera curtains and crystal chandelier framing gilded parchment invitation"
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* LAYER 2: Pixel-Aligned Opening Opera Video (Pure Opacity Crossfade Into Layer 1) */}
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
              aria-label="Tap anywhere to open the Grand Overture wedding invitation"
              initial={{ opacity: 1 }}
              animate={{ opacity: phase === 'opening' ? 1 : 0 }}
              transition={{ duration: 0.46, ease: EASE_OVERTURE }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
              }}
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 cursor-pointer lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <video
                key={`overture-opening-video-${replayKey}`}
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
                  <span className="font-editorial animate-pulse text-sm font-medium tracking-[0.26em] text-[#FAF2E3] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.88)]">
                    Tap to Open
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {/* LAYER 3: Embedded Chandelier Spotlight Swell + Ambient Stage Cone */}
          {showCoverTypography && (
            <>
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0.56 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.78, ease: EASE_OVERTURE }}
                className="pointer-events-none absolute inset-0 z-15 bg-[radial-gradient(ellipse_at_top,rgba(255,236,178,0.44)_0%,rgba(164,29,48,0.14)_42%,transparent_74%)]"
              />
              <div
                aria-hidden="true"
                className="animate-stage-spotlight pointer-events-none absolute top-0 left-1/2 z-15 h-[58%] w-[135%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(243,215,146,0.2),rgba(136,22,39,0.06)_46%,transparent_74%)]"
              />
            </>
          )}

          {/* LAYER 4: Calibrated Safe-Area Typography Inside Opera Chandelier Arch */}
          {showCoverTypography && (
            <div
              data-edit-section="cover"
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-20 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <div className="animate-overture-reveal-in absolute inset-x-[15%] top-[21.5%] bottom-[21%] flex flex-col items-center justify-between text-center">
                <div className="flex flex-col items-center">
                  <span className="font-ui text-[9px] font-semibold tracking-[0.26em] text-[#8A1C2B] uppercase">
                    Grand Overture · {content.monogram}
                  </span>
                  <p className="font-editorial mt-2 whitespace-pre-line text-[11.5px] leading-[1.44] italic text-[#5B2730] sm:text-[12.5px]">
                    {content.introStanzaOne}
                  </p>
                </div>

                <div className="my-1 flex flex-col items-center">
                  <h1 className="font-editorial text-[26px] leading-none font-semibold tracking-[0.14em] text-[#350B13] uppercase sm:text-[29px]">
                    {content.partnerOne}
                  </h1>
                  <span className="font-script my-0.5 text-[24px] leading-none text-[#A37425]">
                    &amp;
                  </span>
                  <h1 className="font-editorial text-[26px] leading-none font-semibold tracking-[0.14em] text-[#350B13] uppercase sm:text-[29px]">
                    {content.partnerTwo}
                  </h1>
                </div>

                <p className="font-editorial whitespace-pre-line text-[11px] leading-[1.42] italic text-[#612D35] sm:text-[12px]">
                  {content.introStanzaTwo}
                </p>

                <div className="w-full space-y-0.5 border-y border-[#C79B4B]/50 py-2">
                  <p className="font-editorial text-[13px] font-semibold tracking-[0.06em] text-[#350B13] sm:text-[14px]">
                    {content.weddingDate}
                  </p>
                  <p className="font-ui text-[10.5px] font-medium text-[#7C5420]">
                    {content.weddingTime}
                  </p>
                </div>

                <div className="flex flex-col items-center">
                  <a
                    href={venueMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-editorial text-[13px] font-semibold text-[#350B13] underline decoration-[#C79B4B]/70 underline-offset-2 transition-opacity hover:opacity-75 sm:text-[14px]"
                  >
                    {content.venueName}
                  </a>
                  <span className="font-ui text-[10.5px] tracking-[0.08em] text-[#7A5422]">
                    {content.venueLocation}
                  </span>
                </div>

                <p className="font-ui text-[9px] font-semibold tracking-[0.22em] text-[#8A1C2B] uppercase">
                  {content.celebrationDetails}
                </p>
              </div>
            </div>
          )}
        </section>

        {showChapters && (
          <GrandOvertureChapters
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
          className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-medium tracking-[0.2em] text-[#F3D792] uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.88)] transition-opacity hover:opacity-80"
        >
          {isPastCover ? 'Scroll Up' : 'Scroll Down'}
        </button>
      )}
    </div>
  );
};
