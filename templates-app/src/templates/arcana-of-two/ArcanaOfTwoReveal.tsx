import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
  OpeningPhase,
  RsvpSubmission,
  SupportedLanguage,
} from '../../types/invitation';
import { buildMapsUrl } from '../registry';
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

  useEffect(() => {
    onPhaseChange?.(phase);
  }, [phase, onPhaseChange]);

  useEffect(() => {
    if (skipOpening) {
      setPhase('invitation');
      setHasStarted(true);
      setIsPlaying(false);
      handoffTriggeredRef.current = true;
    }
  }, [skipOpening]);

  useEffect(() => {
    if (skipOpening) return;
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
  }, [replayKey, skipOpening]);

  const triggerRevealHandoff = useCallback(() => {
    if (handoffTriggeredRef.current) return;
    handoffTriggeredRef.current = true;
    setPhase('transitioning');
    window.setTimeout(() => {
      setPhase('invitation');
      setIsPlaying(false);
    }, 340);
  }, []);

  // Muted autoplay is allowed by browsers and makes gallery launches feel immediate.
  useEffect(() => {
    if (skipOpening) return;
    const video = videoRef.current;
    if (!video) return;
    let cancelled = false;
    const startMutedGalleryPlayback = () => {
      if (cancelled || videoRef.current !== video) return;
      video.muted = true;
      void video.play().then(() => {
        if (cancelled) return;
        setHasStarted(true);
        setIsPlaying(true);
      }).catch(() => {
        // Keep the Tap to Open cue available if autoplay is blocked.
      });
    };
    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) startMutedGalleryPlayback();
    else video.addEventListener('canplay', startMutedGalleryPlayback, { once: true });
    return () => {
      cancelled = true;
      video.removeEventListener('canplay', startMutedGalleryPlayback);
    };
  }, [skipOpening, replayKey]);

  const handleStartOpening = useCallback(() => {
    if (hasStarted || phase !== 'opening') return;
    setHasStarted(true);
    const video = videoRef.current;
    if (!video) {
      triggerRevealHandoff();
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
          .catch(() => triggerRevealHandoff());
      });
  }, [hasStarted, phase, triggerRevealHandoff]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || handoffTriggeredRef.current) return;
    const duration =
      Number.isFinite(video.duration) && video.duration > 1
        ? video.duration
        : videoDuration;
    if (duration - video.currentTime <= 0.36) {
      triggerRevealHandoff();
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
    if (!el) return;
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
      el.scrollTo({ top: el.clientHeight * 0.92, behavior: 'smooth' });
    }
  };

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  return (
    <div className="relative flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#190B1F]">
      {/* Ambient Wedding Soundtrack */}
      {content.musicEnabled && content.musicUrl && (
        <audio ref={audioRef} src={content.musicUrl} loop preload="none" />
      )}

      {/* Top Floating Controls */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 pt-4">
        <div className="pointer-events-auto">{topLeftSlot}</div>

        {content.musicEnabled && phase === 'invitation' && (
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

      {/* PHASE 1 & 2: FULL-SCREEN TAROT VIDEO OPENING */}
      {phase !== 'invitation' && (
        <div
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
          className={`relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden bg-[#16081C] transition-opacity duration-500 ${
            phase === 'transitioning' ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div className="relative aspect-[9/16] h-full max-h-[100dvh] w-auto max-w-full overflow-hidden">
            <video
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
              onEnded={triggerRevealHandoff}
              className="h-full w-full object-cover"
            />

            {/* Pure Text-Only Tap to Open Cue (No Box / No Pill) */}
            {!hasStarted && !isPlaying && (
              <div className="pointer-events-none absolute inset-x-0 bottom-[10%] flex justify-center">
                <span className="font-editorial animate-pulse text-sm font-medium tracking-[0.26em] text-[#FAF0DC] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                  Tap to Open
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PHASE 3: REVEALED TAROT COVER & SCROLLABLE SUITE */}
      {phase === 'invitation' && (
        <div
          ref={scrollContainerRef}
          data-invitation-scroll
          className="relative h-full w-full overflow-x-hidden overflow-y-auto overscroll-x-none touch-pan-y bg-gradient-to-b from-[#1A0B21] via-[#17091D] to-[#120718]"
        >
          {/* Hero Tarot Invitation Stage */}
          <div className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center px-3 py-5">
            {/* Subtle Floating Golden Stardust */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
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

            <article
              data-edit-section="cover"
              aria-label="Arcana of Two Wedding Invitation Cover"
              className="animate-tarot-reveal-in relative aspect-[9/16] w-full max-w-[430px] overflow-hidden rounded-[24px] shadow-[0_28px_72px_rgba(5,1,9,0.72)]"
            >
              <img
                src={template.finalBloomFrameUrl}
                alt="Gilded plum-velvet and ivory tarot wedding invitation frame"
                className="h-full w-full object-cover"
              />

              {/* Parchment Safe-Area Editorial Typography (Below 8-point star, above bottom lilies) */}
              <div className="absolute inset-x-[15.5%] top-[34.5%] bottom-[25.5%] flex flex-col items-center justify-between text-center">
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
            </article>
          </div>

          {/* Full Multi-Chapter 3D Tarot Suite */}
          <ArcanaOfTwoChapters
            templateId={template.id}
            content={content}
            onSubmitRsvp={onSubmitRsvp}
            onOpenRsvp={onOpenRsvp}
            onChangeLanguage={onChangeLanguage}
            onReplayOpening={onReplayOpening}
          />

          {/* Pure Text-Only Scroll Down / Scroll Up Cue */}
          <button
            type="button"
            onClick={handleScrollCue}
            aria-label={isPastCover ? 'Scroll back to top' : 'Scroll down to details'}
            className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-medium tracking-[0.2em] text-[#F0CE84] uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] transition-opacity hover:opacity-80"
          >
            {isPastCover ? 'Scroll Up' : 'Scroll Down'}
          </button>
        </div>
      )}
    </div>
  );
};
