import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Heart,
  MapPin,
  Minus,
  Music,
  Play,
  Plus,
  Sparkles,
} from 'lucide-react';
import type { InvitationContent, RsvpSubmission } from '../../types/invitation';
import {
  PETAL_ATELIER_WATERCOLOR_ASSETS,
  buildMapsUrl,
} from '../registry';
import { CornerBlossomCluster, GoldFiligreeDivider } from './PetalAtelierArtwork';
import {
  AperitivoTerraceIllustration,
  DressCodeAccessoriesIllustration,
  LakeComoVillaIllustration,
  LakeHotelIllustration,
  OrigamiRsvpSealIllustration,
} from './PetalAtelierIllustrations';
import { ENGLISH_INVITATION_COPY } from './translations';

interface PetalAtelierChaptersProps {
  templateId: string;
  content: InvitationContent;
  onOpenRsvp: () => void;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onReplayOpening?: () => void;
}

const EASE_PAPER: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface SwatchOption {
  id: string;
  name: string;
  hex: string;
  fabricNote: string;
}

const DRESS_CODE_SWATCHES: SwatchOption[] = [
  {
    id: 'blush',
    name: 'Blush Silk',
    hex: '#DFA8A4',
    fabricNote: 'Airy silk chiffon, organza gowns, or soft rose pocket squares.',
  },
  {
    id: 'dusty-rose',
    name: 'Dusty Rose',
    hex: '#C68B87',
    fabricNote: 'Romantic twilight rose silhouettes for lakeside evening elegance.',
  },
  {
    id: 'peach',
    name: 'Warm Peach',
    hex: '#EACDB4',
    fabricNote: 'Sun-kissed apricot linen and satin accents inspired by golden sunsets.',
  },
  {
    id: 'champagne',
    name: 'Champagne',
    hex: '#E8D5A5',
    fabricNote: 'Soft golden-sand tailoring and metallic woven evening accessories.',
  },
  {
    id: 'sage',
    name: 'Olive Sage',
    hex: '#8F997A',
    fabricNote: 'Botanical garden greens echoing the villa cypress avenues.',
  },
  {
    id: 'cocoa',
    name: 'Warm Cocoa',
    hex: '#6B5147',
    fabricNote: 'Refined espresso or taupe evening suits for timeless contrast.',
  },
];

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  reached: boolean;
}

function computeCountdown(isoDate: string): CountdownState {
  const target = new Date(isoDate).getTime();
  if (Number.isNaN(target)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, reached: false };
  }
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, reached: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, reached: false };
}

/**
 * True 3D Origami Folio Reveal Wrapper:
 * Each chapter unfolds in 3D space along its upper paper crease with a warm
 * champagne-gold sheen sweeping gently across the cotton stationery.
 */
const OrigamiFolioSection: React.FC<{
  id?: string;
  children: React.ReactNode;
  className?: string;
}> = ({ id, children, className = '' }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div style={{ perspective: 1150 }} className="w-full">
      <motion.section
        id={id}
        initial={
          prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 0, y: 36, rotateX: 15, rotateY: -2.5, scale: 0.96 }
        }
        whileInView={
          prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1 }
        }
        viewport={{ once: true, amount: 0.14 }}
        transition={{
          duration: prefersReducedMotion ? 0.01 : 0.88,
          ease: EASE_PAPER,
        }}
        style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
        className={className}
      >
        {children}
      </motion.section>
    </div>
  );
};

/**
 * Interactive 3D Perspective Tilt Card:
 * Responds organically to pointer movement with spring physics in 3D space.
 */
const Interactive3DTiltCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}> = ({ children, className = '', intensity = 10 }) => {
  const prefersReducedMotion = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const springRx = useSpring(rx, { stiffness: 210, damping: 22 });
  const springRy = useSpring(ry, { stiffness: 210, damping: 22 });

  const handleMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion) return;
      const rect = event.currentTarget.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      ry.set(px * intensity * 2);
      rx.set(-py * intensity * 2);
    },
    [intensity, prefersReducedMotion, rx, ry],
  );

  const handleLeave = useCallback(() => {
    rx.set(0);
    ry.set(0);
  }, [rx, ry]);

  return (
    <div style={{ perspective: 950 }} className="w-full">
      <motion.div
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX: springRx,
                rotateY: springRy,
                transformStyle: 'preserve-3d',
              }
        }
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
};

/**
 * Seamless 3D Floating Watercolor Plate:
 * Hand-painted artwork fused onto ivory paper with subtle 3D parallax sway and
 * pointer tilt depth.
 */
const WatercolorPlate: React.FC<{
  src: string;
  alt: string;
  aspectClass?: string;
  cropEdge?: boolean;
  floatAnimation?: boolean;
  fallback: React.ReactNode;
}> = ({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  cropEdge = false,
  floatAnimation = false,
  fallback,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <div className="flex justify-center py-2">{fallback}</div>;
  }

  return (
    <Interactive3DTiltCard intensity={7}>
      <motion.div
        className={`relative mx-auto w-full overflow-hidden rounded-2xl ${aspectClass}`}
        initial={
          prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 0, scale: 0.93, rotateX: 9 }
        }
        whileInView={
          prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 1, scale: 1, rotateX: 0 }
        }
        viewport={{ once: true, amount: 0.22 }}
        transition={{ duration: 0.9, ease: EASE_PAPER }}
      >
        <motion.img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          animate={
            floatAnimation && !prefersReducedMotion
              ? {
                  scale: cropEdge ? [1.2, 1.24, 1.2] : [1.02, 1.06, 1.02],
                  rotate: [-0.6, 0.6, -0.6],
                }
              : undefined
          }
          transition={
            floatAnimation && !prefersReducedMotion
              ? { duration: 10, repeat: Infinity, ease: 'easeInOut' }
              : undefined
          }
          className={`h-full w-full object-cover mix-blend-multiply ${
            cropEdge ? 'scale-[1.2]' : 'scale-[1.02]'
          }`}
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 84% 82% at 50% 50%, rgba(0,0,0,1) 66%, rgba(0,0,0,0) 100%)',
            maskImage:
              'radial-gradient(ellipse 84% 82% at 50% 50%, rgba(0,0,0,1) 66%, rgba(0,0,0,0) 100%)',
          }}
        />
      </motion.div>
    </Interactive3DTiltCard>
  );
};

/**
 * True 3D Split-Flap Origami Countdown Tile:
 * Digits fold and unfold along the horizontal paper crease in 3D perspective.
 */
