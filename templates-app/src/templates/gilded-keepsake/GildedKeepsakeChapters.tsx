import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import {
  CalendarPlus,
  Check,
  Copy,
  Expand,
  ExternalLink,
  KeyRound,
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
  GILDED_KEEPSAKE_ARTWORK_ASSETS,
  buildMapsUrl,
} from '../registry';
import {
  AntiqueSkeletonKeySvg,
  BrassCornerBracket,
  EstatePavilionIllustration,
  GildedFireflyLayer,
  GildedGardeniaSprig,
  HeirloomFolioDivider,
  OrnateKeyholePlateSvg,
  SunlitConservatoryIllustration,
} from './GildedKeepsakeArtwork';

interface GildedKeepsakeChaptersProps {
  templateId: string;
  content: InvitationContent;
  onOpenRsvp: () => void;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onReplayOpening?: () => void;
}

const EASE_FOLIO: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
    ? new Date('2027-09-18T16:30:00Z')
    : start;
  const end = new Date(validStart.getTime() + 6 * 60 * 60 * 1000);

  const toIcsUtc = (d: Date) =>
    d
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}Z$/, 'Z');

  const p1 = formatScriptCase(content.partnerOne) || 'Clara';
  const p2 = formatScriptCase(content.partnerTwo) || 'Julian';

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Gilded Keepsake//Wedding Invitation//EN',
    'BEGIN:VEVENT',
    `UID:gilded-keepsake-${Date.now()}@wedding`,
    `DTSTAMP:${toIcsUtc(new Date())}`,
    `DTSTART:${toIcsUtc(validStart)}`,
    `DTEND:${toIcsUtc(end)}`,
    `SUMMARY:${p1} & ${p2} — Wedding Celebration`,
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

const HEIRLOOM_SWATCHES = [
  {
    id: 'alabaster',
    name: 'Alabaster Silk',
    hex: '#F6EFE2',
    border: '#D7C4A2',
    note: 'Soft parchment ivory accents, pearl jewelry, and fine linen details.',
  },
  {
    id: 'champagne',
    name: 'Champagne Gold',
    hex: '#E4CCA0',
    border: '#C4A05A',
    note: 'Sunlit satin gowns, gilded accessories, and champagne-toned silks.',
  },
  {
    id: 'brass',
    name: 'Burnished Brass',
    hex: '#B8934A',
    border: '#936E2C',
    note: 'Heirloom metallic bronze, warm ochre evening wear, and gold clutches.',
  },
  {
    id: 'sage',
    name: 'Gardenia Sage',
    hex: '#7C8A6E',
    border: '#5A674D',
    note: 'Muted botanical olive velvet, chiffon wraps, and garden-inspired ties.',
  },
  {
    id: 'espresso',
    name: 'Espresso Velvet',
    hex: '#46382C',
    border: '#2F251C',
    note: 'Classic evening tuxedos, deep walnut tailoring, and formal black tie.',
  },
] as const;

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V'] as const;

const UNLOCK_SPARK_BURST = [
  { id: 'sb-1', x: -92, y: -58, size: 6, delay: 0 },
  { id: 'sb-2', x: 96, y: -62, size: 5.5, delay: 0.02 },
  { id: 'sb-3', x: -110, y: 8, size: 5, delay: 0.04 },
  { id: 'sb-4', x: 112, y: 12, size: 6, delay: 0.03 },
  { id: 'sb-5', x: -84, y: 68, size: 5, delay: 0.05 },
  { id: 'sb-6', x: 86, y: 64, size: 5.5, delay: 0.01 },
  { id: 'sb-7', x: 0, y: -88, size: 6.5, delay: 0.02 },
  { id: 'sb-8', x: 0, y: 86, size: 5.5, delay: 0.04 },
  { id: 'sb-9', x: -54, y: -76, size: 4, delay: 0.06 },
  { id: 'sb-10', x: 56, y: -78, size: 4.5, delay: 0.05 },
  { id: 'sb-11', x: -60, y: 76, size: 4.5, delay: 0.03 },
  { id: 'sb-12', x: 58, y: 78, size: 4, delay: 0.06 },
  { id: 'sb-13', x: -34, y: -24, size: 5, delay: 0.01 },
  { id: 'sb-14', x: 38, y: 26, size: 5, delay: 0.02 },
] as const;

/**
 * Interactive 3D tilt container for collector plates, hotels, and timeline leaves.
 */
const Interactive3DFolioTilt: React.FC<{
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}> = ({ children, className = '', intensity = 7 }) => {
  const prefersReducedMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 200, damping: 22, mass: 0.55 });
  const rotateY = useSpring(rawY, { stiffness: 200, damping: 22, mass: 0.55 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawY.set(px * intensity * 2);
    rawX.set(-py * intensity * 2);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div className="origami-3d-stage" onPointerMove={handleMove} onPointerLeave={handleLeave}>
      <motion.div
        className={`origami-preserve-3d ${className}`}
        style={prefersReducedMotion ? undefined : { rotateX, rotateY }}
        whileHover={prefersReducedMotion ? undefined : { y: -3 }}
        transition={{ duration: 0.22, ease: EASE_FOLIO }}
      >
        {children}
      </motion.div>
    </div>
  );
};

/**
 * Living 3D Gilded Cinema Artwork Plate:
 * Wraps realistic-anime illustrations in a tactile 3D tiltable gilded frame with
 * slow Ken Burns cinema motion, warm sweeping sunbeam sheen, floating golden
 * firefly sparks, graceful SVG fallback, and tap-to-inspect gallery zoom.
 */
