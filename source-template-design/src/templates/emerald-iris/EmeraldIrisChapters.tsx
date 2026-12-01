import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'motion/react';
import {
  CalendarPlus,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Copy,
  Expand,
  ExternalLink,
  Lock,
  MapPin,
  Minus,
  Music2,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react';
import type { InvitationContent, RsvpSubmission } from '../../types/invitation';
import {
  EMERALD_IRIS_ARTWORK_ASSETS,
  buildMapsUrl,
} from '../registry';
import {
  AstrolabeRingSvg,
  BotanicalCornerOrnament,
  EmeraldLilyDivider,
  EmeraldPollenLayer,
  ImperialFiligreeCrest,
} from './EmeraldIrisArtwork';

interface EmeraldIrisChaptersProps {
  templateId: string;
  content: InvitationContent;
  onOpenRsvp: () => void;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onReplayOpening?: () => void;
}

const EASE_IRIS: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

interface LightboxArtwork {
  src: string;
  alt: string;
  caption: string;
  subtitle: string;
}

function computeCountdown(isoTarget: string): CountdownState {
  const targetTime = Date.parse(isoTarget);
  if (Number.isNaN(targetTime)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false };
  }
  const diff = targetTime - Date.now();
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

function formatScriptCase(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (trimmed === trimmed.toUpperCase() && /[A-Z]/.test(trimmed)) {
    return trimmed
      .toLowerCase()
      .replace(
        /(^|[\s'-])([a-z])/g,
        (_, sep: string, char: string) => `${sep}${char.toUpperCase()}`,
      );
  }
  return trimmed;
}

function buildIcsDownload(content: InvitationContent): void {
  const start = new Date(content.weddingIsoDate);
  const validStart = Number.isNaN(start.getTime())
    ? new Date('2027-10-16T16:30:00Z')
    : start;
  const end = new Date(validStart.getTime() + 6 * 60 * 60 * 1000);

  const toIcsUtc = (d: Date) =>
    d
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}Z$/, 'Z');

  const p1 = formatScriptCase(content.partnerOne) || 'Eleanor';
  const p2 = formatScriptCase(content.partnerTwo) || 'Sebastian';

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Emerald Iris Atelier//Wedding Invitation//EN',
    'BEGIN:VEVENT',
    `UID:emerald-iris-${Date.now()}@wedding`,
    `DTSTAMP:${toIcsUtc(new Date())}`,
    `DTSTART:${toIcsUtc(validStart)}`,
    `DTEND:${toIcsUtc(end)}`,
    `SUMMARY:${p1} & ${p2} — Florentine Wedding Celebration`,
    `LOCATION:${content.venueName}, ${content.venueLocation}`,
    `DESCRIPTION:${content.additionalMessage.replace(/\n/g, ' ')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${p1.toLowerCase()}-${p2.toLowerCase()}-wedding.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

const IMPERIAL_JEWEL_SWATCHES = [
  {
    id: 'imperial-emerald',
    name: 'Imperial Emerald',
    hex: '#10412E',
    ring: '#D4AF54',
    note: 'Deep velvet evening gowns, silk ties, and jewel-toned satin wraps.',
  },
  {
    id: 'antique-gold',
    name: 'Antique 24k Gold',
    hex: '#CFA449',
    ring: '#F5DFA0',
    note: 'Gilded filigree brooches, champagne-gold clutches, and warm metallic accents.',
  },
  {
    id: 'porcelain-ivory',
    name: 'Porcelain Pearl',
    hex: '#F6EFE0',
    ring: '#C9A048',
    note: 'Luminous pearl jewelry, silk pocket squares, and delicate ivory trims.',
  },
  {
    id: 'tuscan-cypress',
    name: 'Tuscan Cypress',
    hex: '#365B46',
    ring: '#B58D3D',
    note: 'Botanical olive-emerald chiffon, draped velvet shawls, and garden motifs.',
  },
  {
    id: 'obsidian-velvet',
    name: 'Midnight Obsidian',
    hex: '#19211E',
    ring: '#A88234',
    note: 'Tailored black-tie tuxedos, dark velvet dinner jackets, and timeless silk.',
  },
] as const;

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V'] as const;

const IRIS_BLADES = [0, 45, 90, 135, 180, 225, 270, 315] as const;

const APERTURE_SPARKS = [
  { id: 'as-1', x: -86, y: -64, size: 6, delay: 0.02 },
  { id: 'as-2', x: 88, y: -60, size: 5.5, delay: 0.04 },
  { id: 'as-3', x: -102, y: 12, size: 5, delay: 0.03 },
  { id: 'as-4', x: 104, y: 10, size: 6, delay: 0.05 },
  { id: 'as-5', x: -78, y: 74, size: 5, delay: 0.06 },
  { id: 'as-6', x: 82, y: 72, size: 5.5, delay: 0.02 },
  { id: 'as-7', x: 0, y: -96, size: 6.5, delay: 0.01 },
  { id: 'as-8', x: 0, y: 94, size: 5.5, delay: 0.04 },
  { id: 'as-9', x: -46, y: -84, size: 4.5, delay: 0.07 },
  { id: 'as-10', x: 48, y: -82, size: 4.5, delay: 0.06 },
  { id: 'as-11', x: -52, y: 82, size: 4.5, delay: 0.05 },
  { id: 'as-12', x: 52, y: 84, size: 4.5, delay: 0.07 },
] as const;

/**
 * Unique Signature Salon Surface for Template 3:
 * Alternates dramatically between Deep Royal Emerald Velvet ("emerald")
 * and Sculpted Warm Porcelain Ivory ("porcelain"), united by a golden
 * Florentine filigree border and orbital iris entrance animation.
 */
const ImperialSalonCard: React.FC<{
  id?: string;
  surface: 'emerald' | 'porcelain';
  children: React.ReactNode;
  className?: string;
}> = ({ id, surface, children, className = '' }) => {
  const prefersReducedMotion = useReducedMotion();
  const isEmerald = surface === 'emerald';

  return (
    <div id={id} className="scroll-mt-14">
      <motion.section
        initial={
          prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 0, y: 24, scale: 0.965 }
        }
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{
          duration: prefersReducedMotion ? 0.01 : 0.65,
          ease: EASE_IRIS,
        }}
        className={`relative overflow-hidden rounded-[26px] border px-6 py-9 ${
          isEmerald
            ? 'border-[#C9A048]/70 bg-gradient-to-b from-[#0E3324] via-[#123D2B] to-[#0A251A] text-[#FAF5EA] shadow-[0_22px_50px_rgba(4,16,11,0.52),inset_0_1px_0_rgba(245,223,160,0.28)]'
            : 'border-[#C9A048]/85 bg-gradient-to-b from-[#FDFBF5] via-[#FAF4E7] to-[#F1E6D0] text-[#123D2B] shadow-[0_20px_46px_rgba(4,16,11,0.34),inset_0_1px_0_rgba(255,255,255,0.95)]'
        } ${className}`}
      >
        {/* Subtle radial golden museum spotlight */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background: isEmerald
              ? 'radial-gradient(ellipse 75% 48% at 50% 0%, rgba(212,175,84,0.14) 0%, rgba(212,175,84,0) 70%)'
              : 'radial-gradient(ellipse 75% 48% at 50% 0%, rgba(255,252,244,0.9) 0%, rgba(212,175,84,0.06) 70%)',
          }}
        />

        {/* Recessed gilded architectural frame */}
        <div
          className={`pointer-events-none absolute inset-[10px] rounded-[18px] border ${
            isEmerald ? 'border-[#D6B05B]/35' : 'border-[#C9A048]/48'
          }`}
          aria-hidden="true"
        />

        {/* Sculpted White Lily & Gold Filigree Corners */}
        <BotanicalCornerOrnament
          corner="top-left"
          tone={isEmerald ? 'gold' : 'emerald'}
          className="pointer-events-none absolute top-2 left-2 h-11 w-11 opacity-85"
        />
        <BotanicalCornerOrnament
          corner="top-right"
          tone={isEmerald ? 'gold' : 'emerald'}
          className="pointer-events-none absolute top-2 right-2 h-11 w-11 opacity-85"
        />
        <BotanicalCornerOrnament
          corner="bottom-left"
          tone={isEmerald ? 'gold' : 'emerald'}
          className="pointer-events-none absolute bottom-2 left-2 h-11 w-11 opacity-85"
        />
        <BotanicalCornerOrnament
          corner="bottom-right"
          tone={isEmerald ? 'gold' : 'emerald'}
          className="pointer-events-none absolute right-2 bottom-2 h-11 w-11 opacity-85"
        />

        <div className="relative z-10">{children}</div>
      </motion.section>
    </div>
  );
};

/**
 * Florentine Museum Oil-and-Gold-Leaf Artwork Plate:
 * Distinct beveled gallery frame with smooth iris spotlight glare,
 * gentle museum breathe motion, and tap-to-inspect lightbox.
 */
const FlorentineAtelierPlate: React.FC<{
  src: string;
  alt: string;
  caption: string;
  subtitle: string;
  frameStyle?: 'arch' | 'gallery';
  darkSurface?: boolean;
  onInspect: (art: LightboxArtwork) => void;
}> = ({
  src,
  alt,
  caption,
  subtitle,
  frameStyle = 'gallery',
  darkSurface = false,
  onInspect,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 40, active: false });

  const outerRadius =
    frameStyle === 'arch'
      ? 'rounded-t-[170px] rounded-b-[18px]'
      : 'rounded-[18px]';
  const innerRadius =
    frameStyle === 'arch'
      ? 'rounded-t-[162px] rounded-b-[12px]'
      : 'rounded-[12px]';

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setSpotlight({ x, y, active: true });
  };

  return (
    <motion.button
      type="button"
      onClick={() => {
        if (!failed) {
          onInspect({ src, alt, caption, subtitle });
        }
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      aria-label={`Inspect painting: ${caption}`}
      initial={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 0, y: 16, scale: 0.96 }
      }
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: prefersReducedMotion ? 0.01 : 0.65, ease: EASE_IRIS }}
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      className={`group relative my-4 block w-full cursor-pointer overflow-hidden border p-[7px] text-left transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B05B] ${outerRadius} ${
        darkSurface
          ? 'border-[#D6B05B]/80 bg-gradient-to-b from-[#1D523B] to-[#0A251A] shadow-[0_18px_40px_rgba(3,14,9,0.55)] hover:border-[#F5DFA0]'
          : 'border-[#C9A048]/85 bg-gradient-to-b from-[#FFFDF8] to-[#E8D7B2] shadow-[0_16px_36px_rgba(14,52,36,0.18)] hover:border-[#9A7428]'
      }`}
    >
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden border border-[#D6B05B]/65 bg-[#0C2B1E] ${innerRadius}`}
      >
        {!failed ? (
          <>
            <img
              src={src}
              alt={alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              className={`h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06] ${
                prefersReducedMotion ? '' : 'animate-cinema-pan'
              }`}
            />

            {/* Interactive warm golden museum spotlight on hover */}
            {!prefersReducedMotion && (
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                aria-hidden="true"
                style={{
                  opacity: spotlight.active ? 0.78 : 0,
                  background: `radial-gradient(circle 150px at ${spotlight.x}% ${spotlight.y}%, rgba(255,248,214,0.34) 0%, rgba(212,175,84,0.12) 48%, rgba(212,175,84,0) 78%)`,
                }}
              />
            )}

            {/* Measured contrast scrim for gallery plate caption */}
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden="true"
              style={{
                background:
                  'linear-gradient(to top, rgba(8,28,20,0.84) 0%, rgba(8,28,20,0.22) 38%, rgba(8,28,20,0.04) 100%)',
              }}
            />

            <EmeraldPollenLayer className="opacity-70" />

            {/* Expand inspect badge */}
            <span
              className="pointer-events-none absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#F5DFA0]/75 bg-[#0A251A]/65 text-[#FAF5EA] backdrop-blur-md transition-transform duration-200 group-hover:scale-105"
              aria-hidden="true"
            >
              <Expand className="h-3.5 w-3.5" />
            </span>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 px-3.5 pt-6 pb-3">
              <p className="font-editorial truncate text-sm font-semibold text-[#FFFDF7] drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)]">
                {caption}
              </p>
              <p className="font-ui truncate text-[10px] tracking-[0.13em] text-[#F5DFA0] uppercase drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
                {subtitle}
              </p>
            </div>
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F3526] to-[#1A4E38] p-4 text-center">
            <ImperialFiligreeCrest className="h-12 w-12" />
            <p className="font-editorial mt-2 text-sm text-[#FAF5EA]">{caption}</p>
          </div>
        )}
      </div>
    </motion.button>
  );
};