const OrigamiFlipTile: React.FC<{ value: number; label: string }> = ({
  value,
  label,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const formatted = String(value).padStart(2, '0');

  return (
    <div className="flex flex-col items-center" style={{ perspective: 480 }}>
      <motion.div
        whileHover={prefersReducedMotion ? undefined : { rotateX: -8, y: -2 }}
        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative flex h-14 w-full items-center justify-center overflow-hidden rounded-xl border border-[#C7A56B]/60 bg-gradient-to-b from-[#FFFDF9] via-[#FAF4EC] to-[#F2E4D6] shadow-[0_6px_16px_rgba(107,81,71,0.1)]"
      >
        {/* Horizontal origami fold crease line */}
        <span
          className="pointer-events-none absolute inset-x-0 top-1/2 z-10 h-[1px] bg-[#C7A56B]/30 shadow-[0_1px_2px_rgba(107,81,71,0.12)]"
          aria-hidden="true"
        />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, rotateX: -82, y: -6 }
            }
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, rotateX: 82, y: 6 }
            }
            transition={{ duration: 0.42, ease: EASE_PAPER }}
            style={{ transformOrigin: 'center center' }}
            className="font-editorial text-[1.6rem] leading-none font-semibold text-[#8C4F50] tabular-nums"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </motion.div>
      <span className="font-ui mt-1.5 text-[9.5px] font-medium tracking-[0.14em] text-[#8A6D62] uppercase">
        {label}
      </span>
    </div>
  );
};

/**
 * True CSS 3D Hinged Origami Gift Envelope:
 * The upper triangular flap physically hinges open 168 degrees in 3D space while
 * an inner keepsake card rises out of the pocket.
 */
const OrigamiGiftEnvelope3D: React.FC<{ opened: boolean }> = ({ opened }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="relative mx-auto mt-3 mb-2 h-[146px] w-[236px]"
      style={{ perspective: 820 }}
      aria-hidden="true"
    >
      {/* Envelope Base Pocket */}
      <div
        className="relative h-full w-full rounded-xl border border-[#C7A56B]/85 bg-gradient-to-b from-[#EFE0D0] to-[#F7EFE6] shadow-[0_14px_28px_rgba(107,81,71,0.16)]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Inner Rising Keepsake Note Card */}
        <motion.div
          animate={{
            y: opened ? -44 : 4,
            scale: opened ? 1 : 0.92,
            rotateX: opened ? -4 : 0,
          }}
          transition={{
            duration: prefersReducedMotion ? 0.01 : 0.65,
            delay: opened && !prefersReducedMotion ? 0.14 : 0,
            ease: EASE_PAPER,
          }}
          className="paper-grain absolute inset-x-4 top-3 bottom-4 z-10 flex flex-col items-center justify-center rounded-lg border border-[#C7A56B]/75 bg-[#FFFDF9] px-3 text-center shadow-[0_8px_18px_rgba(107,81,71,0.12)]"
        >
          <span className="font-script text-xl leading-none text-[#8C4F50]">
            With Love
          </span>
          <span className="font-ui mt-1 text-[8.5px] font-semibold tracking-[0.18em] text-[#9E7840] uppercase">
            Registry Note
          </span>
        </motion.div>

        {/* Left & Right Diagonal Origami Side Folds (Front Pocket) */}
        <div
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-xl"
          style={{
            background:
              'linear-gradient(148deg, rgba(246,238,229,0.98) 0%, rgba(246,238,229,0.98) 49.6%, rgba(199,165,107,0.45) 50%, transparent 50.6%), linear-gradient(212deg, rgba(242,231,218,0.98) 0%, rgba(242,231,218,0.98) 49.6%, rgba(199,165,107,0.45) 50%, transparent 50.6%)',
            clipPath: 'polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)',
          }}
        />

        {/* Lower Triangular Pocket Lip */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[60%] rounded-b-xl border-t border-[#C7A56B]/30 bg-gradient-to-t from-[#F4E8DA] to-[#FAF4EC]"
          style={{
            clipPath: 'polygon(0 100%, 50% 10%, 100% 100%)',
          }}
        />

        {/* True 3D Hinged Upper Triangular Flap */}
        <motion.div
          animate={{
            rotateX: opened ? -168 : 0,
            zIndex: opened ? 5 : 30,
          }}
          transition={{
            duration: prefersReducedMotion ? 0.01 : 0.72,
            ease: EASE_PAPER,
          }}
          style={{
            transformOrigin: 'top center',
            transformStyle: 'preserve-3d',
          }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[58%]"
        >
          {/* Outer Flap Surface */}
          <div
            className="origami-backface-hidden absolute inset-0 rounded-t-xl border-b border-[#C7A56B]/70 bg-gradient-to-b from-[#FCF8F3] to-[#EFE1D2] shadow-[0_6px_14px_rgba(107,81,71,0.14)]"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
            }}
          />
          {/* Inner Blush Silk Lining visible once unfolded */}
          <div
            className="origami-backface-hidden absolute inset-0 rounded-t-xl bg-gradient-to-b from-[#EACDB4] to-[#DFA8A4]"
            style={{
              transform: 'rotateX(180deg)',
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
            }}
          />
        </motion.div>

        {/* 3D Blush Origami Lotus Seal on the Flap Tip */}
        <motion.div
          animate={{
            y: opened ? -62 : 0,
            scale: opened ? 0.72 : 1,
            rotateX: opened ? -140 : 0,
            opacity: opened ? 0 : 1,
          }}
          transition={{
            duration: prefersReducedMotion ? 0.01 : 0.52,
            ease: EASE_PAPER,
          }}
          className="pointer-events-none absolute top-[54%] left-1/2 z-40 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8D5A5] bg-gradient-to-br from-[#E4B0AC] via-[#C68B87] to-[#8C4F50] shadow-[0_6px_14px_rgba(107,81,71,0.28)]"
        >
          <Sparkles className="h-4 w-4 text-[#FAF4EC]" />
        </motion.div>
      </div>
    </div>
  );
};

