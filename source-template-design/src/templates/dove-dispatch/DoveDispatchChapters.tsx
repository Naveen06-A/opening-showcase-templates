import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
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
  DOVE_DISPATCH_ARTWORK_ASSETS,
  buildMapsUrl,
} from '../registry';
import {
  OliveLaurelDivider,
  SoaringDoveCrest,
  WaxSealMedallionSvg,
} from './DoveDispatchArtwork';

interface DoveDispatchChaptersProps {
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

const EASE_DOVE = [0.22, 1, 0.36, 1] as const;

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'] as const;

const RIBBON_PALETTE = [
  { name: 'Olive Laurel', hex: '#4A6648', note: 'Silk & linen suiting' },
  { name: 'Honey Beeswax', hex: '#CFA047', note: 'Warm metallic accents' },
  { name: 'Carrara Ivory', hex: '#EFE9DC', note: 'Cream & travertine' },
  { name: 'Sunset Apricot', hex: '#E3B88C', note: 'Golden-hour chiffon' },
  { name: 'Coastal Cypress', hex: '#2E4734', note: 'Evening velvet & ties' },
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
 * Classical Roman arched limestone window framing sunlit Mediterranean fine art.
 */
const RomanArchPlate: React.FC<{
  src: string;
  alt: string;
  caption: string;
  figureNumber: string;
  onOpenLightbox: (src: string, alt: string, caption: string) => void;
}> = ({ src, alt, caption, figureNumber, onOpenLightbox }) => {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  return (
    <motion.figure
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.68, ease: EASE_DOVE }}
      className="mx-auto w-full max-w-[392px]"
    >
      <button
        type="button"
        onClick={() => onOpenLightbox(src, alt, caption)}
        aria-label={`Inspect artwork: ${caption}`}
        className="group relative block w-full cursor-pointer overflow-hidden rounded-t-[196px] rounded-b-[16px] border border-[#C9A865]/65 bg-[#F4EEE1] p-2 shadow-[0_16px_38px_rgba(68,54,30,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963F]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[188px] rounded-b-[10px] bg-[#E8DFCE]">
          {!imgError ? (
            <img
              src={src}
              alt={alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#FAF5E9] to-[#E6DEC9] p-6 text-center">
              <SoaringDoveCrest className="h-12 w-12 opacity-80" />
              <p className="font-editorial mt-2 text-sm italic text-[#635D4E]">
                {caption}
              </p>
            </div>
          )}

          {/* Subtle golden-hour sunlit glaze */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2D2820]/20 via-transparent to-[#FFF7E2]/12"
          />

          <span className="pointer-events-none absolute right-3 bottom-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#2D2820]/65 text-[#FAF6EE] opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
            <Expand className="h-3.5 w-3.5" />
          </span>
        </div>
      </button>

      <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 px-2">
        <span className="font-editorial text-sm italic text-[#5B5446]">
          {caption}
        </span>
        <span className="font-ui shrink-0 text-[10px] tracking-[0.16em] text-[#8E7D5D] uppercase tabular-nums">
          {figureNumber}
        </span>
      </figcaption>
    </motion.figure>
  );
};

/**
 * Carved Carrara marble stele counter block.
 */
const MarbleSteleCounter: React.FC<{ value: number; label: string }> = ({
  value,
  label,
}) => {
  const formatted = String(value).padStart(2, '0');
  return (
    <div className="flex flex-col items-center rounded-t-2xl rounded-b-lg border border-[#D8C7A6] bg-gradient-to-b from-[#FFFDF8] via-[#FAF4E8] to-[#EFE6D4] px-2 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_16px_rgba(74,58,28,0.08)]">
      <span className="font-editorial text-[1.75rem] font-semibold leading-none text-[#2D2820] tabular-nums">
        {formatted}
      </span>
      <span className="mt-1.5 h-px w-6 bg-[#C4963F]/55" aria-hidden="true" />
      <span className="font-ui mt-1.5 text-[9.5px] font-medium tracking-[0.16em] text-[#4A6648] uppercase">
        {label}
      </span>
    </div>
  );
};

/**
 * Architectural Travertine Marble Tablet section wrapper crowned with a subtle keystone.
 */
const MarbleTabletSection: React.FC<{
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
      transition={{ duration: 0.64, ease: EASE_DOVE }}
      className={className}
    >
      {children}
    </motion.section>
  );
};

export const DoveDispatchChapters: React.FC<DoveDispatchChaptersProps> = ({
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

  // Wax-sealed courier dispatches (Love Story)
  const stories = content.loveStory;
  const [activeDispatchIdx, setActiveDispatchIdx] = useState(0);

  // Interactive silk ribbon dress palette
  const [selectedRibbon, setSelectedRibbon] = useState<string>(
    RIBBON_PALETTE[0].name,
  );

  // Interactive Dove-Delivered Wax-Seal & Untying Ribbon Gift Envelope
  const [envelopeUnsealed, setEnvelopeUnsealed] = useState(false);
  const [sealSparkBurst, setSealSparkBurst] = useState(false);
  const [giftCopied, setGiftCopied] = useState(false);
  const [envelopeImgError, setEnvelopeImgError] = useState(false);
  const sealTimerRef = useRef<number | null>(null);

  // Lightbox
  const [lightbox, setLightbox] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);

  // Inline RSVP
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

  const dispatchIllustrations = useMemo(
    () => [
      DOVE_DISPATCH_ARTWORK_ASSETS.storyPergola,
      DOVE_DISPATCH_ARTWORK_ASSETS.welcomeAperitivo,
      DOVE_DISPATCH_ARTWORK_ASSETS.coupleTerrace,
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
    if (activeDispatchIdx >= stories.length && stories.length > 0) {
      setActiveDispatchIdx(0);
    }
  }, [stories.length, activeDispatchIdx]);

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
      if (sealTimerRef.current !== null) {
        window.clearTimeout(sealTimerRef.current);
      }
    };
  }, []);

  const handleBreakWaxSeal = () => {
    if (envelopeUnsealed) return;
    setSealSparkBurst(true);
    if (sealTimerRef.current !== null) {
      window.clearTimeout(sealTimerRef.current);
    }
    sealTimerRef.current = window.setTimeout(
      () => {
        setEnvelopeUnsealed(true);
        setSealSparkBurst(false);
      },
      prefersReducedMotion ? 40 : 220,
    );
  };

  const handleResealEnvelope = () => {
    if (sealTimerRef.current !== null) {
      window.clearTimeout(sealTimerRef.current);
    }
    setSealSparkBurst(false);
    setEnvelopeUnsealed(false);
  };

  const handleCopyGiftDetails = async () => {
    const text = content.giftRegistryDetails || content.giftRegistryLabel;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard may be restricted in iframe preview
    }
    setGiftCopied(true);
    window.setTimeout(() => setGiftCopied(false), 2200);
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

  const activeDispatch = stories[activeDispatchIdx] ?? stories[0];
  const activeRibbonItem =
    RIBBON_PALETTE.find((r) => r.name === selectedRibbon) ?? RIBBON_PALETTE[0];

  return (
    <div className="relative w-full max-w-full overflow-x-hidden bg-gradient-to-b from-[#F5EFE2] via-[#FAF6EE] to-[#EFE7D5] text-[#2D2820]">
      {/* Warm golden-marble transition band from the opening pedestal */}
      <div
        className="pointer-events-none h-12 w-full bg-gradient-to-b from-[#DFD1B5]/55 via-[#F5EFE2]/85 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto flex w-full max-w-[540px] flex-col gap-12 px-5 pt-2 pb-28">
        {/* ============================================================
            CHAPTER 1: SUNDIAL ARC & CARVED CARRARA STELE COUNTDOWN
           ============================================================ */}
        <MarbleTabletSection
          id="chapter-countdown"
          className="relative rounded-[22px] border border-[#D8C5A0] bg-gradient-to-b from-[#FFFDF9] to-[#F7F1E4] px-5 py-8 text-center shadow-[0_16px_40px_rgba(74,58,28,0.09)]"
        >
          {/* Classical horizon sundial arc motif */}
          <div className="mx-auto flex flex-col items-center">
            <SoaringDoveCrest className="h-14 w-14" />

            <p className="font-ui mt-3 text-[11px] font-medium tracking-[0.2em] text-[#4A6648] uppercase">
              Tablet I · Golden-Hour Countdown
            </p>
            <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#2D2820]">
              Until We Gather
            </h2>
            <p className="font-editorial mt-2 max-w-sm text-[15px] leading-relaxed italic text-[#5E5748]">
              Together with our beloved families, {content.familiesLineOne}{' '}
              &amp; {content.familiesLineTwo}, we invite you to celebrate our
              vows above the sunlit sea.
            </p>
          </div>

          {/* Semicircular golden horizon arc */}
          <div className="relative mx-auto mt-5 flex max-w-[340px] flex-col items-center">
            <svg
              viewBox="0 0 320 56"
              fill="none"
              className="h-12 w-full"
              aria-hidden="true"
            >
              <path
                d="M16 50 A 144 144 0 0 1 304 50"
                stroke="#C4963F"
                strokeOpacity="0.48"
                strokeWidth="1.2"
                strokeDasharray="3 4"
              />
              <circle cx="160" cy="12" r="5" fill="#DFBA68" stroke="#9D7326" strokeWidth="1" />
              <circle cx="160" cy="12" r="10" fill="#E9C97B" fillOpacity="0.22" />
              <line x1="12" y1="50" x2="308" y2="50" stroke="#D2BE98" strokeWidth="1" />
            </svg>

            {countdown.isPast ? (
              <p className="font-editorial py-3 text-lg font-medium text-[#4A6648]">
                Our coastal celebration in {content.venueLocation} has arrived.
              </p>
            ) : (
              <div className="mt-2 grid w-full grid-cols-4 gap-2.5">
                <MarbleSteleCounter value={countdown.days} label="Days" />
                <MarbleSteleCounter value={countdown.hours} label="Hours" />
                <MarbleSteleCounter value={countdown.minutes} label="Min" />
                <MarbleSteleCounter value={countdown.seconds} label="Sec" />
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-[#655D4E]">
            <span className="font-medium text-[#2D2820]">{content.weddingDate}</span>
            <span aria-hidden="true">·</span>
            <span>{content.venueName}</span>
            <span aria-hidden="true">·</span>
            <span>{content.venueLocation}</span>
          </div>

          <div className="mt-7">
            <RomanArchPlate
              src={DOVE_DISPATCH_ARTWORK_ASSETS.coupleTerrace}
              alt={`${coupleDisplay} beside a Carrara marble balustrade overlooking the sunlit Amalfi Coast`}
              caption={`${content.partnerOne} & ${content.partnerTwo} · Ravello`}
              figureNumber="PLATE I"
              onOpenLightbox={(src, alt, caption) =>
                setLightbox({ src, alt, caption })
              }
            />
          </div>
        </MarbleTabletSection>

        {/* ============================================================
            CHAPTER 2: OUR LOVE STORY — WAX-SEALED COURIER DISPATCHES
           ============================================================ */}
        {activeDispatch && (
          <MarbleTabletSection
            id="chapter-story"
            className="relative rounded-[22px] border border-[#D8C5A0] bg-gradient-to-b from-[#FFFDF9] to-[#F7F1E4] px-5 py-8 shadow-[0_16px_40px_rgba(74,58,28,0.09)]"
          >
            <div className="text-center">
              <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#4A6648] uppercase">
                Tablet II · Courier Dispatches
              </p>
              <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#2D2820]">
                Our Love Story
              </h2>
              <p className="font-editorial mt-1 text-sm italic text-[#665E4F]">
                Select a wax seal to unfold each letter from our journey.
              </p>
            </div>

            {/* Interactive Wax-Seal Dispatch Selector */}
            <div
              role="tablist"
              aria-label="Love story dispatches"
              className="mt-6 grid grid-cols-3 gap-2.5"
            >
              {stories.map((item, idx) => {
                const isSelected = idx === activeDispatchIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveDispatchIdx(idx)}
                    className={`flex min-h-[58px] cursor-pointer flex-col items-center justify-center rounded-xl border px-2 py-2 text-center transition-all duration-200 ${
                      isSelected
                        ? 'border-[#C4963F] bg-[#355138] text-[#FAF6EE] shadow-[0_8px_20px_rgba(53,81,56,0.22)]'
                        : 'border-[#DDD0B6] bg-[#FCF9F1] text-[#4B4538] hover:border-[#C4963F]'
                    }`}
                  >
                    <span
                      className={`font-editorial text-sm font-semibold ${
                        isSelected ? 'text-[#F2D78E]' : 'text-[#9A7127]'
                      }`}
                    >
                      Dispatch {ROMAN_NUMERALS[idx] ?? idx + 1}
                    </span>
                    <span
                      className={`font-ui mt-0.5 text-[10px] tabular-nums ${
                        isSelected ? 'text-[#E7E3D7]' : 'text-[#766D5B]'
                      }`}
                    >
                      {item.year}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Unfolding Parchment Dispatch Letter */}
            <AnimatePresence mode="wait">
              <motion.article
                key={activeDispatch.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 14, scaleY: 0.96 }
                }
                animate={{ opacity: 1, y: 0, scaleY: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -10, scaleY: 0.97 }
                }
                transition={{ duration: 0.34, ease: EASE_DOVE }}
                style={{ transformOrigin: 'top center' }}
                className="mt-5 overflow-hidden rounded-2xl border border-[#D8C5A0] bg-[#FFFDF8] p-4 shadow-[0_10px_26px_rgba(74,58,28,0.08)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EAE2D2]">
                  <img
                    src={
                      dispatchIllustrations[
                        activeDispatchIdx % dispatchIllustrations.length
                      ]
                    }
                    alt={activeDispatch.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="mt-4 text-left">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#4A6648] tabular-nums">
                    <span>
                      Dispatch {activeDispatch.chapter} · {activeDispatch.year}
                    </span>
                    <span>{activeDispatch.location}</span>
                  </div>
                  <h3 className="font-editorial mt-1.5 text-2xl font-semibold text-[#2D2820]">
                    {activeDispatch.title}
                  </h3>
                  <p className="font-editorial mt-2 text-[15.5px] leading-relaxed text-[#544D3F]">
                    {activeDispatch.story}
                  </p>
                </div>
              </motion.article>
            </AnimatePresence>
          </MarbleTabletSection>
        )}

        {/* ============================================================
            CHAPTER 3: WELCOME CELEBRATION — CLIFFSIDE LOGGIA APERITIVO
           ============================================================ */}
        <MarbleTabletSection
          id="chapter-welcome"
          className="relative rounded-[22px] border border-[#D8C5A0] bg-gradient-to-b from-[#FFFDF9] to-[#F7F1E4] px-5 py-8 text-center shadow-[0_16px_40px_rgba(74,58,28,0.09)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#4A6648] uppercase">
            Tablet III · Sunset Gathering
          </p>
          <h2 className="font-script mt-1 text-[2.4rem] leading-tight text-[#2D2820]">
            {content.welcomeEventTitle}
          </h2>

          <div className="mt-5">
            <RomanArchPlate
              src={DOVE_DISPATCH_ARTWORK_ASSETS.welcomeAperitivo}
              alt={`${content.welcomeEventTitle} overlooking the golden Amalfi Coast`}
              caption={content.welcomeEventVenue}
              figureNumber="PLATE III"
              onOpenLightbox={(src, alt, caption) =>
                setLightbox({ src, alt, caption })
              }
            />
          </div>

          <p className="font-editorial mt-5 text-base font-semibold text-[#2D2820]">
            {content.welcomeEventDate}
          </p>
          <p className="font-editorial mx-auto mt-1.5 max-w-sm text-[15px] leading-relaxed italic text-[#5E5748]">
            {content.welcomeEventNote}
          </p>
        </MarbleTabletSection>

        {/* ============================================================
            CHAPTER 4: WEDDING DAY — ROMAN-NUMERAL MARBLE COLONNADE
           ============================================================ */}
        <MarbleTabletSection
          id="chapter-timeline"
          className="relative rounded-[22px] border border-[#D8C5A0] bg-gradient-to-b from-[#FFFDF9] to-[#F7F1E4] px-5 py-8 shadow-[0_16px_40px_rgba(74,58,28,0.09)]"
        >
          <div className="text-center">
            <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#4A6648] uppercase">
              Tablet IV · Order of Celebration
            </p>
            <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#2D2820]">
              The Wedding Day
            </h2>
            <p className="font-editorial mt-1 text-sm italic text-[#665E4F]">
              {content.weddingDate} · {content.venueName}
            </p>
          </div>

          <div className="my-5 flex justify-center">
            <OliveLaurelDivider className="h-4 w-44" />
          </div>

          <ol className="relative space-y-3.5">
            {content.timeline.map((item, idx) => (
              <motion.li
                key={item.id}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                  ease: EASE_DOVE,
                }}
                className="flex items-start gap-3.5 rounded-2xl border border-[#DFD1B5] bg-[#FFFDF8] p-4 shadow-[0_4px_14px_rgba(74,58,28,0.05)]"
              >
                {/* Carved Roman numeral plinth */}
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-t-xl rounded-b-md border border-[#C9A865]/70 bg-[#F4ECD9] font-editorial text-sm font-semibold text-[#355138]">
                  {ROMAN_NUMERALS[idx] ?? idx + 1}
                </span>

                <div className="min-w-0 flex-1 text-left">
                  <p className="font-ui text-[11px] font-semibold tracking-[0.14em] text-[#9E7428] uppercase tabular-nums">
                    {item.time}
                  </p>
                  <h3 className="font-editorial mt-0.5 text-lg font-semibold text-[#2D2820]">
                    {item.title}
                  </h3>
                  <p className="font-editorial mt-0.5 text-[14.5px] leading-snug text-[#5E5748]">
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
              className="font-ui inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#C4963F] bg-[#355138] px-5 py-2 text-xs font-medium text-[#FAF6EE] transition-colors hover:bg-[#2B432E]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#EED086]" />
              <span>Directions to {content.venueName}</span>
            </a>
          </div>
        </MarbleTabletSection>

        {/* ============================================================
            CHAPTER 5: DRESS CODE — DRAPED MEDITERRANEAN SILK RIBBONS
           ============================================================ */}
        <MarbleTabletSection
          id="chapter-attire"
          className="relative rounded-[22px] border border-[#D8C5A0] bg-gradient-to-b from-[#FFFDF9] to-[#F7F1E4] px-5 py-8 text-center shadow-[0_16px_40px_rgba(74,58,28,0.09)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#4A6648] uppercase">
            Tablet V · Coastal Elegance
          </p>
          <h2 className="font-script mt-1 text-[2.4rem] leading-tight text-[#2D2820]">
            {content.dressCodeTitle}
          </h2>
          <p className="font-editorial mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-[#5E5748]">
            {content.dressCodeSubtitle}
          </p>

          {/* Interactive vertical draped silk ribbon tails */}
          <div className="mx-auto mt-6 flex max-w-[360px] items-start justify-center gap-3">
            {RIBBON_PALETTE.map((ribbon) => {
              const isSelected = selectedRibbon === ribbon.name;
              return (
                <button
                  key={ribbon.name}
                  type="button"
                  onClick={() => setSelectedRibbon(ribbon.name)}
                  aria-pressed={isSelected}
                  aria-label={`Select ${ribbon.name} dress tone`}
                  className="group flex flex-1 cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963F]"
                >
                  <span
                    className={`block w-full max-w-[46px] transition-all duration-300 ${
                      isSelected
                        ? 'h-24 shadow-[0_10px_22px_rgba(45,40,32,0.22)] ring-2 ring-[#C4963F]/85'
                        : 'h-16 opacity-90 shadow-sm group-hover:h-20'
                    }`}
                    style={{
                      backgroundColor: ribbon.hex,
                      clipPath:
                        'polygon(0 0, 100% 0, 100% 100%, 50% 84%, 0 100%)',
                    }}
                  />
                </button>
              );
            })}
          </div>

          <div className="mt-4">
            <p className="font-editorial text-base font-semibold text-[#2D2820]">
              {activeRibbonItem.name}
            </p>
            <p className="font-editorial text-xs italic text-[#6A6252]">
              {activeRibbonItem.note}
            </p>
          </div>

          <div className="mt-6">
            <RomanArchPlate
              src={DOVE_DISPATCH_ARTWORK_ASSETS.attireLinen}
              alt="Olive-sage and champagne silk gown beside ivory linen suit lapel, jasmine boutonniere, and wax stamp on Carrara marble"
              caption="Sunlit Ravello Silk & Linen"
              figureNumber="PLATE V"
              onOpenLightbox={(src, alt, caption) =>
                setLightbox({ src, alt, caption })
              }
            />
          </div>
        </MarbleTabletSection>

        {/* ============================================================
            CHAPTER 6: TRAVEL & STAY — CLIFFSIDE VILLAS (NO BLOCK CODE)
           ============================================================ */}
        <MarbleTabletSection
          id="chapter-stay"
          className="relative rounded-[22px] border border-[#D8C5A0] bg-gradient-to-b from-[#FFFDF9] to-[#F7F1E4] px-5 py-8 text-center shadow-[0_16px_40px_rgba(74,58,28,0.09)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#4A6648] uppercase">
            Tablet VI · Coastal Hospitality
          </p>
          <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#2D2820]">
            Cliffside Residences
          </h2>
          <p className="font-editorial mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-[#5E5748]">
            {content.stayIntro}
          </p>

          <div className="mt-6">
            <RomanArchPlate
              src={DOVE_DISPATCH_ARTWORK_ASSETS.ravelloStay}
              alt={`Historic limestone cliffside villa overlooking the Amalfi Coast near ${content.venueLocation}`}
              caption={content.venueLocation}
              figureNumber="PLATE VI"
              onOpenLightbox={(src, alt, caption) =>
                setLightbox({ src, alt, caption })
              }
            />
          </div>

          <div className="mt-7 space-y-3.5 text-left">
            {content.hotels.map((hotel, idx) => (
              <div
                key={hotel.id}
                className="rounded-2xl border border-[#DFD1B5] bg-[#FFFDF8] p-4 shadow-[0_6px_18px_rgba(74,58,28,0.06)]"
              >
                <p className="font-ui text-[11px] text-[#4A6648]">
                  Villa {ROMAN_NUMERALS[idx] ?? idx + 1} · {hotel.distance}
                </p>
                <h3 className="font-editorial mt-0.5 text-xl font-semibold text-[#2D2820]">
                  {hotel.name}
                </h3>
                <p className="font-editorial mt-1.5 text-[14.5px] leading-relaxed text-[#5E5748]">
                  {hotel.note}
                </p>
                <div className="mt-3">
                  <a
                    href={hotel.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-ui inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#355138] underline-offset-4 hover:underline"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#B48735]" />
                    <span>View Villa Location</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </MarbleTabletSection>

        {/* ============================================================
            CHAPTER 7: WEDDING GIFT — INTERACTIVE WAX SEAL & UNTYING RIBBON
           ============================================================ */}
        <MarbleTabletSection
          id="chapter-gift"
          className="relative rounded-[22px] border border-[#D8C5A0] bg-gradient-to-b from-[#FFFDF9] to-[#F7F1E4] px-5 py-8 text-center shadow-[0_16px_40px_rgba(74,58,28,0.09)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#4A6648] uppercase">
            Tablet VII · Sealed With Gratitude
          </p>
          <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#2D2820]">
            Wedding Gift
          </h2>
          <p className="font-editorial mx-auto mt-2 max-w-sm text-[15.5px] leading-relaxed italic text-[#4B4437]">
            {content.giftHeadline}
          </p>
          <p className="font-editorial mx-auto mt-1 max-w-sm text-[14.5px] leading-relaxed text-[#665E4F]">
            {content.giftNote}
          </p>

          {/* Interactive Marble-Set Embossed Envelope + Forest-Emerald Silk Ribbon + Golden Wax Seal */}
          <div className="relative mx-auto mt-6 w-full max-w-[390px]">
            <div className="relative overflow-hidden rounded-2xl border border-[#D2BE98] bg-[#EFE8DA] shadow-[0_16px_38px_rgba(68,54,30,0.14)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                {!envelopeImgError ? (
                  <img
                    src={DOVE_DISPATCH_ARTWORK_ASSETS.waxSealGiftEnvelope}
                    alt="Blind-embossed ivory wedding envelope on Carrara marble framed with white roses and olive sprigs"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setEnvelopeImgError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#FAF6EE] to-[#E6DBC6]" />
                )}

                {/* Animated horizontal forest-emerald silk ribbon halves that sweep apart on unseal */}
                <motion.span
                  aria-hidden="true"
                  animate={
                    envelopeUnsealed
                      ? { x: '-115%', opacity: 0 }
                      : { x: '0%', opacity: 0.94 }
                  }
                  transition={{ duration: 0.56, ease: EASE_DOVE }}
                  className="pointer-events-none absolute top-1/2 left-0 h-5 w-1/2 -translate-y-1/2 bg-gradient-to-b from-[#3E6346] via-[#2B4A33] to-[#203926] shadow-[0_3px_10px_rgba(18,32,20,0.35)]"
                />
                <motion.span
                  aria-hidden="true"
                  animate={
                    envelopeUnsealed
                      ? { x: '115%', opacity: 0 }
                      : { x: '0%', opacity: 0.94 }
                  }
                  transition={{ duration: 0.56, ease: EASE_DOVE }}
                  className="pointer-events-none absolute top-1/2 right-0 h-5 w-1/2 -translate-y-1/2 bg-gradient-to-b from-[#3E6346] via-[#2B4A33] to-[#203926] shadow-[0_3px_10px_rgba(18,32,20,0.35)]"
                />

                {/* Vertical silk ribbon tie that lifts away */}
                <motion.span
                  aria-hidden="true"
                  animate={
                    envelopeUnsealed
                      ? { y: '-115%', opacity: 0 }
                      : { y: '0%', opacity: 0.92 }
                  }
                  transition={{ duration: 0.52, ease: EASE_DOVE }}
                  className="pointer-events-none absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-gradient-to-r from-[#233E29] via-[#3A5F42] to-[#1E3624] shadow-[0_3px_10px_rgba(18,32,20,0.32)]"
                />

                {/* Golden stardust burst when tapping the wax seal */}
                <AnimatePresence>
                  {sealSparkBurst && !prefersReducedMotion && (
                    <motion.span
                      aria-hidden="true"
                      initial={{ opacity: 0.95, scale: 0.4 }}
                      animate={{ opacity: 0, scale: 1.85 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.42, ease: 'easeOut' }}
                      className="pointer-events-none absolute top-1/2 left-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(255,248,214,0.95) 0%, rgba(226,184,88,0.62) 45%, rgba(226,184,88,0) 76%)',
                      }}
                    />
                  )}
                </AnimatePresence>

                {/* Full-envelope interactive trigger button when sealed */}
                {!envelopeUnsealed && (
                  <button
                    type="button"
                    onClick={handleBreakWaxSeal}
                    aria-label="Tap the golden wax seal to untie the emerald ribbon and reveal our wedding gift letter"
                    className="group absolute inset-0 z-20 flex cursor-pointer flex-col items-center justify-center bg-transparent focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#C4963F]"
                  >
                    <motion.div
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : { scale: [1, 1.05, 1] }
                      }
                      transition={{
                        duration: 2.8,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="drop-shadow-[0_10px_20px_rgba(45,32,12,0.42)] transition-transform duration-200 group-hover:scale-105 group-active:scale-95"
                    >
                      <WaxSealMedallionSvg className="h-[74px] w-[74px]" />
                    </motion.div>

                    <span className="font-ui mt-3 rounded-full border border-[#E9C97B]/85 bg-[#2D2820]/78 px-4 py-1.5 text-[11px] font-medium tracking-[0.06em] text-[#FAF6EE] backdrop-blur-md shadow-md">
                      Tap Golden Wax Seal to Open
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Risen Gilded Honeymoon Letter Card revealed once wax seal breaks */}
            <AnimatePresence>
              {envelopeUnsealed && (
                <motion.div
                  key="unsealed-dove-letter"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -48, scale: 0.94 }
                  }
                  animate={{ opacity: 1, y: -14, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -48, scale: 0.94 }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 185,
                    damping: 22,
                  }}
                  className="relative z-10 mx-auto w-[92%] rounded-2xl border border-[#C9A865] bg-gradient-to-b from-[#FFFDF9] to-[#F7F0E0] px-5 py-6 text-center shadow-[0_18px_42px_rgba(68,54,30,0.18)]"
                >
                  <SoaringDoveCrest className="mx-auto h-11 w-11" />
                  <p className="font-ui mt-2 text-[10px] font-semibold tracking-[0.2em] text-[#4A6648] uppercase">
                    Sealed Dispatch Opened
                  </p>
                  <h3 className="font-editorial mt-1 text-xl font-semibold text-[#2D2820]">
                    {content.giftRegistryLabel}
                  </h3>
                  <p className="font-editorial mt-2 text-[14.5px] leading-relaxed text-[#574F40]">
                    {content.giftRegistryDetails}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyGiftDetails}
                      className="font-ui inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#C4963F] bg-[#355138] px-4 py-2 text-xs font-medium text-[#FAF6EE] transition-colors hover:bg-[#2A422D]"
                    >
                      {giftCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Reference Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Reference</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleResealEnvelope}
                      className="font-ui inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#D4C09B] bg-[#FFFDF8] px-3.5 py-2 text-xs font-medium text-[#524A3C] transition-colors hover:bg-[#F3EBD9]"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#B48735]" />
                      <span>Reseal Envelope</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </MarbleTabletSection>

        {/* ============================================================
            CHAPTER 8: RSVP TRAVERTINE REPLY CARD & CLOSING DOVE CREST
           ============================================================ */}
        {content.rsvpEnabled && (
          <MarbleTabletSection
            id="chapter-rsvp"
            className="relative rounded-[22px] border border-[#D8C5A0] bg-gradient-to-b from-[#FFFDF9] to-[#F7F1E4] px-5 py-8 shadow-[0_16px_40px_rgba(74,58,28,0.09)]"
          >
            <div className="text-center">
              <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#4A6648] uppercase">
                Tablet VIII · Reply Dispatch
              </p>
              <h2 className="font-script mt-1 text-[2.5rem] leading-tight text-[#2D2820]">
                Kindly Respond
              </h2>
              {content.rsvpDeadline.trim() && (
                <p className="font-editorial mt-1 text-sm italic text-[#7B6232]">
                  {content.rsvpDeadline}
                </p>
              )}
            </div>

            {inlineSubmitted ? (
              <div className="mt-6 rounded-2xl border border-[#D4C09B] bg-[#FAF5E8] px-5 py-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#355138] text-[#FAF6EE]">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="font-editorial mt-3 text-2xl font-semibold text-[#2D2820]">
                  Grazie, {inlineSubmitted.guestName}
                </h3>
                <p className="font-editorial mt-1.5 text-[15px] leading-relaxed italic text-[#5E5748]">
                  {inlineSubmitted.attending === 'yes'
                    ? `We are overjoyed to welcome ${
                        inlineSubmitted.guestCount === 1
                          ? 'you'
                          : `your party of ${inlineSubmitted.guestCount}`
                      } to ${content.venueName}.`
                    : 'Thank you for sending your reply. You will be warmly in our thoughts on our wedding day.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setInlineSubmitted(null);
                    setGuestName('');
                    setSongRequest('');
                    setMessage('');
                  }}
                  className="font-ui mt-4 inline-flex min-h-[40px] items-center justify-center rounded-full border border-[#C9A865] bg-[#FFFDF8] px-5 py-2 text-xs font-medium text-[#355138] transition-colors hover:bg-[#F3EBD9]"
                >
                  Send Another Response
                </button>
              </div>
            ) : (
              <form onSubmit={handleInlineRsvpSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="dove-rsvp-name"
                    className="font-ui block text-xs font-medium text-[#464034]"
                  >
                    Full Name
                  </label>
                  <input
                    id="dove-rsvp-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => {
                      setGuestName(e.target.value);
                      if (rsvpError) setRsvpError('');
                    }}
                    placeholder="Marco Bellini"
                    className="font-ui mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DACBA9] bg-[#FFFDF8] px-3.5 text-sm text-[#2D2820] placeholder:text-[#9C917D] focus:border-[#C4963F] focus:outline-none"
                  />
                  {rsvpError && (
                    <p className="font-ui mt-1 text-xs text-[#9C423B]" role="alert">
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
                        ? 'border-[#C4963F] bg-[#355138] text-[#FAF6EE] shadow-sm'
                        : 'border-[#DACBA9] bg-[#FFFDF8] text-[#3F392E] hover:border-[#C4963F]'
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
                        ? 'border-[#C4963F] bg-[#665E4F] text-[#FAF6EE] shadow-sm'
                        : 'border-[#DACBA9] bg-[#FFFDF8] text-[#3F392E] hover:border-[#C4963F]'
                    }`}
                  >
                    Regretfully Declines
                  </button>
                </div>

                {attending === 'yes' && (
                  <div className="flex items-center justify-between rounded-xl border border-[#DFD1B5] bg-[#FFFDF8] px-4 py-2.5">
                    <div>
                      <span className="font-ui block text-xs font-medium text-[#464034]">
                        Guests Attending
                      </span>
                      <span className="font-ui text-[11px] text-[#7D7462]">
                        Up to {maxGuests} {maxGuests === 1 ? 'guest' : 'guests'}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setGuestCount((p) => Math.max(1, p - 1))}
                        disabled={guestCount <= 1}
                        aria-label="Decrease guest count"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D2BE98] bg-[#FAF5E8] text-[#355138] disabled:opacity-40"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="font-editorial min-w-[2ch] text-center text-xl font-semibold text-[#2D2820] tabular-nums">
                        {guestCount}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setGuestCount((p) => Math.min(maxGuests, p + 1))
                        }
                        disabled={guestCount >= maxGuests}
                        aria-label="Increase guest count"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D2BE98] bg-[#FAF5E8] text-[#355138] disabled:opacity-40"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="dove-rsvp-song"
                    className="font-ui block text-xs font-medium text-[#464034]"
                  >
                    Song for the Terrace Dance (Optional)
                  </label>
                  <input
                    id="dove-rsvp-song"
                    type="text"
                    value={songRequest}
                    onChange={(e) => setSongRequest(e.target.value)}
                    placeholder="Volare · Nel Blu Dipinto di Blu"
                    className="font-ui mt-1.5 min-h-[42px] w-full rounded-xl border border-[#DACBA9] bg-[#FFFDF8] px-3.5 text-sm text-[#2D2820] placeholder:text-[#9C917D] focus:border-[#C4963F] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="dove-rsvp-message"
                    className="font-ui block text-xs font-medium text-[#464034]"
                  >
                    Wishes or Dietary Preferences (Optional)
                  </label>
                  <textarea
                    id="dove-rsvp-message"
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Send a warm wish for Isabella & Lorenzo..."
                    className="font-ui mt-1.5 w-full resize-none rounded-xl border border-[#DACBA9] bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#2D2820] placeholder:text-[#9C917D] focus:border-[#C4963F] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                  <button
                    type="submit"
                    className="font-editorial min-h-[48px] flex-1 rounded-full border border-[#C4963F] bg-gradient-to-b from-[#3E5D41] to-[#2F4932] px-6 py-2.5 text-sm font-semibold tracking-[0.14em] text-[#FAF6EE] uppercase shadow-[0_8px_22px_rgba(47,73,50,0.25)] transition-all hover:brightness-105 active:scale-[0.98]"
                  >
                    Confirm Attendance
                  </button>
                  <button
                    type="button"
                    onClick={onOpenRsvp}
                    className="font-ui min-h-[46px] rounded-full border border-[#D4C09B] bg-[#FAF5E8] px-4 py-2 text-xs font-medium text-[#355138] transition-colors hover:bg-[#EFE6D2]"
                  >
                    Quick RSVP Sheet
                  </button>
                </div>
              </form>
            )}
          </MarbleTabletSection>
        )}

        {/* Closing Dove Crest & Replay Flight */}
        <footer className="flex flex-col items-center pt-2 text-center">
          <SoaringDoveCrest className="h-14 w-14 opacity-95" />
          <p className="font-script mt-2 text-3xl text-[#2D2820]">
            {content.partnerOne} &amp; {content.partnerTwo}
          </p>
          <p className="font-editorial mt-1 text-sm italic text-[#665E4F]">
            {content.weddingDate} · {content.venueLocation}
          </p>
          {onReplayOpening && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="font-ui mt-5 inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#D4C09B] bg-[#FFFDF8] px-4 py-2 text-xs font-medium text-[#355138] transition-colors hover:bg-[#F3EBD9]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#B48735]" />
              <span>Replay Dove Flight</span>
            </button>
          )}
        </footer>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1A14]/82 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.caption}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.24, ease: EASE_DOVE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-t-[200px] rounded-b-2xl border border-[#C9A865]/75 bg-[#FFFDF8] p-3 pb-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close artwork lightbox"
                className="absolute top-6 right-6 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#2D2820]/82 text-[#FAF6EE] backdrop-blur-xs transition-colors hover:bg-[#2D2820]"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                referrerPolicy="no-referrer"
                className="max-h-[70dvh] w-full rounded-t-[190px] rounded-b-xl object-cover"
              />
              <p className="font-script mt-3.5 text-center text-2xl text-[#2D2820]">
                {lightbox.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
