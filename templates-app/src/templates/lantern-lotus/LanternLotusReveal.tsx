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
import { LanternLotusChapters } from './LanternLotusChapters';

interface LanternLotusRevealProps {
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

const FLOATING_LANTERNS = [
  { id: 1, left: '14%', bottom: '12%', size: 12, drift: '14px', duration: '7.4s', delay: '0.2s' },
  { id: 2, left: '84%', bottom: '16%', size: 10, drift: '-12px', duration: '8.2s', delay: '1.1s' },
  { id: 3, left: '24%', bottom: '6%', size: 9, drift: '10px', duration: '6.8s', delay: '2.1s' },
  { id: 4, left: '74%', bottom: '8%', size: 11, drift: '-14px', duration: '7.9s', delay: '0.7s' },
];

export const LanternLotusReveal: React.FC<LanternLotusRevealProps> = ({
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
      .then(() => setIsPlaying(true))
      .catch(() => {
        video.muted = true;
        video
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => triggerRevealHandoff());
      });
  }, [hasStarted, phase, triggerRevealHandoff]);

  // Start the opening video automatically when a gallery link launches this template.
  // Muted playback is permitted by desktop and mobile browser autoplay policies.
  useEffect(() => {
    if (skipOpening) return;

    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;
    const startMutedPlayback = () => {
      if (cancelled || videoRef.current !== video) return;
      video.muted = true;
      void video.play()
        .then(() => {
          if (cancelled) return;
          setHasStarted(true);
          setIsPlaying(true);
        })
        .catch(() => {
          // Keep the Tap to Open fallback visible when autoplay is blocked.
          if (!cancelled) {
            setHasStarted(false);
            setIsPlaying(false);
          }
        });
    };

    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      startMutedPlayback();
    } else {
      video.addEventListener('canplay', startMutedPlayback, { once: true });
    }

    return () => {
      cancelled = true;
      video.removeEventListener('canplay', startMutedPlayback);
    };
  }, [skipOpening, replayKey]);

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
      el.scrollTo({ top: el.clientHeight * 0.92, behavior: 'smooth' });
    }
  };

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  return (
    <div className="relative flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#0B172C]">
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
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F7B955]/85 bg-[#0D1A33]/90 text-[#FFDF9E] shadow-[0_6px_18px_rgba(4,9,20,0.55)] backdrop-blur-md transition-transform active:scale-95"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" />
            )}
          </button>
        )}
      </div>

      {/* PHASE 1 & 2: FULL-SCREEN FLOATING LANTERN VIDEO OPENING */}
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
          aria-label="Tap anywhere to open the Lantern Lotus wedding invitation"
          className={`relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden bg-[#091325] transition-opacity duration-500 ${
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

            {!hasStarted && !isPlaying && (
              <div className="pointer-events-none absolute inset-x-0 bottom-[10%] flex justify-center">
                <span className="font-editorial animate-pulse text-sm font-medium tracking-[0.26em] text-[#FAF0DA] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                  Tap to Open
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PHASE 3: REVEALED ARCHED LANTERN COVER & SCROLLABLE SUITE */}
      {phase === 'invitation' && (
        <div
          ref={scrollContainerRef}
          data-invitation-scroll
          className="relative h-full w-full overflow-x-hidden overflow-y-auto overscroll-x-none touch-pan-y bg-gradient-to-b from-[#0C1830] via-[#0A1529] to-[#07101F]"
        >
          <div className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center px-3 py-5">
            {/* Subtle Ambient Rising Sky Lantern Orbs */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              {FLOATING_LANTERNS.map((l) => (
                <span
                  key={l.id}
                  style={
                    {
                      left: l.left,
                      bottom: l.bottom,
                      width: `${l.size}px`,
                      height: `${Math.round(l.size * 1.3)}px`,
                      '--lantern-drift-x': l.drift,
                      '--lantern-duration': l.duration,
                      '--lantern-delay': l.delay,
                    } as React.CSSProperties
                  }
                  className="animate-sky-lantern-float absolute rounded-t-full rounded-b-md bg-gradient-to-b from-[#F59E3F] to-[#FFF4C9] shadow-[0_0_16px_#F7B955]"
                />
              ))}
            </div>

            <article
              data-edit-section="cover"
              aria-label="Lantern Lotus Wedding Invitation Cover"
              className="animate-lantern-reveal-in relative aspect-[9/16] w-full max-w-[430px] overflow-hidden rounded-[24px] shadow-[0_28px_72px_rgba(3,7,18,0.75)]"
            >
              <img
                src={template.finalBloomFrameUrl}
                alt="Golden arched lotus parchment framed by floating sky lanterns"
                className="h-full w-full object-cover"
              />

              {/* Exact Safe-Area Typography Above Floating Center Lantern & Below Top Lotus */}
              <div className="absolute inset-x-[15.5%] top-[24.5%] bottom-[35.5%] flex flex-col items-center justify-between text-center">
                <p className="font-editorial whitespace-pre-line text-[11px] leading-[1.42] italic text-[#634323] sm:text-[12px]">
                  {content.introStanzaOne}
                </p>

                <div className="my-0.5 flex flex-col items-center">
                  <h1 className="font-editorial text-[24px] leading-none font-semibold tracking-[0.14em] text-[#352010] uppercase sm:text-[27px]">
                    {content.partnerOne}
                  </h1>
                  <span className="font-script my-0.5 text-[22px] leading-none text-[#B87424]">
                    &amp;
                  </span>
                  <h1 className="font-editorial text-[24px] leading-none font-semibold tracking-[0.14em] text-[#352010] uppercase sm:text-[27px]">
                    {content.partnerTwo}
                  </h1>
                </div>

                <p className="font-editorial whitespace-pre-line text-[10.5px] leading-[1.38] italic text-[#6B4A27] sm:text-[11.5px]">
                  {content.introStanzaTwo}
                </p>

                <div className="w-full space-y-0.5 border-y border-[#C79346]/45 py-1.5">
                  <p className="font-editorial text-[12px] font-semibold tracking-[0.06em] text-[#382210] sm:text-[13px]">
                    {content.weddingDate}
                  </p>
                  <p className="font-ui text-[10px] font-medium text-[#7B552C]">
                    {content.weddingTime}
                  </p>
                </div>

                <div className="flex flex-col items-center">
                  <a
                    href={venueMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-editorial text-[12px] font-semibold text-[#352010] underline decoration-[#C79346]/65 underline-offset-2 transition-opacity hover:opacity-75 sm:text-[13px]"
                  >
                    {content.venueName}
                  </a>
                  <span className="font-ui text-[10px] tracking-[0.08em] text-[#7B552C]">
                    {content.venueLocation}
                  </span>
                </div>
              </div>
            </article>
          </div>

          <LanternLotusChapters
            templateId={template.id}
            content={content}
            onSubmitRsvp={onSubmitRsvp}
            onOpenRsvp={onOpenRsvp}
            onChangeLanguage={onChangeLanguage}
            onReplayOpening={onReplayOpening}
          />

          <button
            type="button"
            onClick={handleScrollCue}
            aria-label={isPastCover ? 'Scroll back to top' : 'Scroll down to details'}
            className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-medium tracking-[0.2em] text-[#FFDF9E] uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] transition-opacity hover:opacity-80"
          >
            {isPastCover ? 'Scroll Up' : 'Scroll Down'}
          </button>
        </div>
      )}
    </div>
  );
};