export const PetalAtelierChapters: React.FC<PetalAtelierChaptersProps> = ({
  templateId,
  content,
  onOpenRsvp,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const t = ENGLISH_INVITATION_COPY;

  const [countdown, setCountdown] = useState<CountdownState>(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [storyIndex, setStoryIndex] = useState(0);
  const [storyDirection, setStoryDirection] = useState<1 | -1>(1);
  const [activeTimelineId, setActiveTimelineId] = useState<string>(
    content.timeline[1]?.id ?? content.timeline[0]?.id ?? '',
  );
  const [activeSwatchId, setActiveSwatchId] = useState<string>(
    DRESS_CODE_SWATCHES[0].id,
  );
  const [giftEnvelopeOpen, setGiftEnvelopeOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [footerCrestFailed, setFooterCrestFailed] = useState(false);

  // Inline RSVP form state
  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState(1);
  const [selectedEvents, setSelectedEvents] = useState<string[]>([
    content.welcomeEventTitle || 'Welcome Sunset Reception',
    `${t.weddingDayLabel} · ${content.venueName}`,
  ]);
  const [songRequest, setSongRequest] = useState('');
  const [message, setMessage] = useState('');
  const [rsvpError, setRsvpError] = useState('');
  const [inlineSubmitted, setInlineSubmitted] = useState<RsvpSubmission | null>(
    null,
  );

  const maxGuests = Math.max(1, Math.min(12, content.maxGuestsPerRsvp || 4));
  const stories = content.loveStory.length > 0 ? content.loveStory : [];
  const activeStory = stories[storyIndex % Math.max(1, stories.length)];

  useEffect(() => {
    setCountdown(computeCountdown(content.weddingIsoDate));
    const interval = window.setInterval(() => {
      setCountdown(computeCountdown(content.weddingIsoDate));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [content.weddingIsoDate]);

  const activeSwatch = useMemo(
    () =>
      DRESS_CODE_SWATCHES.find((item) => item.id === activeSwatchId) ??
      DRESS_CODE_SWATCHES[0],
    [activeSwatchId],
  );

  const venueMapsHref = useMemo(
    () => buildMapsUrl(content.venueName, content.venueLocation, content.mapsUrl),
    [content.venueName, content.venueLocation, content.mapsUrl],
  );

  const handleCopyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for restricted clipboard environments
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 2000);
  };

  const toggleEventOption = (eventLabel: string) => {
    setSelectedEvents((prev) =>
      prev.includes(eventLabel)
        ? prev.filter((item) => item !== eventLabel)
        : [...prev, eventLabel],
    );
  };

  const handleInlineRsvpSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = guestName.trim();
    if (!trimmed) {
      setRsvpError('Please share your name so we may welcome you.');
      return;
    }

    const entry: RsvpSubmission = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      templateId,
      guestName: trimmed,
      attending,
      guestCount: attending === 'yes' ? guestCount : 0,
      eventsAttending: attending === 'yes' ? selectedEvents : [],
      songRequest: songRequest.trim() || undefined,
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };

    onSubmitRsvp(entry);
    setInlineSubmitted(entry);
    setRsvpError('');
  };

  const eventOptions = [
    content.welcomeEventTitle || 'Welcome Sunset Reception',
    `${t.weddingDayLabel} · ${content.venueName}`,
  ];

  const handleNextStory = () => {
    if (stories.length <= 1) return;
    setStoryDirection(1);
    setStoryIndex((prev) => (prev + 1) % stories.length);
  };

  const handlePrevStory = () => {
    if (stories.length <= 1) return;
    setStoryDirection(-1);
    setStoryIndex((prev) => (prev - 1 + stories.length) % stories.length);
  };

  return (
    <div className="paper-grain relative w-full max-w-full overflow-x-hidden bg-gradient-to-b from-[#F4E7DC] via-[#FAF4EC] to-[#F6EEE5] text-[#6B5147]">
      {/* Seamless soft top petal-to-paper botanical blend */}
      <div
        className="pointer-events-none h-10 w-full bg-gradient-to-b from-[#DFB8B0]/45 via-[#F4E7DC]/80 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto flex w-full max-w-[520px] flex-col gap-9 px-5 pt-2 pb-28">
        {/* ============================================================
            CHAPTER 1: POETIC INVITATION NOTE, FAMILIES & 3D FLIP COUNTDOWN
           ============================================================ */}
        <OrigamiFolioSection
          id="chapter-countdown"
          className="relative overflow-hidden rounded-[26px] border border-[#C7A56B]/55 bg-[#FCF8F3]/95 px-5 py-8 text-center shadow-[0_14px_34px_rgba(107,81,71,0.08)]"
        >
          <CornerBlossomCluster
            position="top-left"
            className="pointer-events-none absolute -top-2 -left-2 h-20 w-20 opacity-85"
          />
          <CornerBlossomCluster
            position="bottom-right"
            className="pointer-events-none absolute -right-2 -bottom-2 h-20 w-20 opacity-85"
          />

          {content.monogram.trim() && (
            <motion.span
              animate={
                prefersReducedMotion
                  ? undefined
                  : { rotateY: [-8, 8, -8], y: [0, -2, 0] }
              }
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
              className="font-script inline-block bg-gradient-to-b from-[#B38E52] via-[#C7A56B] to-[#9E7840] bg-clip-text text-[2.1rem] leading-none text-transparent"
            >
              {content.monogram}
            </motion.span>
          )}

          {/* Poetic Opening Stanzas */}
          <div className="font-editorial mx-auto mt-3 max-w-[29ch] space-y-1.5 text-[0.95rem] leading-[1.5] italic text-[#6B5147]">
            {content.introStanzaOne.trim() && (
              <p className="whitespace-pre-line">{content.introStanzaOne}</p>
            )}
            {content.introStanzaTwo.trim() && (
              <p className="whitespace-pre-line">{content.introStanzaTwo}</p>
            )}
          </div>

          <GoldFiligreeDivider className="mx-auto my-5 h-3.5 w-36" />

          <h2 className="font-script text-[1.95rem] leading-tight text-[#8C4F50]">
            {t.togetherWithFamilies}
          </h2>

          <div className="font-editorial mt-2 space-y-0.5 text-[0.95rem] italic text-[#6B5147]">
            {content.familiesLineOne.trim() && <p>{content.familiesLineOne}</p>}
            {content.familiesLineTwo.trim() && <p>{content.familiesLineTwo}</p>}
          </div>

          {/* True 3D Split-Flap Origami Countdown */}
          <div className="mt-6" aria-label="Wedding countdown">
            {countdown.reached ? (
              <p className="font-editorial text-lg font-semibold italic text-[#8C4F50]">
                {t.countdownCelebrationArrived}
              </p>
            ) : (
              <div className="grid grid-cols-4 gap-2">
                <OrigamiFlipTile value={countdown.days} label={t.days} />
                <OrigamiFlipTile value={countdown.hours} label={t.hours} />
                <OrigamiFlipTile value={countdown.minutes} label={t.minutes} />
                <OrigamiFlipTile value={countdown.seconds} label={t.seconds} />
              </div>
            )}
          </div>
        </OrigamiFolioSection>

        {/* ============================================================
            CHAPTER 2: OUR LOVE STORY — 3D PAGE-TURNING KEEPSAKE DECK
           ============================================================ */}
        {activeStory && (
          <OrigamiFolioSection
            id="chapter-story"
            className="relative overflow-hidden rounded-[26px] border border-[#C7A56B]/55 bg-[#FAF4EB] px-5 py-7 text-center shadow-[0_14px_34px_rgba(107,81,71,0.08)]"
          >
            <p className="font-ui text-[10px] font-medium tracking-[0.2em] text-[#9E7840] uppercase">
              {t.loveStoryKicker}
            </p>
            <h2 className="font-script mt-1 text-[2.25rem] leading-tight text-[#8C4F50]">
              {t.loveStoryTitle}
            </h2>

            {/* Stacked 3D Perspective Keepsake Postcard Deck */}
            <div
              className="relative mx-auto mt-5 max-w-[320px]"
              style={{ perspective: 1100 }}
            >
              {/* Back fanned 3D stationery sheets creating physical depth */}
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { rotateZ: [2.8, 3.6, 2.8], y: [0, 1.5, 0] }
                }
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-x-3 top-2 -bottom-2 rounded-2xl border border-[#C7A56B]/40 bg-[#F3E5D8] shadow-xs"
              />
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { rotateZ: [-2.2, -2.9, -2.2], y: [0, -1, 0] }
                }
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-x-2 top-1 -bottom-1 rounded-2xl border border-[#C7A56B]/45 bg-[#F8EFE5] shadow-xs"
              />

              <AnimatePresence mode="wait" custom={storyDirection}>
                <motion.button
                  key={activeStory.id}
                  type="button"
                  onClick={handleNextStory}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : {
                          opacity: 0,
                          rotateY: storyDirection * 58,
                          x: storyDirection * 32,
                          scale: 0.94,
                        }
                  }
                  animate={{ opacity: 1, rotateY: 0, x: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          rotateY: -storyDirection * 58,
                          x: -storyDirection * 32,
                          scale: 0.94,
                        }
                  }
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { rotateX: 3, rotateY: -3, y: -3 }
                  }
                  transition={{ duration: 0.48, ease: EASE_PAPER }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="paper-grain relative z-10 block w-full rounded-2xl border border-[#C7A56B]/75 bg-[#FCF8F3] px-5 py-6 text-center shadow-[0_14px_30px_rgba(107,81,71,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A56B]"
                >
                  {/* Origami folded corner accent */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 right-0 h-9 w-9 rounded-tr-2xl bg-gradient-to-bl from-[#DFA8A4]/50 via-[#EACDB4]/30 to-transparent"
                  />

                  <div className="flex items-center justify-center gap-2 text-[11px] font-medium tracking-[0.16em] text-[#9E7840] uppercase">
                    <span>{activeStory.chapter}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{activeStory.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeStory.location}</span>
                  </div>

                  <h3 className="font-editorial mt-2.5 text-xl font-semibold text-[#8C4F50]">
                    {activeStory.title}
                  </h3>

                  <GoldFiligreeDivider className="mx-auto my-3 h-3 w-28" />

                  <p className="font-editorial text-[0.94rem] leading-relaxed italic text-[#6B5147]">
                    “{activeStory.story}”
                  </p>
                </motion.button>
              </AnimatePresence>
            </div>

            {/* Clean Story Navigation Controls */}
            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={handlePrevStory}
                aria-label="Previous story chapter"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C7A56B]/75 bg-[#FCF8F3] text-[#6B5147] transition-all hover:scale-105 hover:bg-[#EFE2D5] active:scale-95"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div
                className="flex items-center gap-1.5"
                role="tablist"
                aria-label="Story chapters"
              >
                {stories.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === storyIndex}
                    aria-label={`Chapter ${item.chapter}: ${item.title}`}
                    onClick={() => {
                      setStoryDirection(idx >= storyIndex ? 1 : -1);
                      setStoryIndex(idx);
                    }}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === storyIndex
                        ? 'w-6 bg-[#8C4F50]'
                        : 'w-2 bg-[#C7A56B]/55 hover:bg-[#C7A56B]'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNextStory}
                aria-label="Next story chapter"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C7A56B]/75 bg-[#FCF8F3] text-[#6B5147] transition-all hover:scale-105 hover:bg-[#EFE2D5] active:scale-95"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <p className="font-ui mt-2 text-[10px] text-[#9B7E72]">
              {t.tapCardHint}
            </p>
          </OrigamiFolioSection>
        )}

        {/* ============================================================
            CHAPTER 3: THE DETAILS (3D WATERCOLOR RECEPTION & WEDDING DAY)
           ============================================================ */}
        <OrigamiFolioSection
          id="chapter-details"
          className="relative overflow-hidden rounded-[26px] border border-[#C7A56B]/60 bg-[#FCF8F3] px-5 py-7 text-center shadow-[0_14px_34px_rgba(107,81,71,0.09)]"
        >
          {/* Woven artisanal stationery gold pinstripes */}
          <div
            className="pointer-events-none absolute inset-y-0 left-3.5 w-[1px] bg-[#C7A56B]/22"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-3.5 w-[1px] bg-[#C7A56B]/22"
            aria-hidden="true"
          />

          <p className="font-ui text-[10px] font-medium tracking-[0.2em] text-[#9E7840] uppercase">
            {t.theDetailsSubtitle}
          </p>
          <h2 className="font-script mt-1 text-[2.25rem] leading-tight text-[#8C4F50]">
            {t.theDetailsTitle}
          </h2>

          {/* Hand-Painted Lakeside Welcome Reception 3D Watercolor */}
          <div className="mt-4 px-1">
            <WatercolorPlate
              src={PETAL_ATELIER_WATERCOLOR_ASSETS.aperitivo}
              alt="Hand-painted watercolor of a lakeside sunset reception terrace with champagne coupes and blush parasol"
              aspectClass="aspect-[4/3]"
              floatAnimation
              fallback={<AperitivoTerraceIllustration className="h-20 w-28" />}
            />
          </div>

          <div className="mt-3 flex flex-col items-center px-3">
            <h3 className="font-script text-[1.85rem] leading-none text-[#6B5147]">
              {content.welcomeEventTitle}
            </h3>
            <p className="font-editorial mt-2 text-sm font-semibold tracking-[0.06em] text-[#8C4F50] uppercase">
              {content.welcomeEventVenue}
            </p>
            <p className="font-editorial mt-0.5 text-sm text-[#6B5147] tabular-nums">
              {content.welcomeEventDate}
            </p>
            {content.welcomeEventNote.trim() && (
              <p className="font-editorial mt-1 max-w-[26ch] text-xs italic text-[#8A6D62]">
                {content.welcomeEventNote}
              </p>
            )}
          </div>

          <GoldFiligreeDivider className="mx-auto my-5 h-3.5 w-36" />

          {/* Main Wedding Day Details */}
          <div className="flex flex-col items-center px-3 pb-1">
            <h3 className="font-script text-[1.9rem] leading-none text-[#6B5147]">
              {t.weddingDayLabel}
            </h3>
            <p className="font-editorial mt-2 text-base font-semibold tracking-[0.05em] text-[#8C4F50] uppercase">
              {content.venueName}
            </p>
            <p className="font-editorial mt-0.5 text-sm font-medium text-[#6B5147] tabular-nums">
              {content.weddingDate}
            </p>
            <p className="font-editorial text-xs italic text-[#8A6D62]">
              {content.weddingTime} · {content.venueLocation}
            </p>

            {content.additionalMessage.trim() && (
              <p className="font-editorial mt-2.5 max-w-[26ch] whitespace-pre-line text-xs italic text-[#7B6056]">
                {content.additionalMessage}
              </p>
            )}

            {content.celebrationDetails.trim() && (
              <p className="font-editorial mt-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#9E7840]">
                {content.celebrationDetails}
              </p>
            )}

            {/* Quick Action Controls */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              {content.rsvpEnabled && (
                <motion.button
                  type="button"
                  onClick={onOpenRsvp}
                  whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.03 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="font-editorial inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#C7A56B] bg-gradient-to-b from-[#98595A] to-[#8C4F50] px-5 py-2 text-xs font-semibold tracking-[0.14em] whitespace-nowrap text-[#F6EEE5] uppercase shadow-[0_8px_20px_rgba(140,79,80,0.28)]"
                >
                  <Heart className="h-3.5 w-3.5" />
                  <span>{t.rsvpButton}</span>
                </motion.button>
              )}

              <motion.a
                href={venueMapsHref}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                className="font-editorial inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#C7A56B]/85 bg-[#FAF4EC] px-4 py-2 text-xs font-semibold tracking-[0.1em] whitespace-nowrap text-[#6B5147] uppercase transition-colors hover:bg-[#EFE2D5]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#8C4F50]" />
                <span>{t.viewLocation}</span>
              </motion.a>
            </div>
          </div>
        </OrigamiFolioSection>

        {/* ============================================================
            CHAPTER 4: THE CELEBRATIONS — 3D VILLA WATERCOLOR & TIMELINE
           ============================================================ */}
        <OrigamiFolioSection
          id="chapter-celebrations"
          className="relative overflow-hidden rounded-[26px] border border-[#C7A56B]/55 bg-[#FCF8F3]/95 px-5 py-7 text-center shadow-[0_14px_34px_rgba(107,81,71,0.08)]"
        >
          <h2 className="font-script text-[2.25rem] leading-tight text-[#8C4F50]">
            {t.theCelebrationsTitle}
          </h2>
          <p className="font-ui mt-0.5 text-[10px] font-medium tracking-[0.2em] text-[#9E7840] uppercase">
            {t.celebrationKicker}
          </p>

          {/* Hand-Painted Villa Balbiano 3D Watercolor */}
          <div className="my-3.5">
            <WatercolorPlate
              src={PETAL_ATELIER_WATERCOLOR_ASSETS.villaComo}
              alt="Hand-painted watercolor of Villa Balbiano by the lake framed by blush cherry blossoms"
              aspectClass="aspect-[4/3]"
              cropEdge
              floatAnimation
              fallback={
                <LakeComoVillaIllustration className="mx-auto h-auto w-full max-w-[270px]" />
              }
            />
          </div>

          <h3 className="font-editorial text-xl font-semibold tracking-[0.03em] text-[#6B5147]">
            {content.venueName}
          </h3>
          <p className="font-editorial mt-0.5 text-sm italic text-[#8A6D62]">
            {t.programmeSubtitle}
          </p>

          {/* Animated Scroll-Growing Champagne Gold Stem + 3D Rotating Origami Diamond Stops */}
          <div className="relative mt-6 text-left" style={{ perspective: 900 }}>
            <motion.div
              initial={prefersReducedMotion ? { scaleY: 1 } : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.1, ease: EASE_PAPER }}
              style={{ transformOrigin: 'top' }}
              className="pointer-events-none absolute top-3 bottom-3 left-[15px] w-[1px] bg-gradient-to-b from-[#C7A56B]/30 via-[#C7A56B] to-[#C7A56B]/30"
              aria-hidden="true"
            />

            <ul className="space-y-2.5">
              {content.timeline.map((item, idx) => {
                const isActive = activeTimelineId === item.id;
                return (
                  <motion.li
                    key={item.id}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, x: -16, rotateY: -12 }
                    }
                    whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                    viewport={{ once: true, amount: 0.28 }}
                    transition={{
                      delay: prefersReducedMotion ? 0 : idx * 0.08,
                      duration: 0.58,
                      ease: EASE_PAPER,
                    }}
                  >
                    <motion.button
                      type="button"
                      onClick={() => setActiveTimelineId(item.id)}
                      whileHover={
                        prefersReducedMotion ? undefined : { x: 4, rotateY: 2 }
                      }
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      className={`group relative flex w-full items-start gap-3.5 rounded-2xl border px-3 py-3 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A56B] ${
                        isActive
                          ? 'border-[#C7A56B]/85 bg-[#F6EEE5] shadow-[0_8px_20px_rgba(140,79,80,0.11)]'
                          : 'border-transparent bg-transparent hover:border-[#DFCBB9]/70 hover:bg-[#FAF4EC]/70'
                      }`}
                    >
                      {/* 3D Spinning Origami Diamond Marker */}
                      <motion.span
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : {
                                rotateY: isActive ? 180 : 0,
                                rotateZ: 45,
                                scale: isActive ? 1.2 : 1,
                              }
                        }
                        transition={{ duration: 0.45, ease: EASE_PAPER }}
                        className={`relative z-10 mt-1 flex h-3.5 w-3.5 shrink-0 items-center justify-center border ${
                          isActive
                            ? 'border-[#C7A56B] bg-[#8C4F50]'
                            : 'border-[#C7A56B] bg-[#FAF5EE] group-hover:bg-[#EACDB4]'
                        }`}
                        aria-hidden="true"
                      />

                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-editorial text-base font-semibold text-[#6B5147]">
                            {item.title}
                          </span>
                          <span className="font-ui shrink-0 text-[11px] font-medium text-[#8C4F50] tabular-nums">
                            {item.time}
                          </span>
                        </div>
                        <p className="font-editorial mt-0.5 text-[0.86rem] leading-snug italic text-[#7D6156]">
                          {item.subtitle}
                        </p>
                      </div>
                    </motion.button>
                  </motion.li>
                );
              })}
            </ul>
          </div>

          <div className="mt-6 flex justify-center">
            <a
              href={venueMapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-editorial inline-flex min-h-[44px] items-center gap-2 border-b border-[#C7A56B] px-3 py-2 text-xs font-semibold tracking-[0.18em] text-[#8C4F50] uppercase transition-colors hover:text-[#6B5147]"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>{t.viewOnMap}</span>
            </a>
          </div>
        </OrigamiFolioSection>

        {/* ============================================================
            CHAPTER 5: DRESS CODE — 3D SILK PETAL SWATCH FAN
           ============================================================ */}
        <OrigamiFolioSection
          id="chapter-dress-code"
          className="relative overflow-hidden rounded-[26px] border border-[#C7A56B]/55 bg-[#FAF4EB] px-5 py-7 text-center shadow-[0_14px_34px_rgba(107,81,71,0.08)]"
        >
          <p className="font-ui text-[10px] font-medium tracking-[0.2em] text-[#9E7840] uppercase">
            {t.dressCodeKicker}
          </p>
          <h2 className="font-script mt-1 text-[2.25rem] leading-tight text-[#8C4F50]">
            {t.dressCodeTitle}
          </h2>
          <p className="font-editorial mt-1 text-lg font-semibold italic text-[#6B5147]">
            {content.dressCodeTitle}
          </p>

          {/* Hand-Painted Garden Formal Fashion 3D Watercolor */}
          <div className="my-3.5">
            <WatercolorPlate
              src={PETAL_ATELIER_WATERCOLOR_ASSETS.dressCode}
              alt="Hand-painted fashion watercolor of guests in garden formal blush, peach, champagne, and olive sage attire"
              aspectClass="aspect-[16/9]"
              fallback={
                <DressCodeAccessoriesIllustration className="mx-auto h-14 w-56 opacity-90" />
              }
            />
          </div>

          <p className="font-editorial mx-auto max-w-[30ch] text-sm leading-relaxed text-[#7D6156]">
            {content.dressCodeSubtitle}
          </p>

          {/* Interactive 3D Origami Petal Silk Swatch Fan */}
          <div className="mt-5" style={{ perspective: 850 }}>
            <div
              className="flex items-end justify-center gap-2 py-2"
              role="radiogroup"
              aria-label="Dress code color palette"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {DRESS_CODE_SWATCHES.map((swatch, index) => {
                const selected = swatch.id === activeSwatch.id;
                const offset = index - 2.5;
                return (
                  <motion.button
                    key={swatch.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    aria-label={swatch.name}
                    onClick={() => setActiveSwatchId(swatch.id)}
                    animate={{
                      y: selected ? -12 : 0,
                      scale: selected ? 1.18 : 1,
                      rotateZ: selected ? 0 : offset * 4.5,
                      rotateY: selected ? 0 : offset * -9,
                      z: selected ? 26 : 0,
                    }}
                    whileHover={
                      prefersReducedMotion
                        ? undefined
                        : { y: selected ? -14 : -6, rotateY: 0 }
                    }
                    transition={{ type: 'spring', stiffness: 310, damping: 20 }}
                    className={`relative flex h-12 w-10 shrink-0 items-center justify-center rounded-t-[20px] rounded-b-[8px] border shadow-[0_8px_16px_rgba(107,81,71,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A56B] ${
                      selected
                        ? 'z-10 border-[#C7A56B] ring-2 ring-[#C7A56B]/50'
                        : 'border-[#C7A56B]/45'
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  >
                    <span
                      className="pointer-events-none absolute inset-y-1 left-1/2 w-[1px] -translate-x-1/2 bg-white/35"
                      aria-hidden="true"
                    />
                  </motion.button>
                );
              })}
            </div>

            <div style={{ perspective: 700 }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSwatch.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, rotateX: 34, y: 8 }
                  }
                  animate={{ opacity: 1, rotateX: 0, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, rotateX: -28, y: -6 }
                  }
                  transition={{ duration: 0.3, ease: EASE_PAPER }}
                  className="mt-3 rounded-2xl border border-[#DFCBB9]/80 bg-[#FCF8F3] px-4 py-3 shadow-xs"
                >
                  <div className="flex items-center justify-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full border border-black/10"
                      style={{ backgroundColor: activeSwatch.hex }}
                      aria-hidden="true"
                    />
                    <span className="font-editorial text-sm font-semibold text-[#6B5147]">
                      {activeSwatch.name}
                    </span>
                  </div>
                  <p className="font-editorial mt-1 text-xs italic text-[#7D6156]">
                    {activeSwatch.fabricNote}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="font-ui mt-2 text-[10px] text-[#9B7E72]">
              {t.tapSwatchHint}
            </p>
          </div>
        </OrigamiFolioSection>

        {/* ============================================================
            CHAPTER 6: WHERE TO STAY (3D WATERCOLOR & TILTING HOTEL CARDS)
           ============================================================ */}
        <OrigamiFolioSection
          id="chapter-stay"
          className="relative overflow-hidden rounded-[26px] border border-[#C7A56B]/55 bg-[#FCF8F3]/95 px-5 py-7 text-center shadow-[0_14px_34px_rgba(107,81,71,0.08)]"
        >
          <h2 className="font-script text-[2.25rem] leading-tight text-[#8C4F50]">
            {t.whereToStayTitle}
          </h2>
          <p className="font-ui mt-0.5 text-[10px] font-medium tracking-[0.18em] text-[#9E7840] uppercase">
            {t.whereToStayKicker}
          </p>

          {/* Hand-Painted Lakeside Boutique Hotel 3D Watercolor */}
          <div className="my-3.5">
            <WatercolorPlate
              src={PETAL_ATELIER_WATERCOLOR_ASSETS.lakeHotel}
              alt="Hand-painted watercolor of a lakeside boutique hotel with striped blush awnings and classic wooden boat"
              aspectClass="aspect-[4/3]"
              floatAnimation
              fallback={<LakeHotelIllustration className="mx-auto h-24 w-52" />}
            />
          </div>

          <p className="font-editorial mx-auto max-w-[30ch] text-sm leading-relaxed italic text-[#7D6156]">
            {content.stayIntro}
          </p>

          <div className="mt-5 space-y-3 text-left">
            {content.hotels.map((hotel) => (
              <Interactive3DTiltCard key={hotel.id} intensity={6}>
                <div className="rounded-2xl border border-[#E5D5C6] bg-[#FAF4EC]/90 px-4 py-3.5 shadow-[0_6px_18px_rgba(107,81,71,0.06)] transition-shadow hover:border-[#C7A56B]/75 hover:shadow-[0_12px_24px_rgba(107,81,71,0.11)]">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-editorial text-base font-semibold text-[#6B5147]">
                        {hotel.name}
                      </h3>
                      <p className="font-ui mt-0.5 text-[11px] text-[#9E7840]">
                        {hotel.distance}
                      </p>
                    </div>
                    <a
                      href={hotel.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-ui inline-flex min-h-[38px] shrink-0 items-center gap-1 rounded-full border border-[#C7A56B]/70 bg-[#FCF9F4] px-3 text-[11px] font-medium text-[#8C4F50] transition-colors hover:bg-[#EFE2D5]"
                    >
                      <span>{t.viewOnMap}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <p className="font-editorial mt-1.5 text-xs italic text-[#7D6156]">
                    {hotel.note}
                  </p>
                </div>
              </Interactive3DTiltCard>
            ))}
          </div>
        </OrigamiFolioSection>

        {/* ============================================================
            CHAPTER 7: WEDDING GIFT — TRUE 3D HINGED UNFOLDING ENVELOPE
           ============================================================ */}
        <OrigamiFolioSection
          id="chapter-gift"
          className="relative overflow-hidden rounded-[26px] border border-[#C7A56B]/55 bg-[#FAF4EB] px-5 py-7 text-center shadow-[0_14px_34px_rgba(107,81,71,0.08)]"
        >
          <CornerBlossomCluster
            position="top-left"
            className="pointer-events-none absolute -top-2 -left-2 h-18 w-18 opacity-80"
          />
          <CornerBlossomCluster
            position="bottom-right"
            className="pointer-events-none absolute -right-2 -bottom-2 h-18 w-18 opacity-80"
          />

          <h2 className="font-script text-[2.25rem] leading-tight text-[#8C4F50]">
            {t.weddingGiftTitle}
          </h2>
          <p className="font-editorial mx-auto mt-2 max-w-[26ch] text-base italic text-[#6B5147]">
            {content.giftHeadline}
          </p>
          <p className="font-editorial mx-auto mt-1.5 max-w-[30ch] text-xs leading-relaxed text-[#7D6156]">
            {content.giftNote}
          </p>

          <div className="mt-4 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setGiftEnvelopeOpen((prev) => !prev)}
              aria-expanded={giftEnvelopeOpen}
              className="group flex flex-col items-center rounded-2xl p-2 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A56B]"
            >
              <OrigamiGiftEnvelope3D opened={giftEnvelopeOpen} />
              <span className="font-ui mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#8C4F50]">
                <Sparkles className="h-3 w-3 text-[#C7A56B]" />
                <span>
                  {giftEnvelopeOpen ? t.tapToFoldGift : t.tapToUnfoldGift}
                </span>
              </span>
            </button>

            <AnimatePresence initial={false}>
              {giftEnvelopeOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0, rotateX: -24 }}
                  animate={{ opacity: 1, height: 'auto', rotateX: 0 }}
                  exit={{ opacity: 0, height: 0, rotateX: -24 }}
                  transition={{ duration: 0.45, ease: EASE_PAPER }}
                  style={{ transformOrigin: 'top center' }}
                  className="w-full overflow-hidden"
                >
                  <div className="mt-3 rounded-2xl border border-[#C7A56B]/65 bg-[#FCF8F3] px-4 py-4 shadow-xs">
                    <p className="font-editorial text-sm font-semibold text-[#6B5147]">
                      {content.giftRegistryLabel}
                    </p>
                    <p className="font-ui mt-1.5 break-words text-xs text-[#7D6156] tabular-nums">
                      {content.giftRegistryDetails}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        void handleCopyText(
                          'gift-details',
                          content.giftRegistryDetails,
                        )
                      }
                      className="font-ui mt-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#C7A56B] bg-[#F6EEE5] px-4 py-1.5 text-xs font-medium text-[#8C4F50] transition-colors hover:bg-[#EFE2D5]"
                    >
                      {copiedKey === 'gift-details' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#7A8664]" />
                          <span>{t.copiedLabel}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{t.copyDetails}</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </OrigamiFolioSection>

        {/* ============================================================
            CHAPTER 8: INLINE 3D ORIGAMI SEAL RSVP + SONG REQUEST
           ============================================================ */}
        {content.rsvpEnabled && (
          <OrigamiFolioSection
            id="chapter-rsvp"
            className="relative overflow-hidden rounded-[26px] border border-[#C7A56B]/65 bg-[#FCF8F3] px-5 py-7 shadow-[0_16px_38px_rgba(107,81,71,0.1)]"
          >
            <div
              className="flex flex-col items-center text-center"
              style={{ perspective: 700 }}
            >
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { rotateY: [-10, 10, -10], y: [0, -4, 0] }
                }
                transition={{
                  duration: 6.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <OrigamiRsvpSealIllustration className="h-24 w-24" />
              </motion.div>
              <h2 className="font-editorial mt-2 text-2xl font-semibold text-[#6B5147]">
                {t.rsvpSectionTitle}
              </h2>
              {content.rsvpDeadline.trim() && (
                <p className="font-editorial mt-0.5 text-sm italic text-[#8C4F50]">
                  {content.rsvpDeadline}
                </p>
              )}
            </div>

            <GoldFiligreeDivider className="mx-auto my-4 h-3.5 w-40" />

            {inlineSubmitted ? (
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, rotateY: -90, scale: 0.9 }
                }
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                transition={{ duration: 0.6, ease: EASE_PAPER }}
                className="flex flex-col items-center py-3 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C7A56B] bg-[#8C4F50] text-[#F6EEE5] shadow-md">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="font-editorial mt-3 text-xl font-semibold text-[#6B5147]">
                  {t.thankYouTitle}, {inlineSubmitted.guestName}
                </h3>
                <p className="font-editorial mt-1.5 max-w-[28ch] text-sm italic text-[#7D6156]">
                  {inlineSubmitted.attending === 'yes'
                    ? `Your response for ${inlineSubmitted.guestCount} ${
                        inlineSubmitted.guestCount === 1 ? 'guest' : 'guests'
                      } is lovingly recorded.`
                    : 'Thank you for letting us know. You will be warmly in our hearts.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setInlineSubmitted(null);
                    setGuestName('');
                    setSongRequest('');
                    setMessage('');
                  }}
                  className="font-ui mt-4 min-h-[42px] rounded-full border border-[#C7A56B]/80 bg-[#FAF4EC] px-5 py-2 text-xs font-medium text-[#6B5147] transition-colors hover:bg-[#EFE2D5]"
                >
                  Send Another Response
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleInlineRsvpSubmit} className="space-y-4">
                <div>
                  <span className="font-editorial block text-sm font-semibold text-[#6B5147]">
                    {t.rsvpQuestion}
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setAttending('yes')}
                      aria-pressed={attending === 'yes'}
                      className={`font-editorial min-h-[44px] rounded-xl border px-3 py-2 text-sm font-semibold transition-all ${
                        attending === 'yes'
                          ? 'border-[#C7A56B] bg-[#8C4F50] text-[#F6EEE5]'
                          : 'border-[#DFCBB9] bg-[#FAF4EC] text-[#6B5147] hover:border-[#C7A56B]'
                      }`}
                    >
                      {t.acceptLabel}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending('no')}
                      aria-pressed={attending === 'no'}
                      className={`font-editorial min-h-[44px] rounded-xl border px-3 py-2 text-sm font-semibold transition-all ${
                        attending === 'no'
                          ? 'border-[#C7A56B] bg-[#6B5147] text-[#F6EEE5]'
                          : 'border-[#DFCBB9] bg-[#FAF4EC] text-[#6B5147] hover:border-[#C7A56B]'
                      }`}
                    >
                      {t.declineLabel}
                    </button>
                  </div>
                </div>

                {attending === 'yes' && (
                  <>
                    <div>
                      <span className="font-ui block text-xs font-medium text-[#6B5147]">
                        {t.whichEventsLabel}
                      </span>
                      <div className="mt-1.5 space-y-2">
                        {eventOptions.map((ev) => {
                          const checked = selectedEvents.includes(ev);
                          return (
                            <button
                              key={ev}
                              type="button"
                              role="checkbox"
                              aria-checked={checked}
                              onClick={() => toggleEventOption(ev)}
                              className={`flex min-h-[44px] w-full items-center gap-3 rounded-xl border px-3.5 py-2 text-left transition-colors ${
                                checked
                                  ? 'border-[#C7A56B] bg-[#F6EEE5]'
                                  : 'border-[#E5D5C6] bg-[#FAF4EC]/60'
                              }`}
                            >
                              <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                                  checked
                                    ? 'border-[#8C4F50] bg-[#8C4F50] text-[#F6EEE5]'
                                    : 'border-[#C7A56B] bg-[#FCF9F4]'
                                }`}
                              >
                                {checked && <Check className="h-3.5 w-3.5" />}
                              </span>
                              <span className="font-editorial text-sm font-medium text-[#6B5147]">
                                {ev}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-[#E5D5C6] bg-[#FAF4EC] px-3.5 py-2.5">
                      <span className="font-ui text-xs font-medium text-[#6B5147]">
                        {t.guestCountLabel}
                      </span>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() =>
                            setGuestCount((prev) => Math.max(1, prev - 1))
                          }
                          disabled={guestCount <= 1}
                          aria-label="Decrease guests"
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C7A56B]/70 bg-[#FCF9F4] text-[#6B5147] disabled:opacity-40"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="font-editorial min-w-[2ch] text-center text-lg font-semibold text-[#6B5147] tabular-nums">
                          {guestCount}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setGuestCount((prev) => Math.min(maxGuests, prev + 1))
                          }
                          disabled={guestCount >= maxGuests}
                          aria-label="Increase guests"
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C7A56B]/70 bg-[#FCF9F4] text-[#6B5147] disabled:opacity-40"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Signature Dancefloor Song Request */}
                    <div>
                      <label
                        htmlFor="inline-rsvp-song"
                        className="font-ui flex items-center gap-1.5 text-xs font-medium text-[#6B5147]"
                      >
                        <Music className="h-3.5 w-3.5 text-[#C7A56B]" />
                        <span>{t.songRequestLabel}</span>
                      </label>
                      <input
                        id="inline-rsvp-song"
                        type="text"
                        value={songRequest}
                        onChange={(e) => setSongRequest(e.target.value)}
                        placeholder={t.songRequestPlaceholder}
                        className="font-ui mt-1 min-h-[44px] w-full rounded-xl border border-[#DFCBB9] bg-[#FAF4EC] px-3.5 text-sm text-[#6B5147] placeholder:text-[#A48A7E] focus:border-[#C7A56B] focus:outline-none"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label
                    htmlFor="inline-rsvp-name"
                    className="font-ui block text-xs font-medium text-[#6B5147]"
                  >
                    {t.guestNameLabel}
                  </label>
                  <input
                    id="inline-rsvp-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => {
                      setGuestName(e.target.value);
                      if (rsvpError) setRsvpError('');
                    }}
                    placeholder="Oliver & Clara Bennett"
                    className="font-ui mt-1 min-h-[44px] w-full rounded-xl border border-[#DFCBB9] bg-[#FAF4EC] px-3.5 text-sm text-[#6B5147] placeholder:text-[#A48A7E] focus:border-[#C7A56B] focus:outline-none"
                  />
                  {rsvpError && (
                    <p className="font-ui mt-1 text-xs text-[#8C4F50]" role="alert">
                      {rsvpError}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inline-rsvp-msg"
                    className="font-ui block text-xs font-medium text-[#6B5147]"
                  >
                    {t.messageLabel}
                  </label>
                  <textarea
                    id="inline-rsvp-msg"
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Dietary preferences or a warm note for the couple..."
                    className="font-ui mt-1 w-full resize-none rounded-xl border border-[#DFCBB9] bg-[#FAF4EC] px-3.5 py-2 text-sm text-[#6B5147] placeholder:text-[#A48A7E] focus:border-[#C7A56B] focus:outline-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={prefersReducedMotion ? undefined : { y: -1.5 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  className="font-editorial flex min-h-[48px] w-full items-center justify-center rounded-full border border-[#C7A56B] bg-gradient-to-b from-[#98595A] to-[#8C4F50] px-6 py-3 text-sm font-semibold tracking-[0.14em] text-[#F6EEE5] uppercase shadow-[0_8px_22px_rgba(140,79,80,0.26)] transition-all hover:brightness-105"
                >
                  {t.confirmResponse}
                </motion.button>
              </form>
            )}
          </OrigamiFolioSection>
        )}

        {/* ============================================================
            CHAPTER 9: 3D FLOATING BOTANICAL MONOGRAM FINALE (ENGLISH ONLY)
           ============================================================ */}
        <OrigamiFolioSection
          id="chapter-finale"
          className="relative overflow-hidden rounded-[26px] border border-[#C7A56B]/45 bg-[#FCF8F3]/95 px-5 py-8 text-center shadow-[0_14px_32px_rgba(107,81,71,0.08)]"
        >
          <p className="font-ui text-[10px] font-medium tracking-[0.22em] text-[#9E7840] uppercase">
            {t.finaleKicker}
          </p>

          {/* Floating 3D Watercolor Floral Crest Medallion */}
          <div className="origami-3d-stage relative mx-auto my-5 flex h-40 w-40 items-center justify-center">
            <div className="animate-crest-3d origami-preserve-3d relative flex h-full w-full items-center justify-center">
              {!footerCrestFailed && (
                <img
                  src={PETAL_ATELIER_WATERCOLOR_ASSETS.floralCrest}
                  alt=""
                  referrerPolicy="no-referrer"
                  onError={() => setFooterCrestFailed(true)}
                  className="pointer-events-none absolute inset-0 h-full w-full scale-[1.24] rounded-full object-cover opacity-85 mix-blend-multiply"
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(circle, rgba(0,0,0,1) 52%, rgba(0,0,0,0) 72%)',
                    maskImage:
                      'radial-gradient(circle, rgba(0,0,0,1) 52%, rgba(0,0,0,0) 72%)',
                  }}
                />
              )}
              <span
                className="font-script relative z-10 text-4xl text-[#8C4F50] drop-shadow-[0_2px_4px_rgba(252,248,243,0.95)]"
                style={{ transform: 'translateZ(26px)' }}
              >
                {content.monogram || 'S & M'}
              </span>
            </div>
          </div>

          <p className="font-editorial mx-auto max-w-[28ch] text-sm italic text-[#7D6156]">
            {t.finaleCaption}
          </p>

          <p className="font-editorial mt-2 text-xs tracking-[0.14em] text-[#8A6D62] uppercase">
            {content.venueName} · {content.venueLocation}
          </p>

          {onReplayOpening && (
            <div className="mt-5 flex justify-center">
              <motion.button
                type="button"
                onClick={onReplayOpening}
                whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                className="font-ui inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#C7A56B]/85 bg-[#FAF4EC] px-5 py-2 text-xs font-medium tracking-[0.06em] text-[#8C4F50] shadow-xs transition-colors hover:bg-[#EFE2D5]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{t.replayBloomLabel}</span>
              </motion.button>
            </div>
          )}
        </OrigamiFolioSection>
      </div>
    </div>
  );
};
