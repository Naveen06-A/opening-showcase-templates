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
import { SaharaSolsticeChapters } from './SaharaSolsticeChapters';

interface SaharaSolsticeRevealProps {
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

export const SaharaSolsticeReveal: React.FC<SaharaSolsticeRevealProps> = ({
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
    <div className="relative flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#EAD7C4]">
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
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D49A74] bg-[#FBF5EC]/92 text-[#A14B29] shadow-[0_6px_18px_rgba(120,60,30,0.18)] backdrop-blur-md transition-transform active:scale-95"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" />
            )}
          </button>
        )}
      </div>

      {/* PHASE 1 & 2: FULL-SCREEN DESERT SUNSET MACRAMÉ VIDEO OPENING */}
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
          aria-label="Tap anywhere to open the Sahara Solstice wedding invitation"
          className={`relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden bg-[#D9B89B] transition-opacity duration-500 ${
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
                <span className="font-editorial animate-pulse text-sm font-medium tracking-[0.26em] text-[#FFFBF5] uppercase drop-shadow-[0_2px_10px_rgba(68,30,12,0.85)]">
                  Tap to Open
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PHASE 3: REVEALED MACRAMÉ DESERT COVER & SCROLLABLE SUITE */}
      {phase === 'invitation' && (
        <div
          ref={scrollContainerRef}
          data-invitation-scroll
          className="relative h-full w-full overflow-x-hidden overflow-y-auto overscroll-x-none touch-pan-y bg-gradient-to-b from-[#EAD5BF] via-[#EEDDC9] to-[#E3C9AE]"
        >
          <div className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center px-3 py-5">
            {/* Subtle Golden Hour Halo */}
            <div
              aria-hidden="true"
              className="animate-dune-shimmer pointer-events-none absolute top-0 left-1/2 h-[52vh] w-[120%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(255,214,158,0.48),rgba(229,160,139,0.14)_48%,transparent_75%)]"
            />

            <article
              data-edit-section="cover"
              aria-label="Sahara Solstice Wedding Invitation Cover"
              className="animate-sahara-reveal-in relative aspect-[9/16] w-full max-w-[430px] overflow-hidden rounded-[24px] shadow-[0_26px_64px_rgba(105,52,25,0.34)]"
            >
              <img
                src={template.finalBloomFrameUrl}
                alt="Boho macrame tasseled parchment wedding invitation in golden desert dunes"
                className="h-full w-full object-cover"
              />

              {/* Calibrated Safe-Area Typography Inside Tasseled Arched Parchment */}
              <div className="absolute inset-x-[15%] top-[21.5%] bottom-[22%] flex flex-col items-center justify-between text-center">
                <div className="flex flex-col items-center">
                  <span className="font-ui text-[9px] font-semibold tracking-[0.26em] text-[#A14B29] uppercase">
                    Desert Solstice · {content.monogram}
                  </span>
                  <p className="font-editorial mt-2 whitespace-pre-line text-[11.5px] leading-[1.45] italic text-[#6D4731] sm:text-[12.5px]">
                    {content.introStanzaOne}
                  </p>
                </div>

                <div className="my-1 flex flex-col items-center">
                  <h1 className="font-editorial text-[26px] leading-none font-semibold tracking-[0.14em] text-[#4B2F20] uppercase sm:text-[29px]">
                    {content.partnerOne}
                  </h1>
                  <span className="font-script my-0.5 text-[24px] leading-none text-[#B85B35]">
                    &amp;
                  </span>
                  <h1 className="font-editorial text-[26px] leading-none font-semibold tracking-[0.14em] text-[#4B2F20] uppercase sm:text-[29px]">
                    {content.partnerTwo}
                  </h1>
                </div>

                <p className="font-editorial whitespace-pre-line text-[11px] leading-[1.42] italic text-[#734C36] sm:text-[12px]">
                  {content.introStanzaTwo}
                </p>

                <div className="w-full space-y-0.5 border-y border-[#C66B43]/40 py-2">
                  <p className="font-editorial text-[13px] font-semibold tracking-[0.06em] text-[#4B2F20] sm:text-[14px]">
                    {content.weddingDate}
                  </p>
                  <p className="font-ui text-[10.5px] font-medium text-[#8B583D]">
                    {content.weddingTime}
                  </p>
                </div>

                <div className="flex flex-col items-center">
                  <a
                    href={venueMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-editorial text-[13px] font-semibold text-[#4B2F20] underline decoration-[#C66B43]/65 underline-offset-2 transition-opacity hover:opacity-75 sm:text-[14px]"
                  >
                    {content.venueName}
                  </a>
                  <span className="font-ui text-[10.5px] tracking-[0.08em] text-[#8B583D]">
                    {content.venueLocation}
                  </span>
                </div>

                <p className="font-ui text-[9px] font-semibold tracking-[0.22em] text-[#A14B29] uppercase">
                  {content.celebrationDetails}
                </p>
              </div>
            </article>
          </div>

          <SaharaSolsticeChapters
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
            className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-medium tracking-[0.2em] text-[#5E321C] uppercase drop-shadow-[0_1px_4px_rgba(255,248,238,0.85)] transition-opacity hover:opacity-80"
          >
            {isPastCover ? 'Scroll Up' : 'Scroll Down'}
          </button>
        </div>
      )}
    </div>
  );
};
