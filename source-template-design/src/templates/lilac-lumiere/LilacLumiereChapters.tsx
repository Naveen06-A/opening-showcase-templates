import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Expand,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import type {
  InvitationContent,
  RsvpSubmission,
  SupportedLanguage,
} from '../../types/invitation';
import {
  LILAC_LUMIERE_ARTWORK_ASSETS,
  buildMapsUrl,
} from '../registry';
import {
  HydrangeaApertureCrest,
  LilacBotanicalDivider,
  WashiTapeStrip,
} from './LilacLumiereArtwork';

interface LilacLumiereChaptersProps {
  templateId: string;
  content: InvitationContent;
  onOpenRsvp: () => void;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

const EASE_LILAC = [0.22, 1, 0.36, 1] as const;

const LILAC_SWATCHES = [
  { name: 'Wisteria Silk', hex: '#C7B8E6', code: 'LL-01' },
  { name: 'Pearl Mist', hex: '#F3EDF8', code: 'LL-02' },
  { name: 'Hydrangea Blue', hex: '#A9B7DF', code: 'LL-03' },
  { name: 'Eucalyptus Sage', hex: '#8EA48D', code: 'LL-04' },
  { name: 'Plum Velvet', hex: '#4B3A63', code: 'LL-05' },
] as const;

function computeCountdown(isoDate: string): CountdownParts {
  const target = new Date(isoDate).getTime();
  if (Number.isNaN(target)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false };
  }
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isPast: false };
}

/**
 * Tactile analog Polaroid print that visually "develops" from misty overexposure
 * into luminous fine-art color as it enters the viewport.
 */
const DevelopingPolaroidPrint: React.FC<{
  src: string;
  alt: string;
  caption: string;
  exposureCode: string;
  tiltDeg?: number;
  tapeTone?: 'lilac' | 'sage' | 'pearl';
  onOpenLightbox: (src: string, alt: string, caption: string) => void;
}> = ({
  src,
  alt,
  caption,
  exposureCode,
  tiltDeg = -1.2,
  tapeTone = 'lilac',
  onOpenLightbox,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  return (
    <motion.figure
      initial={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 0, y: 24, rotate: tiltDeg * 1.4 }
      }
      whileInView={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 1, y: 0, rotate: tiltDeg }
      }
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.72, ease: EASE_LILAC }}
      whileHover={prefersReducedMotion ? undefined : { rotate: 0, y: -3 }}
      className="relative mx-auto w-full max-w-[390px] bg-[#FDFBFE] p-3 pb-5 shadow-[0_14px_34px_rgba(59,46,77,0.13),0_2px_6px_rgba(59,46,77,0.06)] ring-1 ring-[#DFD4EC]/90"
    >
      {/* Translucent top washi tape strip */}
      <WashiTapeStrip
        tone={tapeTone}
        className="absolute -top-2.5 left-1/2 z-10 -translate-x-1/2 -rotate-2"
      />

      <button
        type="button"
        onClick={() => onOpenLightbox(src, alt, caption)}
        aria-label={`View full photo: ${caption}`}
        className="group relative block w-full cursor-pointer overflow-hidden bg-[#ECE5F4] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B7BB8]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          {!imgError ? (
            <motion.img
              src={src}
              alt={alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : {
                      filter: 'brightness(1.28) saturate(0.28) contrast(0.86)',
                      scale: 1.04,
                    }
              }
              whileInView={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : {
                      filter: 'brightness(1) saturate(1) contrast(1)',
                      scale: 1,
                    }
              }
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.25, ease: EASE_LILAC }}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFE8F8] via-[#F7F3FC] to-[#E2ECE1] p-6 text-center">
              <HydrangeaApertureCrest className="h-12 w-12 opacity-80" />
              <p className="font-editorial mt-2 text-sm italic text-[#5D4E72]">
                {caption}
              </p>
            </div>
          )}

          {/* Subtle analog lens corner expand affordance */}
          <span className="pointer-events-none absolute right-2.5 bottom-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#3B2E4D]/65 text-[#FDFBFE] opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
            <Expand className="h-3.5 w-3.5" />
          </span>
        </div>
      </button>

      <figcaption className="mt-3 flex items-baseline justify-between gap-3 px-1">
        <span className="font-script text-[1.45rem] leading-none text-[#4A3B61]">
          {caption}
        </span>
        <span className="font-ui shrink-0 text-[10px] tracking-[0.14em] text-[#8B7DA3] uppercase tabular-nums">
          {exposureCode}
        </span>
      </figcaption>
    </motion.figure>
  );
};

/**
 * Vintage analog exposure tumbler digit cell for the wedding countdown.
 */
const ExposureTumbler: React.FC<{ value: number; label: string }> = ({
  value,
  label,
}) => {
  const formatted = String(value).padStart(2, '0');
  return (
    <div className="flex flex-col items-center">
      <div className="relative flex h-14 w-full items-center justify-center overflow-hidden rounded-xl border border-[#C9BBE2] bg-gradient-to-b from-[#3B2E4D] via-[#46365C] to-[#342845] shadow-[inset_0_2px_6px_rgba(0,0,0,0.28),0_4px_12px_rgba(59,46,77,0.14)]">
        {/* Mechanical split-shutter hairline */}
        <span
          className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-white/14"
          aria-hidden="true"
        />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 12, opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE_LILAC }}
            className="font-editorial text-[1.65rem] font-semibold leading-none tracking-[0.04em] text-[#FAF7FE] tabular-nums"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="font-ui mt-1.5 text-[10px] font-medium tracking-[0.16em] text-[#706285] uppercase">
        {label}
      </span>
    </div>
  );
};

