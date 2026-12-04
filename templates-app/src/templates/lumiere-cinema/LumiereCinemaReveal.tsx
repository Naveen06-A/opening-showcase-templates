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
import { LumiereCinemaChapters } from './LumiereCinemaChapters';

interface LumiereCinemaRevealProps {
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

export const LumiereCinemaReveal: React.FC<LumiereCinemaRevealProps> = ({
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
      .then(() => setIsPlaying(true))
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
    <div className="relative flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#22333B]">
      {/* Ambient Soundtrack */}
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
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C4A47C]/85 bg-[#1F3038]/88 text-[#FAF6F1] shadow-[0_6px_18px_rgba(12,21,26,0.45)] backdrop-blur-md transition-transform active:scale-95"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4 text-[#F2B8B8]" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" />
            )}
          </button>
        )}
      </div>

      {/* PHASE 1 & 2: FULL-SCREEN 35MM CINEMA VIDEO OPENING */}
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
          aria-label="Tap anywhere to open the Lumiere Cinema wedding invitation"
          className={`relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden bg-[#1D2C34] transition-opacity duration-500 ${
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

            {/* Pure Text-Only Tap to Open Cue */}
            {!hasStarted && !isPlaying && (
              <div className="pointer-events-none absolute inset-x-0 bottom-[10%] flex justify-center">
                <span className="font-editorial animate-pulse text-sm font-medium tracking-[0.26em] text-[#FAF6F1] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                  Tap to Open
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PHASE 3: REVEALED CINEMA SCREEN & SCROLLABLE SUITE */}
      {phase === 'invitation' && (
        <div
          ref={scrollContainerRef}
          data-invitation-scroll
          className="relative h-full w-full overflow-x-hidden overflow-y-auto overscroll-x-none touch-pan-y bg-gradient-to-b from-[#2A3D46] via-[#24353E] to-[#1A2830]"
        >
          {/* Hero Cinema Invitation Stage */}
          <div className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center px-3 py-5">
            {/* Subtle Ambient Projector Light Beam Sweep */}
            <div
              aria-hidden="true"
              className="animate-projector-beam pointer-events-none absolute top-0 left-1/2 h-[65vh] w-[140%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(250,246,241,0.22),rgba(242,184,184,0.08)_42%,transparent_72%)]"
            />

            <article
              data-edit-section="cover"
              aria-label="Lumiere Cinema Wedding Invitation Cover"
              className="animate-cinema-screen-in relative aspect-[9/16] w-full max-w-[430px] overflow-hidden rounded-[24px] shadow-[0_28px_72px_rgba(9,17,22,0.68)]"
            >
              <img
                src={template.finalBloomFrameUrl}
                alt="Vintage ivory cinema screen framed by blush pink lilies"
                className="h-full w-full object-cover"
              />

              {/* Safe-Area Premiere Typography (Clear of top-left & bottom-right blush lilies) */}
              <div className="absolute inset-x-[15.5%] top-[22%] bottom-[19.5%] flex flex-col items-center justify-between text-center">
                <div className="flex flex-col items-center">
                  <span className="font-ui text-[9px] font-semibold tracking-[0.26em] text-[#8E7460] uppercase">
                    Now Showing · {content.monogram}
                  </span>
                  <p className="font-editorial mt-2 whitespace-pre-line text-[11.5px] leading-[1.45] italic text-[#4E5E66] sm:text-[12.5px]">
                    {content.introStanzaOne}
                  </p>
                </div>

                <div className="my-1 flex flex-col items-center">
                  <h1 className="font-editorial text-[26px] leading-none font-semibold tracking-[0.14em] text-[#24363F] uppercase sm:text-[29px]">
                    {content.partnerOne}
                  </h1>
                  <span className="font-script my-0.5 text-[24px] leading-none text-[#B48A64]">
                    &amp;
                  </span>
                  <h1 className="font-editorial text-[26px] leading-none font-semibold tracking-[0.14em] text-[#24363F] uppercase sm:text-[29px]">
                    {content.partnerTwo}
                  </h1>
                </div>

                <p className="font-editorial whitespace-pre-line text-[11px] leading-[1.42] italic text-[#57676F] sm:text-[12px]">
                  {content.introStanzaTwo}
                </p>

                <div className="w-full space-y-0.5 border-y border-[#C4A47C]/50 py-2">
                  <p className="font-editorial text-[13px] font-semibold tracking-[0.06em] text-[#24363F] sm:text-[14px]">
                    {content.weddingDate}
                  </p>
                  <p className="font-ui text-[10.5px] font-medium text-[#7A6352]">
                    {content.weddingTime}
                  </p>
                </div>

                <div className="flex flex-col items-center">
                  <a
                    href={venueMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-editorial text-[13px] font-semibold text-[#24363F] underline decoration-[#C4A47C]/70 underline-offset-2 transition-opacity hover:opacity-75 sm:text-[14px]"
                  >
                    {content.venueName}
                  </a>
                  <span className="font-ui text-[10.5px] tracking-[0.08em] text-[#5B7079]">
                    {content.venueLocation}
                  </span>
                </div>

                <p className="font-ui text-[9px] font-semibold tracking-[0.22em] text-[#8C715B] uppercase">
                  {content.celebrationDetails}
                </p>
              </div>
            </article>
          </div>

          {/* Full Multi-Chapter 3D Cinema Suite */}
          <LumiereCinemaChapters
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
            className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-medium tracking-[0.2em] text-[#FAF6F1] uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] transition-opacity hover:opacity-80"
          >
            {isPastCover ? 'Scroll Up' : 'Scroll Down'}
          </button>
        </div>
      )}
    </div>
  );
};
