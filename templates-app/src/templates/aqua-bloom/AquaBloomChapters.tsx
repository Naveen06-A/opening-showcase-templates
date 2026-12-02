import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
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
  AQUA_BLOOM_ARTWORK_ASSETS,
  buildMapsUrl,
} from '../registry';
import {
  AquaLotusCrest,
  AquaRippleDivider,
  CrystalDewdropSvg,
} from './AquaBloomArtwork';

interface AquaBloomChaptersProps {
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

const EASE_AQUA = [0.22, 1, 0.36, 1] as const;

const INK_DROP_PALETTE = [
  {
    name: 'Seafoam Celadon',
    hex: '#67B7B6',
    wash: 'rgba(103, 183, 182, 0.24)',
    note: 'Flowing silk chiffon & watery pastel linens',
  },
  {
    name: 'Coral Lotus',
    hex: '#E48A78',
    wash: 'rgba(228, 138, 120, 0.24)',
    note: 'Warm hibiscus organza & sunset silks',
  },
  {
    name: 'Porcelain Dew',
    hex: '#EAF3F2',
    wash: 'rgba(188, 224, 223, 0.32)',
    note: 'Mist ivory accents & mother-of-pearl',
  },
  {
    name: 'Lagoon Teal',
    hex: '#226368',
    wash: 'rgba(34, 99, 104, 0.2)',
    note: 'Tailored coastal suiting & evening silk',
  },
  {
    name: 'Blush Petal',
    hex: '#F2B8AA',
    wash: 'rgba(242, 184, 170, 0.28)',
    note: 'Soft peach-blush drapery & botanical shawls',
  },
] as const;

const LOTUS_PETAL_ANGLES = [-68, -40, -14, 14, 40, 68] as const;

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
 * Interactive 3D Pointer-Tilting Water-Glass Artwork Frame with live tap-ripple ring & Lightbox.
 */
const LiquidRippleFrame: React.FC<{
  src: string;
  alt: string;
  caption: string;
  plateCode: string;
  onOpenLightbox: (src: string, alt: string, caption: string) => void;
}> = ({ src, alt, caption, plateCode, onOpenLightbox }) => {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 150, damping: 18 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 150, damping: 18 });

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    tiltY.set(nx * 10);
    tiltX.set(-ny * 8);
  };

  const handleLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <motion.figure
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.24 }}
      transition={{ duration: 0.66, ease: EASE_AQUA }}
      className="origami-3d-stage mx-auto w-full max-w-[404px]"
    >
      <motion.button
        type="button"
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        onClick={() => {
          setRippleKey((k) => k + 1);
          onOpenLightbox(src, alt, caption);
        }}
        aria-label={`Inspect watercolour artwork: ${caption}`}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX: smoothTiltX,
                rotateY: smoothTiltY,
                transformStyle: 'preserve-3d',
              }
        }
        className="group relative block w-full cursor-pointer rounded-[28px] border border-[#A5D3D2]/80 bg-gradient-to-br from-[#FFFFFF] via-[#F2FAF9] to-[#E0F1F0] p-2.5 shadow-[0_20px_44px_rgba(22,60,64,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4F9697]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#DCEFED]">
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
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#EFF8F7] to-[#D4EAE8] p-6 text-center">
              <AquaLotusCrest className="h-12 w-12 opacity-80" />
              <p className="font-editorial mt-2 text-sm italic text-[#3F6467]">
                {caption}
              </p>
            </div>
          )}

          {/* Shimmering caustic water-light sweep */}
          {!prefersReducedMotion && (
            <span
              aria-hidden="true"
              className="animate-caustic-glint pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/38 to-transparent opacity-0 group-hover:opacity-100"
            />
          )}

          {rippleKey > 0 && !prefersReducedMotion && (
            <motion.span
              key={rippleKey}
              aria-hidden="true"
              initial={{ scale: 0.2, opacity: 0.8 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="pointer-events-none absolute top-1/2 left-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/80"
            />
          )}

          <span className="pointer-events-none absolute right-3 bottom-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#163C40]/72 text-[#FAFDFC] opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
            <Expand className="h-3.5 w-3.5" />
          </span>
        </div>
      </motion.button>

      <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 px-2">
        <span className="font-editorial text-sm italic text-[#3C6164]">
          {caption}
        </span>
        <span className="font-ui shrink-0 text-[10px] tracking-[0.16em] text-[#5B8E90] uppercase tabular-nums">
          {plateCode}
        </span>
      </figcaption>
    </motion.figure>
  );
};

/**
 * 3D Buoyant Translucent Water-Droplet Orb Counter hovering over an expanding ripple halo.
 */