const CinematicFolioFrame: React.FC<{
  src: string;
  alt: string;
  caption: string;
  subtitle: string;
  variant?: 'arch' | 'heirloom';
  fallback?: React.ReactNode;
  onInspect: (art: LightboxArtwork) => void;
}> = ({
  src,
  alt,
  caption,
  subtitle,
  variant = 'heirloom',
  fallback,
  onInspect,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 35, active: false });

  const shapeClass =
    variant === 'arch'
      ? 'rounded-t-[160px] rounded-b-[20px]'
      : 'rounded-[20px]';

  const innerShapeClass =
    variant === 'arch'
      ? 'rounded-t-[152px] rounded-b-[14px]'
      : 'rounded-[14px]';

  const handleGlareMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setGlarePos({ x, y, active: true });
  };

  return (
    <Interactive3DFolioTilt intensity={7.5} className="my-4">
      <motion.button
        type="button"
        onClick={() => {
          if (!failed) {
            onInspect({ src, alt, caption, subtitle });
          }
        }}
        onPointerMove={handleGlareMove}
        onPointerLeave={() => setGlarePos((prev) => ({ ...prev, active: false }))}
        aria-label={`Inspect illustration: ${caption}`}
        initial={
          prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 0, y: 18, rotateX: 8, scale: 0.96 }
        }
        whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.22 }}
        transition={{
          duration: prefersReducedMotion ? 0.01 : 0.68,
          ease: EASE_FOLIO,
        }}
        className={`origami-preserve-3d group relative block w-full cursor-pointer overflow-hidden border border-[#C9A660]/90 bg-gradient-to-b from-[#FFFDFA] to-[#EFE1C4] p-[7px] text-left shadow-[0_3px_0_0_#dcc69c,0_20px_42px_rgba(62,50,40,0.18),inset_0_1px_0_rgba(255,255,255,0.94)] transition-shadow duration-300 hover:border-[#B8934A] hover:shadow-[0_4px_0_0_#cfa961,0_26px_52px_rgba(98,74,34,0.24)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8934A] ${shapeClass}`}
      >
        <div
          className={`relative aspect-[4/3] w-full overflow-hidden border border-[#DFC690]/85 bg-[#EDE3D2] ${innerShapeClass}`}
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

              {/* Live interactive 3D pointer champagne-gold specular glare */}
              {!prefersReducedMotion && (
                <div
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  aria-hidden="true"
                  style={{
                    opacity: glarePos.active ? 0.72 : 0,
                    background: `radial-gradient(circle 160px at ${glarePos.x}% ${glarePos.y}%, rgba(255,248,224,0.38) 0%, rgba(232,204,144,0.12) 48%, rgba(255,248,224,0) 78%)`,
                  }}
                />
              )}

              {/* Warm gilded sunlight sheen gliding across the painting */}
              {!prefersReducedMotion && (
                <div
                  className="animate-sunbeam-glide pointer-events-none absolute inset-y-0 w-1/3"
                  aria-hidden="true"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(255,248,225,0) 0%, rgba(255,246,214,0.34) 50%, rgba(255,248,225,0) 100%)',
                  }}
                />
              )}

              {/* Subtle warm vignette & bottom cinema caption gradient */}
              <div
                className="pointer-events-none absolute inset-0"
                aria-hidden="true"
                style={{
                  background:
                    'linear-gradient(to top, rgba(42,32,23,0.74) 0%, rgba(42,32,23,0.16) 35%, rgba(255,248,232,0.06) 100%)',
                }}
              />

              {/* Floating golden firefly sparks over the scene */}
              <GildedFireflyLayer />

              {/* Elevated 3D expand affordance */}
              <span
                className="pointer-events-none absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#F2DFAA]/70 bg-[#3B2E22]/50 text-[#FBF7EF] opacity-85 backdrop-blur-md transition-all duration-200 group-hover:scale-105 group-hover:bg-[#3B2E22]/75 group-hover:opacity-100"
                style={{ transform: 'translateZ(24px)' }}
                aria-hidden="true"
              >
                <Expand className="h-3.5 w-3.5" />
              </span>

              {/* Elevated 3D editorial caption integrated at lower scrim */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 px-3.5 pt-6 pb-3"
                style={{ transform: 'translateZ(22px)' }}
              >
                <div className="min-w-0">
                  <p className="font-editorial truncate text-sm font-semibold text-[#FFFDF8] drop-shadow-[0_1px_4px_rgba(0,0,0,0.55)]">
                    {caption}
                  </p>
                  <p className="font-ui truncate text-[10px] tracking-[0.12em] text-[#F2DFAA] uppercase drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)]">
                    {subtitle}
                  </p>
                </div>
              </div>
            </>
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#FDF9F0] p-3">
              {fallback ?? <SunlitConservatoryIllustration className="h-full w-full" />}
            </div>
          )}
        </div>

        {/* Embossed brass corner brackets on heirloom frames */}
        {variant === 'heirloom' && (
          <>
            <BrassCornerBracket
              corner="top-left"
              className="pointer-events-none absolute top-1 left-1 h-5 w-5 opacity-90"
            />
            <BrassCornerBracket
              corner="top-right"
              className="pointer-events-none absolute top-1 right-1 h-5 w-5 opacity-90"
            />
            <BrassCornerBracket
              corner="bottom-left"
              className="pointer-events-none absolute bottom-1 left-1 h-5 w-5 opacity-90"
            />
            <BrassCornerBracket
              corner="bottom-right"
              className="pointer-events-none absolute right-1 bottom-1 h-5 w-5 opacity-90"
            />
          </>
        )}
      </motion.button>
    </Interactive3DFolioTilt>
  );
};

/**
 * Gilded Folio Sheet: 3D deckled-edge hardcover parchment leaf with layered book-stack
 * depth, sweeping antique gold light glint, embossed brass corner brackets, and 3D
 * book-page unfold scroll reveal.
 */
const FolioLeafCard: React.FC<{
  id?: string;
  children: React.ReactNode;
  className?: string;
  showFlorals?: boolean;
}> = ({ id, children, className = '', showFlorals = false }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div id={id} className="origami-3d-stage scroll-mt-14">
      <motion.section
        initial={
          prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 0, y: 28, rotateX: 11, rotateY: -2, scale: 0.96 }
        }
        whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{
          duration: prefersReducedMotion ? 0.01 : 0.72,
          ease: EASE_FOLIO,
        }}
        style={{ transformOrigin: 'center top' }}
        className={`paper-grain folio-3d-book-edge relative overflow-hidden rounded-[22px] border border-[#C9A660]/78 bg-gradient-to-b from-[#FCF9F2] via-[#FAF4E8] to-[#F4EBD9] px-6 py-9 ${className}`}
      >
        {/* Subtle sweeping champagne-gold foil gleam across each chapter sheet */}
        {!prefersReducedMotion && (
          <div
            className="animate-gold-sweep pointer-events-none absolute inset-y-0 w-1/4 opacity-50"
            aria-hidden="true"
            style={{
              background:
                'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(232,208,154,0.22) 50%, rgba(255,255,255,0) 100%)',
            }}
          />
        )}

        {/* Subtle inset gilded folio hairline */}
        <div
          className="pointer-events-none absolute inset-[9px] rounded-[15px] border border-[#D4B678]/55"
          aria-hidden="true"
        />

        {/* Embossed antique brass corner brackets */}
        <BrassCornerBracket
          corner="top-left"
          className="pointer-events-none absolute top-2 left-2 h-7 w-7 opacity-90"
        />
        <BrassCornerBracket
          corner="top-right"
          className="pointer-events-none absolute top-2 right-2 h-7 w-7 opacity-90"
        />
        <BrassCornerBracket
          corner="bottom-left"
          className="pointer-events-none absolute bottom-2 left-2 h-7 w-7 opacity-90"
        />
        <BrassCornerBracket
          corner="bottom-right"
          className="pointer-events-none absolute right-2 bottom-2 h-7 w-7 opacity-90"
        />

        {showFlorals && (
          <>
            <GildedGardeniaSprig
              position="top-left"
              className="pointer-events-none absolute -top-2 -left-2 h-20 w-20 opacity-85"
            />
            <GildedGardeniaSprig
              position="bottom-right"
              className="pointer-events-none absolute -right-2 -bottom-2 h-20 w-20 opacity-85"
            />
          </>
        )}

        <div className="relative z-10">{children}</div>
      </motion.section>
    </div>
  );
};

