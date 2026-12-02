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
  VELVET_SOLITAIRE_ARTWORK_ASSETS,
  buildMapsUrl,
} from '../registry';
import {
  PlatinumFiligreeDivider,
  SilverFiligreeClaspSvg,
  SolitaireDiamondCrest,
} from './VelvetSolitaireArtwork';

interface VelvetSolitaireChaptersProps {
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

const EASE_SOLITAIRE = [0.22, 1, 0.36, 1] as const;

const STORY_GEMSTONES = [
  {
    gemName: 'Freshwater Pearl',
    accent: '#EAE5EF',
    ringBorder: '#B7A7C7',
    gradient:
      'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #F4EFF8 45%, #CFC6DC 88%, #A59AB8 100%)',
  },
  {
    gemName: 'Glacier Sapphire',
    accent: '#D5E4F4',
    ringBorder: '#7D9DC0',
    gradient:
      'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #D2E6FA 38%, #7FA4CA 78%, #4F6F94 100%)',
  },
  {
    gemName: 'Rose Diamond',
    accent: '#F5DFEA',
    ringBorder: '#C792A6',
    gradient:
      'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #FAE5EE 40%, #CE94AA 78%, #8F566B 100%)',
  },
] as const;

const COUTURE_GEM_PALETTE = [
  {
    name: 'Dusty Rose Velvet',
    hex: '#9E6B7B',
    highlight: '#D7AEBC',
    fabric: 'Draped silk velvet & evening gowns',
  },
  {
    name: 'Glacier Silk',
    hex: '#A7C1DC',
    highlight: '#E1EEF9',
    fabric: 'Airy chiffon, organza & silk ties',
  },
  {
    name: 'Pearl Ivory',
    hex: '#F0ECEF',
    highlight: '#FFFFFF',
    fabric: 'Luminous satin & pearl accessories',
  },
  {
    name: 'French Periwinkle',
    hex: '#7C93B8',
    highlight: '#C2D2EA',
    fabric: 'Riviera twilight jacquard & silk',
  },
  {
    name: 'Midnight Sapphire',
    hex: '#283652',
    highlight: '#687CA3',
    fabric: 'Tailored tuxedos & formal suiting',
  },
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
 * Beveled Octagonal Platinum Cameo Artwork Plate with prismatic glass sweep & Lightbox zoom.
 */
const OctagonalCameoPlate: React.FC<{
  src: string;
  alt: string;
  caption: string;
  catalogueNo: string;
  onOpenLightbox: (src: string, alt: string, caption: string) => void;
}> = ({ src, alt, caption, catalogueNo, onOpenLightbox }) => {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  return (
    <motion.figure
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.24 }}
      transition={{ duration: 0.66, ease: EASE_SOLITAIRE }}
      className="mx-auto w-full max-w-[400px]"
    >
      <button
        type="button"
        onClick={() => onOpenLightbox(src, alt, caption)}
        aria-label={`Inspect illustration: ${caption}`}
        className="group relative block w-full cursor-pointer bg-gradient-to-br from-[#DCE4F0] via-[#F7F9FC] to-[#C8D4E6] p-[2px] shadow-[0_18px_42px_rgba(36,43,58,0.12)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E6B7B]"
        style={{
          clipPath:
            'polygon(6% 0%, 94% 0%, 100% 8%, 100% 92%, 94% 100%, 6% 100%, 0% 92%, 0% 8%)',
        }}
      >
        <div
          className="relative bg-[#FAFBFD] p-2"
          style={{
            clipPath:
              'polygon(6% 0%, 94% 0%, 100% 8%, 100% 92%, 94% 100%, 6% 100%, 0% 92%, 0% 8%)',
          }}
        >
          <div
            className="relative aspect-[4/3] w-full overflow-hidden bg-[#E7EDF6]"
            style={{
              clipPath:
                'polygon(5% 0%, 95% 0%, 100% 7%, 100% 93%, 95% 100%, 5% 100%, 0% 93%, 0% 7%)',
            }}
          >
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
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#F5F7FB] to-[#E1E8F3] p-6 text-center">
                <SolitaireDiamondCrest className="h-12 w-12 opacity-80" />
                <p className="font-editorial mt-2 text-sm italic text-[#5B657A]">
                  {caption}
                </p>
              </div>
            )}

            {/* Subtle prismatic diamond refraction sweep across glass on hover */}
            {!prefersReducedMotion && (
              <span
                aria-hidden="true"
                className="animate-prism-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100"
              />
            )}

            <span className="pointer-events-none absolute right-3 bottom-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#242B3A]/72 text-[#FAFBFD] opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
              <Expand className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </button>

      <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 px-2">
        <span className="font-editorial text-sm italic text-[#4F5A6F]">
          {caption}
        </span>
        <span className="font-ui shrink-0 text-[10px] tracking-[0.16em] text-[#7D8BA3] uppercase tabular-nums">
          {catalogueNo}
        </span>
      </figcaption>
    </motion.figure>
  );
};

/**
 * Faceted Asscher-Cut Crystal Jewel Countdown Block.
 */