const BuoyantOrbCounter: React.FC<{
  value: number;
  label: string;
  delaySeconds: number;
}> = ({ value, label, delaySeconds }) => {
  const formatted = String(value).padStart(2, '0');
  return (
    <div className="relative flex flex-col items-center pb-3">
      {/* Subtle 3D tilted ripple ring hovering below each floating orb */}
      <span
        aria-hidden="true"
        className="animate-water-ripple-ring pointer-events-none absolute bottom-0 left-1/2 h-10 w-16 -translate-x-1/2 rounded-full border border-[#67B7B6]/55"
        style={
          {
            '--ripple-delay': `${delaySeconds}s`,
            '--ripple-duration': '3.8s',
          } as React.CSSProperties
        }
      />

      <div
        className="animate-orb-buoyant relative flex h-[74px] w-[74px] flex-col items-center justify-center rounded-full border border-white/90 shadow-[0_12px_26px_rgba(34,99,104,0.16),inset_0_2px_6px_rgba(255,255,255,0.95)]"
        style={
          {
            '--orb-delay': `${delaySeconds}s`,
            '--orb-duration': '4.6s',
            background:
              'radial-gradient(circle at 32% 26%, rgba(255,255,255,0.98) 0%, rgba(235,248,248,0.92) 48%, rgba(190,229,228,0.82) 86%, rgba(244,210,200,0.68) 100%)',
          } as React.CSSProperties
        }
      >
        <span className="font-editorial text-[1.6rem] font-semibold leading-none text-[#163C40] tabular-nums">
          {formatted}
        </span>
        <span className="font-ui mt-1 text-[8.5px] font-semibold tracking-[0.16em] text-[#C66B5A] uppercase">
          {label}
        </span>
      </div>
    </div>
  );
};

/**
 * Spatial 3D Translucent Water-Glass Section Shell.
 */
const AquaGlassSection: React.FC<{
  id?: string;
  children: React.ReactNode;
  className?: string;
}> = ({ id, children, className = '' }) => {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.section
      id={id}
      initial={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 0, y: 26, rotateX: 5 }
      }
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.64, ease: EASE_AQUA }}
      className={className}
    >
      {children}
    </motion.section>
  );
};

