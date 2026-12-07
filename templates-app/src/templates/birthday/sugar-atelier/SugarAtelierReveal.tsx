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
import { SugarAtelierChapters } from './SugarAtelierChapters';

interface SugarAtelierRevealProps {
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

const EASE_SUGAR: [number, number, number, number] = [0.22, 1, 0.36, 1];

const CONFETTI_PIECES = [
  { id: 1, left: '12%', top: '12%', color: '#F48FB1', drift: '18px', duration: '6.2s', delay: '0.1s' },
  { id: 2, left: '84%', top: '16%', color: '#F7D08A', drift: '-16px', duration: '7.1s', delay: '0.8s' },
  { id: 3, left: '22%', top: '26%', color: '#E96A93', drift: '14px', duration: '6.8s', delay: '1.6s' },
  { id: 4, left: '78%', top: '30%', color: '#FCE0A6', drift: '-14px', duration: '5.9s', delay: '0.4s' },
  { id: 5, left: '16%', top: '52%', color: '#F4A7B9', drift: '12px', duration: '7.4s', delay: '1.2s' },
  { id: 6, left: '86%', top: '48%', color: '#F2A3B8', drift: '-18px', duration: '6.5s', delay: '2.0s' },
];

export const SugarAtelierReveal: React.FC<SugarAtelierRevealProps> = ({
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
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#F7DDE4]">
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
            aria-label={isMusicPlaying ? 'Mute party music' : 'Play party music'}
            title={content.musicTitle}
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E59BB0] bg-[#FFF9F5]/92 text-[#C43E67] shadow-[0_6px_18px_rgba(165,64,96,0.22)] backdrop-blur-md transition-transform active:scale-95"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" />
            )}
          </button>
        )}
      </div>

      {/* SINGLE PERSISTENT ZERO-LAG STAGE + SCROLLABLE BIRTHDAY SUITE */}
      <div
        ref={scrollContainerRef}
        data-invitation-scroll
        className={`relative h-[100dvh] w-full overflow-x-hidden overscroll-x-none touch-pan-y bg-gradient-to-b from-[#F7DDE4] via-[#FCEBF0] to-[#F7DDE4] ${
          showChapters ? 'overflow-y-auto' : 'overflow-y-hidden'
        }`}
      >
        <section
          aria-label="Sugar Atelier Birthday Invitation Cover"
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#5D3944]"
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
              className="h-full w-full scale-110 object-cover object-center opacity-55 blur-3xl saturate-125"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,244,234,0.16)_0%,rgba(93,57,68,0.52)_65%,rgba(60,30,40,0.82)_100%)]" />
          </div>

          {/* LAYER 1: Pixel-Locked Final Cake Card Frame (GPU-warm underneath video) */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]">
            <img
              src={template.finalBloomFrameUrl}
              alt="Ribbon-crowned cream birthday invitation card glowing above a chocolate ganache cake"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* LAYER 2: Pixel-Locked Cake Factory Opening Video (Zero-Lag Pure Opacity Crossfade) */}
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
              aria-label="Tap anywhere to open the Sugar Atelier birthday invitation"
              initial={{ opacity: 1 }}
              animate={{ opacity: phase === 'opening' ? 1 : 0 }}
              transition={{ duration: 0.42, ease: EASE_SUGAR }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
                transform: 'translateZ(0)',
              }}
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 cursor-pointer lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <video
                key={`sugar-opening-video-${replayKey}`}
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
                  <span className="font-editorial animate-pulse text-sm font-semibold tracking-[0.26em] text-[#FFF8F2] uppercase drop-shadow-[0_2px_10px_rgba(69,32,22,0.9)]">
                    Tap to Open
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {/* LAYER 3: Embedded Warm Candlelight Bloom + Floating 3D Pastel Confetti */}
          {showCoverTypography && (
            <>
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.72, ease: EASE_SUGAR }}
                className="pointer-events-none absolute inset-0 z-15 bg-[radial-gradient(circle_at_50%_42%,rgba(255,235,196,0.48)_0%,rgba(244,167,185,0.16)_42%,transparent_72%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-15 overflow-hidden"
              >
                {CONFETTI_PIECES.map((c) => (
                  <span
                    key={c.id}
                    style={
                      {
                        left: c.left,
                        top: c.top,
                        backgroundColor: c.color,
                        '--confetti-drift-x': c.drift,
                        '--confetti-duration': c.duration,
                        '--confetti-delay': c.delay,
                      } as React.CSSProperties
                    }
                    className="animate-birthday-confetti absolute h-2.5 w-2 rounded-[2px] shadow-sm"
                  />
                ))}
              </div>
            </>
          )}

          {/* LAYER 4: Calibrated Safe-Area Typography Inside Ribbon-Crowned Cream Card Above Candles */}
          {showCoverTypography && (
            <div
              data-edit-section="cover"
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-20 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <div className="animate-birthday-pop-in absolute inset-x-[27%] top-[20%] bottom-[48.5%] flex flex-col items-center justify-between text-center">
                <div className="flex flex-col items-center">
                  <span className="font-ui text-[8.5px] font-bold tracking-[0.24em] text-[#B8385E] uppercase">
                    {content.monogram} BIRTHDAY
                  </span>
                  <p className="font-editorial mt-0.5 text-[10px] leading-[1.3] italic text-[#734237] sm:text-[11px]">
                    {content.introStanzaOne}
                  </p>
                </div>

                <div className="flex flex-col items-center">
                  <h1 className="font-editorial text-[24px] leading-none font-bold tracking-[0.14em] text-[#3D1C12] uppercase sm:text-[28px]">
                    {content.partnerOne}
                  </h1>
                  <span className="font-script mt-0.5 text-[19px] leading-none text-[#C43E67] sm:text-[22px]">
                    {content.partnerTwo}
                  </span>
                </div>

                <div className="w-full space-y-0.5 border-y border-[#D8A24A]/45 py-1">
                  <p className="font-editorial text-[11px] font-semibold text-[#3D1C12] sm:text-[12px]">
                    {content.weddingDate}
                  </p>
                  <p className="font-ui text-[9px] font-medium text-[#8C5246]">
                    {content.weddingTime}
                  </p>
                </div>

                <div className="flex flex-col items-center">
                  <a
                    href={venueMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-editorial text-[11px] font-semibold text-[#3D1C12] underline decoration-[#C43E67]/55 underline-offset-2 sm:text-[12px]"
                  >
                    {content.venueName}
                  </a>
                  <span className="font-ui text-[9px] text-[#8C5246]">
                    {content.venueLocation}
                  </span>
                </div>
              </div>
            </div>
          )}
        </section>

        {showChapters && (
          <SugarAtelierChapters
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
          aria-label={isPastCover ? 'Scroll back to top' : 'Scroll down to party details'}
          className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-semibold tracking-[0.2em] text-[#FFF8F2] uppercase drop-shadow-[0_2px_8px_rgba(69,32,22,0.85)] transition-opacity hover:opacity-80"
        >
          {isPastCover ? 'Scroll Up' : 'Scroll Down'}
        </button>
      )}
    </div>
  );
};
