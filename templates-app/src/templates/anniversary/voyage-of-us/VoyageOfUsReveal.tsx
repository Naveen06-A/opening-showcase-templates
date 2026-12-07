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
import { VoyageOfUsChapters } from './VoyageOfUsChapters';

interface VoyageOfUsRevealProps {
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

const EASE_VOYAGE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SUNSET_PETALS = [
  { id: 1, left: '10%', top: '14%', color: '#F3947E', drift: '20px', duration: '7.4s', delay: '0.2s' },
  { id: 2, left: '84%', top: '18%', color: '#FCE3B4', drift: '-18px', duration: '8.1s', delay: '1.1s' },
  { id: 3, left: '16%', top: '42%', color: '#E87364', drift: '16px', duration: '6.9s', delay: '1.9s' },
  { id: 4, left: '86%', top: '46%', color: '#F7B38F', drift: '-16px', duration: '7.6s', delay: '0.7s' },
  { id: 5, left: '22%', top: '68%', color: '#FAD5A5', drift: '14px', duration: '8.4s', delay: '2.4s' },
];

export const VoyageOfUsReveal: React.FC<VoyageOfUsRevealProps> = ({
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
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#174D58]">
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
            aria-label={isMusicPlaying ? 'Mute anniversary music' : 'Play anniversary music'}
            title={content.musicTitle}
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D4A15A] bg-[#FFFBF4]/92 text-[#1E737D] shadow-[0_6px_18px_rgba(16,66,76,0.24)] backdrop-blur-md transition-transform active:scale-95"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" />
            )}
          </button>
        )}
      </div>

      {/* SINGLE PERSISTENT ZERO-LAG STAGE + SCROLLABLE ANNIVERSARY SUITE */}
      <div
        ref={scrollContainerRef}
        data-invitation-scroll
        className={`relative h-[100dvh] w-full overflow-x-hidden overscroll-x-none touch-pan-y bg-[#174D58] ${
          showChapters ? 'overflow-y-auto' : 'overflow-y-hidden'
        }`}
      >
        <section
          aria-label="Paper Boat Voyage Anniversary Cover"
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#134652]"
        >
          {/* LAYER 0: Desktop Ambient Sunset Sea Backdrop */}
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
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,232,196,0.16)_0%,rgba(19,70,82,0.56)_65%,rgba(12,46,56,0.86)_100%)]" />
          </div>

          {/* LAYER 1: Pixel-Locked Final Botanical Scroll Frame */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]">
            <img
              src={template.finalBloomFrameUrl}
              alt="Botanical parchment anniversary scroll floating above an origami paper boat on a sunset turquoise sea"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* LAYER 2: Pixel-Locked Opening Video (Zero-Lag Pure Opacity Crossfade) */}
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
              aria-label="Tap anywhere to open the Paper Boat Voyage anniversary invitation"
              initial={{ opacity: 1 }}
              animate={{ opacity: phase === 'opening' ? 1 : 0 }}
              transition={{ duration: 0.42, ease: EASE_VOYAGE }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
                transform: 'translateZ(0)',
              }}
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 cursor-pointer lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <video
                key={`voyage-opening-video-${replayKey}`}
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
                  <span className="font-editorial animate-pulse text-sm font-semibold tracking-[0.26em] text-[#FFFBF4] uppercase drop-shadow-[0_2px_10px_rgba(12,48,56,0.92)]">
                    Tap to Open
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {/* LAYER 3: Sunset Lantern Reveal Glow + Sailing Petals */}
          {showCoverTypography && (
            <>
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0.52 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.72, ease: EASE_VOYAGE }}
                className="pointer-events-none absolute inset-0 z-15 bg-[radial-gradient(circle_at_50%_42%,rgba(255,236,196,0.52)_0%,rgba(243,148,126,0.18)_44%,transparent_72%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-15 overflow-hidden"
              >
                {SUNSET_PETALS.map((p) => (
                  <span
                    key={p.id}
                    style={
                      {
                        left: p.left,
                        top: p.top,
                        backgroundColor: p.color,
                        '--sail-drift-x': p.drift,
                        '--sail-duration': p.duration,
                        '--sail-delay': p.delay,
                      } as React.CSSProperties
                    }
                    className="animate-petal-sail absolute h-2.5 w-2 rounded-full opacity-80 shadow-sm"
                  />
                ))}
              </div>
            </>
          )}

          {/* LAYER 4: Calibrated Safe-Area Typography Strictly Inside the Botanical Scroll */}
          {showCoverTypography && (
            <div
              data-edit-section="cover"
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-20 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <div className="animate-voyage-reveal-in absolute inset-x-[23%] top-[23.5%] bottom-[39%] flex flex-col items-center justify-between text-center">
                <div className="flex flex-col items-center px-3">
                  <span className="font-ui text-[9px] font-bold tracking-[0.24em] text-[#C94B3E] uppercase">
                    {content.monogram} ANNIVERSARY
                  </span>
                  <p className="font-editorial mt-1 text-[11px] leading-[1.3] italic text-[#4F5D5E] sm:text-[12px]">
                    {content.introStanzaOne}
                  </p>
                </div>

                <div className="flex flex-col items-center">
                  <h1 className="font-editorial text-[24px] leading-none font-bold tracking-[0.14em] text-[#1D3A42] uppercase sm:text-[28px]">
                    {content.partnerOne}
                  </h1>
                  <span className="font-script my-0.5 text-[22px] leading-none text-[#C94B3E] sm:text-[25px]">
                    &amp;
                  </span>
                  <h1 className="font-editorial text-[24px] leading-none font-bold tracking-[0.14em] text-[#1D3A42] uppercase sm:text-[28px]">
                    {content.partnerTwo}
                  </h1>
                </div>

                <div className="w-[88%] space-y-0.5 border-y border-[#B99662]/50 py-1.5">
                  <p className="font-editorial text-[12px] font-semibold text-[#1D3A42] sm:text-[13px]">
                    {content.weddingDate}
                  </p>
                  <p className="font-ui text-[9.5px] font-medium text-[#5A6D6F]">
                    {content.weddingTime}
                  </p>
                </div>

                <div className="flex flex-col items-center px-4">
                  <a
                    href={venueMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-editorial text-[12px] font-semibold text-[#1D3A42] underline decoration-[#C94B3E]/55 underline-offset-2 sm:text-[13px]"
                  >
                    {content.venueName}
                  </a>
                  <span className="font-ui text-[9.5px] text-[#5A6D6F]">
                    {content.venueLocation}
                  </span>
                </div>
              </div>
            </div>
          )}
        </section>

        {showChapters && (
          <VoyageOfUsChapters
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
          aria-label={isPastCover ? 'Scroll back to top' : 'Scroll down to anniversary details'}
          className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-semibold tracking-[0.2em] text-[#FFFBF4] uppercase drop-shadow-[0_2px_8px_rgba(12,48,56,0.9)] transition-opacity hover:opacity-80"
        >
          {isPastCover ? 'Scroll Up' : 'Scroll Down'}
        </button>
      )}
    </div>
  );
};