export const EmeraldIrisChapters: React.FC<EmeraldIrisChaptersProps> = ({
  templateId,
  content,
  onOpenRsvp,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const prefersReducedMotion = useReducedMotion();

  // Live Astrolabe Countdown
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    computeCountdown(content.weddingIsoDate),
  );
  useEffect(() => {
    setCountdown(computeCountdown(content.weddingIsoDate));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(content.weddingIsoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [content.weddingIsoDate]);

  // Museum Lightbox
  const [lightboxArt, setLightboxArt] = useState<LightboxArtwork | null>(null);
  useEffect(() => {
    if (!lightboxArt) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxArt(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxArt]);

  // Unique Interactive Story Compass Dial Index
  const [storyIndex, setStoryIndex] = useState(0);
  const safeStoryIndex = Math.min(
    storyIndex,
    Math.max(0, content.loveStory.length - 1),
  );
  const activeStory = content.loveStory[safeStoryIndex] ?? content.loveStory[0];

  // Interactive Sundial Timeline active node
  const [activeTimelineId, setActiveTimelineId] = useState<string>(
    content.timeline[0]?.id ?? '',
  );

  // Interactive Jeweler's Faceted Brooch Attire Swatch
  const [activeSwatchId, setActiveSwatchId] = useState<string>('imperial-emerald');
  const activeSwatch =
    IMPERIAL_JEWEL_SWATCHES.find((s) => s.id === activeSwatchId) ??
    IMPERIAL_JEWEL_SWATCHES[0];

  // Signature Unique 8-Blade Mechanical Emerald Velvet Iris Gift Vault
  const [irisSpinning, setIrisSpinning] = useState(false);
  const [irisOpened, setIrisOpened] = useState(false);
  const [irisBurstActive, setIrisBurstActive] = useState(false);
  const [vaultImgFailed, setVaultImgFailed] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const irisTimerRef = useRef<number | null>(null);
  const burstTimerRef = useRef<number | null>(null);

  const clearIrisTimers = useCallback(() => {
    if (irisTimerRef.current !== null) {
      window.clearTimeout(irisTimerRef.current);
      irisTimerRef.current = null;
    }
    if (burstTimerRef.current !== null) {
      window.clearTimeout(burstTimerRef.current);
      burstTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearIrisTimers();
  }, [clearIrisTimers]);

  const handleOpenIrisVault = useCallback(() => {
    if (irisOpened || irisSpinning) return;
    clearIrisTimers();
    if (prefersReducedMotion) {
      setIrisOpened(true);
      return;
    }
    setIrisSpinning(true);
    irisTimerRef.current = window.setTimeout(() => {
      irisTimerRef.current = null;
      setIrisBurstActive(true);
      setIrisOpened(true);
      setIrisSpinning(false);
      burstTimerRef.current = window.setTimeout(() => {
        burstTimerRef.current = null;
        setIrisBurstActive(false);
      }, 950);
    }, 260);
  }, [clearIrisTimers, irisOpened, irisSpinning, prefersReducedMotion]);

  const handleCloseIrisVault = useCallback(() => {
    clearIrisTimers();
    setIrisOpened(false);
    setIrisSpinning(false);
    setIrisBurstActive(false);
  }, [clearIrisTimers]);

  // Inline Emerald Salon RSVP Form
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpAttending, setRsvpAttending] = useState<'yes' | 'no'>('yes');
  const [rsvpGuests, setRsvpGuests] = useState(1);
  const [rsvpEvents, setRsvpEvents] = useState<string[]>(['wedding', 'welcome']);
  const [rsvpSong, setRsvpSong] = useState('');
  const [rsvpMessage, setRsvpMessage] = useState('');
  const [rsvpError, setRsvpError] = useState('');
  const [rsvpSubmitted, setRsvpSubmitted] = useState<RsvpSubmission | null>(null);

  const maxGuests = Math.max(1, Math.min(12, content.maxGuestsPerRsvp || 4));
  const partnerOneDisplay = formatScriptCase(content.partnerOne) || 'Eleanor';
  const partnerTwoDisplay = formatScriptCase(content.partnerTwo) || 'Sebastian';
  const mapsHref = useMemo(
    () => buildMapsUrl(content.venueName, content.venueLocation, content.mapsUrl),
    [content.venueName, content.venueLocation, content.mapsUrl],
  );

  const handleCopyText = useCallback(async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2200);
  }, []);

  const toggleEventSelection = (eventId: string) => {
    setRsvpEvents((prev) =>
      prev.includes(eventId)
        ? prev.filter((item) => item !== eventId)
        : [...prev, eventId],
    );
  };

  const handleInlineRsvpSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedName = rsvpName.trim();
    if (!trimmedName) {
      setRsvpError('Please enter your name to send your RSVP.');
      return;
    }

    const submission: RsvpSubmission = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      templateId,
      guestName: trimmedName,
      attending: rsvpAttending,
      guestCount: rsvpAttending === 'yes' ? Math.min(rsvpGuests, maxGuests) : 0,
      eventsAttending: rsvpAttending === 'yes' ? rsvpEvents : [],
      songRequest: rsvpSong.trim() || undefined,
      message: rsvpMessage.trim(),
      submittedAt: new Date().toISOString(),
    };

    onSubmitRsvp(submission);
    setRsvpSubmitted(submission);
    setRsvpError('');
  };

  // Angle for the interactive Love Story compass dial needle
  const compassAngle =
    content.loveStory.length > 1
      ? -48 + (safeStoryIndex / (content.loveStory.length - 1)) * 96
      : 0;

  return (
    <div className="relative z-10 w-full max-w-full overflow-x-hidden bg-gradient-to-b from-[#0A251A] via-[#0F3324] to-[#071B13] px-4 pt-7 pb-20">
      {/* Subtle continuous central golden aperture meridian thread connecting chapters */}
      <div
        className="pointer-events-none absolute inset-y-8 left-1/2 z-0 w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#D6B05B]/45 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[440px] flex-col gap-7">
        {/* ============================================================
            CHAPTER 1: GILDED ASTROLABE CHRONOMETER COUNTDOWN (EMERALD)
           ============================================================ */}
        <ImperialSalonCard id="chapter-countdown" surface="emerald" className="text-center">
          <p className="font-ui text-[10px] font-medium tracking-[0.24em] text-[#E4C476] uppercase">
            Celestial Countdown
          </p>
          <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#FAF5EA]">
            Until the Aperture Opens
          </h2>
          <EmeraldLilyDivider className="mx-auto my-3 h-4 w-44" variant="dark" />

          {countdown.isPast ? (
            <p className="font-editorial py-3 text-lg italic text-[#F5DFA0]">
              Today our Florentine chapter begins.
            </p>
          ) : (
            <div className="mt-4 grid grid-cols-4 gap-2">
              {(
                [
                  { label: 'Days', value: countdown.days, reverse: false },
                  { label: 'Hours', value: countdown.hours, reverse: true },
                  { label: 'Minutes', value: countdown.minutes, reverse: false },
                  { label: 'Seconds', value: countdown.seconds, reverse: true },
                ] as const
              ).map((unit, idx) => (
                <motion.div
                  key={unit.label}
                  initial={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 0, scale: 0.85, y: 12 }
                  }
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    delay: prefersReducedMotion ? 0 : idx * 0.08,
                    duration: 0.5,
                    ease: EASE_IRIS,
                  }}
                  className="flex flex-col items-center"
                >
                  {/* Circular Orbital Brass Astrolabe Dial */}
                  <div className="relative flex h-[74px] w-[74px] items-center justify-center">
                    <div
                      className={`pointer-events-none absolute inset-0 ${
                        prefersReducedMotion
                          ? ''
                          : unit.reverse
                            ? 'animate-iris-orbit-reverse'
                            : 'animate-iris-orbit'
                      }`}
                    >
                      <AstrolabeRingSvg className="h-full w-full" />
                    </div>

                    <div className="relative flex h-[54px] w-[54px] items-center justify-center overflow-hidden rounded-full border border-[#D6B05B]/80 bg-gradient-to-b from-[#174C36] to-[#092318] shadow-[inset_0_2px_10px_rgba(0,0,0,0.45)]">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={`${unit.label}-${unit.value}`}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { opacity: 0, y: -12, scale: 0.88 }
                          }
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: 12, scale: 0.88 }
                          }
                          transition={{ duration: 0.28, ease: EASE_IRIS }}
                          className="font-editorial block text-[1.45rem] leading-none font-semibold text-[#FFF7DE] tabular-nums"
                        >
                          {String(unit.value).padStart(2, '0')}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  </div>
                  <span className="font-ui mt-2 text-[9.5px] font-medium tracking-[0.15em] text-[#E4C476] uppercase">
                    {unit.label}
                  </span>
                </motion.div>
              ))}
            </div>
          )}

          <p className="font-editorial mt-5 text-sm italic text-[#DCE6DF]">
            {content.weddingDate} · {content.weddingTime}
          </p>
        </ImperialSalonCard>

        {/* ============================================================
            CHAPTER 2: THE IMPERIAL ANNOUNCEMENT (PORCELAIN CARTOUCHE)
           ============================================================ */}
        <ImperialSalonCard id="chapter-announcement" surface="porcelain" className="text-center">
          <div className="mx-auto mb-2 flex justify-center">
            <div className={prefersReducedMotion ? '' : 'animate-iris-orbit'}>
              <ImperialFiligreeCrest className="h-12 w-12" />
            </div>
          </div>

          <p className="font-ui text-[10px] font-medium tracking-[0.22em] text-[#9A7428] uppercase">
            Together With Their Families
          </p>
          <p className="font-editorial mt-1.5 text-sm font-medium text-[#284D3C]">
            {content.familiesLineOne}
            <span className="mx-2 italic text-[#B58D3D]">&amp;</span>
            {content.familiesLineTwo}
          </p>

          {/* Florentine Renaissance Arch Oil & Gold-Leaf Couple Portrait */}
          <FlorentineAtelierPlate
            src={EMERALD_IRIS_ARTWORK_ASSETS.coupleFlorentine}
            alt="Renaissance botanical oil portrait of the couple holding hands beneath a Florentine limestone archway framed with white lilies"
            caption={`${partnerOneDisplay} & ${partnerTwoDisplay}`}
            subtitle={`${content.venueName} · Twilight Vows`}
            frameStyle="arch"
            onInspect={setLightboxArt}
          />

          <p className="font-editorial mx-auto max-w-[30ch] text-[15px] leading-relaxed whitespace-pre-line italic text-[#325242]">
            {content.introStanzaOne}
          </p>
          <p className="font-editorial mx-auto mt-1.5 max-w-[30ch] text-[15px] leading-relaxed whitespace-pre-line italic text-[#325242]">
            {content.introStanzaTwo}
          </p>

          <h2 className="font-script mt-3.5 text-[2.6rem] leading-[1.05] text-[#123D2B]">
            {partnerOneDisplay}{' '}
            <span className="font-editorial text-xl italic text-[#B58D3D]">&amp;</span>{' '}
            {partnerTwoDisplay}
          </h2>

          <div className="mt-4 rounded-2xl border border-[#C9A048]/65 bg-[#0F3526] px-4 py-4 text-[#FAF5EA] shadow-[0_10px_24px_rgba(10,37,26,0.2)]">
            <p className="font-editorial text-lg font-semibold text-[#FFF8E4]">
              {content.venueName}
            </p>
            <p className="font-ui mt-0.5 text-[11px] font-medium tracking-[0.16em] text-[#E4C476] uppercase">
              {content.venueLocation}
            </p>
            <p className="font-editorial mt-1.5 text-sm italic text-[#DCE6DF]">
              {content.weddingDate} · {content.weddingTime}
            </p>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#C9A048] bg-[#123D2B] px-4 py-2 text-xs font-medium whitespace-nowrap text-[#FAF5EA] shadow-sm transition-colors hover:bg-[#0B2A1E]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#F5DFA0]" />
              <span>Palazzo Directions</span>
            </a>

            <button
              type="button"
              onClick={() => buildIcsDownload(content)}
              className="font-ui inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#C9A048] bg-[#FFFDF8] px-4 py-2 text-xs font-medium whitespace-nowrap text-[#123D2B] transition-colors hover:bg-[#EFE5D1]"
            >
              <CalendarPlus className="h-3.5 w-3.5 text-[#9A7428]" />
              <span>Save the Date</span>
            </button>
          </div>
        </ImperialSalonCard>

        {/* ============================================================
            CHAPTER 3: OUR STORY — INTERACTIVE ROTATING IRIS COMPASS DIAL
           ============================================================ */}
        <ImperialSalonCard id="chapter-story" surface="emerald" className="text-center">
          <p className="font-ui text-[10px] font-medium tracking-[0.24em] text-[#E4C476] uppercase">
            Three Turning Points
          </p>
          <h2 className="font-script mt-1 text-[2.4rem] leading-tight text-[#FAF5EA]">
            Our Story
          </h2>

          <FlorentineAtelierPlate
            src={EMERALD_IRIS_ARTWORK_ASSETS.storyConservatory}
            alt="Botanical glasshouse marble table with antique brass astrolabe, pressed white lilies, and love letters tied with emerald velvet ribbon"
            caption="The Conservatory Chronicle"
            subtitle="Pressed Lilies & Gilded Letters"
            frameStyle="gallery"
            darkSurface
            onInspect={setLightboxArt}
          />

          {/* Unique Interactive Rotating Gold Compass Dial */}
          <div className="mt-4 flex flex-col items-center">
            <div className="relative flex items-center justify-center gap-3">
              {content.loveStory.map((milestone, idx) => {
                const selected = idx === safeStoryIndex;
                return (
                  <button
                    key={milestone.id}
                    type="button"
                    onClick={() => setStoryIndex(idx)}
                    aria-pressed={selected}
                    className={`relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border font-editorial text-sm font-semibold transition-all duration-300 ${
                      selected
                        ? 'scale-110 border-[#F5DFA0] bg-gradient-to-b from-[#DFB85E] to-[#A67C29] text-[#0A251A] shadow-[0_0_20px_rgba(245,223,160,0.45)]'
                        : 'border-[#D6B05B]/55 bg-[#092318] text-[#E4C476] hover:border-[#F5DFA0]'
                    }`}
                  >
                    {ROMAN_NUMERALS[idx] ?? milestone.chapter}
                  </button>
                );
              })}
            </div>

            {/* Rotating Brass Compass Indicator */}
            <div className="mt-3 flex items-center gap-2 text-[#E4C476]">
              <motion.span
                animate={{ rotate: compassAngle }}
                transition={{ duration: prefersReducedMotion ? 0.01 : 0.55, ease: EASE_IRIS }}
                className="inline-flex"
              >
                <Compass className="h-4 w-4 text-[#F5DFA0]" />
              </motion.span>
              <span className="font-ui text-[10px] tracking-[0.18em] uppercase">
                Chapter {ROMAN_NUMERALS[safeStoryIndex] ?? activeStory?.chapter} of{' '}
                {ROMAN_NUMERALS[content.loveStory.length - 1] ?? content.loveStory.length}
              </span>
            </div>
          </div>

          {/* 3D Iris Flip Active Story Panel */}
          {activeStory && (
            <div className="origami-3d-stage mt-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStory.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, rotateY: 22, scale: 0.95 }
                  }
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, rotateY: -22, scale: 0.95 }
                  }
                  transition={{ duration: prefersReducedMotion ? 0.01 : 0.42, ease: EASE_IRIS }}
                  className="rounded-2xl border border-[#D6B05B]/60 bg-[#082016]/85 px-5 py-5 text-left shadow-[inset_0_1px_0_rgba(245,223,160,0.2)]"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-ui text-[11px] font-semibold tracking-[0.16em] text-[#F5DFA0] uppercase">
                      {activeStory.year}
                    </span>
                    <span className="font-editorial text-xs italic text-[#BFD2C6]">
                      {activeStory.location}
                    </span>
                  </div>
                  <h3 className="font-editorial mt-1.5 text-xl font-semibold text-[#FFFDF7]">
                    {activeStory.title}
                  </h3>
                  <p className="font-editorial mt-2 text-[14.5px] leading-relaxed italic text-[#E1EAE3]">
                    {activeStory.story}
                  </p>

                  {content.loveStory.length > 1 && (
                    <div className="mt-4 flex items-center justify-between border-t border-[#D6B05B]/25 pt-3">
                      <button
                        type="button"
                        onClick={() =>
                          setStoryIndex((prev) =>
                            prev === 0 ? content.loveStory.length - 1 : prev - 1,
                          )
                        }
                        className="font-ui inline-flex min-h-[36px] cursor-pointer items-center gap-1 text-[11px] font-medium text-[#E4C476] transition-colors hover:text-[#FFF8E2]"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                        <span>Previous</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setStoryIndex((prev) => (prev + 1) % content.loveStory.length)
                        }
                        className="font-ui inline-flex min-h-[36px] cursor-pointer items-center gap-1 text-[11px] font-medium text-[#E4C476] transition-colors hover:text-[#FFF8E2]"
                      >
                        <span>Next Chapter</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </ImperialSalonCard>

        {/* ============================================================
            CHAPTER 4: WELCOME SOIRÉE — FLORENTINE MARBLE CLOISTER (PORCELAIN)
           ============================================================ */}
        <ImperialSalonCard id="chapter-welcome" surface="porcelain" className="text-center">
          <p className="font-ui text-[10px] font-medium tracking-[0.22em] text-[#9A7428] uppercase">
            The Evening Before
          </p>
          <h2 className="font-script mt-1 text-[2.25rem] leading-tight text-[#123D2B]">
            {content.welcomeEventTitle}
          </h2>

          <FlorentineAtelierPlate
            src={EMERALD_IRIS_ARTWORK_ASSETS.welcomeCloister}
            alt="Florentine marble cloister courtyard draped with emerald velvet and white lilies glowing by candlelight at dusk"
            caption={content.welcomeEventVenue}
            subtitle="Candlelit Champagne & Chamber Strings"
            frameStyle="arch"
            onInspect={setLightboxArt}
          />

          <p className="font-editorial text-base font-semibold text-[#123D2B]">
            {content.welcomeEventVenue}
          </p>
          <p className="font-ui mt-1 text-xs font-medium tracking-[0.1em] text-[#9A7428]">
            {content.welcomeEventDate}
          </p>
          <p className="font-editorial mx-auto mt-2.5 max-w-[30ch] text-sm leading-relaxed italic text-[#325242]">
            {content.welcomeEventNote}
          </p>
        </ImperialSalonCard>

        {/* ============================================================
            CHAPTER 5: WEDDING DAY SUNDIAL SCHEDULE (EMERALD)
           ============================================================ */}
        <ImperialSalonCard id="chapter-timeline" surface="emerald" className="text-center">
          <p className="font-ui text-[10px] font-medium tracking-[0.24em] text-[#E4C476] uppercase">
            Order of the Celebration
          </p>
          <h2 className="font-script mt-1 text-[2.35rem] leading-tight text-[#FAF5EA]">
            Wedding Day Sundial
          </h2>
          <EmeraldLilyDivider className="mx-auto my-3 h-4 w-44" variant="dark" />

          <ol className="relative mt-5 space-y-3 text-left">
            <div
              className="pointer-events-none absolute top-4 bottom-4 left-[17px] w-[1.5px] bg-gradient-to-b from-[#D6B05B]/15 via-[#F5DFA0]/70 to-[#D6B05B]/15"
              aria-hidden="true"
            />

            {content.timeline.map((item, idx) => {
              const isSelected = activeTimelineId === item.id;
              return (
                <motion.li
                  key={item.id}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    delay: prefersReducedMotion ? 0 : idx * 0.06,
                    duration: 0.42,
                    ease: EASE_IRIS,
                  }}
                  className="relative pl-11"
                >
                  {/* Orbital Aperture Marker Node */}
                  <button
                    type="button"
                    onClick={() => setActiveTimelineId(item.id)}
                    aria-label={`Select ${item.title} at ${item.time}`}
                    className={`absolute top-3.5 left-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-all duration-300 ${
                      isSelected
                        ? 'scale-110 border-[#FFF3C4] bg-gradient-to-b from-[#E5C169] to-[#A67C29] text-[#092318] shadow-[0_0_16px_rgba(245,223,160,0.55)]'
                        : 'border-[#D6B05B]/65 bg-[#0A251A] text-[#E4C476] hover:border-[#F5DFA0]'
                    }`}
                  >
                    <span className="font-editorial text-xs font-bold">
                      {idx + 1}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTimelineId(item.id)}
                    className={`block w-full cursor-pointer rounded-2xl border px-4 py-3 text-left transition-all duration-250 ${
                      isSelected
                        ? 'border-[#F5DFA0]/85 bg-[#164A34]/95 shadow-[0_12px_26px_rgba(3,14,9,0.45)]'
                        : 'border-[#D6B05B]/35 bg-[#092318]/75 hover:border-[#D6B05B]/70'
                    }`}
                  >
                    <p className="font-ui text-[11px] font-semibold tracking-[0.14em] text-[#F5DFA0] tabular-nums uppercase">
                      {item.time}
                    </p>
                    <h3 className="font-editorial mt-0.5 text-base font-semibold text-[#FFFDF7]">
                      {item.title}
                    </h3>
                    <p className="font-editorial mt-0.5 text-[13.5px] italic text-[#D4E2D9]">
                      {item.subtitle}
                    </p>
                  </button>
                </motion.li>
              );
            })}
          </ol>
        </ImperialSalonCard>

        {/* ============================================================
            CHAPTER 6: ATTIRE — JEWELER'S FACETED BROOCH PALETTE (PORCELAIN)
           ============================================================ */}
        <ImperialSalonCard id="chapter-dresscode" surface="porcelain" className="text-center">
          <p className="font-ui text-[10px] font-medium tracking-[0.22em] text-[#9A7428] uppercase">
            Evening Wardrobe
          </p>
          <h2 className="font-script mt-1 text-[2.3rem] leading-tight text-[#123D2B]">
            {content.dressCodeTitle}
          </h2>

          <FlorentineAtelierPlate
            src={EMERALD_IRIS_ARTWORK_ASSETS.attireSalon}
            alt="Florentine palazzo salon showcasing an emerald velvet evening gown, ivory silk wrap, gold filigree brooch, and black-tie tuxedo"
            caption="Imperial Velvet & Gold Palette"
            subtitle="Emerald Velvet · Antique Gold · Classic Black Tie"
            frameStyle="gallery"
            onInspect={setLightboxArt}
          />

          <p className="font-editorial mx-auto mt-1 max-w-[30ch] text-sm leading-relaxed italic text-[#325242]">
            {content.dressCodeSubtitle}
          </p>

          {/* Unique Faceted Octagonal Jeweler's Gem Swatch Arc */}
          <div className="mt-5 flex items-center justify-center gap-2.5 py-2">
            {IMPERIAL_JEWEL_SWATCHES.map((swatch) => {
              const isSelected = activeSwatchId === swatch.id;
              return (
                <motion.button
                  key={swatch.id}
                  type="button"
                  onClick={() => setActiveSwatchId(swatch.id)}
                  onMouseEnter={() => setActiveSwatchId(swatch.id)}
                  aria-label={`Select ${swatch.name} wardrobe jewel`}
                  aria-pressed={isSelected}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: isSelected ? -6 : 0,
                          scale: isSelected ? 1.12 : 1,
                          rotate: isSelected ? 45 : 0,
                        }
                  }
                  transition={{ duration: 0.32, ease: EASE_IRIS }}
                  className="relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border-2 shadow-[0_8px_18px_rgba(14,52,36,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A048]"
                  style={{
                    backgroundColor: swatch.hex,
                    borderColor: isSelected ? '#9A7428' : swatch.ring,
                  }}
                >
                  <span
                    className="pointer-events-none h-6 w-6 rounded-md border border-white/35"
                    aria-hidden="true"
                  />
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSwatch.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22 }}
              className="mt-2 rounded-2xl border border-[#C9A048]/55 bg-[#FFFDF8] px-4 py-3"
            >
              <p className="font-editorial text-sm font-semibold tracking-[0.06em] text-[#123D2B]">
                {activeSwatch.name}
              </p>
              <p className="font-editorial mt-0.5 text-xs italic text-[#3A5A49]">
                {activeSwatch.note}
              </p>
            </motion.div>
          </AnimatePresence>
        </ImperialSalonCard>

        {/* ============================================================
            CHAPTER 7: WHERE TO STAY — FLORENCE PALAZZO ESTATES (EMERALD)
            (Strictly NO Guest Block Code section)
           ============================================================ */}
        <ImperialSalonCard id="chapter-stay" surface="emerald" className="text-center">
          <p className="font-ui text-[10px] font-medium tracking-[0.24em] text-[#E4C476] uppercase">
            Florentine Residences
          </p>
          <h2 className="font-script mt-1 text-[2.35rem] leading-tight text-[#FAF5EA]">
            Where to Stay
          </h2>

          <FlorentineAtelierPlate
            src={EMERALD_IRIS_ARTWORK_ASSETS.florencePalazzo}
            alt="Historic Florentine limestone palazzo nestled among tiered cypress gardens overlooking Florence at golden twilight"
            caption={content.venueLocation}
            subtitle="Renaissance Palazzos & Cypress Gardens"
            frameStyle="gallery"
            darkSurface
            onInspect={setLightboxArt}
          />

          <p className="font-editorial mx-auto max-w-[30ch] text-sm leading-relaxed italic text-[#DCE6DF]">
            {content.stayIntro}
          </p>

          <div className="mt-5 space-y-3 text-left">
            {content.hotels.map((hotel) => (
              <div
                key={hotel.id}
                className="rounded-2xl border border-[#D6B05B]/50 bg-[#082016]/85 px-4 py-3.5 shadow-[0_8px_20px_rgba(3,14,9,0.35)] transition-colors hover:border-[#F5DFA0]/80"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-editorial text-base font-semibold text-[#FFFDF7]">
                      {hotel.name}
                    </h3>
                    <p className="font-ui mt-0.5 text-[11px] font-medium text-[#E4C476]">
                      {hotel.distance}
                    </p>
                  </div>
                  <a
                    href={hotel.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-ui inline-flex min-h-[38px] shrink-0 items-center gap-1 rounded-full border border-[#D6B05B]/80 bg-[#144430] px-3 text-[11px] font-medium whitespace-nowrap text-[#FAF5EA] transition-colors hover:bg-[#1C5B41]"
                  >
                    <span>View Map</span>
                    <ExternalLink className="h-3 w-3 text-[#F5DFA0]" />
                  </a>
                </div>
                <p className="font-editorial mt-1.5 text-[13.5px] italic text-[#D2E0D7]">
                  {hotel.note}
                </p>
              </div>
            ))}
          </div>
        </ImperialSalonCard>

        {/* ============================================================
            CHAPTER 8: SIGNATURE UNIQUE WEDDING GIFT
            8-BLADE MECHANICAL EMERALD VELVET & GOLD IRIS APERTURE VAULT
           ============================================================ */}
        <ImperialSalonCard id="chapter-gift" surface="porcelain" className="text-center">
          <p className="font-ui text-[10px] font-medium tracking-[0.22em] text-[#9A7428] uppercase">
            A Token of Love
          </p>
          <h2 className="font-script mt-1 text-[2.35rem] leading-tight text-[#123D2B]">
            Wedding Gift
          </h2>

          <p className="font-editorial mx-auto mt-2 max-w-[28ch] text-base leading-relaxed italic text-[#284D3C]">
            {content.giftHeadline}
          </p>
          <p className="font-editorial mx-auto mt-1.5 max-w-[30ch] text-sm leading-relaxed text-[#465E52]">
            {content.giftNote}
          </p>

          {/* Circular Photorealistic Emerald Velvet & Gold Filigree Iris Vault */}
          <div className="relative mx-auto mt-5 aspect-square w-full max-w-[312px] overflow-hidden rounded-[28px] border border-[#C9A048]/85 bg-[#09251A] shadow-[0_20px_44px_rgba(8,29,20,0.34)]">
            {/* Layer 1: Photorealistic Gold Filigree & Sculpted White Lily Circular Vault */}
            {!vaultImgFailed ? (
              <img
                src={EMERALD_IRIS_ARTWORK_ASSETS.irisVaultFrame}
                alt="Circular antique gold filigree bezel with sculpted white lilies resting on emerald silk velvet"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setVaultImgFailed(true)}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
              />
            ) : (
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0B2A1E] via-[#13422E] to-[#082016]" />
            )}

            {/* Layer 2: Circular Mechanical Aperture Inner Viewport */}
            <div className="absolute inset-[18%] overflow-hidden rounded-full border border-[#D6B05B]/75">
              {/* Illuminated Porcelain Gift Registry Note inside the open aperture */}
              <motion.div
                initial={false}
                animate={{
                  opacity: irisOpened ? 1 : 0,
                  scale: irisOpened ? 1 : 0.84,
                }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.48,
                  delay: irisOpened && !prefersReducedMotion ? 0.2 : 0,
                  ease: EASE_IRIS,
                }}
                className={`relative z-20 flex h-full w-full flex-col items-center justify-center rounded-full bg-[#FAF5EA]/94 px-4 py-3 text-center ${
                  irisOpened ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                <p className="font-ui text-[8.5px] font-semibold tracking-[0.16em] text-[#9A7428] uppercase">
                  {content.giftRegistryLabel}
                </p>
                <p className="font-editorial mt-1 text-[12px] leading-snug font-semibold text-[#123D2B]">
                  {content.giftRegistryDetails}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      void handleCopyText('emerald-gift', content.giftRegistryDetails)
                    }
                    className="font-ui inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-full border border-[#C9A048] bg-[#123D2B] px-2.5 text-[10px] font-medium whitespace-nowrap text-[#FAF5EA] transition-colors hover:bg-[#0A251A]"
                  >
                    {copiedKey === 'emerald-gift' ? (
                      <>
                        <Check className="h-3 w-3 text-[#F5DFA0]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 text-[#F5DFA0]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleCloseIrisVault}
                    className="font-ui inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-full border border-[#C9A048] bg-[#FFFDF8] px-2.5 text-[10px] font-medium whitespace-nowrap text-[#123D2B] transition-colors hover:bg-[#EFE5D1]"
                  >
                    <Lock className="h-2.5 w-2.5 text-[#9A7428]" />
                    <span>Close</span>
                  </button>
                </div>
              </motion.div>

              {/* Layer 3: 8 Spiraling Deep Emerald Velvet Mechanical Iris Blades */}
              <div
                className="pointer-events-none absolute inset-0 z-30"
                aria-hidden={irisOpened}
              >
                {IRIS_BLADES.map((angle) => (
                  <motion.div
                    key={angle}
                    initial={false}
                    animate={
                      irisOpened
                        ? {
                            rotate: angle + 66,
                            scale: 0.45,
                            opacity: 0,
                          }
                        : irisSpinning
                          ? {
                              rotate: angle + 22,
                              scale: 1.03,
                              opacity: 1,
                            }
                          : {
                              rotate: angle,
                              scale: 1,
                              opacity: 1,
                            }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0.01 : 0.78,
                      ease: EASE_IRIS,
                    }}
                    style={{ transformOrigin: '50% 50%' }}
                    className="absolute inset-0"
                  >
                    <svg
                      viewBox="0 0 200 200"
                      className="h-full w-full"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <linearGradient
                          id={`bladeGrad-${angle}`}
                          x1="60"
                          y1="10"
                          x2="155"
                          y2="130"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop offset="0%" stopColor="#1D5940" />
                          <stop offset="52%" stopColor="#0E3625" />
                          <stop offset="100%" stopColor="#071F15" />
                        </linearGradient>
                      </defs>
                      {/* Curved mechanical aperture blade with gold beveled edge */}
                      <path
                        d="M100 100 C122 60, 152 28, 198 46 C188 18, 148 0, 100 0 C82 32, 86 68, 100 100 Z"
                        fill={`url(#bladeGrad-${angle})`}
                        stroke="#E2BD64"
                        strokeWidth="1.6"
                      />
                    </svg>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Layer 4: Radial Gold Aperture Burst Particles on Unlock */}
            <AnimatePresence>
              {irisBurstActive && !prefersReducedMotion && (
                <div
                  className="pointer-events-none absolute inset-0 z-40"
                  aria-hidden="true"
                >
                  <motion.div
                    initial={{ opacity: 0.9, scale: 0.2 }}
                    animate={{ opacity: 0, scale: 2.1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: EASE_IRIS }}
                    className="absolute top-1/2 left-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(255,250,224,0.95) 0%, rgba(212,175,84,0.5) 48%, transparent 78%)',
                    }}
                  />
                  {APERTURE_SPARKS.map((spark) => (
                    <motion.span
                      key={spark.id}
                      initial={{ opacity: 1, x: 0, y: 0, scale: 0.35 }}
                      animate={{
                        opacity: [1, 0.95, 0],
                        x: spark.x,
                        y: spark.y,
                        scale: [0.4, 1.3, 0.2],
                      }}
                      transition={{
                        duration: 0.82,
                        delay: spark.delay,
                        ease: EASE_IRIS,
                      }}
                      className="absolute top-1/2 left-1/2 rounded-full"
                      style={{
                        width: `${spark.size}px`,
                        height: `${spark.size}px`,
                        marginLeft: `-${spark.size / 2}px`,
                        marginTop: `-${spark.size / 2}px`,
                        background:
                          'radial-gradient(circle, #FFFDF4 0%, #F0CC76 58%, rgba(201,160,72,0) 100%)',
                        boxShadow: '0 0 10px 2px rgba(240,204,118,0.85)',
                      }}
                    />
                  ))}
                </div>
              )}
            </AnimatePresence>

            {/* Layer 5: Full-Vault Single-Tap Rosette Trigger (zero hit-test traps) */}
            <AnimatePresence>
              {!irisOpened && (
                <motion.button
                  key="emerald-iris-trigger"
                  type="button"
                  onClick={handleOpenIrisVault}
                  aria-label="Tap the emerald iris seal to reveal our gift registry note"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.72 }}
                  transition={{ duration: 0.28, ease: EASE_IRIS }}
                  className="group absolute inset-0 z-40 flex cursor-pointer items-center justify-center rounded-[28px] bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5DFA0]"
                >
                  {/* Warm golden ring halo around central rosette */}
                  {!prefersReducedMotion && (
                    <motion.span
                      aria-hidden="true"
                      animate={{
                        scale: irisSpinning ? 1.55 : [0.94, 1.14, 0.94],
                        opacity: irisSpinning ? 0.9 : [0.28, 0.62, 0.28],
                      }}
                      transition={
                        irisSpinning
                          ? { duration: 0.3, ease: EASE_IRIS }
                          : { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }
                      }
                      className="pointer-events-none absolute h-24 w-24 rounded-full"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(255,244,196,0.78) 0%, rgba(212,175,84,0.3) 52%, transparent 76%)',
                      }}
                    />
                  )}

                  {/* Rotating 24k Gold Sculpted Rosette Center Seal */}
                  <motion.span
                    className="pointer-events-none relative flex items-center justify-center transition-transform duration-200 group-hover:scale-105 group-active:scale-95"
                    animate={
                      irisSpinning
                        ? { rotate: 135, scale: 1.14 }
                        : prefersReducedMotion
                          ? { rotate: 0 }
                          : { rotate: [0, 8, 0, -8, 0] }
                    }
                    transition={
                      irisSpinning
                        ? { duration: 0.35, ease: EASE_IRIS }
                        : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
                    }
                  >
                    <ImperialFiligreeCrest className="h-[78px] w-[78px] drop-shadow-[0_10px_18px_rgba(4,16,11,0.65)]" />
                  </motion.span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {irisOpened ? (
            <p className="font-ui mt-4 text-[11px] font-medium tracking-[0.06em] text-[#1D523B]">
              Our emerald iris vault is open
            </p>
          ) : (
            <button
              type="button"
              onClick={handleOpenIrisVault}
              className="font-ui mt-4 cursor-pointer bg-transparent text-[11px] font-medium tracking-[0.06em] text-[#9A7428] transition-colors hover:text-[#123D2B]"
            >
              Tap the golden medallion to spin open our gift vault
            </button>
          )}
        </ImperialSalonCard>

        {/* ============================================================
            CHAPTER 9: EMERALD VELVET CONCIERGE RSVP SALON
           ============================================================ */}
        <ImperialSalonCard id="chapter-rsvp" surface="emerald" className="text-center">
          <div className="mx-auto flex justify-center">
            <ImperialFiligreeCrest className="h-12 w-12" />
          </div>

          <h2 className="font-script mt-2 text-[2.5rem] leading-tight text-[#FAF5EA]">
            Kindly Respond
          </h2>
          {content.rsvpDeadline.trim() && (
            <p className="font-editorial mt-1 text-sm italic text-[#E4C476]">
              {content.rsvpDeadline}
            </p>
          )}
          <EmeraldLilyDivider className="mx-auto my-3.5 h-4 w-44" variant="dark" />

          {!content.rsvpEnabled ? (
            <p className="font-editorial py-4 text-sm italic text-[#DCE6DF]">
              RSVP responses are currently closed for this invitation.
            </p>
          ) : rsvpSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: EASE_IRIS }}
              className="rounded-2xl border border-[#D6B05B]/75 bg-[#082016] px-5 py-6 text-center"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#F5DFA0] bg-gradient-to-b from-[#DFB85E] to-[#A67C29] text-[#092318]">
                <Check className="h-5 w-5" />
              </div>
              <h3 className="font-editorial mt-3 text-xl font-semibold text-[#FFFDF7]">
                Thank You, {rsvpSubmitted.guestName}
              </h3>
              <p className="font-editorial mt-1.5 text-sm leading-relaxed italic text-[#DCE6DF]">
                {rsvpSubmitted.attending === 'yes'
                  ? `Your place is warmly reserved for ${
                      rsvpSubmitted.guestCount === 1
                        ? '1 guest'
                        : `${rsvpSubmitted.guestCount} guests`
                    } at ${content.venueName}.`
                  : 'Thank you for letting us know. You will be warmly remembered on our celebration day.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setRsvpSubmitted(null);
                  setRsvpName('');
                  setRsvpMessage('');
                  setRsvpSong('');
                }}
                className="font-ui mt-4 inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-full border border-[#D6B05B] bg-[#144430] px-4 text-xs font-medium text-[#FAF5EA] transition-colors hover:bg-[#1C5B41]"
              >
                Submit Another Response
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleInlineRsvpSubmit} className="space-y-4 text-left">
              <div>
                <label
                  htmlFor="emerald-rsvp-name"
                  className="font-ui block text-xs font-medium text-[#E4C476]"
                >
                  Full Name
                </label>
                <input
                  id="emerald-rsvp-name"
                  type="text"
                  value={rsvpName}
                  onChange={(e) => {
                    setRsvpName(e.target.value);
                    if (rsvpError) setRsvpError('');
                  }}
                  placeholder="Lorenzo Medici"
                  className="font-ui mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D6B05B]/55 bg-[#082016] px-3.5 text-sm text-[#FAF5EA] placeholder:text-[#7E9C8B] focus:border-[#F5DFA0] focus:outline-none"
                />
                {rsvpError && (
                  <p className="font-ui mt-1 text-xs text-[#F5B09B]" role="alert">
                    {rsvpError}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRsvpAttending('yes')}
                  aria-pressed={rsvpAttending === 'yes'}
                  className={`font-editorial min-h-[46px] cursor-pointer rounded-xl border px-3 py-2 text-sm font-semibold transition-all ${
                    rsvpAttending === 'yes'
                      ? 'border-[#F5DFA0] bg-gradient-to-b from-[#DFB85E] to-[#B08430] text-[#092318] shadow-sm'
                      : 'border-[#D6B05B]/45 bg-[#082016] text-[#DCE6DF] hover:border-[#D6B05B]'
                  }`}
                >
                  Joyfully Accepts
                </button>
                <button
                  type="button"
                  onClick={() => setRsvpAttending('no')}
                  aria-pressed={rsvpAttending === 'no'}
                  className={`font-editorial min-h-[46px] cursor-pointer rounded-xl border px-3 py-2 text-sm font-semibold transition-all ${
                    rsvpAttending === 'no'
                      ? 'border-[#F5DFA0] bg-[#2D4D3F] text-[#FAF5EA] shadow-sm'
                      : 'border-[#D6B05B]/45 bg-[#082016] text-[#DCE6DF] hover:border-[#D6B05B]'
                  }`}
                >
                  Regretfully Declines
                </button>
              </div>

              {rsvpAttending === 'yes' && (
                <>
                  <div className="flex items-center justify-between rounded-xl border border-[#D6B05B]/45 bg-[#082016] px-4 py-2.5">
                    <div>
                      <span className="font-ui block text-xs font-medium text-[#FAF5EA]">
                        Guests in Party
                      </span>
                      <span className="font-ui text-[11px] text-[#A9C2B3]">
                        Up to {maxGuests} {maxGuests === 1 ? 'guest' : 'guests'}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setRsvpGuests((prev) => Math.max(1, prev - 1))}
                        disabled={rsvpGuests <= 1}
                        aria-label="Decrease guest count"
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D6B05B]/75 bg-[#123D2B] text-[#F5DFA0] disabled:opacity-40"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="font-editorial min-w-[2ch] text-center text-lg font-semibold text-[#FFFDF7] tabular-nums">
                        {rsvpGuests}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setRsvpGuests((prev) => Math.min(maxGuests, prev + 1))
                        }
                        disabled={rsvpGuests >= maxGuests}
                        aria-label="Increase guest count"
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D6B05B]/75 bg-[#123D2B] text-[#F5DFA0] disabled:opacity-40"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Celebration Events Checkboxes */}
                  <div className="space-y-1.5">
                    <span className="font-ui block text-xs font-medium text-[#E4C476]">
                      Events Attending
                    </span>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {[
                        { id: 'welcome', label: content.welcomeEventTitle },
                        { id: 'wedding', label: 'Palazzo Ceremony & Gala' },
                      ].map((evt) => {
                        const checked = rsvpEvents.includes(evt.id);
                        return (
                          <button
                            key={evt.id}
                            type="button"
                            onClick={() => toggleEventSelection(evt.id)}
                            aria-pressed={checked}
                            className={`font-ui flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors ${
                              checked
                                ? 'border-[#F5DFA0]/80 bg-[#174E37] text-[#FFFDF7]'
                                : 'border-[#D6B05B]/35 bg-[#082016] text-[#B8CEC1]'
                            }`}
                          >
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                checked
                                  ? 'border-[#F5DFA0] bg-[#DFB85E] text-[#092318]'
                                  : 'border-[#D6B05B]/60'
                              }`}
                            >
                              {checked && <Check className="h-3 w-3" />}
                            </span>
                            <span className="truncate">{evt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="emerald-rsvp-song"
                      className="font-ui flex items-center gap-1.5 text-xs font-medium text-[#E4C476]"
                    >
                      <Music2 className="h-3.5 w-3.5 text-[#F5DFA0]" />
                      <span>Orchestra Song Request (Optional)</span>
                    </label>
                    <input
                      id="emerald-rsvp-song"
                      type="text"
                      value={rsvpSong}
                      onChange={(e) => setRsvpSong(e.target.value)}
                      placeholder="Clair de Lune — Claude Debussy"
                      className="font-ui mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D6B05B]/55 bg-[#082016] px-3.5 text-sm text-[#FAF5EA] placeholder:text-[#7E9C8B] focus:border-[#F5DFA0] focus:outline-none"
                    />
                  </div>
                </>
              )}

              <div>
                <label
                  htmlFor="emerald-rsvp-note"
                  className="font-ui block text-xs font-medium text-[#E4C476]"
                >
                  Note or Dietary Wishes (Optional)
                </label>
                <textarea
                  id="emerald-rsvp-note"
                  rows={2}
                  value={rsvpMessage}
                  onChange={(e) => setRsvpMessage(e.target.value)}
                  placeholder="Share a warm note or any dietary preferences..."
                  className="font-ui mt-1.5 w-full resize-none rounded-xl border border-[#D6B05B]/55 bg-[#082016] px-3.5 py-2.5 text-sm text-[#FAF5EA] placeholder:text-[#7E9C8B] focus:border-[#F5DFA0] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="font-editorial flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full border border-[#F5DFA0] bg-gradient-to-b from-[#E5C169] to-[#B08430] px-6 py-3 text-sm font-semibold tracking-[0.16em] text-[#092318] uppercase shadow-[0_10px_24px_rgba(3,14,9,0.45)] transition-all hover:brightness-105 active:scale-[0.98]"
              >
                Confirm Attendance
              </button>

              <button
                type="button"
                onClick={onOpenRsvp}
                className="font-ui mx-auto block min-h-[38px] cursor-pointer text-xs font-medium text-[#E4C476] underline decoration-[#D6B05B]/60 underline-offset-4 transition-colors hover:text-[#FFF8E2]"
              >
                Open Quick RSVP Sheet
              </button>
            </form>
          )}
        </ImperialSalonCard>

        {/* Quiet Emerald & Gold Finale Footer */}
        <footer className="flex flex-col items-center pt-2 pb-4 text-center">
          <p className="font-script text-3xl text-[#FAF5EA]">
            {partnerOneDisplay} &amp; {partnerTwoDisplay}
          </p>
          <p className="font-editorial mt-1 text-xs tracking-[0.18em] text-[#E4C476] uppercase">
            {content.weddingDate} · {content.venueLocation}
          </p>

          {onReplayOpening && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="font-ui mt-4 inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#D6B05B]/75 bg-[#0E3324] px-4 text-xs font-medium whitespace-nowrap text-[#FAF5EA] transition-colors hover:bg-[#174C36]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#F5DFA0]" />
              <span>Replay Iris Opening</span>
            </button>
          )}
        </footer>
      </div>

      {/* Full-Resolution Florentine Oil Painting Lightbox */}
      <AnimatePresence>
        {lightboxArt && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxArt.caption}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setLightboxArt(null)}
              className="absolute inset-0 bg-[#04120C]/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.28, ease: EASE_IRIS }}
              className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[24px] border border-[#D6B05B] bg-[#0D3022] p-2.5 shadow-[0_32px_80px_rgba(0,0,0,0.65)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-[#D6B05B]/70">
                <img
                  src={lightboxArt.src}
                  alt={lightboxArt.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
                <button
                  type="button"
                  onClick={() => setLightboxArt(null)}
                  aria-label="Close painting view"
                  className="absolute top-3 right-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F5DFA0]/75 bg-[#082016]/75 text-[#FAF5EA] backdrop-blur-md transition-colors hover:bg-[#082016]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="px-3 pt-3 pb-2 text-center">
                <h3 className="font-editorial text-lg font-semibold text-[#FFFDF7]">
                  {lightboxArt.caption}
                </h3>
                <p className="font-ui mt-0.5 text-[11px] tracking-[0.14em] text-[#E4C476] uppercase">
                  {lightboxArt.subtitle}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
