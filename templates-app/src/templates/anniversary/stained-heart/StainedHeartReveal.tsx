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
import { StainedHeartChapters } from './StainedHeartChapters';

interface StainedHeartRevealProps {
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

const EASE_CATHEDRAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FLOATING_GEMS = [
  { id: 1, left: '10%', top: '26%', color: '#D6283E', drift: '14px', duration: '7.4s', delay: '0.2s' },
  { id: 2, left: '88%', top: '24%', color: '#2B6CE6', drift: '-14px', duration: '8.2s', delay: '1.1s' },
  { id: 3, left: '14%', top: '62%', color: '#F0AE3E', drift: '12px', duration: '7.8s', delay: '1.8s' },
  { id: 4, left: '86%', top: '58%', color: '#D6283E', drift: '-16px', duration: '6.9s', delay: '0.6s' },
];

export const StainedHeartReveal: React.FC<StainedHeartRevealProps> = ({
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
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#17060A]">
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
            aria-label={isMusicPlaying ? 'Mute cathedral strings' : 'Play cathedral strings'}
            title={content.musicTitle}
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#DBB25C]/85 bg-[#1E0A0E]/92 text-[#F2CE7D] shadow-[0_6px_18px_rgba(0,0,0,0.45)] backdrop-blur-md transition-transform active:scale-95"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" />
            )}
          </button>
        )}
      </div>

      {/* SINGLE PERSISTENT ZERO-LAG STAGE + SCROLLABLE CATHEDRAL SUITE */}
      <div
        ref={scrollContainerRef}
        data-invitation-scroll
        className={`relative h-[100dvh] w-full overflow-x-hidden overscroll-x-none touch-pan-y bg-[#17060A] ${
          showChapters ? 'overflow-y-auto' : 'overflow-y-hidden'
        }`}
      >
        <section
          aria-label="Stained Heart Cathedral Anniversary Cover"
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#150609]"
        >
          {/* LAYER 0: Desktop Ambient Candlelit Cathedral Backdrop */}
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
              className="h-full w-full scale-110 object-cover object-center opacity-50 blur-3xl saturate-125"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_36%,rgba(235,176,84,0.16)_0%,rgba(28,8,13,0.68)_62%,rgba(14,4,7,0.92)_100%)]" />
          </div>

          {/* LAYER 1: Pixel-Locked Final Stained-Glass Parchment Frame */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]">
            <img
              src={template.finalBloomFrameUrl}
              alt="Gold-bordered parchment illuminated by a stained-glass heart reflection resting on crimson velvet with a golden heart wax seal"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* LAYER 2: Pixel-Locked Cathedral Gem Assembly Video (Zero-Lag Pure Opacity Crossfade) */}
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
              aria-label="Tap anywhere to open the Stained Heart Cathedral anniversary invitation"
              initial={{ opacity: 1 }}
              animate={{ opacity: phase === 'opening' ? 1 : 0 }}
              transition={{ duration: 0.44, ease: EASE_CATHEDRAL }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
                transform: 'translateZ(0)',
              }}
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 cursor-pointer lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <video
                key={`cathedral-opening-video-${replayKey}`}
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
                  <span className="font-editorial animate-pulse text-sm font-semibold tracking-[0.26em] text-[#FFF6E3] uppercase drop-shadow-[0_2px_10px_rgba(20,5,8,0.95)]">
                    Tap to Open
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {/* LAYER 3: Prismatic Cathedral Sunbeam Veil + Orbiting Faceted Gem Glints */}
          {showCoverTypography && (
            <>
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0.56 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.78, ease: EASE_CATHEDRAL }}
                className="pointer-events-none absolute inset-0 z-15 bg-[radial-gradient(circle_at_50%_42%,rgba(255,224,156,0.52)_0%,rgba(198,38,62,0.22)_42%,transparent_72%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-15 overflow-hidden"
              >
                {FLOATING_GEMS.map((gem) => (
                  <span
                    key={gem.id}
                    style={
                      {
                        left: gem.left,
                        top: gem.top,
                        backgroundColor: gem.color,
                        '--gem-drift-x': gem.drift,
                        '--gem-duration': gem.duration,
                        '--gem-delay': gem.delay,
                      } as React.CSSProperties
                    }
                    className="animate-gem-orbit-3d absolute h-2.5 w-2 rotate-45 rounded-[1px] opacity-85 shadow-[0_0_8px_rgba(255,232,184,0.65)]"
                  />
                ))}
              </div>
            </>
          )}

          {/* LAYER 4: Calibrated Safe-Area Typography Resting on the Sunlit Cathedral Parchment */}
          {showCoverTypography && (
            <div
              data-edit-section="cover"
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-20 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <div className="animate-cathedral-reveal-in absolute right-[18%] bottom-[21.5%] left-[15%] top-[43.5%] flex flex-col items-center justify-between text-center">
                <div
                  style={{ transform: 'rotate(-1.6deg)' }}
                  className="flex h-full w-full flex-col items-center justify-between"
                >
                  <div className="flex flex-col items-center">
                    <span className="font-ui text-[9px] font-bold tracking-[0.26em] text-[#8E1D2B] uppercase drop-shadow-[0_1px_6px_rgba(255,248,232,0.95)]">
                      {content.monogram} ANNIVERSARY
                    </span>
                    <p className="font-editorial mt-0.5 text-[11px] leading-[1.3] font-medium italic text-[#4B1F24] drop-shadow-[0_1px_6px_rgba(255,248,232,0.92)] sm:text-[12px]">
                      {content.introStanzaOne}
                    </p>
                  </div>

                  <div className="flex flex-col items-center">
                    <h1 className="font-editorial text-[25px] leading-none font-bold tracking-[0.14em] text-[#2B0C12] uppercase drop-shadow-[0_1px_8px_rgba(255,249,235,0.95)] sm:text-[29px]">
                      {content.partnerOne}
                    </h1>
                    <span className="font-script my-0.5 text-[23px] leading-none text-[#9B1E2E] drop-shadow-[0_1px_6px_rgba(255,249,235,0.95)] sm:text-[26px]">
                      &amp;
                    </span>
                    <h1 className="font-editorial text-[25px] leading-none font-bold tracking-[0.14em] text-[#2B0C12] uppercase drop-shadow-[0_1px_8px_rgba(255,249,235,0.95)] sm:text-[29px]">
                      {content.partnerTwo}
                    </h1>
                  </div>

                  <div className="w-[82%] space-y-0.5 border-y border-[#9E7735]/50 py-1.5">
                    <p className="font-editorial text-[12.5px] font-bold text-[#2B0C12] drop-shadow-[0_1px_6px_rgba(255,249,235,0.9)] sm:text-[13.5px]">
                      {content.weddingDate}
                    </p>
                    <p className="font-ui text-[9.5px] font-semibold text-[#5B2C30]">
                      {content.weddingTime}
                    </p>
                  </div>

                  <div className="flex flex-col items-center pr-4">
                    <a
                      href={venueMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-editorial text-[12.5px] font-bold text-[#2B0C12] underline decoration-[#9B1E2E]/60 underline-offset-2 sm:text-[13.5px]"
                    >
                      {content.venueName}
                    </a>
                    <span className="font-ui text-[9.5px] font-medium text-[#5B2C30]">
                      {content.venueLocation}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        {showChapters && (
          <StainedHeartChapters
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
          aria-label={isPastCover ? 'Scroll back to top' : 'Scroll down to anniversary gala details'}
          className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-semibold tracking-[0.2em] text-[#FBF3E4] uppercase drop-shadow-[0_2px_8px_rgba(20,5,8,0.95)] transition-opacity hover:opacity-80"
        >
          {isPastCover ? 'Scroll Up' : 'Scroll Down'}
        </button>
      )}
    </div>
  );
};