export const AquaBloomChapters: React.FC<AquaBloomChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(content.weddingIsoDate),
  );

  // Interactive 3D Water-Lily Stepping-Stone Story Pond
  const stories = content.loveStory;
  const [activePondIdx, setActivePondIdx] = useState(0);
  const [pondRipplePulse, setPondRipplePulse] = useState(0);

  // Interactive Watercolour Ink-Drop Basin (Dress Code)
  const [selectedInkName, setSelectedInkName] = useState<string>(
    INK_DROP_PALETTE[0].name,
  );
  const [inkSplashKey, setInkSplashKey] = useState(0);

  // Interactive 3D Multi-Petal Blooming Water-Lotus Gift Keepsake
  const [lotusBloomed, setLotusBloomed] = useState(false);
  const [dewdropPlunging, setDewdropPlunging] = useState(false);
  const [giftCopied, setGiftCopied] = useState(false);
  const [lotusImgError, setLotusImgError] = useState(false);
  const lotusTimerRef = useRef<number | null>(null);

  // Lightbox viewer
  const [lightbox, setLightbox] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);

  // Inline RSVP form state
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

  const storyIllustrations = useMemo(
    () => [
      AQUA_BLOOM_ARTWORK_ASSETS.storyWaterGarden,
      AQUA_BLOOM_ARTWORK_ASSETS.welcomeLanternLagoon,
      AQUA_BLOOM_ARTWORK_ASSETS.couplePavilion,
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
    if (activePondIdx >= stories.length && stories.length > 0) {
      setActivePondIdx(0);
    }
  }, [stories.length, activePondIdx]);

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
      if (lotusTimerRef.current !== null) {
        window.clearTimeout(lotusTimerRef.current);
      }
    };
  }, []);

  const handleSelectPondStone = (idx: number) => {
    setActivePondIdx(idx);
    setPondRipplePulse((p) => p + 1);
  };

  const handleDropInk = (name: string) => {
    setSelectedInkName(name);
    setInkSplashKey((k) => k + 1);
  };

  const handlePlungeDewdrop = () => {
    if (lotusBloomed || dewdropPlunging) return;
    setDewdropPlunging(true);
    if (lotusTimerRef.current !== null) {
      window.clearTimeout(lotusTimerRef.current);
    }
    lotusTimerRef.current = window.setTimeout(
      () => {
        setLotusBloomed(true);
        setDewdropPlunging(false);
      },
      prefersReducedMotion ? 40 : 320,
    );
  };

  const handleFoldLotus = () => {
    if (lotusTimerRef.current !== null) {
      window.clearTimeout(lotusTimerRef.current);
    }
    setDewdropPlunging(false);
    setLotusBloomed(false);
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

  const activeStory = stories[activePondIdx] ?? stories[0];
  const activeInk =
    INK_DROP_PALETTE.find((ink) => ink.name === selectedInkName) ??
    INK_DROP_PALETTE[0];

  return (
    <div className="origami-3d-stage relative w-full max-w-full overflow-x-hidden bg-gradient-to-b from-[#E3F1F0] via-[#F2F9F8] to-[#E6F3F2] text-[#163C40]">
      {/* Ethereal seafoam transition veil from hero card */}
      <div
        className="pointer-events-none h-12 w-full bg-gradient-to-b from-[#CCE5E4]/55 via-[#E8F4F3]/80 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto flex w-full max-w-[540px] flex-col gap-12 px-5 pt-2 pb-28">
        {/* ============================================================
            CHAPTER I: 3D FLOATING WATER-ORB COUNTDOWN
           ============================================================ */}
        <AquaGlassSection
          id="aqua-countdown"
          className="relative overflow-hidden rounded-[30px] border border-[#B5DADA]/85 bg-gradient-to-b from-[#FFFFFF]/95 via-[#F7FCFB]/95 to-[#EBF6F5]/95 px-5 py-8 text-center shadow-[0_20px_48px_rgba(22,60,64,0.09)] backdrop-blur-sm"
        >
          {/* Soft watercolour aqua & coral corner washes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -left-12 h-40 w-40 rounded-full blur-2xl"
            style={{ background: 'rgba(116,185,184,0.22)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -bottom-12 h-44 w-44 rounded-full blur-2xl"
            style={{ background: 'rgba(228,138,120,0.2)' }}
          />

          <div className="relative z-10 mx-auto flex flex-col items-center">
            <AquaLotusCrest className="h-14 w-14" />

            <p className="font-ui mt-3 text-[11px] font-medium tracking-[0.2em] text-[#357D7F] uppercase">
              01 · Ripple Countdown
            </p>
            <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#163C40]">
              Until Our Waters Meet
            </h2>
            <p className="font-editorial mt-2 max-w-sm text-[15px] leading-relaxed italic text-[#3F6366]">
              Together with our beloved families, {content.familiesLineOne}{' '}
              &amp; {content.familiesLineTwo}, we joyfully welcome you to our
              floating sanctuary in Bali.
            </p>
          </div>

          <div className="relative z-10 my-5 flex justify-center">
            <AquaRippleDivider className="h-4 w-44" />
          </div>

          {/* Four 3D Buoyant Water-Droplet Glass Orbs */}
          <div className="relative z-10 mx-auto max-w-[360px]">
            {countdown.isPast ? (
              <p className="font-editorial py-3 text-lg font-medium text-[#2C7274]">
                Our celebration at {content.venueName} has arrived.
              </p>
            ) : (
              <div className="grid grid-cols-4 gap-2">
                <BuoyantOrbCounter
                  value={countdown.days}
                  label="Days"
                  delaySeconds={0}
                />
                <BuoyantOrbCounter
                  value={countdown.hours}
                  label="Hours"
                  delaySeconds={0.45}
                />
                <BuoyantOrbCounter
                  value={countdown.minutes}
                  label="Min"
                  delaySeconds={0.9}
                />
                <BuoyantOrbCounter
                  value={countdown.seconds}
                  label="Sec"
                  delaySeconds={1.35}
                />
              </div>
            )}
          </div>

          <div className="relative z-10 mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-[#426669]">
            <span className="font-medium text-[#163C40]">
              {content.weddingDate}
            </span>
            <span aria-hidden="true">·</span>
            <span>{content.venueName}</span>
            <span aria-hidden="true">·</span>
            <span>{content.venueLocation}</span>
          </div>

          <div className="relative z-10 mt-7">
            <LiquidRippleFrame
              src={AQUA_BLOOM_ARTWORK_ASSETS.couplePavilion}
              alt={`${coupleDisplay} embracing inside a floating water pavilion surrounded by white and coral lotus blossoms`}
              caption={`${content.partnerOne} & ${content.partnerTwo} · Ubud Water Pavilion`}
              plateCode="WATERCOLOUR I"
              onOpenLightbox={(src, alt, caption) =>
                setLightbox({ src, alt, caption })
              }
            />
          </div>
        </AquaGlassSection>

        {/* ============================================================
            CHAPTER II: 3D WATER-LILY STEPPING-STONE STORY POND
           ============================================================ */}
        {activeStory && (
          <AquaGlassSection
            id="aqua-story"
            className="relative overflow-hidden rounded-[30px] border border-[#5AA4A5]/45 bg-gradient-to-b from-[#1A4D52] via-[#154146] to-[#103338] px-5 py-8 text-[#F4FBFA] shadow-[0_24px_52px_rgba(14,44,48,0.28)]"
          >
            {/* Expanding ambient pond ripple ring triggered when selecting stepping stones */}
            <AnimatePresence>
              {pondRipplePulse > 0 && !prefersReducedMotion && (
                <motion.span
                  key={`pond-ripple-${pondRipplePulse}`}
                  aria-hidden="true"
                  initial={{ scale: 0.2, opacity: 0.55 }}
                  animate={{ scale: 2.3, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.72, ease: EASE_AQUA }}
                  className="pointer-events-none absolute top-28 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full border border-[#A6E2E1]/65"
                />
              )}
            </AnimatePresence>

            <div className="relative z-10 text-center">
              <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#9EDAD9] uppercase">
                02 · Lotus Pond Reflections
              </p>
              <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#FFFFFF]">
                Our Love Story
              </h2>
              <p className="font-editorial mt-1 text-sm italic text-[#CBE8E7]">
                Tap each floating stepping stone to ripple through our story.
              </p>
            </div>

            {/* Interactive Three Floating Water-Lily Stepping Stones */}
            <div
              role="tablist"
              aria-label="Love story stepping stones"
              className="relative z-10 mt-6 grid grid-cols-3 gap-2.5"
            >
              {stories.map((item, idx) => {
                const isSelected = idx === activePondIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectPondStone(idx)}
                    className={`flex min-h-[68px] cursor-pointer flex-col items-center justify-center rounded-[22px] border px-2 py-2.5 text-center transition-all duration-300 ${
                      isSelected
                        ? '-translate-y-1 border-[#F6C8BC] bg-[#FFFFFF]/16 shadow-[0_12px_26px_rgba(6,24,26,0.38)]'
                        : 'border-[#89CECD]/25 bg-[#0E2F33]/55 hover:border-[#89CECD]/55'
                    }`}
                  >
                    <span
                      className={`font-editorial text-sm font-semibold ${
                        isSelected ? 'text-[#FFD6CB]' : 'text-[#A9E1E0]'
                      }`}
                    >
                      Ripple {item.chapter}
                    </span>
                    <span className="font-ui mt-0.5 text-[10px] text-[#D7EEED] tabular-nums">
                      {item.year}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 3D Floating Glass-Layer Storybook Card */}
            <div className="origami-3d-stage relative z-10 mt-5">
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeStory.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, rotateX: 16, y: 18, scale: 0.95 }
                  }
                  animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, rotateX: -14, y: -14, scale: 0.96 }
                  }
                  transition={{ duration: 0.38, ease: EASE_AQUA }}
                  className="overflow-hidden rounded-[24px] border border-[#BEE5E4]/65 bg-gradient-to-b from-[#FFFFFF] via-[#F7FCFB] to-[#E8F5F4] p-4 text-[#163C40] shadow-[0_18px_42px_rgba(6,24,26,0.42)]"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        src: storyIllustrations[
                          activePondIdx % storyIllustrations.length
                        ],
                        alt: activeStory.title,
                        caption: `${activeStory.title} · ${activeStory.location}`,
                      })
                    }
                    aria-label={`View full illustration for ${activeStory.title}`}
                    className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-[18px] bg-[#D9ECEB]"
                  >
                    <img
                      src={
                        storyIllustrations[
                          activePondIdx % storyIllustrations.length
                        ]
                      }
                      alt={activeStory.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="pointer-events-none absolute right-2.5 bottom-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#163C40]/72 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  <div className="mt-4 text-left">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#3D7E80] tabular-nums">
                      <span>
                        Chapter {activeStory.chapter} · {activeStory.year}
                      </span>
                      <span>{activeStory.location}</span>
                    </div>
                    <h3 className="font-editorial mt-1.5 text-2xl font-semibold text-[#163C40]">
                      {activeStory.title}
                    </h3>
                    <p className="font-editorial mt-2 text-[15.5px] leading-relaxed text-[#395B5E]">
                      {activeStory.story}
                    </p>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </AquaGlassSection>
        )}

        {/* ============================================================
            CHAPTER III: FLOATING LOTUS LANTERN WELCOME EVENING
           ============================================================ */}
        <AquaGlassSection
          id="aqua-welcome"
          className="relative overflow-hidden rounded-[30px] border border-[#B5DADA]/85 bg-gradient-to-b from-[#FFFFFF]/95 via-[#F7FCFB]/95 to-[#EBF6F5]/95 px-5 py-8 text-center shadow-[0_20px_48px_rgba(22,60,64,0.09)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#357D7F] uppercase">
            03 · Twilight Lagoon Gathering
          </p>
          <h2 className="font-script mt-1 text-[2.4rem] leading-tight text-[#163C40]">
            {content.welcomeEventTitle}
          </h2>

          <div className="mt-5">
            <LiquidRippleFrame
              src={AQUA_BLOOM_ARTWORK_ASSETS.welcomeLanternLagoon}
              alt={`${content.welcomeEventTitle} with glowing floating lanterns along the turquoise lagoon`}
              caption={content.welcomeEventVenue}
              plateCode="WATERCOLOUR III"
              onOpenLightbox={(src, alt, caption) =>
                setLightbox({ src, alt, caption })
              }
            />
          </div>

          <p className="font-editorial mt-5 text-base font-semibold text-[#163C40]">
            {content.welcomeEventDate}
          </p>
          <p className="font-editorial mx-auto mt-1.5 max-w-sm text-[15px] leading-relaxed italic text-[#3F6366]">
            {content.welcomeEventNote}
          </p>
        </AquaGlassSection>

        {/* ============================================================
            CHAPTER IV: FLOWING RIVER-STREAM 3D STEPPING-STONE ITINERARY
           ============================================================ */}
        <AquaGlassSection
          id="aqua-timeline"
          className="relative overflow-hidden rounded-[30px] border border-[#B5DADA]/85 bg-gradient-to-b from-[#FFFFFF]/95 via-[#F7FCFB]/95 to-[#EBF6F5]/95 px-5 py-8 shadow-[0_20px_48px_rgba(22,60,64,0.09)]"
        >
          <div className="text-center">
            <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#357D7F] uppercase">
              04 · Flowing Water Schedule
            </p>
            <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#163C40]">
              The Wedding Day
            </h2>
            <p className="font-editorial mt-1 text-sm italic text-[#426669]">
              {content.weddingDate} · {content.venueName}
            </p>
          </div>

          <div className="my-5 flex justify-center">
            <AquaRippleDivider className="h-4 w-44" />
          </div>

          {/* Flowing sinusoidal turquoise stream backdrop + alternating 3D floating stone cards */}
          <div className="relative">
            <svg
              viewBox="0 0 120 460"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-2 left-1/2 h-[calc(100%-16px)] w-24 -translate-x-1/2 opacity-45"
            >
              <path
                d="M60 0 C105 60, 15 120, 60 185 C105 250, 15 315, 60 380 C90 420, 60 445, 60 460"
                stroke="#67B7B6"
                strokeWidth="3"
                strokeDasharray="6 6"
                strokeLinecap="round"
              />
            </svg>

            <ol className="relative space-y-4">
              {content.timeline.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <motion.li
                    key={item.id}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : {
                            opacity: 0,
                            x: isEven ? -18 : 18,
                            rotateY: isEven ? 8 : -8,
                          }
                    }
                    whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.5,
                      delay: prefersReducedMotion ? 0 : idx * 0.05,
                      ease: EASE_AQUA,
                    }}
                    className={`flex ${isEven ? 'justify-start' : 'justify-end'}`}
                  >
                    <div className="relative w-[90%] rounded-[22px] border border-[#BDE0DF] bg-gradient-to-br from-[#FFFFFF] via-[#F7FCFB] to-[#EAF6F5] p-4 text-left shadow-[0_8px_22px_rgba(22,60,64,0.07)]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-ui text-[11px] font-semibold tracking-[0.14em] text-[#C66B5A] uppercase tabular-nums">
                          {item.time}
                        </span>
                        <span className="font-editorial text-xs italic text-[#4E8C8E]">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="font-editorial mt-0.5 text-lg font-semibold text-[#163C40]">
                        {item.title}
                      </h3>
                      <p className="font-editorial mt-0.5 text-[14.5px] leading-snug text-[#3F6366]">
                        {item.subtitle}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>

          <div className="mt-6 flex justify-center">
            <a
              href={buildMapsUrl(
                content.venueName,
                content.venueLocation,
                content.mapsUrl,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#8AC9C8] bg-[#194B50] px-5 py-2 text-xs font-medium text-[#FAFDFC] transition-colors hover:bg-[#133B3F]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#F6C4B6]" />
              <span>Directions to {content.venueName}</span>
            </a>
          </div>
        </AquaGlassSection>

        {/* ============================================================
            CHAPTER V: INTERACTIVE WATERCOLOUR INK-DROP BASIN (DRESS CODE)
           ============================================================ */}
        <AquaGlassSection
          id="aqua-attire"
          className="relative overflow-hidden rounded-[30px] border border-[#B5DADA]/85 bg-gradient-to-b from-[#FFFFFF]/95 via-[#F7FCFB]/95 to-[#EBF6F5]/95 px-5 py-8 text-center shadow-[0_20px_48px_rgba(22,60,64,0.09)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#357D7F] uppercase">
            05 · Fluid Silk Palette
          </p>
          <h2 className="font-script mt-1 text-[2.4rem] leading-tight text-[#163C40]">
            {content.dressCodeTitle}
          </h2>
          <p className="font-editorial mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-[#3F6366]">
            {content.dressCodeSubtitle}
          </p>

          {/* Interactive Watercolour Ink-Drop Wells */}
          <div className="mx-auto mt-6 flex max-w-[356px] items-center justify-center gap-3">
            {INK_DROP_PALETTE.map((ink) => {
              const isSelected = selectedInkName === ink.name;
              return (
                <button
                  key={ink.name}
                  type="button"
                  onClick={() => handleDropInk(ink.name)}
                  aria-pressed={isSelected}
                  aria-label={`Drop ${ink.name} watercolour swatch`}
                  className="group flex flex-1 cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F9697]"
                >
                  <span
                    className={`relative block h-13 w-11 transition-all duration-300 ${
                      isSelected
                        ? '-translate-y-1.5 scale-110 ring-2 ring-[#2C7274] ring-offset-2 ring-offset-[#F7FCFB]'
                        : 'opacity-90 group-hover:-translate-y-0.5 group-hover:scale-105'
                    }`}
                    style={{
                      backgroundColor: ink.hex,
                      borderRadius: '50% 50% 50% 50% / 62% 62% 38% 38%',
                      boxShadow:
                        '0 8px 18px rgba(22,60,64,0.16), inset 0 3px 6px rgba(255,255,255,0.45)',
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* Live Tinted Watercolour Ink Basin that blooms outward on each drop */}
          <div className="relative mx-auto mt-5 max-w-[360px] overflow-hidden rounded-2xl border border-[#C6E3E2] bg-[#FFFFFF] px-4 py-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={`ink-wash-${inkSplashKey}-${activeInk.name}`}
                aria-hidden="true"
                initial={
                  prefersReducedMotion
                    ? { opacity: 0.7 }
                    : { scale: 0.25, opacity: 0 }
                }
                animate={{ scale: 1.35, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: EASE_AQUA }}
                className="pointer-events-none absolute inset-0 rounded-full blur-xl"
                style={{
                  background: `radial-gradient(circle, ${activeInk.wash} 0%, transparent 72%)`,
                }}
              />
            </AnimatePresence>

            <div className="relative z-10">
              <p className="font-editorial text-base font-semibold text-[#163C40]">
                {activeInk.name}
              </p>
              <p className="font-editorial mt-0.5 text-xs italic text-[#426669]">
                {activeInk.note}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <LiquidRippleFrame
              src={AQUA_BLOOM_ARTWORK_ASSETS.attireFluidSilk}
              alt="Fluid watercolour couture fashion silhouettes in seafoam celadon, coral peach, and deep lagoon teal"
              caption="Floating Silk & Botanical Hues"
              plateCode="WATERCOLOUR V"
              onOpenLightbox={(src, alt, caption) =>
                setLightbox({ src, alt, caption })
              }
            />
          </div>
        </AquaGlassSection>

        {/* ============================================================
            CHAPTER VI: SANCTUARY VILLAS & STAY (ZERO BLOCK CODE)
           ============================================================ */}
        <AquaGlassSection
          id="aqua-stay"
          className="relative rounded-[30px] border border-[#B5DADA]/85 bg-gradient-to-b from-[#FFFFFF]/95 via-[#F7FCFB]/95 to-[#EBF6F5]/95 px-5 py-8 text-center shadow-[0_20px_48px_rgba(22,60,64,0.09)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#357D7F] uppercase">
            06 · Island Hospitality
          </p>
          <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#163C40]">
            Sanctuary Stays
          </h2>
          <p className="font-editorial mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-[#3F6366]">
            {content.stayIntro}
          </p>

          <div className="mt-6">
            <LiquidRippleFrame
              src={AQUA_BLOOM_ARTWORK_ASSETS.baliSanctuaryStay}
              alt={`Hillside Balinese water-garden villa sanctuary surrounded by turquoise reflecting pools in ${content.venueLocation}`}
              caption={content.venueLocation}
              plateCode="WATERCOLOUR VI"
              onOpenLightbox={(src, alt, caption) =>
                setLightbox({ src, alt, caption })
              }
            />
          </div>

          <div className="mt-7 space-y-3.5 text-left">
            {content.hotels.map((hotel, idx) => (
              <div
                key={hotel.id}
                className="rounded-2xl border border-[#C6E3E2] bg-[#FFFFFF] p-4 shadow-[0_6px_18px_rgba(22,60,64,0.06)]"
              >
                <p className="font-ui text-[11px] text-[#357D7F]">
                  Sanctuary 0{idx + 1} · {hotel.distance}
                </p>
                <h3 className="font-editorial mt-0.5 text-xl font-semibold text-[#163C40]">
                  {hotel.name}
                </h3>
                <p className="font-editorial mt-1.5 text-[14.5px] leading-relaxed text-[#3F6366]">
                  {hotel.note}
                </p>
                <div className="mt-3">
                  <a
                    href={hotel.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-ui inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#1D5B5F] underline-offset-4 hover:underline"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#D97362]" />
                    <span>View Sanctuary Location</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </AquaGlassSection>

        {/* ============================================================
            CHAPTER VII: TRUE 3D MULTI-PETAL BLOOMING WATER-LOTUS GIFT
           ============================================================ */}
        <AquaGlassSection
          id="aqua-gift"
          className="relative rounded-[30px] border border-[#B5DADA]/85 bg-gradient-to-b from-[#FFFFFF]/95 via-[#F7FCFB]/95 to-[#EBF6F5]/95 px-5 py-8 text-center shadow-[0_20px_48px_rgba(22,60,64,0.09)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#357D7F] uppercase">
            07 · Lotus Dewdrop Keepsake
          </p>
          <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#163C40]">
            Wedding Gift
          </h2>
          <p className="font-editorial mx-auto mt-2 max-w-sm text-[15.5px] leading-relaxed italic text-[#2B5054]">
            {content.giftHeadline}
          </p>
          <p className="font-editorial mx-auto mt-1 max-w-sm text-[14.5px] leading-relaxed text-[#456B6E]">
            {content.giftNote}
          </p>

          {/* 3D Interactive Water-Lotus Sanctuary + Plunging Dewdrop + Fanning 3D Petals */}
          <div className="origami-3d-stage relative mx-auto mt-6 w-full max-w-[386px]">
            <div className="relative overflow-hidden rounded-[26px] border border-[#A5D3D2] bg-[#DCEFED] shadow-[0_18px_42px_rgba(22,60,64,0.14)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                {!lotusImgError ? (
                  <img
                    src={AQUA_BLOOM_ARTWORK_ASSETS.crystalLotusBowl}
                    alt="Luminous coral-peach and white lotus blossom floating on crystal turquoise spring water"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setLotusImgError(true)}
                    className={`h-full w-full object-cover object-center transition-all duration-700 ${
                      lotusBloomed ? 'scale-108 brightness-105' : 'scale-100'
                    }`}
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#EAF7F6] via-[#CBE8E7] to-[#F4CBC0]" />
                )}

                {/* 6 True-3D Translucent Lotus Petals that fan gracefully outward on bloom */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                >
                  {LOTUS_PETAL_ANGLES.map((angle, idx) => (
                    <motion.span
                      key={`3d-lotus-petal-${idx}`}
                      initial={false}
                      animate={
                        lotusBloomed
                          ? {
                              rotateZ: angle,
                              rotateX: 48,
                              y: 26,
                              scale: 1.12,
                              opacity: 0.72,
                            }
                          : {
                              rotateZ: angle * 0.25,
                              rotateX: 0,
                              y: 42,
                              scale: 0.55,
                              opacity: 0,
                            }
                      }
                      transition={{
                        duration: 0.72,
                        delay: idx * 0.04,
                        ease: EASE_AQUA,
                      }}
                      style={{
                        transformOrigin: '50% 90%',
                        background:
                          idx % 2 === 0
                            ? 'linear-gradient(180deg, rgba(255,253,251,0.92) 0%, rgba(248,196,182,0.85) 68%, rgba(228,138,120,0.65) 100%)'
                            : 'linear-gradient(180deg, rgba(246,253,253,0.9) 0%, rgba(182,226,225,0.82) 72%, rgba(116,185,184,0.6) 100%)',
                        borderRadius: '50% 50% 42% 42% / 78% 78% 22% 22%',
                      }}
                      className="absolute h-28 w-11 border border-white/70 shadow-sm"
                    />
                  ))}
                </div>

                {/* Expanding 3D water ripples when dewdrop plunges */}
                <AnimatePresence>
                  {(dewdropPlunging || lotusBloomed) && !prefersReducedMotion && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 flex items-center justify-center"
                    >
                      {[0, 0.14].map((delay, idx) => (
                        <motion.span
                          key={`gift-ripple-${idx}`}
                          initial={{ scale: 0.2, opacity: 0.9 }}
                          animate={{ scale: 2.3, opacity: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{
                            duration: 0.75,
                            delay,
                            ease: EASE_AQUA,
                          }}
                          className="absolute h-36 w-36 rounded-full border-2 border-white/85"
                        />
                      ))}
                    </div>
                  )}
                </AnimatePresence>

                {/* Interactive Floating 3D Crystal Dewdrop Trigger */}
                {!lotusBloomed && (
                  <button
                    type="button"
                    onClick={handlePlungeDewdrop}
                    aria-label="Tap the floating crystal dewdrop to ripple the water and bloom our wedding gift registry"
                    className="group absolute inset-0 z-20 flex cursor-pointer flex-col items-center justify-center bg-transparent focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#4F9697]"
                  >
                    <motion.div
                      animate={
                        dewdropPlunging
                          ? { y: 42, scale: 0.45, opacity: 0 }
                          : prefersReducedMotion
                            ? undefined
                            : { y: [0, -7, 0], scale: [1, 1.05, 1] }
                      }
                      transition={
                        dewdropPlunging
                          ? { duration: 0.28, ease: 'easeIn' }
                          : {
                              duration: 2.8,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }
                      }
                      className="drop-shadow-[0_12px_24px_rgba(16,58,62,0.36)] transition-transform duration-200 group-hover:scale-105 group-active:scale-95"
                    >
                      <CrystalDewdropSvg className="h-[74px] w-[74px]" />
                    </motion.div>

                    <span className="font-ui mt-3 rounded-full border border-[#D4F0EF]/90 bg-[#143B3F]/80 px-4 py-1.5 text-[11px] font-medium tracking-[0.06em] text-[#FFFFFF] shadow-md backdrop-blur-md">
                      Tap Crystal Dewdrop to Bloom
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Risen Porcelain Lotus Keepsake Registry Card once petals open */}
            <AnimatePresence>
              {lotusBloomed && (
                <motion.div
                  key="aqua-gift-card"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -44, rotateX: 18, scale: 0.92 }
                  }
                  animate={{ opacity: 1, y: -16, rotateX: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -44, rotateX: 18, scale: 0.92 }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 185,
                    damping: 22,
                  }}
                  className="relative z-10 mx-auto w-[92%] rounded-[24px] border border-[#A5D3D2] bg-gradient-to-b from-[#FFFFFF] via-[#F7FCFB] to-[#EAF6F5] px-5 py-6 text-center shadow-[0_20px_46px_rgba(22,60,64,0.18)]"
                >
                  <AquaLotusCrest className="mx-auto h-12 w-12" />
                  <p className="font-ui mt-2 text-[10px] font-semibold tracking-[0.2em] text-[#357D7F] uppercase">
                    Lotus Keepsake Bloomed
                  </p>
                  <h3 className="font-editorial mt-1 text-xl font-semibold text-[#163C40]">
                    {content.giftRegistryLabel}
                  </h3>
                  <p className="font-editorial mt-2 text-[14.5px] leading-relaxed text-[#3F6366]">
                    {content.giftRegistryDetails}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyGiftDetails}
                      className="font-ui inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#8AC9C8] bg-[#194B50] px-4 py-2 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#133B3F]"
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
                      onClick={handleFoldLotus}
                      className="font-ui inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#B5DADA] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#2E585B] transition-colors hover:bg-[#EAF6F5]"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#D97362]" />
                      <span>Fold Lotus</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </AquaGlassSection>

        {/* ============================================================
            CHAPTER VIII: TRANSLUCENT SEA-GLASS RSVP SALON
           ============================================================ */}
        {content.rsvpEnabled && (
          <AquaGlassSection
            id="aqua-rsvp"
            className="relative rounded-[30px] border border-[#B5DADA]/85 bg-gradient-to-b from-[#FFFFFF]/95 via-[#F7FCFB]/95 to-[#EBF6F5]/95 px-5 py-8 shadow-[0_20px_48px_rgba(22,60,64,0.09)]"
          >
            <div className="text-center">
              <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#357D7F] uppercase">
                08 · Guest Reply Card
              </p>
              <h2 className="font-script mt-1 text-[2.5rem] leading-tight text-[#163C40]">
                Kindly Respond
              </h2>
              {content.rsvpDeadline.trim() && (
                <p className="font-editorial mt-1 text-sm italic text-[#C66B5A]">
                  {content.rsvpDeadline}
                </p>
              )}
            </div>

            {inlineSubmitted ? (
              <div className="mt-6 rounded-2xl border border-[#BCE0DF] bg-[#F2FAF9] px-5 py-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#194B50] text-[#FFFFFF]">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="font-editorial mt-3 text-2xl font-semibold text-[#163C40]">
                  Thank You, {inlineSubmitted.guestName}
                </h3>
                <p className="font-editorial mt-1.5 text-[15px] leading-relaxed italic text-[#3F6366]">
                  {inlineSubmitted.attending === 'yes'
                    ? `We cannot wait to welcome ${
                        inlineSubmitted.guestCount === 1
                          ? 'you'
                          : `your party of ${inlineSubmitted.guestCount}`
                      } to ${content.venueName}.`
                    : 'Thank you for sharing your response. You will be warmly in our hearts as we celebrate.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setInlineSubmitted(null);
                    setGuestName('');
                    setSongRequest('');
                    setMessage('');
                  }}
                  className="font-ui mt-4 inline-flex min-h-[40px] items-center justify-center rounded-full border border-[#96CCCC] bg-[#FFFFFF] px-5 py-2 text-xs font-medium text-[#194B50] transition-colors hover:bg-[#EAF6F5]"
                >
                  Send Another Response
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleInlineRsvpSubmit}
                className="mt-6 space-y-4"
              >
                <div>
                  <label
                    htmlFor="aqua-rsvp-name"
                    className="font-ui block text-xs font-medium text-[#2E5558]"
                  >
                    Full Name
                  </label>
                  <input
                    id="aqua-rsvp-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => {
                      setGuestName(e.target.value);
                      if (rsvpError) setRsvpError('');
                    }}
                    placeholder="Hannah Lin"
                    className="font-ui mt-1.5 min-h-[44px] w-full rounded-xl border border-[#C2E0DF] bg-[#FFFFFF] px-3.5 text-sm text-[#163C40] placeholder:text-[#86A7A9] focus:border-[#4F9697] focus:outline-none"
                  />
                  {rsvpError && (
                    <p
                      className="font-ui mt-1 text-xs text-[#C65242]"
                      role="alert"
                    >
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
                        ? 'border-[#4F9697] bg-[#194B50] text-[#FFFFFF] shadow-sm'
                        : 'border-[#C2E0DF] bg-[#FFFFFF] text-[#2E5558] hover:border-[#4F9697]'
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
                        ? 'border-[#D97362] bg-[#C66B5A] text-[#FFFFFF] shadow-sm'
                        : 'border-[#C2E0DF] bg-[#FFFFFF] text-[#2E5558] hover:border-[#D97362]'
                    }`}
                  >
                    Regretfully Declines
                  </button>
                </div>

                {attending === 'yes' && (
                  <div className="flex items-center justify-between rounded-xl border border-[#C2E0DF] bg-[#F4FBFA] px-3.5 py-2.5">
                    <span className="font-ui text-xs font-medium text-[#2E5558]">
                      Number of Guests
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setGuestCount((prev) => Math.max(1, prev - 1))
                        }
                        disabled={guestCount <= 1}
                        aria-label="Decrease guests"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#B0D5D4] bg-[#FFFFFF] text-[#163C40] disabled:opacity-40"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="font-editorial w-5 text-center text-base font-semibold text-[#163C40] tabular-nums">
                        {guestCount}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setGuestCount((prev) => Math.min(maxGuests, prev + 1))
                        }
                        disabled={guestCount >= maxGuests}
                        aria-label="Increase guests"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#B0D5D4] bg-[#FFFFFF] text-[#163C40] disabled:opacity-40"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="aqua-rsvp-song"
                    className="font-ui block text-xs font-medium text-[#2E5558]"
                  >
                    Favorite Song for the Evening{' '}
                    <span className="text-[#6F9698]">(optional)</span>
                  </label>
                  <input
                    id="aqua-rsvp-song"
                    type="text"
                    value={songRequest}
                    onChange={(e) => setSongRequest(e.target.value)}
                    placeholder="Beyond the Sea"
                    className="font-ui mt-1.5 min-h-[42px] w-full rounded-xl border border-[#C2E0DF] bg-[#FFFFFF] px-3.5 text-sm text-[#163C40] placeholder:text-[#86A7A9] focus:border-[#4F9697] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="aqua-rsvp-note"
                    className="font-ui block text-xs font-medium text-[#2E5558]"
                  >
                    Note for the Couple{' '}
                    <span className="text-[#6F9698]">(optional)</span>
                  </label>
                  <textarea
                    id="aqua-rsvp-note"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Wishing you both endless serenity, joy, and love..."
                    className="font-ui mt-1.5 w-full resize-none rounded-xl border border-[#C2E0DF] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#163C40] placeholder:text-[#86A7A9] focus:border-[#4F9697] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="font-ui min-h-[48px] w-full cursor-pointer rounded-full border border-[#8AC9C8] bg-[#194B50] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#FFFFFF] uppercase shadow-[0_10px_24px_rgba(25,75,80,0.22)] transition-colors hover:bg-[#133B3F]"
                >
                  Confirm Attendance
                </button>
              </form>
            )}
          </AquaGlassSection>
        )}

        {/* Closing Lotus Crest & Replay Opening Button */}
        <footer className="flex flex-col items-center pt-2 text-center">
          <AquaLotusCrest className="h-14 w-14" />
          <p className="font-script mt-2 text-3xl text-[#163C40]">
            {coupleDisplay}
          </p>
          <p className="font-editorial mt-1 whitespace-pre-line text-sm italic text-[#3F6366]">
            {content.additionalMessage}
          </p>
          <p className="font-ui mt-2 text-[10px] tracking-[0.2em] text-[#5B8E90] uppercase">
            {content.celebrationDetails}
          </p>

          {onReplayOpening && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="font-ui mt-5 inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full border border-[#A5D3D2] bg-[#FFFFFF]/88 px-4 py-2 text-xs font-medium text-[#194B50] transition-colors hover:bg-[#FFFFFF]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#D97362]" />
              <span>Replay Aqua Bloom Opening</span>
            </button>
          )}
        </footer>
      </div>

      {/* Fullscreen Watercolour Artwork Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            key="aqua-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D272A]/88 p-5 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.22, ease: EASE_AQUA }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[680px] overflow-hidden rounded-2xl border border-[#A5D3D2]/50 bg-[#F8FCFB] p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close illustration preview"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#163C40]/80 text-white backdrop-blur-xs transition-colors hover:bg-[#163C40]"
              >
                <X className="h-4 w-4" />
              </button>

              <img
                src={lightbox.src}
                alt={lightbox.alt}
                referrerPolicy="no-referrer"
                className="max-h-[75dvh] w-full rounded-xl object-contain"
              />
              <p className="font-editorial px-2 pt-3 pb-1 text-center text-sm italic text-[#3C6164]">
                {lightbox.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
