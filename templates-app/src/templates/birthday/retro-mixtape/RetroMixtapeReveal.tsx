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
import { RetroMixtapeChapters } from './RetroMixtapeChapters';

interface RetroMixtapeRevealProps {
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

const EASE_VINYL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const RetroMixtapeReveal: React.FC<RetroMixtapeRevealProps> = ({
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
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#1C130E]">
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
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F3B552]/85 bg-[#1C130E]/90 text-[#F3B552] shadow-[0_6px_18px_rgba(0,0,0,0.55)] backdrop-blur-md transition-transform active:scale-95"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" />
            )}
          </button>
        )}
      </div>

      {/* SINGLE PERSISTENT ZERO-LAG STAGE + SCROLLABLE MIXTAPE SUITE */}
      <div
        ref={scrollContainerRef}
        data-invitation-scroll
        className={`relative h-[100dvh] w-full overflow-x-hidden overscroll-x-none touch-pan-y bg-gradient-to-b from-[#1C130E] via-[#170F0B] to-[#110B08] ${
          showChapters ? 'overflow-y-auto' : 'overflow-y-hidden'
        }`}
      >
        <section
          aria-label="Retro Mixtape Birthday Invitation Cover"
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#19110C]"
        >
          {/* LAYER 0: Desktop Ambient Backdrop */}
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
              className="h-full w-full scale-110 object-cover object-center opacity-45 blur-3xl saturate-125"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(243,181,82,0.1)_0%,rgba(25,17,12,0.7)_65%,rgba(14,9,6,0.94)_100%)]" />
          </div>

          {/* LAYER 1: Pixel-Locked Final Folded Waveform Liner Card */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]">
            <img
              src={template.finalBloomFrameUrl}
              alt="Vintage cream folded waveform birthday card in front of a spinning vinyl record"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* LAYER 2: Pixel-Locked Cassette Deck Video (Zero-Lag Opacity Crossfade) */}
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
              aria-label="Tap anywhere to play the Retro Mixtape birthday invitation"
              initial={{ opacity: 1 }}
              animate={{ opacity: phase === 'opening' ? 1 : 0 }}
              transition={{ duration: 0.42, ease: EASE_VINYL }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
                transform: 'translateZ(0)',
              }}
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 cursor-pointer lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <video
                key={`mixtape-opening-video-${replayKey}`}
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
                  <span className="font-editorial animate-pulse text-sm font-semibold tracking-[0.26em] text-[#FAF1DC] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                    Tap to Open
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {/* LAYER 3: Embedded Amber VU Glow Veil */}
          {showCoverTypography && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0.48 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.72, ease: EASE_VINYL }}
              className="pointer-events-none absolute inset-0 z-15 bg-[radial-gradient(circle_at_50%_50%,rgba(243,181,82,0.42)_0%,rgba(42,140,145,0.14)_45%,transparent_75%)]"
            />
          )}

          {/* LAYER 4: Calibrated Liner-Note Safe-Area Typography Across the Horizontal Fold */}
          {showCoverTypography && (
            <div
              data-edit-section="cover"
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-20 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <div className="animate-birthday-pop-in absolute inset-x-[15%] top-[36.5%] bottom-[32%] flex flex-col items-center justify-between text-center">
                {/* Upper Half Above Fold Crease */}
                <div className="flex flex-col items-center">
                  <span className="font-ui text-[9px] font-bold tracking-[0.26em] text-[#1C6F74] uppercase">
                    {content.introStanzaOne} · {content.monogram}
                  </span>
                  <h1 className="font-editorial mt-1 text-[27px] leading-none font-bold tracking-[0.14em] text-[#2C1B12] uppercase sm:text-[31px]">
                    {content.partnerOne}
                  </h1>
                  <span className="font-ui mt-1 text-[11px] font-bold tracking-[0.24em] text-[#C8561F] uppercase">
                    {content.partnerTwo}
                  </span>
                </div>

                {/* Lower Half Below Fold Crease */}
                <div className="flex w-full flex-col items-center gap-1.5 pt-3">
                  <p className="font-editorial text-[11px] italic text-[#5B4031] sm:text-[12px]">
                    {content.introStanzaTwo}
                  </p>

                  <div className="w-[88%] border-y border-[#C8561F]/35 py-1">
                    <p className="font-editorial text-[12.5px] font-bold text-[#2C1B12] sm:text-[13.5px]">
                      {content.weddingDate}
                    </p>
                    <p className="font-ui text-[10px] font-semibold text-[#1C6F74]">
                      {content.weddingTime}
                    </p>
                  </div>

                  <div className="flex flex-col items-center">
                    <a
                      href={venueMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-editorial text-[12.5px] font-bold text-[#2C1B12] underline decoration-[#C8561F]/65 underline-offset-2 sm:text-[13.5px]"
                    >
                      {content.venueName}
                    </a>
                    <span className="font-ui text-[9.5px] tracking-[0.08em] text-[#6E4D39]">
                      {content.venueLocation}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        {showChapters && (
          <RetroMixtapeChapters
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
          aria-label={isPastCover ? 'Scroll back to top' : 'Scroll down to tracklist'}
          className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-semibold tracking-[0.2em] text-[#F3B552] uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] transition-opacity hover:opacity-80"
        >
          {isPastCover ? 'Scroll Up' : 'Scroll Down'}
        </button>
      )}
    </div>
  );
};
