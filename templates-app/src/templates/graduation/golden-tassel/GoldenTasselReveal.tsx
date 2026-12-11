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
import { GoldenTasselChapters } from './GoldenTasselChapters';

interface GoldenTasselRevealProps {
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

const EASE_GRAD: [number, number, number, number] = [0.22, 1, 0.36, 1];

const GOLD_CONFETTI_SPECKS = [
  { id: 1, left: '11%', top: '16%', color: '#E2B652', drift: '18px', duration: '7.4s', delay: '0.2s' },
  { id: 2, left: '84%', top: '18%', color: '#C6922B', drift: '-16px', duration: '8.2s', delay: '1.1s' },
  { id: 3, left: '15%', top: '44%', color: '#F2CF76', drift: '14px', duration: '6.8s', delay: '1.8s' },
  { id: 4, left: '85%', top: '48%', color: '#D4A13E', drift: '-18px', duration: '7.7s', delay: '0.6s' },
  { id: 5, left: '20%', top: '66%', color: '#E8C268', drift: '12px', duration: '8.5s', delay: '2.2s' },
];

export const GoldenTasselReveal: React.FC<GoldenTasselRevealProps> = ({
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
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#EFE5D0]">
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
            aria-label={isMusicPlaying ? 'Mute commencement music' : 'Play commencement music'}
            title={content.musicTitle}
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C6922B] bg-[#FAF5E8]/94 text-[#966813] shadow-[0_6px_18px_rgba(68,46,12,0.2)] backdrop-blur-md transition-transform active:scale-95"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" />
            )}
          </button>
        )}
      </div>

      {/* SINGLE PERSISTENT ZERO-LAG STAGE + SCROLLABLE GRADUATION SUITE */}
      <div
        ref={scrollContainerRef}
        data-invitation-scroll
        className={`relative h-[100dvh] w-full overflow-x-hidden overscroll-x-none touch-pan-y bg-[#EFE5D0] ${
          showChapters ? 'overflow-y-auto' : 'overflow-y-hidden'
        }`}
      >
        <section
          aria-label="Golden Tassel Graduation Cover"
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#EAE0C8]"
        >
          {/* LAYER 0: Ambient Warm Parchment Desktop Backdrop */}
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
              className="h-full w-full scale-110 object-cover object-center opacity-55 blur-3xl saturate-110"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,248,230,0.35)_0%,rgba(232,216,184,0.68)_68%,rgba(196,170,126,0.85)_100%)]" />
          </div>

          {/* LAYER 1: Pixel-Locked Final Baroque Gold Diploma Frame */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]">
            <img
              src={template.finalBloomFrameUrl}
              alt="Ivory textured graduation card framed in ornate gold with mortarboard cap, laurel branches, and rolled diploma"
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
              aria-label="Tap anywhere to open the Golden Tassel graduation invitation"
              initial={{ opacity: 1 }}
              animate={{ opacity: phase === 'opening' ? 1 : 0 }}
              transition={{ duration: 0.42, ease: EASE_GRAD }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
                transform: 'translateZ(0)',
              }}
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 cursor-pointer lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <video
                key={`golden-tassel-video-${replayKey}`}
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
                  <span className="font-editorial animate-pulse text-sm font-semibold tracking-[0.26em] text-[#FFFDF7] uppercase drop-shadow-[0_2px_10px_rgba(36,24,8,0.92)]">
                    Tap to Open
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {/* LAYER 3: Sunlit Gold Reveal Flash + Confetti Drift */}
          {showCoverTypography && (
            <>
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0.48 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.72, ease: EASE_GRAD }}
                className="pointer-events-none absolute inset-0 z-15 bg-[radial-gradient(circle_at_50%_42%,rgba(255,244,205,0.62)_0%,rgba(226,182,82,0.18)_46%,transparent_72%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-15 overflow-hidden"
              >
                {GOLD_CONFETTI_SPECKS.map((p) => (
                  <span
                    key={p.id}
                    style={
                      {
                        left: p.left,
                        top: p.top,
                        backgroundColor: p.color,
                        '--grad-drift-x': p.drift,
                        '--grad-duration': p.duration,
                        '--grad-delay': p.delay,
                      } as React.CSSProperties
                    }
                    className="animate-grad-confetti absolute h-2 w-2.5 rounded-[2px] opacity-80 shadow-sm"
                  />
                ))}
              </div>
            </>
          )}

          {/* LAYER 4: Calibrated Typography Strictly Between the Gold Filigree Dividers */}
          {showCoverTypography && (
            <div
              data-edit-section="cover"
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-20 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <div className="animate-grad-reveal-in absolute inset-x-[16%] top-[25%] bottom-[32%] flex flex-col items-center justify-between text-center">
                <div className="flex flex-col items-center px-2">
                  <span className="font-ui text-[9.5px] font-bold tracking-[0.28em] text-[#9E6E16] uppercase">
                    {content.monogram}
                  </span>
                  <p className="font-editorial mt-1 text-[11.5px] leading-[1.3] italic text-[#5B4930] sm:text-[12.5px]">
                    {content.introStanzaOne}
                  </p>
                  <p className="font-editorial text-[11px] leading-[1.28] italic text-[#6D593D] sm:text-[12px]">
                    {content.introStanzaTwo}
                  </p>
                </div>

                <div className="flex flex-col items-center px-2">
                  <h1 className="font-editorial text-[26px] leading-[1.06] font-bold tracking-[0.08em] text-[#241D14] uppercase sm:text-[31px]">
                    {content.partnerOne}
                  </h1>
                  <p className="font-ui mt-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#9E6E16] uppercase sm:text-[11px]">
                    {content.partnerTwo}
                  </p>
                </div>

                <div className="w-[84%] space-y-0.5 border-y border-[#C6922B]/45 py-1.5">
                  <p className="font-editorial text-[13px] font-semibold text-[#241D14] sm:text-[14px]">
                    {content.weddingDate}
                  </p>
                  <p className="font-ui text-[9.5px] font-medium text-[#6B573C]">
                    {content.weddingTime}
                  </p>
                </div>

                <div className="flex flex-col items-center px-3">
                  <a
                    href={venueMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-editorial text-[12.5px] font-semibold text-[#241D14] underline decoration-[#C6922B]/65 underline-offset-2 sm:text-[13.5px]"
                  >
                    {content.venueName}
                  </a>
                  <span className="font-ui text-[9.5px] text-[#6B573C]">
                    {content.venueLocation}
                  </span>
                </div>
              </div>
            </div>
          )}
        </section>

        {showChapters && (
          <GoldenTasselChapters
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
          aria-label={isPastCover ? 'Scroll back to top' : 'Scroll down to graduation details'}
          className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-semibold tracking-[0.2em] text-[#5B4116] uppercase drop-shadow-[0_1px_6px_rgba(255,250,238,0.95)] transition-opacity hover:opacity-80"
        >
          {isPastCover ? 'Scroll Up' : 'Scroll Down'}
        </button>
      )}
    </div>
  );
};