export const GildedKeepsakeChapters: React.FC<GildedKeepsakeChaptersProps> = ({
  templateId,
  content,
  onOpenRsvp,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const prefersReducedMotion = useReducedMotion();

  // Live countdown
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

  // Lightbox inspect state for all realistic-anime artwork frames
  const [lightboxArt, setLightboxArt] = useState<LightboxArtwork | null>(null);
  useEffect(() => {
    if (!lightboxArt) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxArt(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxArt]);

  // Interactive chapter highlights
  const [activeStoryId, setActiveStoryId] = useState<string>(
    content.loveStory[0]?.id ?? '',
  );
  const [activeTimelineId, setActiveTimelineId] = useState<string>(
    content.timeline[0]?.id ?? '',
  );
  const [activeSwatchId, setActiveSwatchId] = useState<string>('champagne');

  // Interactive 3D Photorealistic Double-Door Keepsake Gift Unlock
  const [keyTurning, setKeyTurning] = useState(false);
  const [sparkleBurstActive, setSparkleBurstActive] = useState(false);
  const [keepsakeUnlocked, setKeepsakeUnlocked] = useState(false);
  const [doorsTextureFailed, setDoorsTextureFailed] = useState(false);
  const [interiorTextureFailed, setInteriorTextureFailed] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Inline RSVP form state
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpAttending, setRsvpAttending] = useState<'yes' | 'no'>('yes');
  const [rsvpGuests, setRsvpGuests] = useState(1);
  const [rsvpEvents, setRsvpEvents] = useState<string[]>(['wedding', 'welcome']);
  const [rsvpSong, setRsvpSong] = useState('');
  const [rsvpMessage, setRsvpMessage] = useState('');
  const [rsvpError, setRsvpError] = useState('');
  const [rsvpSubmitted, setRsvpSubmitted] = useState<RsvpSubmission | null>(null);

  const maxGuests = Math.max(1, Math.min(12, content.maxGuestsPerRsvp || 4));
  const partnerOneDisplay = formatScriptCase(content.partnerOne) || 'Clara';
  const partnerTwoDisplay = formatScriptCase(content.partnerTwo) || 'Julian';
  const mapsHref = useMemo(
    () => buildMapsUrl(content.venueName, content.venueLocation, content.mapsUrl),
    [content.venueName, content.venueLocation, content.mapsUrl],
  );

  const activeSwatch =
    HEIRLOOM_SWATCHES.find((s) => s.id === activeSwatchId) ?? HEIRLOOM_SWATCHES[1];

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

  const unlockTimerRef = useRef<number | null>(null);
  const sparkTimerRef = useRef<number | null>(null);

  const clearKeepsakeTimers = useCallback(() => {
    if (unlockTimerRef.current !== null) {
      window.clearTimeout(unlockTimerRef.current);
      unlockTimerRef.current = null;
    }
    if (sparkTimerRef.current !== null) {
      window.clearTimeout(sparkTimerRef.current);
      sparkTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearKeepsakeTimers();
    };
  }, [clearKeepsakeTimers]);

  const handleUnlockKeepsake = useCallback(() => {
    if (keepsakeUnlocked || keyTurning) return;
    clearKeepsakeTimers();
    if (prefersReducedMotion) {
      setKeepsakeUnlocked(true);
      return;
    }
    setKeyTurning(true);
    unlockTimerRef.current = window.setTimeout(() => {
      unlockTimerRef.current = null;
      setSparkleBurstActive(true);
      setKeepsakeUnlocked(true);
      setKeyTurning(false);
      sparkTimerRef.current = window.setTimeout(() => {
        sparkTimerRef.current = null;
        setSparkleBurstActive(false);
      }, 950);
    }, 440);
  }, [clearKeepsakeTimers, keepsakeUnlocked, keyTurning, prefersReducedMotion]);

  const handleLockKeepsake = useCallback(() => {
    clearKeepsakeTimers();
    setKeepsakeUnlocked(false);
    setKeyTurning(false);
    setSparkleBurstActive(false);
  }, [clearKeepsakeTimers]);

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

  return (
    <div className="relative z-10 w-full overflow-x-clip bg-gradient-to-b from-[#EAE0D2] via-[#EFE7DA] to-[#E6DAC9] px-4 pt-6 pb-20">
      {/* Ambient sunlit golden bokeh drifting behind the 3D folio pages */}
      {!prefersReducedMotion && (
        <div className="pointer-events-none fixed inset-0 z-0 opacity-55" aria-hidden="true">
          <GildedFireflyLayer />
        </div>
      )}

      <div className="relative z-10 mx-auto flex w-full max-w-[440px] flex-col gap-7">
        {/* ============================================================
            CHAPTER 1: LIVE COUNTDOWN — 3D FLIP-TICK BRASS MEDALLION TILES
           ============================================================ */}
        <FolioLeafCard id="chapter-countdown" className="text-center">
          <p className="font-ui text-[10px] font-medium tracking-[0.22em] text-[#9E7834] uppercase">
            Counting Every Golden Hour
          </p>
          <h2 className="font-script mt-1 text-[2.35rem] leading-tight text-[#4A392B]">
            Until We Unlock Forever
          </h2>

          <HeirloomFolioDivider className="mx-auto my-3 h-4 w-44" />

          {countdown.isPast ? (
            <p className="font-editorial py-3 text-lg italic text-[#5C493A]">
              Today our forever begins.
            </p>
          ) : (
            <div className="origami-3d-stage mt-4 grid grid-cols-4 gap-2.5">
              {(
                [
                  { label: 'Days', value: countdown.days },
                  { label: 'Hours', value: countdown.hours },
                  { label: 'Minutes', value: countdown.minutes },
                  { label: 'Seconds', value: countdown.seconds },
                ] as const
              ).map((unit, idx) => (
                <motion.div
                  key={unit.label}
                  initial={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 0, rotateX: 35, y: 10 }
                  }
                  whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    delay: prefersReducedMotion ? 0 : idx * 0.07,
                    duration: 0.45,
                    ease: EASE_FOLIO,
                  }}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { y: -4, rotateX: 6, scale: 1.04 }
                  }
                  className="origami-preserve-3d relative flex flex-col items-center justify-center rounded-xl border border-[#C9A660]/85 bg-gradient-to-b from-[#FFFDFA] via-[#FAF3E4] to-[#EFE1C6] px-1.5 py-3 shadow-[0_2px_0_0_#d8be8c,0_10px_20px_rgba(62,50,40,0.11),inset_0_1px_0_rgba(255,255,255,0.95)]"
                >
                  <span
                    className="pointer-events-none absolute top-1 left-1 h-1.5 w-1.5 border-t border-l border-[#B8934A]/75"
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute right-1 bottom-1 h-1.5 w-1.5 border-r border-b border-[#B8934A]/75"
                    aria-hidden="true"
                  />
                  <div className="relative h-[1.8rem] overflow-hidden">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={`${unit.label}-${unit.value}`}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: -12, rotateX: -65 }
                        }
                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 12, rotateX: 65 }
                        }
                        transition={{ duration: 0.28, ease: EASE_FOLIO }}
                        className="font-editorial block text-[1.7rem] leading-none font-semibold text-[#4A392B] tabular-nums"
                      >
                        {String(unit.value).padStart(2, '0')}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <span className="font-ui mt-1.5 text-[9.5px] font-medium tracking-[0.14em] text-[#9E7834] uppercase">
                    {unit.label}
                  </span>
                </motion.div>
              ))}
            </div>
          )}

          <p className="font-editorial mt-4 text-sm italic text-[#6E5948]">
            {content.weddingDate} · {content.weddingTime}
          </p>
        </FolioLeafCard>

        {/* ============================================================
            CHAPTER 2: THE ANNOUNCEMENT — REALISTIC-ANIME ARCHED COUPLE PORTRAIT
           ============================================================ */}
        <FolioLeafCard id="chapter-announcement" showFlorals className="text-center">
          {/* 3D Floating Filigree Key Crest */}
          <div className="origami-3d-stage mx-auto mb-1 flex flex-col items-center justify-center">
            <div className="animate-key-3d relative flex h-14 w-36 items-center justify-center">
              <AntiqueSkeletonKeySvg className="relative z-10 h-11 w-28 drop-shadow-[0_8px_12px_rgba(98,74,34,0.22)]" />
            </div>
          </div>

          <p className="font-ui text-[10px] font-medium tracking-[0.22em] text-[#9E7834] uppercase">
            Together With Their Families
          </p>
          <p className="font-editorial mt-1.5 text-sm font-medium text-[#5C493A]">
            {content.familiesLineOne}
            <span className="mx-2 italic text-[#B8934A]">&amp;</span>
            {content.familiesLineTwo}
          </p>

          {/* Animated Vaulted Baroque Arch Realistic-Anime Couple Portrait */}
          <CinematicFolioFrame
            src={GILDED_KEEPSAKE_ARTWORK_ASSETS.coupleGarden}
            alt="Cinematic anime-style sunlit portrait of the bride and groom holding hands beneath a gilded stone gardenia arch"
            caption={`${partnerOneDisplay} & ${partnerTwoDisplay}`}
            subtitle={`${content.venueName} · Golden Hour Vows`}
            variant="arch"
            onInspect={setLightboxArt}
          />

          <p className="font-editorial mx-auto max-w-[30ch] text-[15px] leading-relaxed whitespace-pre-line italic text-[#6B5645]">
            {content.introStanzaOne}
          </p>
          <p className="font-editorial mx-auto mt-1.5 max-w-[30ch] text-[15px] leading-relaxed whitespace-pre-line italic text-[#6B5645]">
            {content.introStanzaTwo}
          </p>

          <h2 className="font-script mt-3.5 text-[2.55rem] leading-[1.05] text-[#4A392B]">
            {partnerOneDisplay}{' '}
            <span className="font-editorial text-xl italic text-[#B8934A]">&amp;</span>{' '}
            {partnerTwoDisplay}
          </h2>

          <div className="mt-4 rounded-2xl border border-[#D9C08F]/70 bg-[#FDF9F0]/90 px-4 py-4">
            <p className="font-editorial text-lg font-semibold text-[#4A392B]">
              {content.venueName}
            </p>
            <p className="font-ui mt-0.5 text-[11px] font-medium tracking-[0.16em] text-[#9E7834] uppercase">
              {content.venueLocation}
            </p>
            <p className="font-editorial mt-2 text-sm italic text-[#6E5948]">
              {content.weddingDate} · {content.weddingTime}
            </p>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#B8934A] bg-[#4A392B] px-4 py-2 text-xs font-medium whitespace-nowrap text-[#FBF7EF] shadow-[0_8px_18px_rgba(62,50,40,0.2)] transition-all hover:bg-[#3A2C21] active:scale-[0.98]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#E4CCA0]" />
              <span>Estate Directions</span>
            </a>

            <button
              type="button"
              onClick={() => buildIcsDownload(content)}
              className="font-ui inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#C9A660] bg-[#FDF9F0] px-4 py-2 text-xs font-medium whitespace-nowrap text-[#4A392B] transition-all hover:bg-[#F3E8D4] active:scale-[0.98]"
            >
              <CalendarPlus className="h-3.5 w-3.5 text-[#9E7834]" />
              <span>Save the Date</span>
            </button>
          </div>
        </FolioLeafCard>

        {/* ============================================================
            CHAPTER 3: OUR LOVE STORY — REALISTIC-ANIME MEMORY PLATE & 3D FOLIO
           ============================================================ */}
        <FolioLeafCard id="chapter-story" className="text-center">
          <p className="font-ui text-[10px] font-medium tracking-[0.22em] text-[#9E7834] uppercase">
            Three Chapters · One Key
          </p>
          <h2 className="font-script mt-1 text-[2.35rem] leading-tight text-[#4A392B]">
            Our Story
          </h2>

          {/* Sunlit Paris Bookshop & Antique Key Realistic-Anime Vignette */}
          <CinematicFolioFrame
            src={GILDED_KEEPSAKE_ARTWORK_ASSETS.parisBookshop}
            alt="Cinematic anime-style sunlit Parisian antique bookshop table with ivory poetry book, golden key, and porcelain espresso cups"
            caption="Where Our Chapters Began"
            subtitle="Rue Jacob · Morning Sunbeams"
            variant="heirloom"
            onInspect={setLightboxArt}
          />

          {/* Interactive Roman-numeral chapter focus tabs */}
          <div className="mt-2 flex items-center justify-center gap-2">
            {content.loveStory.map((milestone, index) => {
              const isSelected = activeStoryId === milestone.id;
              return (
                <button
                  key={`tab-${milestone.id}`}
                  type="button"
                  onClick={() => setActiveStoryId(milestone.id)}
                  aria-pressed={isSelected}
                  className={`font-editorial inline-flex min-h-[36px] min-w-[54px] items-center justify-center rounded-full border px-3 text-xs font-semibold tracking-[0.14em] transition-all duration-200 ${
                    isSelected
                      ? 'border-[#B8934A] bg-[#4A392B] text-[#FBF7EF] shadow-sm'
                      : 'border-[#D9C08F]/80 bg-[#FDF9F0] text-[#7D6652] hover:border-[#B8934A]'
                  }`}
                >
                  {ROMAN_NUMERALS[index] ?? milestone.chapter}
                </button>
              );
            })}
          </div>

          <div className="mt-4 space-y-3.5 text-left">
            {content.loveStory.map((milestone, index) => {
              const isFocused = activeStoryId === milestone.id;
              return (
                <Interactive3DFolioTilt key={milestone.id} intensity={6}>
                  <button
                    type="button"
                    onClick={() => setActiveStoryId(milestone.id)}
                    className={`relative block w-full overflow-hidden rounded-2xl border px-4 py-4 text-left transition-all duration-300 ${
                      isFocused
                        ? 'border-[#B8934A] bg-gradient-to-br from-[#FFFDFA] via-[#FAF3E4] to-[#F3E6CC] shadow-[0_12px_26px_rgba(98,74,34,0.13)]'
                        : 'border-[#DFCBA4]/75 bg-[#FDF9F1]/85 shadow-[0_4px_12px_rgba(62,50,40,0.05)] hover:border-[#C9A660]'
                    }`}
                  >
                    {isFocused && !prefersReducedMotion && (
                      <div
                        className="animate-gold-sweep pointer-events-none absolute inset-y-0 w-1/3"
                        aria-hidden="true"
                        style={{
                          background:
                            'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(228,204,160,0.34) 50%, rgba(255,255,255,0) 100%)',
                        }}
                      />
                    )}

                    <div className="relative z-10 flex items-baseline justify-between gap-2">
                      <span className="font-editorial text-xs font-semibold tracking-[0.18em] text-[#9E7834] uppercase">
                        Chapter {ROMAN_NUMERALS[index] ?? milestone.chapter} · {milestone.year}
                      </span>
                      <span className="font-ui text-[11px] text-[#7C8A6E]">
                        {milestone.location}
                      </span>
                    </div>

                    <h3 className="font-editorial relative z-10 mt-1 text-lg font-semibold text-[#4A392B]">
                      {milestone.title}
                    </h3>
                    <p className="font-editorial relative z-10 mt-1.5 text-[14.5px] leading-relaxed italic text-[#665344]">
                      {milestone.story}
                    </p>
                  </button>
                </Interactive3DFolioTilt>
              );
            })}
          </div>
        </FolioLeafCard>

        {/* ============================================================
            CHAPTER 4: WELCOME SOIRÉE — TWILIGHT GLASSHOUSE CONSERVATORY ARTWORK
           ============================================================ */}
        <FolioLeafCard id="chapter-welcome" className="text-center">
          <p className="font-ui text-[10px] font-medium tracking-[0.22em] text-[#9E7834] uppercase">
            The Evening Before
          </p>
          <h2 className="font-script mt-1 text-[2.2rem] leading-tight text-[#4A392B]">
            {content.welcomeEventTitle}
          </h2>

          <CinematicFolioFrame
            src={GILDED_KEEPSAKE_ARTWORK_ASSETS.conservatorySoiree}
            alt="Cinematic anime-style French glasshouse orangery glowing with chandeliers, white gardenias, and champagne coupes at twilight"
            caption={content.welcomeEventVenue}
            subtitle="Twilight Champagne & Harp"
            variant="arch"
            fallback={<SunlitConservatoryIllustration className="h-full w-full" />}
            onInspect={setLightboxArt}
          />

          <p className="font-editorial text-base font-semibold text-[#4A392B]">
            {content.welcomeEventVenue}
          </p>
          <p className="font-ui mt-1 text-xs font-medium tracking-[0.1em] text-[#9E7834]">
            {content.welcomeEventDate}
          </p>
          <p className="font-editorial mx-auto mt-2.5 max-w-[30ch] text-sm leading-relaxed italic text-[#6B5645]">
            {content.welcomeEventNote}
          </p>
        </FolioLeafCard>

        {/* ============================================================
            CHAPTER 5: WEDDING DAY TIMELINE — INTERACTIVE KEYHOLE NODES
           ============================================================ */}
        <FolioLeafCard id="chapter-timeline" className="text-center">
          <p className="font-ui text-[10px] font-medium tracking-[0.22em] text-[#9E7834] uppercase">
            Order of the Celebration
          </p>
          <h2 className="font-script mt-1 text-[2.3rem] leading-tight text-[#4A392B]">
            Wedding Day Schedule
          </h2>
          <HeirloomFolioDivider className="mx-auto my-3 h-4 w-44" />

          <ol className="relative mt-5 space-y-3 text-left">
            <div
              className="pointer-events-none absolute top-4 bottom-4 left-[19px] w-[1.5px] bg-gradient-to-b from-[#B8934A]/20 via-[#B8934A]/75 to-[#B8934A]/20"
              aria-hidden="true"
            />

            {content.timeline.map((item, idx) => {
              const isSelected = activeTimelineId === item.id;
              return (
                <motion.li
                  key={item.id}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    delay: prefersReducedMotion ? 0 : idx * 0.06,
                    duration: 0.42,
                    ease: EASE_FOLIO,
                  }}
                  className="relative pl-12"
                >
                  <button
                    type="button"
                    onClick={() => setActiveTimelineId(item.id)}
                    aria-label={`Highlight ${item.title} at ${item.time}`}
                    className={`absolute top-3.5 left-0 flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 ${
                      isSelected
                        ? 'scale-105 border-[#9E7834] bg-[#4A392B] text-[#F2DFAA] shadow-[0_6px_16px_rgba(62,50,40,0.24)]'
                        : 'border-[#C9A660] bg-[#FBF7EF] text-[#9E7834] hover:bg-[#F3E8D4]'
                    }`}
                  >
                    <KeyRound className="h-4 w-4" />
                  </button>

                  <Interactive3DFolioTilt intensity={5}>
                    <div
                      onClick={() => setActiveTimelineId(item.id)}
                      className={`cursor-pointer rounded-2xl border px-4 py-3 transition-all duration-200 ${
                        isSelected
                          ? 'border-[#B8934A] bg-[#FFFDFA] shadow-[0_10px_22px_rgba(98,74,34,0.12)]'
                          : 'border-[#E0CCA7]/70 bg-[#FAF4E8]/80 hover:border-[#C9A660]'
                      }`}
                    >
                      <p className="font-ui text-[11px] font-semibold tracking-[0.14em] text-[#9E7834] tabular-nums uppercase">
                        {item.time}
                      </p>
                      <h3 className="font-editorial mt-0.5 text-base font-semibold text-[#4A392B]">
                        {item.title}
                      </h3>
                      <p className="font-editorial mt-0.5 text-[13.5px] italic text-[#6E5948]">
                        {item.subtitle}
                      </p>
                    </div>
                  </Interactive3DFolioTilt>
                </motion.li>
              );
            })}
          </ol>
        </FolioLeafCard>

        {/* ============================================================
            CHAPTER 6: DRESS CODE — ANIME SALON ARTWORK + 3D SWATCH FAN
           ============================================================ */}
        <FolioLeafCard id="chapter-dresscode" className="text-center">
          <p className="font-ui text-[10px] font-medium tracking-[0.22em] text-[#9E7834] uppercase">
            Evening Attire
          </p>
          <h2 className="font-script mt-1 text-[2.3rem] leading-tight text-[#4A392B]">
            {content.dressCodeTitle}
          </h2>

          {/* Sunlit Dressing Salon Realistic-Anime Illustration */}
          <CinematicFolioFrame
            src={GILDED_KEEPSAKE_ARTWORK_ASSETS.heirloomAttire}
            alt="Cinematic anime-style sunlit chateau dressing salon displaying a champagne gown, sage velvet shawl, and espresso tuxedo"
            caption="Château Evening Palette"
            subtitle="Champagne Silk · Gardenia Sage · Classic Black Tie"
            variant="heirloom"
            onInspect={setLightboxArt}
          />

          <p className="font-editorial mx-auto mt-1 max-w-[30ch] text-sm leading-relaxed italic text-[#6B5645]">
            {content.dressCodeSubtitle}
          </p>

          {/* Interactive 3D Fan-Out Silk & Velvet Swatches */}
          <div className="origami-3d-stage mt-5 flex items-end justify-center gap-1.5 px-2 pt-3 pb-2">
            {HEIRLOOM_SWATCHES.map((swatch, index) => {
              const isSelected = activeSwatchId === swatch.id;
              const baseAngle = (index - 2) * 7;
              return (
                <motion.button
                  key={swatch.id}
                  type="button"
                  onClick={() => setActiveSwatchId(swatch.id)}
                  onMouseEnter={() => setActiveSwatchId(swatch.id)}
                  aria-label={`Select ${swatch.name} attire palette swatch`}
                  aria-pressed={isSelected}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          rotateZ: isSelected ? 0 : baseAngle,
                          y: isSelected ? -10 : Math.abs(index - 2) * 3,
                          scale: isSelected ? 1.08 : 0.96,
                        }
                  }
                  transition={{ duration: 0.26, ease: EASE_FOLIO }}
                  style={{
                    backgroundColor: swatch.hex,
                    borderColor: swatch.border,
                    transformOrigin: 'bottom center',
                  }}
                  className={`relative flex h-24 w-14 flex-col items-center justify-end rounded-t-full rounded-b-xl border p-1.5 shadow-[0_8px_18px_rgba(62,50,40,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8934A] ${
                    isSelected ? 'z-20 ring-2 ring-[#B8934A]/70' : 'z-10'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      swatch.id === 'espresso' || swatch.id === 'sage'
                        ? 'bg-[#FBF7EF]/85'
                        : 'bg-[#4A392B]/55'
                    }`}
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
              className="mt-3 rounded-xl border border-[#DFC99E]/75 bg-[#FDF9F0] px-4 py-3"
            >
              <p className="font-editorial text-sm font-semibold tracking-[0.06em] text-[#4A392B]">
                {activeSwatch.name}
              </p>
              <p className="font-editorial mt-0.5 text-xs italic text-[#6E5948]">
                {activeSwatch.note}
              </p>
            </motion.div>
          </AnimatePresence>
        </FolioLeafCard>

        {/* ============================================================
            CHAPTER 7: WHERE TO STAY — SUNLIT VERSAILLES ESTATE ARTWORK
           ============================================================ */}
        <FolioLeafCard id="chapter-stay" className="text-center">
          <p className="font-ui text-[10px] font-medium tracking-[0.22em] text-[#9E7834] uppercase">
            Estate Accommodations
          </p>
          <h2 className="font-script mt-1 text-[2.3rem] leading-tight text-[#4A392B]">
            Where to Stay
          </h2>

          <CinematicFolioFrame
            src={GILDED_KEEPSAKE_ARTWORK_ASSETS.versaillesEstate}
            alt="Cinematic anime-style historic limestone French chateau pavilion surrounded by reflecting pools and white gardenias"
            caption={content.venueLocation}
            subtitle="Historic Residences & Parkland"
            variant="heirloom"
            fallback={<EstatePavilionIllustration className="h-full w-full" />}
            onInspect={setLightboxArt}
          />

          <p className="font-editorial mx-auto max-w-[30ch] text-sm leading-relaxed italic text-[#6B5645]">
            {content.stayIntro}
          </p>

          <div className="mt-5 space-y-3 text-left">
            {content.hotels.map((hotel) => (
              <Interactive3DFolioTilt key={hotel.id} intensity={6}>
                <div className="rounded-2xl border border-[#DFCBA4]/80 bg-[#FDF9F1]/95 px-4 py-3.5 shadow-[0_6px_16px_rgba(62,50,40,0.06)] transition-shadow hover:border-[#B8934A] hover:shadow-[0_12px_24px_rgba(98,74,34,0.12)]">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-editorial text-base font-semibold text-[#4A392B]">
                        {hotel.name}
                      </h3>
                      <p className="font-ui mt-0.5 text-[11px] font-medium text-[#9E7834]">
                        {hotel.distance}
                      </p>
                    </div>
                    <a
                      href={hotel.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-ui inline-flex min-h-[38px] shrink-0 items-center gap-1 rounded-full border border-[#C9A660] bg-[#FAF3E5] px-3 text-[11px] font-medium whitespace-nowrap text-[#4A392B] transition-colors hover:bg-[#EFE2C8]"
                    >
                      <span>View Map</span>
                      <ExternalLink className="h-3 w-3 text-[#9E7834]" />
                    </a>
                  </div>
                  <p className="font-editorial mt-1.5 text-[13.5px] italic text-[#6E5948]">
                    {hotel.note}
                  </p>
                </div>
              </Interactive3DFolioTilt>
            ))}
          </div>
        </FolioLeafCard>

        {/* ============================================================
            CHAPTER 8: WEDDING GIFT — PHOTOREALISTIC 3D DOUBLE-DOOR KEEPSAKE UNLOCK
           ============================================================ */}
        <FolioLeafCard id="chapter-gift" showFlorals className="text-center">
          <p className="font-ui text-[10px] font-medium tracking-[0.22em] text-[#9E7834] uppercase">
            A Token of Love
          </p>
          <h2 className="font-script mt-1 text-[2.3rem] leading-tight text-[#4A392B]">
            Wedding Gift
          </h2>

          <p className="font-editorial mx-auto mt-2 max-w-[28ch] text-base leading-relaxed italic text-[#5C493A]">
            {content.giftHeadline}
          </p>
          <p className="font-editorial mx-auto mt-1.5 max-w-[30ch] text-sm leading-relaxed text-[#725E4D]">
            {content.giftNote}
          </p>

          {/* True 3D Photorealistic Embossed Leatherette Double-Door Keepsake Box */}
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            transition={{ duration: 0.25, ease: EASE_FOLIO }}
            className="relative mx-auto mt-5 aspect-[4/3] w-full max-w-[336px] rounded-[18px] border border-[#B8934A]/85 bg-[#EAE0D0] shadow-[0_4px_0_0_#c9a660,0_22px_46px_rgba(46,35,24,0.28)]"
          >
            {/* INTERIOR LAYER: Photorealistic Gilded Filigree & Gardenia Velvet Keepsake Tray */}
            <div className="relative z-10 h-full w-full overflow-hidden rounded-[17px]">
              {!interiorTextureFailed ? (
                <img
                  src={GILDED_KEEPSAKE_ARTWORK_ASSETS.keepsakeInteriorTray}
                  alt="Open gilded antique ivory wedding keepsake tray lined with white gardenias"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setInteriorTextureFailed(true)}
                  className="h-full w-full scale-[1.22] object-cover object-center"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-b from-[#FFFDFA] via-[#FAF3E3] to-[#F3E6CA]" />
              )}

              {/* Soft luminous vellum halo behind unlocked typography */}
              <div
                className="pointer-events-none absolute inset-0"
                aria-hidden="true"
                style={{
                  background:
                    'radial-gradient(ellipse 68% 62% at 50% 50%, rgba(255,252,245,0.88) 0%, rgba(255,252,245,0.58) 54%, rgba(255,252,245,0.08) 100%)',
                }}
              />

              {/* Drifting golden fireflies inside the unlocked treasure tray */}
              {keepsakeUnlocked && <GildedFireflyLayer />}

              {/* Revealed Gift Registry Note & Action Controls */}
              <motion.div
                initial={false}
                animate={{
                  opacity: keepsakeUnlocked ? 1 : 0,
                  scale: keepsakeUnlocked ? 1 : 0.92,
                  y: keepsakeUnlocked ? 0 : 8,
                }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.45,
                  delay: keepsakeUnlocked && !prefersReducedMotion ? 0.22 : 0,
                  ease: EASE_FOLIO,
                }}
                className={`absolute inset-0 z-20 flex flex-col items-center justify-center px-8 py-5 text-center ${
                  keepsakeUnlocked ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                <p className="font-ui text-[9.5px] font-semibold tracking-[0.18em] text-[#9E7834] uppercase">
                  {content.giftRegistryLabel}
                </p>
                <p className="font-editorial mt-1.5 text-[13.5px] leading-snug font-semibold text-[#4A392B]">
                  {content.giftRegistryDetails}
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      void handleCopyText('gift-details', content.giftRegistryDetails)
                    }
                    className="font-ui inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-[#B8934A] bg-[#4A392B] px-3.5 text-[11px] font-medium whitespace-nowrap text-[#FBF7EF] shadow-sm transition-colors hover:bg-[#3A2C21]"
                  >
                    {copiedKey === 'gift-details' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#E4CCA0]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#E4CCA0]" />
                        <span>Copy Details</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleLockKeepsake}
                    className="font-ui inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-full border border-[#C9A660] bg-[#FFFDFA]/92 px-3 text-[11px] font-medium whitespace-nowrap text-[#5C493A] shadow-sm transition-colors hover:bg-[#EFE2C8]"
                  >
                    <Lock className="h-3 w-3 text-[#9E7834]" />
                    <span>Close</span>
                  </button>
                </div>
              </motion.div>
            </div>

            {/* DEDICATED 3D DOOR STAGE (pointer-events-none so it never blocks key or interior clicks) */}
            <div
              className="pointer-events-none absolute inset-0 z-20"
              style={{ perspective: '1400px' }}
              aria-hidden={keepsakeUnlocked}
            >
              {/* LEFT 3D PHOTOREALISTIC EMBOSSED LEATHERETTE DOOR */}
              <motion.div
                animate={{
                  rotateY: keepsakeUnlocked ? -128 : 0,
                }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.92,
                  ease: EASE_FOLIO,
                }}
                style={{
                  transformOrigin: 'left center',
                  transformStyle: 'preserve-3d',
                }}
                className="absolute inset-y-0 left-0 w-1/2"
              >
                {/* Front embossed leatherette door face (exact left 50% of photorealistic image) */}
                <div className="origami-backface-hidden absolute inset-0 overflow-hidden rounded-l-[17px] border-r border-[#8E6F3A]/45 bg-[#EFE6D6] shadow-[inset_-6px_0_14px_rgba(46,35,24,0.16)]">
                  {!doorsTextureFailed ? (
                    <img
                      src={GILDED_KEEPSAKE_ARTWORK_ASSETS.keepsakeDoorsFront}
                      alt="Left embossed ivory leatherette keepsake door"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setDoorsTextureFailed(true)}
                      style={{ transformOrigin: 'center center' }}
                      className="pointer-events-none absolute top-0 left-0 h-full w-[200%] max-w-none scale-[1.16] object-cover object-center"
                    />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-[#F7F1E5] via-[#EFE6D6] to-[#E5D9C3]" />
                  )}
                </div>

                {/* Inner champagne-gold door back lining revealed as door swings past 90deg */}
                <div
                  className="origami-backface-hidden absolute inset-0 rounded-r-[17px] border border-[#C9A660]/70 bg-gradient-to-br from-[#FBF6EB] via-[#F2E5CA] to-[#E5D2AA] shadow-[inset_4px_0_16px_rgba(62,50,40,0.18)]"
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  <div className="absolute inset-2.5 rounded-r-xl border border-[#C9A660]/55" />
                </div>
              </motion.div>

              {/* RIGHT 3D PHOTOREALISTIC EMBOSSED LEATHERETTE DOOR */}
              <motion.div
                animate={{
                  rotateY: keepsakeUnlocked ? 128 : 0,
                }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.92,
                  ease: EASE_FOLIO,
                }}
                style={{
                  transformOrigin: 'right center',
                  transformStyle: 'preserve-3d',
                }}
                className="absolute inset-y-0 right-0 w-1/2"
              >
                {/* Front embossed leatherette door face (exact right 50% of photorealistic image) */}
                <div className="origami-backface-hidden absolute inset-0 overflow-hidden rounded-r-[17px] border-l border-[#8E6F3A]/45 bg-[#EFE6D6] shadow-[inset_6px_0_14px_rgba(46,35,24,0.16)]">
                  {!doorsTextureFailed ? (
                    <img
                      src={GILDED_KEEPSAKE_ARTWORK_ASSETS.keepsakeDoorsFront}
                      alt="Right embossed ivory leatherette keepsake door"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setDoorsTextureFailed(true)}
                      style={{ transformOrigin: 'center center' }}
                      className="pointer-events-none absolute top-0 right-0 h-full w-[200%] max-w-none scale-[1.16] object-cover object-center"
                    />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-bl from-[#F7F1E5] via-[#EFE6D6] to-[#E5D9C3]" />
                  )}
                </div>

                {/* Inner champagne-gold door back lining revealed as door swings past 90deg */}
                <div
                  className="origami-backface-hidden absolute inset-0 rounded-l-[17px] border border-[#C9A660]/70 bg-gradient-to-bl from-[#FBF6EB] via-[#F2E5CA] to-[#E5D2AA] shadow-[inset_-4px_0_16px_rgba(62,50,40,0.18)]"
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  <div className="absolute inset-2.5 rounded-l-xl border border-[#C9A660]/55" />
                </div>
              </motion.div>

              {/* Glowing Golden Seam Light Slit peeking through the closed doors */}
              {!keepsakeUnlocked && !prefersReducedMotion && (
                <div
                  className="animate-seam-pulse absolute inset-y-3 left-1/2 w-[3px] -translate-x-1/2 rounded-full"
                  aria-hidden="true"
                  style={{
                    background:
                      'linear-gradient(to bottom, rgba(255,244,200,0) 0%, rgba(255,238,174,0.95) 50%, rgba(255,244,200,0) 100%)',
                    boxShadow: '0 0 14px 3px rgba(236,200,114,0.65)',
                  }}
                />
              )}
            </div>

            {/* Radial 3D Golden Stardust Burst & Light Bloom on Unlock */}
            <AnimatePresence>
              {sparkleBurstActive && !prefersReducedMotion && (
                <div
                  className="pointer-events-none absolute inset-0 z-30 overflow-visible"
                  aria-hidden="true"
                >
                  <motion.div
                    initial={{ opacity: 0.92, scale: 0.2 }}
                    animate={{ opacity: 0, scale: 2.2 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.72, ease: EASE_FOLIO }}
                    className="absolute top-1/2 left-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(255,250,224,0.95) 0%, rgba(232,196,112,0.55) 45%, rgba(232,196,112,0) 75%)',
                    }}
                  />
                  {UNLOCK_SPARK_BURST.map((spark) => (
                    <motion.span
                      key={spark.id}
                      initial={{ opacity: 1, x: 0, y: 0, scale: 0.35 }}
                      animate={{
                        opacity: [1, 0.95, 0],
                        x: spark.x,
                        y: spark.y,
                        scale: [0.4, 1.35, 0.2],
                      }}
                      transition={{
                        duration: 0.82,
                        delay: spark.delay,
                        ease: EASE_FOLIO,
                      }}
                      className="absolute top-1/2 left-1/2 rounded-full"
                      style={{
                        width: `${spark.size}px`,
                        height: `${spark.size}px`,
                        marginLeft: `-${spark.size / 2}px`,
                        marginTop: `-${spark.size / 2}px`,
                        background:
                          'radial-gradient(circle, #FFFDF4 0%, #F0CC76 58%, rgba(201,162,85,0) 100%)',
                        boxShadow: '0 0 10px 2px rgba(240,204,118,0.85)',
                      }}
                    />
                  ))}
                </div>
              )}
            </AnimatePresence>

            {/* Full-Box Interactive Golden Key Trigger Layer (unblocked by 3D transforms) */}
            <AnimatePresence>
              {!keepsakeUnlocked && (
                <motion.button
                  key="keepsake-lock-trigger"
                  type="button"
                  onClick={handleUnlockKeepsake}
                  aria-label="Turn the golden key to unlock our gift note"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.88 }}
                  transition={{ duration: 0.26, ease: EASE_FOLIO }}
                  className="group absolute inset-0 z-40 flex cursor-pointer items-center justify-center rounded-[18px] bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8934A]"
                >
                  {/* Warm inviting golden pulse behind the keyhole */}
                  {!prefersReducedMotion && (
                    <motion.span
                      aria-hidden="true"
                      animate={{
                        scale: keyTurning ? 1.55 : [0.92, 1.15, 0.92],
                        opacity: keyTurning ? 0.85 : [0.22, 0.52, 0.22],
                      }}
                      transition={
                        keyTurning
                          ? { duration: 0.35, ease: EASE_FOLIO }
                          : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
                      }
                      className="pointer-events-none absolute h-20 w-20 rounded-full"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(255,244,196,0.72) 0%, rgba(226,186,98,0.28) 52%, rgba(226,186,98,0) 76%)',
                      }}
                    />
                  )}

                  {/* Fallback SVG keyhole only if photorealistic texture failed */}
                  {doorsTextureFailed && (
                    <OrnateKeyholePlateSvg className="pointer-events-none h-[88px] w-[66px] drop-shadow-[0_8px_16px_rgba(62,50,40,0.28)]" />
                  )}

                  {/* Floating Antique Skeleton Key that glides into the brass keyhole & twists 90deg */}
                  <motion.span
                    className="pointer-events-none relative flex items-center justify-center transition-transform duration-200 group-hover:scale-105 group-active:scale-95"
                    animate={
                      keyTurning
                        ? { x: 0, y: 0, rotate: 90, scale: 1.14 }
                        : prefersReducedMotion
                          ? { x: 26, y: -12, rotate: -34, scale: 1 }
                          : {
                              x: [26, 22, 26],
                              y: [-12, -16, -12],
                              rotate: [-34, -28, -34],
                              scale: 1,
                            }
                    }
                    transition={
                      keyTurning
                        ? { duration: 0.4, ease: EASE_FOLIO }
                        : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
                    }
                  >
                    <AntiqueSkeletonKeySvg className="h-11 w-28 drop-shadow-[0_10px_14px_rgba(38,26,14,0.48)]" />
                  </motion.span>
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>

          {keepsakeUnlocked ? (
            <p className="font-ui mt-4 text-[11px] font-medium tracking-[0.06em] text-[#8D6E3E]">
              Our embossed keepsake folio is open
            </p>
          ) : (
            <button
              type="button"
              onClick={handleUnlockKeepsake}
              className="font-ui mt-4 cursor-pointer bg-transparent text-[11px] font-medium tracking-[0.06em] text-[#8D6E3E] transition-colors hover:text-[#4A392B]"
            >
              Tap the golden key to unlock our keepsake box
            </button>
          )}
        </FolioLeafCard>

        {/* ============================================================
            CHAPTER 9: RSVP & FINALE
           ============================================================ */}
        <FolioLeafCard id="chapter-rsvp" showFlorals className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#C9A660] bg-gradient-to-b from-[#FFFDFA] to-[#F3E6CC] shadow-[0_8px_18px_rgba(98,74,34,0.14)]">
            <KeyRound className="h-5 w-5 text-[#9E7834]" />
          </div>

          <h2 className="font-script mt-2 text-[2.45rem] leading-tight text-[#4A392B]">
            Kindly Respond
          </h2>
          {content.rsvpDeadline.trim() && (
            <p className="font-editorial mt-1 text-sm italic text-[#8D6E3E]">
              {content.rsvpDeadline}
            </p>
          )}
          <HeirloomFolioDivider className="mx-auto my-3.5 h-4 w-44" />

          {!content.rsvpEnabled ? (
            <p className="font-editorial py-4 text-sm italic text-[#6E5948]">
              RSVP responses are currently closed for this invitation.
            </p>
          ) : rsvpSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: EASE_FOLIO }}
              className="rounded-2xl border border-[#C9A660]/80 bg-[#FFFDFA] px-5 py-6 text-center shadow-sm"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A660] bg-[#4A392B] text-[#FBF7EF]">
                <Check className="h-5 w-5 text-[#E4CCA0]" />
              </div>
              <h3 className="font-editorial mt-3 text-xl font-semibold text-[#4A392B]">
                Thank You, {rsvpSubmitted.guestName}
              </h3>
              <p className="font-editorial mt-1.5 text-sm leading-relaxed italic text-[#6B5645]">
                {rsvpSubmitted.attending === 'yes'
                  ? `Your place in our celebration is reserved for ${
                      rsvpSubmitted.guestCount === 1
                        ? '1 guest'
                        : `${rsvpSubmitted.guestCount} guests`
                    } at ${content.venueName}.`
                  : 'Thank you for letting us know. You will be warmly remembered on our wedding day.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setRsvpSubmitted(null);
                  setRsvpName('');
                  setRsvpMessage('');
                  setRsvpSong('');
                }}
                className="font-ui mt-4 inline-flex min-h-[40px] items-center justify-center rounded-full border border-[#C9A660] bg-[#FAF3E5] px-4 text-xs font-medium text-[#4A392B] transition-colors hover:bg-[#EFE2C8]"
              >
                Submit Another Response
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleInlineRsvpSubmit} className="space-y-4 text-left">
              <div>
                <label
                  htmlFor="gilded-rsvp-name"
                  className="font-ui block text-xs font-medium text-[#5C493A]"
                >
                  Full Name
                </label>
                <input
                  id="gilded-rsvp-name"
                  type="text"
                  value={rsvpName}
                  onChange={(e) => {
                    setRsvpName(e.target.value);
                    if (rsvpError) setRsvpError('');
                  }}
                  placeholder="Camille Laurent"
                  className="font-ui mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DBC69F] bg-[#FFFDFA] px-3.5 text-sm text-[#4A392B] placeholder:text-[#A4917E] focus:border-[#B8934A] focus:outline-none"
                />
                {rsvpError && (
                  <p className="font-ui mt-1 text-xs text-[#9E523B]" role="alert">
                    {rsvpError}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRsvpAttending('yes')}
                  aria-pressed={rsvpAttending === 'yes'}
                  className={`font-editorial min-h-[46px] rounded-xl border px-3 py-2 text-sm font-semibold transition-all ${
                    rsvpAttending === 'yes'
                      ? 'border-[#B8934A] bg-[#4A392B] text-[#FBF7EF] shadow-sm'
                      : 'border-[#DBC69F] bg-[#FFFDFA] text-[#5C493A] hover:border-[#B8934A]'
                  }`}
                >
                  Joyfully Accepts
                </button>
                <button
                  type="button"
                  onClick={() => setRsvpAttending('no')}
                  aria-pressed={rsvpAttending === 'no'}
                  className={`font-editorial min-h-[46px] rounded-xl border px-3 py-2 text-sm font-semibold transition-all ${
                    rsvpAttending === 'no'
                      ? 'border-[#B8934A] bg-[#7C6A5B] text-[#FBF7EF] shadow-sm'
                      : 'border-[#DBC69F] bg-[#FFFDFA] text-[#5C493A] hover:border-[#B8934A]'
                  }`}
                >
                  Regretfully Declines
                </button>
              </div>

              {rsvpAttending === 'yes' && (
                <>
                  <div className="flex items-center justify-between rounded-xl border border-[#DFCBA4] bg-[#FFFDFA] px-4 py-2.5">
                    <div>
                      <span className="font-ui block text-xs font-medium text-[#5C493A]">
                        Guests in Party
                      </span>
                      <span className="font-ui text-[11px] text-[#8A7562]">
                        Up to {maxGuests} {maxGuests === 1 ? 'guest' : 'guests'}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setRsvpGuests((prev) => Math.max(1, prev - 1))}
                        disabled={rsvpGuests <= 1}
                        aria-label="Decrease guest count"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A660] bg-[#FAF3E5] text-[#4A392B] disabled:opacity-40"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="font-editorial min-w-[2ch] text-center text-lg font-semibold text-[#4A392B] tabular-nums">
                        {rsvpGuests}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setRsvpGuests((prev) => Math.min(maxGuests, prev + 1))
                        }
                        disabled={rsvpGuests >= maxGuests}
                        aria-label="Increase guest count"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A660] bg-[#FAF3E5] text-[#4A392B] disabled:opacity-40"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Celebration Events Checkboxes */}
                  <div className="space-y-1.5">
                    <span className="font-ui block text-xs font-medium text-[#5C493A]">
                      Events Attending
                    </span>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {[
                        { id: 'welcome', label: content.welcomeEventTitle },
                        { id: 'wedding', label: 'Wedding Ceremony & Banquet' },
                      ].map((evt) => {
                        const checked = rsvpEvents.includes(evt.id);
                        return (
                          <button
                            key={evt.id}
                            type="button"
                            onClick={() => toggleEventSelection(evt.id)}
                            aria-pressed={checked}
                            className={`font-ui flex min-h-[42px] items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors ${
                              checked
                                ? 'border-[#B8934A] bg-[#F5EBDA] text-[#4A392B]'
                                : 'border-[#DFCBA4] bg-[#FFFDFA] text-[#7D6652]'
                            }`}
                          >
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                checked
                                  ? 'border-[#B8934A] bg-[#4A392B] text-[#E4CCA0]'
                                  : 'border-[#C9A660]'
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
                      htmlFor="gilded-rsvp-song"
                      className="font-ui flex items-center gap-1.5 text-xs font-medium text-[#5C493A]"
                    >
                      <Music2 className="h-3.5 w-3.5 text-[#9E7834]" />
                      <span>Ballroom Song Request (Optional)</span>
                    </label>
                    <input
                      id="gilded-rsvp-song"
                      type="text"
                      value={rsvpSong}
                      onChange={(e) => setRsvpSong(e.target.value)}
                      placeholder="La Vie en Rose — Édith Piaf"
                      className="font-ui mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DBC69F] bg-[#FFFDFA] px-3.5 text-sm text-[#4A392B] placeholder:text-[#A4917E] focus:border-[#B8934A] focus:outline-none"
                    />
                  </div>
                </>
              )}

              <div>
                <label
                  htmlFor="gilded-rsvp-note"
                  className="font-ui block text-xs font-medium text-[#5C493A]"
                >
                  Note or Dietary Wishes (Optional)
                </label>
                <textarea
                  id="gilded-rsvp-note"
                  rows={2}
                  value={rsvpMessage}
                  onChange={(e) => setRsvpMessage(e.target.value)}
                  placeholder="Share a warm note or any dietary preferences..."
                  className="font-ui mt-1.5 w-full resize-none rounded-xl border border-[#DBC69F] bg-[#FFFDFA] px-3.5 py-2.5 text-sm text-[#4A392B] placeholder:text-[#A4917E] focus:border-[#B8934A] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="font-editorial flex min-h-[48px] w-full items-center justify-center rounded-full border border-[#C9A660] bg-gradient-to-b from-[#594534] to-[#423326] px-6 py-3 text-sm font-semibold tracking-[0.15em] text-[#FBF7EF] uppercase shadow-[0_10px_24px_rgba(62,50,40,0.24)] transition-all hover:brightness-110 active:scale-[0.98]"
              >
                Confirm Attendance
              </button>

              <button
                type="button"
                onClick={onOpenRsvp}
                className="font-ui mx-auto block min-h-[38px] text-xs font-medium text-[#8D6E3E] underline decoration-[#C9A660]/70 underline-offset-4 transition-colors hover:text-[#4A392B]"
              >
                Open Quick RSVP Sheet
              </button>
            </form>
          )}
        </FolioLeafCard>

        {/* Quiet Keepsake Finale Footer */}
        <footer className="flex flex-col items-center pt-2 pb-4 text-center">
          <p className="font-script text-3xl text-[#4A392B]">
            {partnerOneDisplay} &amp; {partnerTwoDisplay}
          </p>
          <p className="font-editorial mt-1 text-xs tracking-[0.18em] text-[#8D6E3E] uppercase">
            {content.weddingDate} · {content.venueLocation}
          </p>

          {onReplayOpening && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="font-ui mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#C9A660]/80 bg-[#FAF4E8]/90 px-4 text-xs font-medium whitespace-nowrap text-[#5C493A] transition-colors hover:bg-[#F1E4CD]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#9E7834]" />
              <span>Replay Keepsake Opening</span>
            </button>
          )}
        </footer>
      </div>

      {/* Full-Resolution Gilded Cinema Lightbox for Inspecting Realistic-Anime Artwork */}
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
              className="absolute inset-0 bg-[#231B14]/82 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.28, ease: EASE_FOLIO }}
              className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[24px] border border-[#C9A660] bg-[#FAF4E8] p-2.5 shadow-[0_32px_80px_rgba(0,0,0,0.55)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-[#DFC690]">
                <img
                  src={lightboxArt.src}
                  alt={lightboxArt.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
                <button
                  type="button"
                  onClick={() => setLightboxArt(null)}
                  aria-label="Close gallery view"
                  className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#F2DFAA]/75 bg-[#2A2018]/65 text-[#FBF7EF] backdrop-blur-md transition-colors hover:bg-[#2A2018]/90"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="px-3 pt-3 pb-2 text-center">
                <h3 className="font-editorial text-lg font-semibold text-[#4A392B]">
                  {lightboxArt.caption}
                </h3>
                <p className="font-ui mt-0.5 text-[11px] tracking-[0.14em] text-[#9E7834] uppercase">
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
