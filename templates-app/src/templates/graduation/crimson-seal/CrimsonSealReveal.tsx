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
import { CrimsonSealChapters } from './CrimsonSealChapters';

interface CrimsonSealRevealProps {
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

const EASE_CRIMSON: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const CrimsonSealReveal: React.FC<CrimsonSealRevealProps> = ({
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
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#26140F]">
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
            aria-label={isMusicPlaying ? 'Mute library prelude music' : 'Play library prelude music'}
            title={content.musicTitle}
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#8E1B24] bg-[#F9F0DE]/94 text-[#8E1B24] shadow-[0_6px_18px_rgba(46,24,18,0.28)] backdrop-blur-md transition-transform active:scale-95"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" />
            )}
          </button>
        )}
      </div>

      {/* SINGLE PERSISTENT ZERO-LAG STAGE + SCROLLABLE LIBRARY CHRONICLE */}
      <div
        ref={scrollContainerRef}
        data-invitation-scroll
        className={`relative h-[100dvh] w-full overflow-x-hidden overscroll-x-none touch-pan-y bg-[#26140F] ${
          showChapters ? 'overflow-y-auto' : 'overflow-y-hidden'
        }`}
      >
        <section
          aria-label="Crimson Seal Graduation Cover"
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#24130E]"
        >
          {/* LAYER 0: Ambient Candlelit Library Backdrop */}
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
              className="h-full w-full scale-110 object-cover object-center opacity-45 blur-3xl saturate-115"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(232,196,138,0.18)_0%,rgba(42,20,14,0.68)_68%,rgba(22,10,7,0.92)_100%)]" />
          </div>

          {/* LAYER 1: Pixel-Locked Final Antique Scroll & Crimson Wax Seal Frame */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]">
            <img
              src={template.finalBloomFrameUrl}
              alt="Antique parchment graduation scroll topped with a crimson wax mortarboard seal, gold laurels, open leather book, and tied diploma"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* LAYER 2: Pixel-Locked Opening Video */}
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
              aria-label="Tap anywhere to open the Crimson Seal graduation invitation"
              initial={{ opacity: 1 }}
              animate={{ opacity: phase === 'opening' ? 1 : 0 }}
              transition={{ duration: 0.42, ease: EASE_CRIMSON }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
                transform: 'translateZ(0)',
              }}
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 cursor-pointer lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <video
                key={`crimson-seal-video-${replayKey}`}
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
                  <span className="font-editorial animate-pulse text-sm font-semibold tracking-[0.26em] text-[#F9F0DE] uppercase drop-shadow-[0_2px_10px_rgba(32,12,8,0.95)]">
                    Tap to Unseal
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {/* LAYER 3: Warm Candlelight Reveal Glow */}
          {showCoverTypography && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0.46 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.72, ease: EASE_CRIMSON }}
              className="pointer-events-none absolute inset-0 z-15 bg-[radial-gradient(circle_at_50%_38%,rgba(255,228,176,0.52)_0%,rgba(142,27,36,0.16)_48%,transparent_72%)]"
            />
          )}

          {/* LAYER 4: Calibrated Safe-Area Parchment Typography (Clears Top Wax Seal & Bottom Book/Laurels) */}
          {showCoverTypography && (
            <div
              data-edit-section="cover"
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-20 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <div className="animate-grad-reveal-in absolute inset-x-[17%] top-[30%] bottom-[25.5%] flex flex-col items-center justify-between text-center">
                <div className="flex flex-col items-center px-2">
                  <span className="font-ui text-[9.5px] font-bold tracking-[0.28em] text-[#8E1B24] uppercase">
                    {content.monogram}
                  </span>
                  <p className="font-editorial mt-1 text-[11.5px] leading-[1.3] italic text-[#543328] sm:text-[12.5px]">
                    {content.introStanzaOne}
                  </p>
                  <p className="font-editorial text-[11px] leading-[1.28] italic text-[#694436] sm:text-[12px]">
                    {content.introStanzaTwo}
                  </p>
                </div>

                <div className="flex flex-col items-center px-2">
                  <h1 className="font-editorial text-[26px] leading-[1.06] font-bold tracking-[0.08em] text-[#2E1812] uppercase sm:text-[31px]">
                    {content.partnerOne}
                  </h1>
                  <p className="font-ui mt-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#8E1B24] uppercase sm:text-[11px]">
                    {content.partnerTwo}
                  </p>
                </div>

                <div className="w-[80%] space-y-0.5 border-y border-[#8E1B24]/35 py-1.5">
                  <p className="font-editorial text-[13px] font-semibold text-[#2E1812] sm:text-[14px]">
                    {content.weddingDate}
                  </p>
                  <p className="font-ui text-[9.5px] font-medium text-[#644235]">
                    {content.weddingTime}
                  </p>
                </div>

                <div className="flex flex-col items-center px-6">
                  <a
                    href={venueMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-editorial text-[12.5px] font-semibold text-[#2E1812] underline decoration-[#8E1B24]/60 underline-offset-2 sm:text-[13.5px]"
                  >
                    {content.venueName}
                  </a>
                  <span className="font-ui text-[9.5px] text-[#644235]">
                    {content.venueLocation}
                  </span>
                </div>
              </div>
            </div>
          )}
        </section>

        {showChapters && (
          <CrimsonSealChapters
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
          aria-label={isPastCover ? 'Scroll back to top' : 'Scroll down to graduation chronicle'}
          className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-semibold tracking-[0.2em] text-[#F9F0DE] uppercase drop-shadow-[0_2px_8px_rgba(32,12,8,0.95)] transition-opacity hover:opacity-80"
        >
          {isPastCover ? 'Scroll Up' : 'Scroll Down'}
        </button>
      )}
    </div>
  );
};