const DiamondFacetCounter: React.FC<{ value: number; label: string }> = ({
  value,
  label,
}) => {
  const formatted = String(value).padStart(2, '0');
  return (
    <div className="relative flex flex-col items-center">
      <div className="octagonal-facet-clip relative w-full bg-gradient-to-br from-[#B9C7DC] via-[#FFFFFF] to-[#D4B9C5] p-[1.5px] shadow-[0_8px_20px_rgba(36,43,58,0.08)]">
        <div className="octagonal-facet-clip relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F4F7FC] to-[#E9EEF7] px-2 py-3.5">
          {/* Inner bevel line */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[3px] border border-[#DCE5F2]/80"
            style={{
              clipPath:
                'polygon(16% 0%, 84% 0%, 100% 16%, 100% 84%, 84% 100%, 16% 100%, 0% 84%, 0% 16%)',
            }}
          />
          <span className="font-editorial relative z-10 text-[1.72rem] font-semibold leading-none text-[#242B3A] tabular-nums">
            {formatted}
          </span>
          <span className="font-ui relative z-10 mt-1.5 text-[9px] font-semibold tracking-[0.16em] text-[#7F4F60] uppercase">
            {label}
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * Frosted Pearl-Satin Atelier Salon Section Wrapper.
 */
const JewelSalonSection: React.FC<{
  id?: string;
  children: React.ReactNode;
  className?: string;
}> = ({ id, children, className = '' }) => {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.section
      id={id}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.62, ease: EASE_SOLITAIRE }}
      className={className}
    >
      {children}
    </motion.section>
  );
};

export const VelvetSolitaireChapters: React.FC<
  VelvetSolitaireChaptersProps
> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(content.weddingIsoDate),
  );

  // Interactive Velvet Ring-Tray Gemstone Love Story
  const stories = content.loveStory;
  const [activeGemIdx, setActiveGemIdx] = useState(0);

  // Interactive Faceted Couture Gemstone Palette
  const [selectedGemName, setSelectedGemName] = useState<string>(
    COUTURE_GEM_PALETTE[0].name,
  );

  // Interactive 3D Hinged Dusty-Rose Velvet Ring Box Gift Keepsake
  const [boxOpen, setBoxOpen] = useState(false);
  const [claspFlash, setClaspFlash] = useState(false);
  const [giftCopied, setGiftCopied] = useState(false);
  const [boxImgError, setBoxImgError] = useState(false);
  const boxTimerRef = useRef<number | null>(null);

  // Lightbox viewer
  const [lightbox, setLightbox] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);

  // Inline RSVP salon state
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

  const storyPlates = useMemo(
    () => [
      VELVET_SOLITAIRE_ARTWORK_ASSETS.storyPlaceVendome,
      VELVET_SOLITAIRE_ARTWORK_ASSETS.welcomeFountain,
      VELVET_SOLITAIRE_ARTWORK_ASSETS.coupleRiviera,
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
    if (activeGemIdx >= stories.length && stories.length > 0) {
      setActiveGemIdx(0);
    }
  }, [stories.length, activeGemIdx]);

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
      if (boxTimerRef.current !== null) {
        window.clearTimeout(boxTimerRef.current);
      }
    };
  }, []);

  const handleUnclaspVelvetBox = () => {
    if (boxOpen) return;
    setClaspFlash(true);
    if (boxTimerRef.current !== null) {
      window.clearTimeout(boxTimerRef.current);
    }
    boxTimerRef.current = window.setTimeout(
      () => {
        setBoxOpen(true);
        setClaspFlash(false);
      },
      prefersReducedMotion ? 40 : 210,
    );
  };

  const handleCloseVelvetBox = () => {
    if (boxTimerRef.current !== null) {
      window.clearTimeout(boxTimerRef.current);
    }
    setClaspFlash(false);
    setBoxOpen(false);
  };

  const handleCopyGiftDetails = async () => {
    const text = content.giftRegistryDetails || content.giftRegistryLabel;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard may be restricted in sandboxed iframe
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

  const activeStory = stories[activeGemIdx] ?? stories[0];
  const activeGemSwatch =
    COUTURE_GEM_PALETTE.find((g) => g.name === selectedGemName) ??
    COUTURE_GEM_PALETTE[0];

  return (
    <div className="relative w-full max-w-full overflow-x-hidden bg-gradient-to-b from-[#EAEEF6] via-[#F7F9FC] to-[#EAEFF7] text-[#242B3A]">
      {/* Cool glacier-silk transition veil from the hero plaque */}
      <div
        className="pointer-events-none h-12 w-full bg-gradient-to-b from-[#D4DEEC]/50 via-[#EDF1F8]/80 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto flex w-full max-w-[540px] flex-col gap-12 px-5 pt-2 pb-28">
        {/* ============================================================
            CHAPTER I: BRILLIANT-CUT DIAMOND FACET COUNTDOWN
           ============================================================ */}
        <JewelSalonSection
          id="solitaire-countdown"
          className="relative overflow-hidden rounded-[26px] border border-[#CFD9E8] bg-gradient-to-b from-[#FFFFFF] via-[#FAFBFD] to-[#F1F4FA] px-5 py-8 text-center shadow-[0_18px_46px_rgba(36,43,58,0.08)]"
        >
          {/* Delicate platinum hairline corner accents */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 h-5 w-5 border-t border-l border-[#9E6B7B]/45"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 h-5 w-5 border-t border-r border-[#9E6B7B]/45"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b border-l border-[#9E6B7B]/45"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-3 h-5 w-5 border-r border-b border-[#9E6B7B]/45"
          />

          <div className="mx-auto flex flex-col items-center">
            <SolitaireDiamondCrest className="h-14 w-14" />

            <p className="font-ui mt-3 text-[11px] font-medium tracking-[0.2em] text-[#667B99] uppercase">
              01 · Faceted Countdown
            </p>
            <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#242B3A]">
              Counting Every Sparkle
            </h2>
            <p className="font-editorial mt-2 max-w-sm text-[15px] leading-relaxed italic text-[#525C71]">
              Together with our beloved families, {content.familiesLineOne}{' '}
              &amp; {content.familiesLineTwo}, we joyfully invite you to
              celebrate our vows along the French Riviera.
            </p>
          </div>

          <div className="my-5 flex justify-center">
            <PlatinumFiligreeDivider className="h-4 w-44" />
          </div>

          {/* Four Asscher-Cut Crystal Jewel Counters */}
          <div className="relative mx-auto max-w-[360px]">
            {countdown.isPast ? (
              <p className="font-editorial py-3 text-lg font-medium text-[#7F4F60]">
                Our celebration at {content.venueName} has arrived.
              </p>
            ) : (
              <div className="grid grid-cols-4 gap-2.5">
                <DiamondFacetCounter value={countdown.days} label="Days" />
                <DiamondFacetCounter value={countdown.hours} label="Hours" />
                <DiamondFacetCounter value={countdown.minutes} label="Min" />
                <DiamondFacetCounter value={countdown.seconds} label="Sec" />
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-[#596479]">
            <span className="font-medium text-[#242B3A]">
              {content.weddingDate}
            </span>
            <span aria-hidden="true">·</span>
            <span>{content.venueName}</span>
            <span aria-hidden="true">·</span>
            <span>{content.venueLocation}</span>
          </div>

          <div className="mt-7">
            <OctagonalCameoPlate
              src={VELVET_SOLITAIRE_ARTWORK_ASSETS.coupleRiviera}
              alt={`${coupleDisplay} on the rose-marble balcony of ${content.venueName} overlooking the Mediterranean`}
              caption={`${content.partnerOne} & ${content.partnerTwo} · Cap-Ferrat`}
              catalogueNo="CAMEO I"
              onOpenLightbox={(src, alt, caption) =>
                setLightbox({ src, alt, caption })
              }
            />
          </div>
        </JewelSalonSection>

        {/* ============================================================
            CHAPTER II: THE VELVET RING-TRAY LOVE STORY (3D CRYSTAL FLIP)
           ============================================================ */}
        {activeStory && (
          <JewelSalonSection
            id="solitaire-story"
            className="relative overflow-hidden rounded-[26px] border border-[#8E5F70]/45 bg-gradient-to-b from-[#6C4252] via-[#5A3443] to-[#472734] px-5 py-8 text-[#F7F8FC] shadow-[0_22px_50px_rgba(68,36,50,0.28)]"
          >
            {/* Subtle velvet sheen & quilted depth */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-35"
              style={{
                background:
                  'radial-gradient(ellipse 80% 45% at 50% 0%, rgba(255,230,240,0.34) 0%, transparent 70%)',
              }}
            />

            <div className="relative z-10 text-center">
              <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#D7E4F5] uppercase">
                02 · Velvet Ring Tray
              </p>
              <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#FFFFFF]">
                Our Love Story
              </h2>
              <p className="font-editorial mt-1 text-sm italic text-[#E6D5DC]">
                Select a solitaire jewel on the velvet cushion to turn each
                chapter.
              </p>
            </div>

            {/* Interactive Three-Gemstone Solitaire Ring Tray Selector */}
            <div
              role="tablist"
              aria-label="Love story gemstone chapters"
              className="relative z-10 mt-6 grid grid-cols-3 gap-2.5"
            >
              {stories.map((item, idx) => {
                const isSelected = idx === activeGemIdx;
                const gem = STORY_GEMSTONES[idx % STORY_GEMSTONES.length];
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveGemIdx(idx)}
                    className={`flex min-h-[76px] cursor-pointer flex-col items-center justify-center rounded-2xl border px-2 py-2.5 text-center transition-all duration-200 ${
                      isSelected
                        ? 'border-[#E6ECF6] bg-[#FFFFFF]/14 shadow-[0_10px_24px_rgba(24,10,16,0.35)]'
                        : 'border-[#FFFFFF]/15 bg-[#3B1F2B]/45 hover:border-[#FFFFFF]/35'
                    }`}
                  >
                    {/* Glowing 3D Solitaire Gem Cabochon */}
                    <span
                      aria-hidden="true"
                      className={`mb-1.5 h-6 w-6 rounded-full border transition-transform duration-300 ${
                        isSelected ? 'scale-110' : 'scale-95 opacity-85'
                      }`}
                      style={{
                        background: gem.gradient,
                        borderColor: gem.ringBorder,
                        boxShadow: isSelected
                          ? '0 0 14px rgba(236,244,255,0.68)'
                          : 'none',
                      }}
                    />
                    <span className="font-editorial text-xs font-semibold tracking-wide text-[#FFFFFF]">
                      {gem.gemName.split(' ')[1] ?? gem.gemName}
                    </span>
                    <span className="font-ui text-[10px] text-[#DECBD3] tabular-nums">
                      {item.year}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 3D Rotating Beveled Crystal Keepsake Plaque */}
            <div className="origami-3d-stage relative z-10 mt-5">
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeStory.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, rotateY: -22, scale: 0.96 }
                  }
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, rotateY: 22, scale: 0.96 }
                  }
                  transition={{ duration: 0.36, ease: EASE_SOLITAIRE }}
                  className="overflow-hidden rounded-2xl border border-[#E2EAF6]/65 bg-gradient-to-b from-[#FFFFFF] via-[#F9FAFD] to-[#EEF3FA] p-4 text-[#242B3A] shadow-[0_16px_38px_rgba(24,10,16,0.38)]"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        src: storyPlates[activeGemIdx % storyPlates.length],
                        alt: activeStory.title,
                        caption: `${activeStory.title} · ${activeStory.location}`,
                      })
                    }
                    aria-label={`View full illustration for ${activeStory.title}`}
                    className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-xl bg-[#E4ECF6]"
                  >
                    <img
                      src={storyPlates[activeGemIdx % storyPlates.length]}
                      alt={activeStory.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="pointer-events-none absolute right-2.5 bottom-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#242B3A]/68 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  <div className="mt-4 text-left">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#6B7E9B] tabular-nums">
                      <span>
                        Chapter {activeStory.chapter} · {activeStory.year}
                      </span>
                      <span>{activeStory.location}</span>
                    </div>
                    <h3 className="font-editorial mt-1.5 text-2xl font-semibold text-[#242B3A]">
                      {activeStory.title}
                    </h3>
                    <p className="font-editorial mt-2 text-[15.5px] leading-relaxed text-[#4C556A]">
                      {activeStory.story}
                    </p>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </JewelSalonSection>
        )}

        {/* ============================================================
            CHAPTER III: SILK-RIBBON WELCOME FOUNTAIN SOIRÉE
           ============================================================ */}
        <JewelSalonSection
          id="solitaire-welcome"
          className="relative overflow-hidden rounded-[26px] border border-[#CFD9E8] bg-gradient-to-b from-[#FFFFFF] via-[#FAFBFD] to-[#EFF4FA] px-5 py-8 text-center shadow-[0_18px_46px_rgba(36,43,58,0.08)]"
        >
          {/* Decorative diagonal icy-blue silk ribbon band across top-right corner */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 -right-12 h-7 w-40 rotate-[32deg] bg-gradient-to-r from-[#C8DBF0] via-[#E5F0FA] to-[#B3CCE6] opacity-85 shadow-xs"
          />

          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#667B99] uppercase">
            03 · Riviera Eve
          </p>
          <h2 className="font-script mt-1 text-[2.4rem] leading-tight text-[#242B3A]">
            {content.welcomeEventTitle}
          </h2>

          <div className="mt-5">
            <OctagonalCameoPlate
              src={VELVET_SOLITAIRE_ARTWORK_ASSETS.welcomeFountain}
              alt={`${content.welcomeEventTitle} beside white marble fountains overlooking the Riviera`}
              caption={content.welcomeEventVenue}
              catalogueNo="CAMEO III"
              onOpenLightbox={(src, alt, caption) =>
                setLightbox({ src, alt, caption })
              }
            />
          </div>

          <p className="font-editorial mt-5 text-base font-semibold text-[#242B3A]">
            {content.welcomeEventDate}
          </p>
          <p className="font-editorial mx-auto mt-1.5 max-w-sm text-[15px] leading-relaxed italic text-[#525C71]">
            {content.welcomeEventNote}
          </p>
        </JewelSalonSection>

        {/* ============================================================
            CHAPTER IV: FRESHWATER PEARL-STRAND ITINERARY
           ============================================================ */}
        <JewelSalonSection
          id="solitaire-timeline"
          className="relative rounded-[26px] border border-[#CFD9E8] bg-gradient-to-b from-[#FFFFFF] via-[#FAFBFD] to-[#EFF4FA] px-5 py-8 shadow-[0_18px_46px_rgba(36,43,58,0.08)]"
        >
          <div className="text-center">
            <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#667B99] uppercase">
              04 · Pearl-Strand Schedule
            </p>
            <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#242B3A]">
              The Wedding Day
            </h2>
            <p className="font-editorial mt-1 text-sm italic text-[#5B667B]">
              {content.weddingDate} · {content.venueName}
            </p>
          </div>

          <div className="my-5 flex justify-center">
            <PlatinumFiligreeDivider className="h-4 w-44" />
          </div>

          {/* Continuous vertical pearl necklace strand */}
          <ol className="relative pl-9">
            {/* Platinum silk strand line */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-4 bottom-4 left-[13px] w-px bg-gradient-to-b from-[#9E6B7B]/40 via-[#9BB1CC] to-[#9E6B7B]/40"
            />

            {content.timeline.map((item, idx) => (
              <motion.li
                key={item.id}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -10 }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                  ease: EASE_SOLITAIRE,
                }}
                className="relative mb-3.5 last:mb-0"
              >
                {/* 3D Iridescent Freshwater Pearl Node */}
                <span
                  aria-hidden="true"
                  className="absolute top-5 -left-9 flex h-7 w-7 items-center justify-center rounded-full border border-[#B8C5DA] shadow-[0_3px_10px_rgba(68,86,115,0.22)]"
                  style={{
                    background:
                      'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #F4F1F8 46%, #CBD6E8 84%, #A2B3CC 100%)',
                  }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white/95" />
                </span>

                <div className="rounded-2xl border border-[#D8E1EE] bg-[#FFFFFF] p-4 text-left shadow-[0_4px_16px_rgba(36,43,58,0.05)]">
                  <p className="font-ui text-[11px] font-semibold tracking-[0.14em] text-[#7F4F60] uppercase tabular-nums">
                    {item.time}
                  </p>
                  <h3 className="font-editorial mt-0.5 text-lg font-semibold text-[#242B3A]">
                    {item.title}
                  </h3>
                  <p className="font-editorial mt-0.5 text-[14.5px] leading-snug text-[#525C71]">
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
              className="font-ui inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#B8C6DA] bg-[#5C3847] px-5 py-2 text-xs font-medium text-[#FAFBFD] transition-colors hover:bg-[#492B38]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#D8E5F6]" />
              <span>Directions to {content.venueName}</span>
            </a>
          </div>
        </JewelSalonSection>

        {/* ============================================================
            CHAPTER V: FACETED GEMSTONE BROOCH PALETTE (DRESS CODE)
           ============================================================ */}
        <JewelSalonSection
          id="solitaire-attire"
          className="relative rounded-[26px] border border-[#CFD9E8] bg-gradient-to-b from-[#FFFFFF] via-[#FAFBFD] to-[#EFF4FA] px-5 py-8 text-center shadow-[0_18px_46px_rgba(36,43,58,0.08)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#667B99] uppercase">
            05 · Haute Couture Attire
          </p>
          <h2 className="font-script mt-1 text-[2.4rem] leading-tight text-[#242B3A]">
            {content.dressCodeTitle}
          </h2>
          <p className="font-editorial mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-[#525C71]">
            {content.dressCodeSubtitle}
          </p>

          {/* Interactive Cushion-Cut Gemstone Brooch Swatches */}
          <div className="mx-auto mt-6 flex max-w-[360px] items-center justify-center gap-3">
            {COUTURE_GEM_PALETTE.map((gem) => {
              const isSelected = selectedGemName === gem.name;
              return (
                <button
                  key={gem.name}
                  type="button"
                  onClick={() => setSelectedGemName(gem.name)}
                  aria-pressed={isSelected}
                  aria-label={`Select ${gem.name} couture swatch`}
                  className="group flex flex-1 cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E6B7B]"
                >
                  <span
                    className={`octagonal-facet-clip flex h-14 w-14 items-center justify-center p-[2px] transition-all duration-300 ${
                      isSelected
                        ? '-translate-y-1.5 scale-110 bg-gradient-to-br from-[#FFFFFF] via-[#C5D4E8] to-[#9E6B7B] shadow-[0_12px_24px_rgba(36,43,58,0.22)]'
                        : 'bg-[#CFD9E8] opacity-90 group-hover:-translate-y-0.5 group-hover:scale-105'
                    }`}
                  >
                    <span
                      className="octagonal-facet-clip relative block h-full w-full"
                      style={{
                        background: `linear-gradient(135deg, ${gem.highlight} 0%, ${gem.hex} 58%, ${gem.hex} 100%)`,
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-[4px] border border-white/45"
                        style={{
                          clipPath:
                            'polygon(16% 0%, 84% 0%, 100% 16%, 100% 84%, 84% 100%, 16% 100%, 0% 84%, 0% 16%)',
                        }}
                      />
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4">
            <p className="font-editorial text-base font-semibold text-[#242B3A]">
              {activeGemSwatch.name}
            </p>
            <p className="font-editorial text-xs italic text-[#5E687D]">
              {activeGemSwatch.fabric}
            </p>
          </div>

          <div className="mt-6">
            <OctagonalCameoPlate
              src={VELVET_SOLITAIRE_ARTWORK_ASSETS.attireCouture}
              alt="Haute couture evening attire silhouettes in dusty rose velvet, glacier silk chiffon, and midnight sapphire"
              caption="Riviera Silk, Velvet & Pearls"
              catalogueNo="CAMEO V"
              onOpenLightbox={(src, alt, caption) =>
                setLightbox({ src, alt, caption })
              }
            />
          </div>
        </JewelSalonSection>

        {/* ============================================================
            CHAPTER VI: CAP-FERRAT PALACES & STAY (ZERO BLOCK CODE)
           ============================================================ */}
        <JewelSalonSection
          id="solitaire-stay"
          className="relative rounded-[26px] border border-[#CFD9E8] bg-gradient-to-b from-[#FFFFFF] via-[#FAFBFD] to-[#EFF4FA] px-5 py-8 text-center shadow-[0_18px_46px_rgba(36,43,58,0.08)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#667B99] uppercase">
            06 · Seaside Residences
          </p>
          <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#242B3A]">
            Riviera Hospitality
          </h2>
          <p className="font-editorial mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-[#525C71]">
            {content.stayIntro}
          </p>

          <div className="mt-6">
            <OctagonalCameoPlate
              src={VELVET_SOLITAIRE_ARTWORK_ASSETS.rivieraPalaceStay}
              alt={`Belle Epoque seaside palace overlooking turquoise coves in ${content.venueLocation}`}
              caption={content.venueLocation}
              catalogueNo="CAMEO VI"
              onOpenLightbox={(src, alt, caption) =>
                setLightbox({ src, alt, caption })
              }
            />
          </div>

          <div className="mt-7 space-y-3.5 text-left">
            {content.hotels.map((hotel, idx) => (
              <div
                key={hotel.id}
                className="rounded-2xl border border-[#D8E1EE] bg-[#FFFFFF] p-4 shadow-[0_6px_18px_rgba(36,43,58,0.05)]"
              >
                <p className="font-ui text-[11px] text-[#667B99]">
                  Residence 0{idx + 1} · {hotel.distance}
                </p>
                <h3 className="font-editorial mt-0.5 text-xl font-semibold text-[#242B3A]">
                  {hotel.name}
                </h3>
                <p className="font-editorial mt-1.5 text-[14.5px] leading-relaxed text-[#525C71]">
                  {hotel.note}
                </p>
                <div className="mt-3">
                  <a
                    href={hotel.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-ui inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#6F4353] underline-offset-4 hover:underline"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#6F8FB3]" />
                    <span>View Residence Location</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </JewelSalonSection>

        {/* ============================================================
            CHAPTER VII: INTERACTIVE 3D HINGED VELVET RING BOX GIFT
           ============================================================ */}
        <JewelSalonSection
          id="solitaire-gift"
          className="relative rounded-[26px] border border-[#CFD9E8] bg-gradient-to-b from-[#FFFFFF] via-[#FAFBFD] to-[#EFF4FA] px-5 py-8 text-center shadow-[0_18px_46px_rgba(36,43,58,0.08)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#667B99] uppercase">
            07 · Velvet Keepsake Box
          </p>
          <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#242B3A]">
            Wedding Gift
          </h2>
          <p className="font-editorial mx-auto mt-2 max-w-sm text-[15.5px] leading-relaxed italic text-[#3F485C]">
            {content.giftHeadline}
          </p>
          <p className="font-editorial mx-auto mt-1 max-w-sm text-[14.5px] leading-relaxed text-[#59647A]">
            {content.giftNote}
          </p>

          {/* 3D Interactive Velvet Ring Box + Silver Filigree Clasp + Hinged Velvet Lid */}
          <div className="origami-3d-stage relative mx-auto mt-6 w-full max-w-[380px]">
            <div className="relative overflow-hidden rounded-2xl border border-[#CED8E8] bg-[#E8EEF6] shadow-[0_18px_42px_rgba(36,43,58,0.14)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                {!boxImgError ? (
                  <img
                    src={VELVET_SOLITAIRE_ARTWORK_ASSETS.velvetRingBoxGift}
                    alt="Octagonal dusty-rose velvet engagement ring box with ornate silver clasp resting on glacier-blue silk and freshwater pearls"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setBoxImgError(true)}
                    className={`h-full w-full object-cover object-center transition-all duration-500 ${
                      boxOpen ? 'scale-105 brightness-95' : 'scale-100'
                    }`}
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#F4F7FC] via-[#E5ECF6] to-[#D4BECC]" />
                )}

                {/* 3D Hinged Dusty-Rose Velvet Lid that flips smoothly open when unclasped */}
                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={
                    boxOpen
                      ? { rotateX: 112, opacity: 0 }
                      : { rotateX: 0, opacity: 0.22 }
                  }
                  transition={{ duration: 0.62, ease: EASE_SOLITAIRE }}
                  style={{ transformOrigin: 'top center' }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#6C4252]/70 to-transparent"
                />

                {/* Prismatic diamond star-burst flash on unclasp */}
                <AnimatePresence>
                  {claspFlash && !prefersReducedMotion && (
                    <motion.span
                      aria-hidden="true"
                      initial={{ opacity: 0.96, scale: 0.35 }}
                      animate={{ opacity: 0, scale: 1.9 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.42, ease: 'easeOut' }}
                      className="pointer-events-none absolute top-1/2 left-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(255,255,255,0.98) 0%, rgba(196,222,255,0.68) 38%, rgba(235,194,214,0.42) 60%, rgba(235,194,214,0) 80%)',
                      }}
                    />
                  )}
                </AnimatePresence>

                {/* Rising rainbow-diamond light glow inside box once open */}
                <AnimatePresence>
                  {boxOpen && (
                    <motion.div
                      aria-hidden="true"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45 }}
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(ellipse 75% 65% at 50% 58%, rgba(255,255,255,0.68) 0%, rgba(212,230,252,0.34) 48%, rgba(92,56,71,0.18) 100%)',
                      }}
                    />
                  )}
                </AnimatePresence>

                {/* Full-box interactive trigger when closed */}
                {!boxOpen && (
                  <button
                    type="button"
                    onClick={handleUnclaspVelvetBox}
                    aria-label="Tap the silver filigree clasp to open the velvet ring box and view our wedding gift registry"
                    className="group absolute inset-0 z-20 flex cursor-pointer flex-col items-center justify-center bg-transparent focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#9E6B7B]"
                  >
                    <motion.div
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : { scale: [1, 1.06, 1] }
                      }
                      transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="drop-shadow-[0_10px_22px_rgba(36,24,34,0.38)] transition-transform duration-200 group-hover:scale-105 group-active:scale-95"
                    >
                      <SilverFiligreeClaspSvg className="h-[74px] w-[74px]" />
                    </motion.div>

                    <span className="font-ui mt-3 rounded-full border border-[#E6EEF9]/90 bg-[#3C222E]/82 px-4 py-1.5 text-[11px] font-medium tracking-[0.06em] text-[#FFFFFF] shadow-md backdrop-blur-md">
                      Tap Silver Clasp to Open
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Levitating Scalloped Pearl Keepsake Registry Plaque once velvet box opens */}
            <AnimatePresence>
              {boxOpen && (
                <motion.div
                  key="velvet-gift-plaque"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -46, scale: 0.94 }
                  }
                  animate={{ opacity: 1, y: -16, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -46, scale: 0.94 }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 185,
                    damping: 22,
                  }}
                  className="relative z-10 mx-auto w-[92%] rounded-2xl border border-[#C6D3E6] bg-gradient-to-b from-[#FFFFFF] via-[#FAFBFD] to-[#EEF3FA] px-5 py-6 text-center shadow-[0_20px_46px_rgba(36,43,58,0.18)]"
                >
                  <SolitaireDiamondCrest className="mx-auto h-12 w-12" />
                  <p className="font-ui mt-2 text-[10px] font-semibold tracking-[0.2em] text-[#667B99] uppercase">
                    Velvet Box Unclasped
                  </p>
                  <h3 className="font-editorial mt-1 text-xl font-semibold text-[#242B3A]">
                    {content.giftRegistryLabel}
                  </h3>
                  <p className="font-editorial mt-2 text-[14.5px] leading-relaxed text-[#525C71]">
                    {content.giftRegistryDetails}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyGiftDetails}
                      className="font-ui inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#B5C4DA] bg-[#5C3847] px-4 py-2 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#492B38]"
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
                      onClick={handleCloseVelvetBox}
                      className="font-ui inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#CFD9E8] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#4A5568] transition-colors hover:bg-[#EFF4FA]"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#8D5B6B]" />
                      <span>Close Velvet Box</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </JewelSalonSection>

        {/* ============================================================
            CHAPTER VIII: SCULPTED PEARL-SATIN RSVP SALON
           ============================================================ */}
        {content.rsvpEnabled && (
          <JewelSalonSection
            id="solitaire-rsvp"
            className="relative rounded-[26px] border border-[#CFD9E8] bg-gradient-to-b from-[#FFFFFF] via-[#FAFBFD] to-[#EFF4FA] px-5 py-8 shadow-[0_18px_46px_rgba(36,43,58,0.08)]"
          >
            <div className="text-center">
              <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#667B99] uppercase">
                08 · Guest Reply Card
              </p>
              <h2 className="font-script mt-1 text-[2.5rem] leading-tight text-[#242B3A]">
                Kindly Respond
              </h2>
              {content.rsvpDeadline.trim() && (
                <p className="font-editorial mt-1 text-sm italic text-[#7F4F60]">
                  {content.rsvpDeadline}
                </p>
              )}
            </div>

            {inlineSubmitted ? (
              <div className="mt-6 rounded-2xl border border-[#CFD9E8] bg-[#F5F8FC] px-5 py-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#5C3847] text-[#FFFFFF]">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="font-editorial mt-3 text-2xl font-semibold text-[#242B3A]">
                  Merci, {inlineSubmitted.guestName}
                </h3>
                <p className="font-editorial mt-1.5 text-[15px] leading-relaxed italic text-[#525C71]">
                  {inlineSubmitted.attending === 'yes'
                    ? `We are thrilled to welcome ${
                        inlineSubmitted.guestCount === 1
                          ? 'you'
                          : `your party of ${inlineSubmitted.guestCount}`
                      } to ${content.venueName}.`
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
                  className="font-ui mt-4 inline-flex min-h-[40px] items-center justify-center rounded-full border border-[#B8C6DA] bg-[#FFFFFF] px-5 py-2 text-xs font-medium text-[#5C3847] transition-colors hover:bg-[#EFF4FA]"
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
                    htmlFor="solitaire-rsvp-name"
                    className="font-ui block text-xs font-medium text-[#3F485C]"
                  >
                    Full Name
                  </label>
                  <input
                    id="solitaire-rsvp-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => {
                      setGuestName(e.target.value);
                      if (rsvpError) setRsvpError('');
                    }}
                    placeholder="Claire Beaumont"
                    className="font-ui mt-1.5 min-h-[44px] w-full rounded-xl border border-[#CFD9E8] bg-[#FFFFFF] px-3.5 text-sm text-[#242B3A] placeholder:text-[#96A2B8] focus:border-[#9E6B7B] focus:outline-none"
                  />
                  {rsvpError && (
                    <p
                      className="font-ui mt-1 text-xs text-[#9C3B4E]"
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
                        ? 'border-[#9E6B7B] bg-[#5C3847] text-[#FFFFFF] shadow-sm'
                        : 'border-[#CFD9E8] bg-[#FFFFFF] text-[#3F485C] hover:border-[#9E6B7B]'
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
                        ? 'border-[#6F8FB3] bg-[#2D3B55] text-[#FFFFFF] shadow-sm'
                        : 'border-[#CFD9E8] bg-[#FFFFFF] text-[#3F485C] hover:border-[#6F8FB3]'
                    }`}
                  >
                    Regretfully Declines
                  </button>
                </div>

                {attending === 'yes' && (
                  <div className="flex items-center justify-between rounded-xl border border-[#CFD9E8] bg-[#F7F9FD] px-3.5 py-2.5">
                    <span className="font-ui text-xs font-medium text-[#3F485C]">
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
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C6D2E4] bg-[#FFFFFF] text-[#242B3A] disabled:opacity-40"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="font-editorial w-5 text-center text-base font-semibold text-[#242B3A] tabular-nums">
                        {guestCount}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setGuestCount((prev) => Math.min(maxGuests, prev + 1))
                        }
                        disabled={guestCount >= maxGuests}
                        aria-label="Increase guests"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C6D2E4] bg-[#FFFFFF] text-[#242B3A] disabled:opacity-40"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="solitaire-rsvp-song"
                    className="font-ui block text-xs font-medium text-[#3F485C]"
                  >
                    Favorite Song for the Evening{' '}
                    <span className="text-[#8390A6]">(optional)</span>
                  </label>
                  <input
                    id="solitaire-rsvp-song"
                    type="text"
                    value={songRequest}
                    onChange={(e) => setSongRequest(e.target.value)}
                    placeholder="La Vie en Rose"
                    className="font-ui mt-1.5 min-h-[42px] w-full rounded-xl border border-[#CFD9E8] bg-[#FFFFFF] px-3.5 text-sm text-[#242B3A] placeholder:text-[#96A2B8] focus:border-[#9E6B7B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="solitaire-rsvp-note"
                    className="font-ui block text-xs font-medium text-[#3F485C]"
                  >
                    Note for the Couple{' '}
                    <span className="text-[#8390A6]">(optional)</span>
                  </label>
                  <textarea
                    id="solitaire-rsvp-note"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Wishing you both a lifetime of radiance and love..."
                    className="font-ui mt-1.5 w-full resize-none rounded-xl border border-[#CFD9E8] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#242B3A] placeholder:text-[#96A2B8] focus:border-[#9E6B7B] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="font-ui min-h-[48px] w-full cursor-pointer rounded-full border border-[#B8C6DA] bg-[#5C3847] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#FFFFFF] uppercase shadow-[0_10px_24px_rgba(92,56,71,0.22)] transition-colors hover:bg-[#492B38]"
                >
                  Confirm Attendance
                </button>
              </form>
            )}
          </JewelSalonSection>
        )}

        {/* Closing Monogram Crest & Replay Opening Control */}
        <footer className="flex flex-col items-center pt-2 text-center">
          <SolitaireDiamondCrest className="h-14 w-14" />
          <p className="font-script mt-2 text-3xl text-[#242B3A]">
            {coupleDisplay}
          </p>
          <p className="font-editorial mt-1 whitespace-pre-line text-sm italic text-[#59647A]">
            {content.additionalMessage}
          </p>
          <p className="font-ui mt-2 text-[10px] tracking-[0.2em] text-[#7D8BA3] uppercase">
            {content.celebrationDetails}
          </p>

          {onReplayOpening && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="font-ui mt-5 inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full border border-[#C6D2E4] bg-[#FFFFFF]/88 px-4 py-2 text-xs font-medium text-[#5C3847] transition-colors hover:bg-[#FFFFFF]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#7F4F60]" />
              <span>Replay Velvet Box Opening</span>
            </button>
          )}
        </footer>
      </div>

      {/* Fullscreen Artwork Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            key="velvet-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#181E2B]/88 p-5 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.22, ease: EASE_SOLITAIRE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[680px] overflow-hidden rounded-2xl border border-[#CED9E8]/50 bg-[#FAFBFD] p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close illustration preview"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#242B3A]/78 text-white backdrop-blur-xs transition-colors hover:bg-[#242B3A]"
              >
                <X className="h-4 w-4" />
              </button>

              <img
                src={lightbox.src}
                alt={lightbox.alt}
                referrerPolicy="no-referrer"
                className="max-h-[75dvh] w-full rounded-xl object-contain"
              />
              <p className="font-editorial px-2 pt-3 pb-1 text-center text-sm italic text-[#4B5569]">
                {lightbox.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