/**
 * Section wrapper styled as a crisp archival pastel film contact sheet card.
 */
const ContactSheetSection: React.FC<{
  id?: string;
  children: React.ReactNode;
  className?: string;
}> = ({ id, children, className = '' }) => {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.section
      id={id}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.62, ease: EASE_LILAC }}
      className={className}
    >
      {children}
    </motion.section>
  );
};

export const LilacLumiereChapters: React.FC<LilacLumiereChaptersProps> = ({
  templateId,
  content,
  onOpenRsvp,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(content.weddingIsoDate),
  );

  // Interactive Polaroid Love Story stack state
  const stories = content.loveStory;
  const [storyIndex, setStoryIndex] = useState(0);
  const [storyDirection, setStoryDirection] = useState(1);
  const [storyShutterFlash, setStoryShutterFlash] = useState(false);

  // Interactive Vintage Polaroid Camera Gift reveal state
  const [giftPrinted, setGiftPrinted] = useState(false);
  const [giftDeveloping, setGiftDeveloping] = useState(false);
  const [cameraFlash, setCameraFlash] = useState(false);
  const [giftCopied, setGiftCopied] = useState(false);
  const [cameraImgError, setCameraImgError] = useState(false);
  const giftTimersRef = useRef<number[]>([]);

  // Active dress swatch highlight
  const [activeSwatch, setActiveSwatch] = useState<string>(LILAC_SWATCHES[0].name);

  // Fullscreen Lightbox state
  const [lightbox, setLightbox] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);

  // Inline RSVP state
  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState(1);
  const [songRequest, setSongRequest] = useState('');
  const [message, setMessage] = useState('');
  const [rsvpError, setRsvpError] = useState('');
  const [inlineSubmitted, setInlineSubmitted] = useState<RsvpSubmission | null>(
    null,
  );

  const maxGuests = Math.max(1, Math.min(12, content.maxGuestsPerRsvp || 4));
  const coupleDisplay = `${content.partnerOne} & ${content.partnerTwo}`;

  const storyThumbnails = useMemo(
    () => [
      LILAC_LUMIERE_ARTWORK_ASSETS.storyGreenhouse,
      LILAC_LUMIERE_ARTWORK_ASSETS.welcomeWisteria,
      LILAC_LUMIERE_ARTWORK_ASSETS.coupleProvence,
    ],
    [],
  );

  useEffect(() => {
    setCountdown(computeCountdown(content.weddingIsoDate));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(content.weddingIsoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [content.weddingIsoDate]);

  useEffect(() => {
    if (storyIndex >= stories.length && stories.length > 0) {
      setStoryIndex(0);
    }
  }, [stories.length, storyIndex]);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  useEffect(() => {
    return () => {
      for (const timerId of giftTimersRef.current) {
        window.clearTimeout(timerId);
      }
      giftTimersRef.current = [];
    };
  }, []);

  const clearGiftTimers = () => {
    for (const timerId of giftTimersRef.current) {
      window.clearTimeout(timerId);
    }
    giftTimersRef.current = [];
  };

  const triggerStoryStep = (delta: number) => {
    if (stories.length <= 1) return;
    setStoryDirection(delta);
    setStoryShutterFlash(true);
    window.setTimeout(() => setStoryShutterFlash(false), 180);
    setStoryIndex((prev) => (prev + delta + stories.length) % stories.length);
  };

  const handleTriggerPolaroidPrint = () => {
    if (giftPrinted) return;
    clearGiftTimers();
    setCameraFlash(true);
    const t1 = window.setTimeout(() => {
      setCameraFlash(false);
      setGiftPrinted(true);
      setGiftDeveloping(true);
    }, prefersReducedMotion ? 40 : 190);
    const t2 = window.setTimeout(() => {
      setGiftDeveloping(false);
    }, prefersReducedMotion ? 100 : 1280);
    giftTimersRef.current.push(t1, t2);
  };

  const handleTuckPolaroidBack = () => {
    clearGiftTimers();
    setGiftDeveloping(false);
    setGiftPrinted(false);
  };

  const handleCopyGiftDetails = async () => {
    const text = content.giftRegistryDetails || content.giftRegistryLabel;
    try {
      await navigator.clipboard.writeText(text);
      setGiftCopied(true);
      window.setTimeout(() => setGiftCopied(false), 2200);
    } catch {
      setGiftCopied(true);
      window.setTimeout(() => setGiftCopied(false), 2200);
    }
  };

  const handleInlineRsvpSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = guestName.trim();
    if (!trimmed) {
      setRsvpError('Please enter your name to send your response.');
      return;
    }
    const entry: RsvpSubmission = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      templateId,
      guestName: trimmed,
      attending,
      guestCount: attending === 'yes' ? guestCount : 0,
      songRequest: songRequest.trim() || undefined,
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };
    onSubmitRsvp(entry);
    setInlineSubmitted(entry);
    setRsvpError('');
  };

  const currentStory = stories[storyIndex] ?? stories[0];
  const currentStoryImage =
    storyThumbnails[storyIndex % storyThumbnails.length] ??
    LILAC_LUMIERE_ARTWORK_ASSETS.storyGreenhouse;

  return (
    <div className="relative w-full max-w-full overflow-x-hidden bg-gradient-to-b from-[#F4EFF9] via-[#F9F6FC] to-[#F1EAF7] text-[#3B2E4D]">
      {/* Seamless watercolor mist transition from opening Polaroid frame */}
      <div
        className="pointer-events-none h-12 w-full bg-gradient-to-b from-[#E5DBF2]/55 via-[#F4EFF9]/85 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto flex w-full max-w-[540px] flex-col gap-12 px-5 pt-2 pb-28">
        {/* ============================================================
            CHAPTER 1: EXPOSURE COUNTER COUNTDOWN & DEVELOPING PORTRAIT
           ============================================================ */}
        <ContactSheetSection
          id="chapter-countdown"
          className="relative rounded-[24px] border border-[#DED4EB] bg-[#FDFBFE]/96 px-5 py-8 text-center shadow-[0_14px_38px_rgba(74,58,104,0.08)]"
        >
          <div className="flex flex-col items-center">
            <HydrangeaApertureCrest className="h-14 w-14" />

            <p className="font-ui mt-3 text-[11px] font-medium tracking-[0.2em] text-[#7D6BA8] uppercase">
              Exposure 01 · Save the Date
            </p>

            <h2 className="font-script mt-1.5 text-[2.45rem] leading-tight text-[#3B2E4D]">
              Counting the Moments
            </h2>

            <p className="font-editorial mt-2 max-w-sm text-[15px] leading-relaxed italic text-[#635578]">
              Together with our families, {content.familiesLineOne} &amp;{' '}
              {content.familiesLineTwo}, we invite you to share in the luminous
              beginning of our marriage.
            </p>
          </div>

          <div className="my-5 flex justify-center">
            <LilacBotanicalDivider className="h-4 w-44" />
          </div>

          {/* Analog Film Exposure Counter Countdown */}
          {countdown.isPast ? (
            <p className="font-editorial py-3 text-lg font-medium text-[#5A4977]">
              Our celebration in {content.venueLocation} has begun.
            </p>
          ) : (
            <div className="mx-auto grid max-w-[360px] grid-cols-4 gap-2.5">
              <ExposureTumbler value={countdown.days} label="Days" />
              <ExposureTumbler value={countdown.hours} label="Hours" />
              <ExposureTumbler value={countdown.minutes} label="Min" />
              <ExposureTumbler value={countdown.seconds} label="Sec" />
            </div>
          )}

          {/* Venue metadata strip (unboxed editorial typography) */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-[#6A5D7D]">
            <span className="font-medium text-[#47385D]">{content.weddingDate}</span>
            <span aria-hidden="true">·</span>
            <span>{content.venueName}</span>
            <span aria-hidden="true">·</span>
            <span>{content.venueLocation}</span>
          </div>

          {/* Developing Couple Polaroid Print */}
          <div className="mt-7">
            <DevelopingPolaroidPrint
              src={LILAC_LUMIERE_ARTWORK_ASSETS.coupleProvence}
              alt={`${coupleDisplay} walking hand in hand beneath Provençal wisteria and lilac hydrangeas`}
              caption={`${content.partnerOne} & ${content.partnerTwo}`}
              exposureCode="ISO 200 · 01"
              tiltDeg={-1.3}
              tapeTone="lilac"
              onOpenLightbox={(src, alt, caption) =>
                setLightbox({ src, alt, caption })
              }
            />
          </div>
        </ContactSheetSection>

        {/* ============================================================
            CHAPTER 2: OUR LOVE STORY — INTERACTIVE 3D POLAROID STACK
           ============================================================ */}
        {currentStory && (
          <ContactSheetSection
            id="chapter-story"
            className="relative rounded-[24px] border border-[#DED4EB] bg-[#FBF9FD]/96 px-5 py-8 shadow-[0_14px_38px_rgba(74,58,104,0.08)]"
          >
            <div className="text-center">
              <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#7D6BA8] uppercase">
                Exposure 02 · Instant Memories
              </p>
              <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#3B2E4D]">
                Our Love Story
              </h2>
              <p className="font-editorial mt-1 text-sm italic text-[#6B5D7E]">
                Tap the Polaroid print to cycle through our favorite chapters.
              </p>
            </div>

            {/* Interactive 3D Polaroid Card Stack */}
            <div className="relative mx-auto mt-7 w-full max-w-[376px] pt-2 pb-3">
              {/* Background fanned Polaroid ghost layers */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 top-4 bottom-2 rotate-[3.2deg] bg-[#F5F0FA] shadow-sm ring-1 ring-[#DFD4EC]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2 top-3 bottom-2 -rotate-[2.4deg] bg-[#FAF7FD] shadow-sm ring-1 ring-[#E2D8EE]"
              />

              <AnimatePresence mode="wait" custom={storyDirection}>
                <motion.article
                  key={currentStory.id}
                  custom={storyDirection}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          x: storyDirection > 0 ? 44 : -44,
                          rotate: storyDirection > 0 ? 5 : -5,
                          scale: 0.96,
                        }
                  }
                  animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          x: storyDirection > 0 ? -52 : 52,
                          rotate: storyDirection > 0 ? -6 : 6,
                          scale: 0.94,
                        }
                  }
                  transition={{ duration: 0.36, ease: EASE_LILAC }}
                  onClick={() => triggerStoryStep(1)}
                  className="relative z-10 cursor-pointer bg-[#FDFBFE] p-3 pb-5 shadow-[0_16px_38px_rgba(59,46,77,0.14)] ring-1 ring-[#D9CDE9]"
                >
                  <WashiTapeStrip
                    tone="pearl"
                    className="absolute -top-2.5 left-1/2 z-20 -translate-x-1/2 rotate-1"
                  />

                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECE5F4]">
                    <img
                      src={currentStoryImage}
                      alt={currentStory.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                    {/* Crisp camera shutter-flash pulse when advancing */}
                    <AnimatePresence>
                      {storyShutterFlash && !prefersReducedMotion && (
                        <motion.span
                          initial={{ opacity: 0.72 }}
                          animate={{ opacity: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="pointer-events-none absolute inset-0 bg-[#FFFDF9]"
                          aria-hidden="true"
                        />
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Polaroid lower handwritten margin */}
                  <div className="mt-3.5 px-1.5 text-left">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#7D6BA8] tabular-nums">
                      <span>
                        Frame {currentStory.chapter} · {currentStory.year}
                      </span>
                      <span>{currentStory.location}</span>
                    </div>
                    <h3 className="font-editorial mt-1.5 text-xl font-semibold text-[#3B2E4D]">
                      {currentStory.title}
                    </h3>
                    <p className="font-editorial mt-1.5 text-[15px] leading-relaxed text-[#5C4E70]">
                      {currentStory.story}
                    </p>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>

            {/* Clean shutter navigation bar */}
            {stories.length > 1 && (
              <div className="mt-5 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => triggerStoryStep(-1)}
                  className="font-ui inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#D4C7E6] bg-[#FAF7FD] px-4 py-2 text-xs font-medium text-[#4A3B61] transition-colors hover:bg-[#EFE8F8]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Previous</span>
                </button>

                <span className="font-ui text-xs font-medium text-[#796999] tabular-nums">
                  {String(storyIndex + 1).padStart(2, '0')} /{' '}
                  {String(stories.length).padStart(2, '0')}
                </span>

                <button
                  type="button"
                  onClick={() => triggerStoryStep(1)}
                  className="font-ui inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#8B7BB8] bg-[#4B3A63] px-4 py-2 text-xs font-medium text-[#FAF7FD] transition-colors hover:bg-[#3B2E4D]"
                >
                  <span>Next Print</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </ContactSheetSection>
        )}

        {/* ============================================================
            CHAPTER 3: WELCOME CELEBRATION — SUNLIT WISTERIA PRINT
           ============================================================ */}
        <ContactSheetSection
          id="chapter-welcome"
          className="relative rounded-[24px] border border-[#DED4EB] bg-[#FDFBFE]/96 px-5 py-8 text-center shadow-[0_14px_38px_rgba(74,58,104,0.08)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#7D6BA8] uppercase">
            Exposure 03 · Evening Prelude
          </p>
          <h2 className="font-script mt-1 text-[2.4rem] leading-tight text-[#3B2E4D]">
            {content.welcomeEventTitle}
          </h2>

          <div className="mt-5">
            <DevelopingPolaroidPrint
              src={LILAC_LUMIERE_ARTWORK_ASSETS.welcomeWisteria}
              alt={`${content.welcomeEventTitle} under blooming lavender wisteria`}
              caption={content.welcomeEventVenue}
              exposureCode="ISO 400 · 03"
              tiltDeg={1.1}
              tapeTone="sage"
              onOpenLightbox={(src, alt, caption) =>
                setLightbox({ src, alt, caption })
              }
            />
          </div>

          <p className="font-editorial mt-5 text-base font-semibold text-[#47385D]">
            {content.welcomeEventDate}
          </p>
          <p className="font-editorial mx-auto mt-1.5 max-w-sm text-[15px] leading-relaxed italic text-[#65577A]">
            {content.welcomeEventNote}
          </p>
        </ContactSheetSection>

        {/* ============================================================
            CHAPTER 4: WEDDING DAY ITINERARY — 35MM ARCHIVAL FILMSTRIP
           ============================================================ */}
        <ContactSheetSection
          id="chapter-timeline"
          className="relative rounded-[24px] border border-[#DED4EB] bg-[#FBF9FD]/96 px-5 py-8 shadow-[0_14px_38px_rgba(74,58,104,0.08)]"
        >
          <div className="text-center">
            <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#7D6BA8] uppercase">
              Exposure 04 · Order of the Day
            </p>
            <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#3B2E4D]">
              Wedding Filmstrip
            </h2>
            <p className="font-editorial mt-1 text-sm italic text-[#6B5D7E]">
              {content.weddingDate} · {content.venueName}
            </p>
          </div>

          {/* 35mm pastel filmstrip reel with sprocket perforations */}
          <ol className="relative mt-7 space-y-4">
            {content.timeline.map((item, idx) => (
              <motion.li
                key={item.id}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -16 }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.48,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                  ease: EASE_LILAC,
                }}
                className="flex items-stretch overflow-hidden rounded-2xl border border-[#E2D8EE] bg-[#FDFBFE] shadow-[0_4px_14px_rgba(74,58,104,0.05)]"
              >
                {/* Left 35mm film sprocket strip */}
                <div
                  className="flex w-11 shrink-0 flex-col items-center justify-between bg-[#EFE8F8] py-3"
                  aria-hidden="true"
                >
                  <span className="h-2.5 w-4 rounded-[3px] bg-[#FDFBFE] ring-1 ring-[#CFC2E3]" />
                  <span className="font-ui text-[10px] font-semibold text-[#7A69A1] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}A
                  </span>
                  <span className="h-2.5 w-4 rounded-[3px] bg-[#FDFBFE] ring-1 ring-[#CFC2E3]" />
                </div>

                {/* Frame content */}
                <div className="flex-1 px-4 py-3.5 text-left">
                  <p className="font-ui text-[11px] font-semibold tracking-[0.14em] text-[#7D6BA8] uppercase tabular-nums">
                    {item.time}
                  </p>
                  <h3 className="font-editorial mt-0.5 text-lg font-semibold text-[#3B2E4D]">
                    {item.title}
                  </h3>
                  <p className="font-editorial mt-0.5 text-[14.5px] leading-snug text-[#67597B]">
                    {item.subtitle}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>

          <div className="mt-6 flex justify-center">
            <a
              href={buildMapsUrl(
                content.venueName,
                content.venueLocation,
                content.mapsUrl,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#C6B7E0] bg-[#F4EFFA] px-5 py-2 text-xs font-medium text-[#46365C] transition-colors hover:bg-[#E9E0F5]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#7D6BA8]" />
              <span>Directions to {content.venueName}</span>
            </a>
          </div>
        </ContactSheetSection>

        {/* ============================================================
            CHAPTER 5: DRESS CODE — PASTEL FILM SWATCH CHIPS
           ============================================================ */}
        <ContactSheetSection
          id="chapter-attire"
          className="relative rounded-[24px] border border-[#DED4EB] bg-[#FDFBFE]/96 px-5 py-8 text-center shadow-[0_14px_38px_rgba(74,58,104,0.08)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#7D6BA8] uppercase">
            Exposure 05 · Color Study
          </p>
          <h2 className="font-script mt-1 text-[2.4rem] leading-tight text-[#3B2E4D]">
            {content.dressCodeTitle}
          </h2>
          <p className="font-editorial mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-[#645679]">
            {content.dressCodeSubtitle}
          </p>

          {/* Miniature tilted Polaroid color swatches */}
          <div className="mt-6 grid grid-cols-5 gap-2">
            {LILAC_SWATCHES.map((swatch, idx) => {
              const isSelected = activeSwatch === swatch.name;
              return (
                <button
                  key={swatch.name}
                  type="button"
                  onClick={() => setActiveSwatch(swatch.name)}
                  aria-pressed={isSelected}
                  className={`group flex cursor-pointer flex-col bg-[#FDFBFE] p-1 pb-2 text-center shadow-sm ring-1 transition-all duration-200 ${
                    isSelected
                      ? '-translate-y-1.5 ring-[#8B7BB8] shadow-[0_10px_22px_rgba(92,74,132,0.18)]'
                      : 'ring-[#E2D8EE] hover:-translate-y-0.5'
                  }`}
                  style={{
                    transform: isSelected
                      ? 'translateY(-4px) rotate(0deg)'
                      : `rotate(${idx % 2 === 0 ? -1.8 : 1.8}deg)`,
                  }}
                >
                  <span
                    className="block aspect-square w-full border border-black/6"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <span className="font-ui mt-1.5 truncate text-[9px] font-medium text-[#5A4C70]">
                    {swatch.code}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="font-editorial mt-3 text-sm font-medium text-[#4A3B61]">
            Selected tone: <span className="italic text-[#7D6BA8]">{activeSwatch}</span>
          </p>

          <div className="mt-6">
            <DevelopingPolaroidPrint
              src={LILAC_LUMIERE_ARTWORK_ASSETS.attirePastel}
              alt="Lilac chiffon dress fabric, ivory linen jacket, hydrangea boutonniere, and vintage instant camera"
              caption="Pastel Garden Elegance"
              exposureCode="FILM · 05"
              tiltDeg={-0.9}
              tapeTone="lilac"
              onOpenLightbox={(src, alt, caption) =>
                setLightbox({ src, alt, caption })
              }
            />
          </div>
        </ContactSheetSection>

        {/* ============================================================
            CHAPTER 6: TRAVEL & STAY — PROVENÇAL POSTCARDS (NO BLOCK CODE)
           ============================================================ */}
        <ContactSheetSection
          id="chapter-stay"
          className="relative rounded-[24px] border border-[#DED4EB] bg-[#FBF9FD]/96 px-5 py-8 text-center shadow-[0_14px_38px_rgba(74,58,104,0.08)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#7D6BA8] uppercase">
            Exposure 06 · Travel &amp; Stay
          </p>
          <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#3B2E4D]">
            Provençal Residences
          </h2>
          <p className="font-editorial mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-[#645679]">
            {content.stayIntro}
          </p>

          <div className="mt-6">
            <DevelopingPolaroidPrint
              src={LILAC_LUMIERE_ARTWORK_ASSETS.provenceBastide}
              alt={`Sunlit Provençal bastide surrounded by lavender and hydrangea terraces near ${content.venueLocation}`}
              caption={content.venueLocation}
              exposureCode="ISO 200 · 06"
              tiltDeg={1.2}
              tapeTone="pearl"
              onOpenLightbox={(src, alt, caption) =>
                setLightbox({ src, alt, caption })
              }
            />
          </div>

          {/* Postage-stamped residence cards */}
          <div className="mt-7 space-y-3.5 text-left">
            {content.hotels.map((hotel, idx) => (
              <div
                key={hotel.id}
                className="relative rounded-2xl border border-[#E0D6EC] bg-[#FDFBFE] p-4 shadow-[0_6px_18px_rgba(74,58,104,0.06)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-ui text-[11px] text-[#7D6BA8]">
                      Residence {String(idx + 1).padStart(2, '0')} · {hotel.distance}
                    </p>
                    <h3 className="font-editorial mt-0.5 text-xl font-semibold text-[#3B2E4D]">
                      {hotel.name}
                    </h3>
                  </div>

                  {/* Decorative vintage postage stamp mark */}
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-dashed border-[#C0B1DB] bg-[#F5EFFB] font-editorial text-xs italic text-[#7B69A6]"
                  >
                    Post
                  </span>
                </div>

                <p className="font-editorial mt-1.5 text-[14.5px] leading-relaxed text-[#65577A]">
                  {hotel.note}
                </p>

                <div className="mt-3">
                  <a
                    href={hotel.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-ui inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#5D4B86] underline-offset-4 hover:underline"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Open Location Map</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </ContactSheetSection>

        {/* ============================================================
            CHAPTER 7: WEDDING GIFT — INTERACTIVE POLAROID CAMERA SHUTTER
           ============================================================ */}
        <ContactSheetSection
          id="chapter-gift"
          className="relative rounded-[24px] border border-[#DED4EB] bg-[#FDFBFE]/96 px-5 py-8 text-center shadow-[0_14px_38px_rgba(74,58,104,0.08)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#7D6BA8] uppercase">
            Exposure 07 · Keepsake Registry
          </p>
          <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#3B2E4D]">
            Wedding Gift
          </h2>
          <p className="font-editorial mx-auto mt-2 max-w-sm text-[15.5px] leading-relaxed italic text-[#5B4D70]">
            {content.giftHeadline}
          </p>
          <p className="font-editorial mx-auto mt-1 max-w-sm text-[14.5px] leading-relaxed text-[#6F6284]">
            {content.giftNote}
          </p>

          {/* Interactive Vintage Polaroid Camera + Ejecting Instant Print */}
          <div className="relative mx-auto mt-6 w-full max-w-[380px]">
            <button
              type="button"
              onClick={handleTriggerPolaroidPrint}
              disabled={giftPrinted}
              aria-label={
                giftPrinted
                  ? 'Wedding gift Polaroid photo printed below'
                  : 'Tap the vintage Polaroid camera to print our wedding gift keepsake note'
              }
              className={`group relative z-20 block w-full overflow-hidden rounded-2xl border border-[#D8CCE9] bg-[#F2ECF8] shadow-[0_14px_34px_rgba(59,46,77,0.14)] transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B7BB8] ${
                giftPrinted
                  ? 'cursor-default'
                  : 'cursor-pointer hover:scale-[1.01] active:scale-[0.99]'
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                {!cameraImgError ? (
                  <img
                    src={LILAC_LUMIERE_ARTWORK_ASSETS.polaroidGiftCamera}
                    alt="Vintage lavender and cream Polaroid camera surrounded by hydrangeas"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setCameraImgError(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F3EDF9] to-[#E6DCF3] p-6">
                    <Camera className="h-10 w-10 text-[#7D6BA8]" />
                  </div>
                )}

                {/* Warm white camera flash bloom on shutter tap */}
                <AnimatePresence>
                  {cameraFlash && !prefersReducedMotion && (
                    <motion.div
                      initial={{ opacity: 0.96, scale: 0.75 }}
                      animate={{ opacity: 0, scale: 1.45 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.34, ease: 'easeOut' }}
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 48%, rgba(255,255,255,0.98) 0%, rgba(246,238,255,0.88) 42%, rgba(255,255,255,0) 78%)',
                      }}
                      aria-hidden="true"
                    />
                  )}
                </AnimatePresence>

                {/* Tactile interactive shutter prompt when closed */}
                {!giftPrinted && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center px-3">
                    <span className="font-ui inline-flex items-center gap-1.5 rounded-full border border-[#FDFBFE]/85 bg-[#3B2E4D]/78 px-4 py-1.5 text-[11px] font-medium tracking-[0.06em] text-[#FAF7FE] backdrop-blur-md shadow-md">
                      <Camera className="h-3.5 w-3.5 text-[#DFD1F6]" />
                      <span>Tap Camera to Print Keepsake Note</span>
                    </span>
                  </div>
                )}
              </div>
            </button>

            {/* Ejecting Polaroid Print sliding out directly below the camera slot */}
            <AnimatePresence>
              {giftPrinted && (
                <motion.div
                  key="ejected-gift-polaroid"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -74, scale: 0.94 }
                  }
                  animate={{ opacity: 1, y: -12, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -74, scale: 0.94 }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 185,
                    damping: 22,
                    mass: 0.9,
                  }}
                  className="relative z-10 mx-auto w-[90%] bg-[#FDFBFE] px-4 pt-6 pb-5 shadow-[0_18px_40px_rgba(59,46,77,0.18)] ring-1 ring-[#D8CCE8]"
                >
                  {/* Developing instant-film print interior */}
                  <div className="relative overflow-hidden rounded-lg border border-[#E5DCF2] bg-gradient-to-b from-[#F5EFFB] via-[#FAF7FE] to-[#EFF4EE] px-4 py-5 text-center">
                    {/* Developing mist fade-out veil */}
                    <motion.div
                      initial={{ opacity: giftDeveloping ? 0.94 : 0 }}
                      animate={{ opacity: 0 }}
                      transition={{ duration: 1.1, ease: EASE_LILAC }}
                      className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#DDD2EE] via-[#E9E1F6] to-[#F3EEF9]"
                      aria-hidden="true"
                    />

                    <HydrangeaApertureCrest className="mx-auto h-10 w-10" />
                    <p className="font-ui mt-2 text-[10px] font-semibold tracking-[0.18em] text-[#7B69A6] uppercase">
                      Instant Keepsake Developed
                    </p>
                    <h3 className="font-editorial mt-1 text-xl font-semibold text-[#3B2E4D]">
                      {content.giftRegistryLabel}
                    </h3>
                    <p className="font-editorial mt-2 text-[14.5px] leading-relaxed text-[#5C4E70]">
                      {content.giftRegistryDetails}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyGiftDetails}
                        className="font-ui inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#8B7BB8] bg-[#4B3A63] px-4 py-2 text-xs font-medium text-[#FAF7FD] transition-colors hover:bg-[#3B2E4D]"
                      >
                        {giftCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Reference Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy Details</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleTuckPolaroidBack}
                        className="font-ui inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#D4C7E6] bg-[#FDFBFE] px-3.5 py-2 text-xs font-medium text-[#5A4B72] transition-colors hover:bg-[#F3EDF9]"
                      >
                        <span>Tuck Photo Back</span>
                      </button>
                    </div>
                  </div>

                  {/* Polaroid lower handwritten signature strip */}
                  <div className="mt-3 flex items-center justify-between px-1">
                    <span className="font-script text-xl text-[#4B3A63]">
                      With all our love, {content.monogram || coupleDisplay}
                    </span>
                    <Sparkles className="h-3.5 w-3.5 text-[#9987C4]" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ContactSheetSection>

        {/* ============================================================
            CHAPTER 8: RSVP STATIONERY & CLOSING HYDRANGEA SEAL
           ============================================================ */}
        {content.rsvpEnabled && (
          <ContactSheetSection
            id="chapter-rsvp"
            className="relative rounded-[24px] border border-[#DED4EB] bg-[#FDFBFE]/96 px-5 py-8 shadow-[0_14px_38px_rgba(74,58,104,0.08)]"
          >
            <div className="text-center">
              <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#7D6BA8] uppercase">
                Exposure 08 · Reply Card
              </p>
              <h2 className="font-script mt-1 text-[2.5rem] leading-tight text-[#3B2E4D]">
                Kindly Respond
              </h2>
              {content.rsvpDeadline.trim() && (
                <p className="font-editorial mt-1 text-sm italic text-[#73619A]">
                  {content.rsvpDeadline}
                </p>
              )}
            </div>

            {inlineSubmitted ? (
              <div className="mt-6 rounded-2xl border border-[#D9CDE9] bg-[#F7F3FC] px-5 py-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#4B3A63] text-[#FAF7FD]">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="font-editorial mt-3 text-2xl font-semibold text-[#3B2E4D]">
                  Thank You, {inlineSubmitted.guestName}
                </h3>
                <p className="font-editorial mt-1.5 text-[15px] leading-relaxed italic text-[#635578]">
                  {inlineSubmitted.attending === 'yes'
                    ? `We cannot wait to celebrate with ${
                        inlineSubmitted.guestCount === 1
                          ? 'you'
                          : `your party of ${inlineSubmitted.guestCount}`
                      } at ${content.venueName}.`
                    : 'Thank you for letting us know. You will be warmly in our hearts on our wedding day.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setInlineSubmitted(null);
                    setGuestName('');
                    setSongRequest('');
                    setMessage('');
                  }}
                  className="font-ui mt-4 inline-flex min-h-[40px] items-center justify-center rounded-full border border-[#C7B8E2] bg-[#FDFBFE] px-5 py-2 text-xs font-medium text-[#4B3A63] transition-colors hover:bg-[#EFE8F8]"
                >
                  Send Another Response
                </button>
              </div>
            ) : (
              <form onSubmit={handleInlineRsvpSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="lilac-rsvp-name"
                    className="font-ui block text-xs font-medium text-[#4B3A63]"
                  >
                    Full Name
                  </label>
                  <input
                    id="lilac-rsvp-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => {
                      setGuestName(e.target.value);
                      if (rsvpError) setRsvpError('');
                    }}
                    placeholder="Claire Moreau"
                    className="font-ui mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DAD0EA] bg-[#FAF8FD] px-3.5 text-sm text-[#3B2E4D] placeholder:text-[#9A8DB2] focus:border-[#8B7BB8] focus:outline-none"
                  />
                  {rsvpError && (
                    <p className="font-ui mt-1 text-xs text-[#8E3A59]" role="alert">
                      {rsvpError}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setAttending('yes')}
                    aria-pressed={attending === 'yes'}
                    className={`font-editorial min-h-[46px] rounded-xl border px-3 py-2 text-sm font-semibold transition-all ${
                      attending === 'yes'
                        ? 'border-[#7D6BA8] bg-[#4B3A63] text-[#FAF7FD] shadow-sm'
                        : 'border-[#DAD0EA] bg-[#FAF8FD] text-[#4B3A63] hover:border-[#9E8DC8]'
                    }`}
                  >
                    Joyfully Accepts
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending('no')}
                    aria-pressed={attending === 'no'}
                    className={`font-editorial min-h-[46px] rounded-xl border px-3 py-2 text-sm font-semibold transition-all ${
                      attending === 'no'
                        ? 'border-[#7D6BA8] bg-[#6A5D7D] text-[#FAF7FD] shadow-sm'
                        : 'border-[#DAD0EA] bg-[#FAF8FD] text-[#4B3A63] hover:border-[#9E8DC8]'
                    }`}
                  >
                    Regretfully Declines
                  </button>
                </div>

                {attending === 'yes' && (
                  <div className="flex items-center justify-between rounded-xl border border-[#E2D8EE] bg-[#FAF8FD] px-4 py-2.5">
                    <div>
                      <span className="font-ui block text-xs font-medium text-[#4B3A63]">
                        Party Size
                      </span>
                      <span className="font-ui text-[11px] text-[#7D7092]">
                        Up to {maxGuests} {maxGuests === 1 ? 'guest' : 'guests'}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setGuestCount((p) => Math.max(1, p - 1))}
                        disabled={guestCount <= 1}
                        aria-label="Decrease guest count"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#CFC2E3] bg-[#FDFBFE] text-[#4B3A63] disabled:opacity-40"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="font-editorial min-w-[2ch] text-center text-xl font-semibold text-[#3B2E4D] tabular-nums">
                        {guestCount}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setGuestCount((p) => Math.min(maxGuests, p + 1))
                        }
                        disabled={guestCount >= maxGuests}
                        aria-label="Increase guest count"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#CFC2E3] bg-[#FDFBFE] text-[#4B3A63] disabled:opacity-40"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="lilac-rsvp-song"
                    className="font-ui block text-xs font-medium text-[#4B3A63]"
                  >
                    Favorite Song for Dancing (Optional)
                  </label>
                  <input
                    id="lilac-rsvp-song"
                    type="text"
                    value={songRequest}
                    onChange={(e) => setSongRequest(e.target.value)}
                    placeholder="La Vie En Rose"
                    className="font-ui mt-1.5 min-h-[42px] w-full rounded-xl border border-[#DAD0EA] bg-[#FAF8FD] px-3.5 text-sm text-[#3B2E4D] placeholder:text-[#9A8DB2] focus:border-[#8B7BB8] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lilac-rsvp-message"
                    className="font-ui block text-xs font-medium text-[#4B3A63]"
                  >
                    Wishes &amp; Dietary Notes (Optional)
                  </label>
                  <textarea
                    id="lilac-rsvp-message"
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a note for the newlyweds..."
                    className="font-ui mt-1.5 w-full resize-none rounded-xl border border-[#DAD0EA] bg-[#FAF8FD] px-3.5 py-2.5 text-sm text-[#3B2E4D] placeholder:text-[#9A8DB2] focus:border-[#8B7BB8] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                  <button
                    type="submit"
                    className="font-editorial min-h-[48px] flex-1 rounded-full border border-[#8B7BB8] bg-gradient-to-b from-[#5B4878] to-[#46365E] px-6 py-2.5 text-sm font-semibold tracking-[0.14em] text-[#FAF7FE] uppercase shadow-[0_8px_22px_rgba(70,54,94,0.24)] transition-all hover:brightness-105 active:scale-[0.98]"
                  >
                    Confirm Attendance
                  </button>
                  <button
                    type="button"
                    onClick={onOpenRsvp}
                    className="font-ui min-h-[46px] rounded-full border border-[#D4C7E6] bg-[#F7F3FC] px-4 py-2 text-xs font-medium text-[#4B3A63] transition-colors hover:bg-[#ECE4F7]"
                  >
                    Quick RSVP Sheet
                  </button>
                </div>
              </form>
            )}
          </ContactSheetSection>
        )}

        {/* Closing Monogram & Replay Opening */}
        <footer className="flex flex-col items-center pt-2 text-center">
          <HydrangeaApertureCrest className="h-14 w-14 opacity-90" />
          <p className="font-script mt-2 text-3xl text-[#3B2E4D]">
            {content.partnerOne} &amp; {content.partnerTwo}
          </p>
          <p className="font-editorial mt-1 text-sm italic text-[#6F6185]">
            {content.weddingDate} · {content.venueLocation}
          </p>
          {onReplayOpening && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="font-ui mt-5 inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#D1C3E5] bg-[#FDFBFE] px-4 py-2 text-xs font-medium text-[#52416C] transition-colors hover:bg-[#EFE8F8]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#7D6BA8]" />
              <span>Replay Polaroid Opening</span>
            </button>
          )}
        </footer>
      </div>

      {/* Fullscreen Polaroid Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#231B30]/82 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.caption}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.24, ease: EASE_LILAC }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg bg-[#FDFBFE] p-3.5 pb-6 shadow-2xl ring-1 ring-[#DFD4EC]"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close photo lightbox"
                className="absolute top-5 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#3B2E4D]/82 text-[#FDFBFE] backdrop-blur-xs transition-colors hover:bg-[#3B2E4D]"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                referrerPolicy="no-referrer"
                className="max-h-[72dvh] w-full object-cover"
              />
              <p className="font-script mt-3.5 text-center text-2xl text-[#3B2E4D]">
                {lightbox.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
