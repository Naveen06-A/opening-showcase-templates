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
import { useZeroLagOpening } from '../../../hooks/useZeroLagOpening';
import { CosmicOrbitChapters } from './CosmicOrbitChapters';

interface CosmicOrbitRevealProps {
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

const EASE_COSMIC: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const CosmicOrbitReveal: React.FC<CosmicOrbitRevealProps> = ({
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
  const {
    videoRef,
    phase,
    hasStarted,
    isPlaying,
    prefersReducedMotion,
    showCoverTypography,
    showChapters,
    handleStartOpening,
    beginSeamlessReveal,
  } = useZeroLagOpening({
    finalFrameUrl: template.finalBloomFrameUrl,
    replayKey,
    skipOpening,
    onPhaseChange,
  });

  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isPastCover, setIsPastCover] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollContainerRef.current && phase === 'opening') {
      scrollContainerRef.current.scrollTop = 0;
      setIsPastCover(false);
    }
  }, [phase, replayKey]);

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

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#090418]">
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
            aria-label={isMusicPlaying ? 'Mute cosmic music' : 'Play cosmic music'}
            title={content.musicTitle}
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#38E8FF]/85 bg-[#0D0722]/90 text-[#5CF0FF] shadow-[0_6px_20px_rgba(56,232,255,0.28)] backdrop-blur-md transition-transform active:scale-95"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" />
            )}
          </button>
        )}
      </div>

      {/* SINGLE PERSISTENT ZERO-LAG STAGE + SCROLLABLE COSMIC SUITE */}
      <div
        ref={scrollContainerRef}
        data-invitation-scroll
        className={`relative h-[100dvh] w-full overflow-x-hidden overscroll-x-none touch-pan-y bg-gradient-to-b from-[#090418] via-[#0C0521] to-[#060212] ${
          showChapters ? 'overflow-y-auto' : 'overflow-y-hidden'
        }`}
      >
        <section
          aria-label="Cosmic Orbit Birthday Invitation Cover"
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#080315]"
        >
          {/* LAYER 0: Desktop Nebula Backdrop */}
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
              className="h-full w-full scale-110 object-cover object-center opacity-45 blur-3xl saturate-150"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(56,232,255,0.12)_0%,rgba(12,5,32,0.72)_65%,rgba(6,2,18,0.95)_100%)]" />
          </div>

          {/* LAYER 1: Pixel-Locked Final Galaxy Hologram Frame */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]">
            <img
              src={template.finalBloomFrameUrl}
              alt="Glowing neon ringed galaxy planet projecting a cyan holographic birthday screen"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* LAYER 2: Pixel-Locked Cosmic Planet Video (Zero-Lag Pure Opacity Crossfade) */}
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
              aria-label="Tap anywhere to launch the Cosmic Orbit birthday invitation"
              initial={{ opacity: 1 }}
              animate={{ opacity: phase === 'opening' ? 1 : 0 }}
              transition={{ duration: 0.42, ease: EASE_COSMIC }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
                transform: 'translateZ(0)',
              }}
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 cursor-pointer lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <video
                key={`cosmic-opening-video-${replayKey}`}
                ref={videoRef}
                src={template.openingVideoUrl}
                poster={template.openingPosterUrl}
                playsInline
                preload="auto"
                onEnded={beginSeamlessReveal}
                className="h-full w-full object-cover object-center"
              />

              {!hasStarted && !isPlaying && (
                <div className="pointer-events-none absolute inset-x-0 bottom-[10%] flex justify-center">
                  <span className="font-editorial animate-pulse text-sm font-semibold tracking-[0.26em] text-[#E6FAFF] uppercase drop-shadow-[0_2px_12px_rgba(56,232,255,0.8)]">
                    Tap to Open
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {/* LAYER 3: Embedded Cyan-Magenta Hologram Ignition Veil */}
          {showCoverTypography && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0.55 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.72, ease: EASE_COSMIC }}
              className="pointer-events-none absolute inset-0 z-15 bg-[radial-gradient(circle_at_50%_30%,rgba(56,232,255,0.44)_0%,rgba(230,57,181,0.18)_42%,transparent_72%)]"
            />
          )}

          {/* LAYER 4: Calibrated Holographic Screen HUD + Lower Starfield Mission Plaque */}
          {showCoverTypography && (
            <div
              data-edit-section="cover"
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-20 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              {/* Upper Hologram Glass HUD Frame */}
              <div className="animate-birthday-pop-in absolute inset-x-[20%] top-[21.5%] bottom-[63%] flex flex-col items-center justify-center rounded-xl border border-[#38E8FF]/35 bg-[#09041E]/58 px-2 py-1.5 text-center backdrop-blur-[2px]">
                <span className="font-ui text-[8px] font-bold tracking-[0.24em] text-[#5CF0FF] uppercase">
                  {content.monogram} · {content.introStanzaOne}
                </span>
                <h1 className="font-editorial mt-0.5 text-[23px] leading-none font-bold tracking-[0.16em] text-white uppercase drop-shadow-[0_0_12px_rgba(56,232,255,0.7)] sm:text-[26px]">
                  {content.partnerOne}
                </h1>
                <span className="font-ui mt-0.5 text-[10px] font-bold tracking-[0.26em] text-[#FF8BE0] uppercase">
                  {content.partnerTwo}
                </span>
                <p className="font-ui mt-1 text-[9.5px] font-semibold text-[#DDFBFF]">
                  {content.weddingDate}
                </p>
              </div>

              {/* Lower Floating Nebula Coordinates Bar (Cleanly Below the Ringed Planet) */}
              <div className="animate-birthday-pop-in absolute inset-x-[12%] bottom-[5.5%] flex flex-col items-center rounded-2xl border border-[#38E8FF]/30 bg-[#0B0520]/76 px-3 py-2 text-center backdrop-blur-md">
                <p className="font-ui text-[9px] font-semibold tracking-[0.16em] text-[#FF8BE0] uppercase">
                  {content.weddingTime}
                </p>
                <a
                  href={venueMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-editorial mt-0.5 text-[13px] font-bold text-white underline decoration-[#38E8FF]/65 underline-offset-2 sm:text-[14px]"
                >
                  {content.venueName}
                </a>
                <span className="font-ui text-[9.5px] text-[#B8C6F2]">
                  {content.venueLocation}
                </span>
              </div>
            </div>
          )}
        </section>

        {showChapters && (
          <CosmicOrbitChapters
            templateId={template.id}
            content={content}
            onSubmitRsvp={onSubmitRsvp}
            onOpenRsvp={onOpenRsvp}
            onChangeLanguage={onChangeLanguage}
            onReplayOpening={onReplayOpening}
          />
        )}
      </div>

      {/* Pure Text-Only Scroll Cue */}
      {showChapters && (
        <button
          type="button"
          onClick={handleScrollCue}
          aria-label={isPastCover ? 'Scroll back to top' : 'Scroll down to mission details'}
          className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-semibold tracking-[0.2em] text-[#5CF0FF] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] transition-opacity hover:opacity-80"
        >
          {isPastCover ? 'Scroll Up' : 'Scroll Down'}
        </button>
      )}
    </div>
  );
};
