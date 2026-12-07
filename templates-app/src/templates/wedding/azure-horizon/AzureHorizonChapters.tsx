import React, { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import {
  Check,
  Compass,
  Copy,
  Expand,
  MapPin,
  RotateCcw,
  X,
} from 'lucide-react';
import type {
  InvitationContent,
  RsvpSubmission,
  SupportedLanguage,
} from '../../../types/invitation';
import {
  AZURE_HORIZON_ARTWORK_ASSETS,
  buildMapsUrl,
} from '../../registry';
import { AzureCompassCrest, AzureHorizonDivider } from './AzureHorizonArtwork';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';

interface AzureHorizonChaptersProps {
  templateId: string;
  content: InvitationContent;
  onOpenRsvp: () => void;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

const EASE_AZURE = [0.22, 1, 0.36, 1] as const;

const COASTAL_SILK_PALETTE = [
  {
    name: 'Powder Hydrangea',
    hex: '#9BBCE0',
    wash: 'rgba(155, 188, 224, 0.24)',
    note: 'Airy chiffon gowns & sunlit periwinkle silk drapery',
  },
  {
    name: 'Azure Horizon',
    hex: '#3B6EA5',
    wash: 'rgba(59, 110, 165, 0.16)',
    note: 'Mediterranean cobalt evening silk & crisp coastal linen',
  },
  {
    name: 'Marble Ivory',
    hex: '#F6F4EE',
    wash: 'rgba(230, 226, 214, 0.42)',
    note: 'Warm limestone sand accents & pearl accessories',
  },
  {
    name: 'Amalfi Olive',
    hex: '#7C937B',
    wash: 'rgba(124, 147, 123, 0.2)',
    note: 'Muted coastal olive tailoring & botanical silk ties',
  },
  {
    name: 'Riviera Navy',
    hex: '#1A3452',
    wash: 'rgba(26, 52, 82, 0.16)',
    note: 'Sharp midnight coastal suiting & evening formalwear',
  },
] as const;

const WAYPOINT_COORDS = ['48.8°N · 2.3°E', '43.7°N · 7.3°E', '40.6°N · 14.6°E'] as const;

function computeCountdown(isoDate: string) {
  const target = new Date(isoDate).getTime();
  if (Number.isNaN(target)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false };
  }
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const s = Math.floor(diff / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    isPast: false,
  };
}

/**
 * 3D Marble-Framed Coastal Panorama Plate with Pointer Tilt & Lightbox.
 */
const CoastalColonnadeFrame: React.FC<{
  src: string;
  alt: string;
  caption: string;
  coordCode: string;
  onOpenLightbox: (src: string, alt: string, caption: string) => void;
}> = ({ src, alt, caption, coordCode, onOpenLightbox }) => {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothX = useSpring(tiltX, { stiffness: 145, damping: 18 });
  const smoothY = useSpring(tiltY, { stiffness: 145, damping: 18 });

  return (
    <motion.figure
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.62, ease: EASE_AZURE }}
      className="origami-3d-stage mx-auto w-full max-w-[404px]"
    >
      <motion.button
        type="button"
        onPointerMove={(e) => {
          if (prefersReducedMotion) return;
          const r = e.currentTarget.getBoundingClientRect();
          tiltY.set(((e.clientX - r.left) / r.width - 0.5) * 10);
          tiltX.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
        }}
        onPointerLeave={() => {
          tiltX.set(0);
          tiltY.set(0);
        }}
        onClick={() => onOpenLightbox(src, alt, caption)}
        aria-label={`Inspect coastal illustration: ${caption}`}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX: smoothX,
                rotateY: smoothY,
                transformStyle: 'preserve-3d',
              }
        }
        className="group relative block w-full cursor-pointer rounded-[26px] border border-[#B8D2EA] bg-gradient-to-br from-[#FFFFFF] via-[#F4F9FD] to-[#E5F0F9] p-2.5 shadow-[0_20px_46px_rgba(26,52,82,0.12)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B6EA5]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-[#DCEAF6]">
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
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#EFF6FC] p-6 text-center">
              <AzureCompassCrest className="h-12 w-12" />
              <p className="font-editorial mt-2 text-sm italic text-[#3C5978]">
                {caption}
              </p>
            </div>
          )}
          <span className="pointer-events-none absolute right-3 bottom-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#1A3452]/78 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <Expand className="h-3.5 w-3.5" />
          </span>
        </div>
      </motion.button>

      <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 px-2">
        <span className="font-editorial text-sm italic text-[#3C5978]">
          {caption}
        </span>
        <span className="font-ui shrink-0 text-[10px] tracking-[0.14em] text-[#3B6EA5] uppercase tabular-nums">
          {coordCode}
        </span>
      </figcaption>
    </motion.figure>
  );
};

export const AzureHorizonChapters: React.FC<AzureHorizonChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [countdown, setCountdown] = useState(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [activeWaypoint, setActiveWaypoint] = useState(0);
  const [selectedSilk, setSelectedSilk] = useState<string>(
    COASTAL_SILK_PALETTE[0].name,
  );
  const [curtainsParted, setCurtainsParted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [lightbox, setLightbox] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);

  const stories = content.loveStory;
  const activeStory = stories[activeWaypoint] ?? stories[0];
  const activeSilk =
    COASTAL_SILK_PALETTE.find((s) => s.name === selectedSilk) ??
    COASTAL_SILK_PALETTE[0];

  useEffect(() => {
    setCountdown(computeCountdown(content.weddingIsoDate));
    const timer = window.setInterval(
      () => setCountdown(computeCountdown(content.weddingIsoDate)),
      1000,
    );
    return () => window.clearInterval(timer);
  }, [content.weddingIsoDate]);

  useEffect(() => {
    if (activeWaypoint >= stories.length && stories.length > 0) {
      setActiveWaypoint(0);
    }
  }, [stories.length, activeWaypoint]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const handleCopyGift = async () => {
    try {
      await navigator.clipboard.writeText(
        content.giftRegistryDetails || content.giftRegistryLabel,
      );
    } catch {
      // Ignore restricted clipboard
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="origami-3d-stage relative w-full max-w-full overflow-x-hidden bg-gradient-to-b from-[#E3EDF5] via-[#F2F7FB] to-[#E5EFF7] text-[#1A3452]">
      <div
        className="pointer-events-none h-10 w-full bg-gradient-to-b from-[#D2E2F0]/60 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto flex w-full max-w-[540px] flex-col gap-11 px-5 pt-2 pb-28">
        {/* ============================================================
            CHAPTER I: 3D CELESTIAL COMPASS DIAL COUNTDOWN
           ============================================================ */}
        <motion.section
          id="azure-countdown"
          data-edit-section="countdown"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.6, ease: EASE_AZURE }}
          className="relative overflow-hidden rounded-[28px] border border-[#C6DAEC] bg-gradient-to-b from-[#FFFFFF] via-[#F8FBFD] to-[#EDF5FB] px-5 py-8 text-center shadow-[0_18px_46px_rgba(26,52,82,0.09)]"
        >
          <div className="mx-auto flex flex-col items-center">
            <AzureCompassCrest className="h-14 w-14" />
            <p className="font-ui mt-3 text-[11px] font-medium tracking-[0.2em] text-[#3B6EA5] uppercase">
              01 · Celestial Horizon Countdown
            </p>
            <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#1A3452]">
              Where Sky Meets Sea
            </h2>
            <p className="font-editorial mt-2 max-w-sm text-[15px] leading-relaxed italic text-[#3C5978]">
              Together with our beloved families, {content.familiesLineOne}{' '}
              &amp; {content.familiesLineTwo}, we welcome you across the
              horizon to {content.venueName}.
            </p>
          </div>

          <div className="my-5 flex justify-center">
            <AzureHorizonDivider className="h-4 w-44" />
          </div>

          {/* Four 3D Coastal Compass Medallion Dials */}
          {countdown.isPast ? (
            <p className="font-editorial py-3 text-lg font-medium text-[#3B6EA5]">
              Our coastal celebration at {content.venueName} has arrived.
            </p>
          ) : (
            <div className="mx-auto grid max-w-[360px] grid-cols-4 gap-2.5">
              {[
                { label: 'Days', value: countdown.days },
                { label: 'Hours', value: countdown.hours },
                { label: 'Min', value: countdown.minutes },
                { label: 'Sec', value: countdown.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="flex aspect-square flex-col items-center justify-center rounded-full border-2 border-[#B8D2EA] bg-gradient-to-b from-[#FFFFFF] via-[#F4F9FD] to-[#E4EFF9] shadow-[0_10px_22px_rgba(26,52,82,0.1)]"
                >
                  <span className="font-editorial text-[1.55rem] font-semibold leading-none text-[#1A3452] tabular-nums">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="font-ui mt-1 text-[8.5px] font-semibold tracking-[0.15em] text-[#3B6EA5] uppercase">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-[#3C5978]">
            <span className="font-semibold text-[#1A3452]">
              {content.weddingDate}
            </span>
            <span aria-hidden="true">·</span>
            <span>{content.venueName}</span>
            <span aria-hidden="true">·</span>
            <span>{content.venueLocation}</span>
          </div>

          <div className="mt-7">
            <CoastalColonnadeFrame
              src={AZURE_HORIZON_ARTWORK_ASSETS.coupleTerrace}
              alt={`${content.partnerOne} and ${content.partnerTwo} beneath a marble terrace pergola overlooking the Mediterranean sea`}
              caption={`${content.partnerOne} & ${content.partnerTwo} · Coastal Marble Terrace`}
              coordCode="40°38′N · 14°36′E"
              onOpenLightbox={(src, alt, caption) =>
                setLightbox({ src, alt, caption })
              }
            />
          </div>
        </motion.section>

        {/* ============================================================
            CHAPTER II: 3D MERIDIAN VOYAGE COORDINATES LOVE STORY
           ============================================================ */}
        {activeStory && (
          <motion.section
            id="azure-story"
            data-edit-section="story"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.6, ease: EASE_AZURE }}
            className="relative overflow-hidden rounded-[28px] border border-[#5B8CC2]/45 bg-gradient-to-b from-[#17304D] via-[#122740] to-[#0D1E33] px-5 py-8 text-[#F4F9FD] shadow-[0_24px_52px_rgba(13,30,51,0.34)]"
          >
            <div className="text-center">
              <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#A8CBEB] uppercase">
                02 · Meridian Voyage Log
              </p>
              <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-white">
                Our Love Story
              </h2>
              <p className="font-editorial mt-1 text-sm italic text-[#D2E4F5]">
                Trace the coordinates that brought us from across the globe to
                the Amalfi horizon.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Love story waypoints"
              className="mt-6 grid grid-cols-3 gap-2"
            >
              {stories.map((item, idx) => {
                const selected = idx === activeWaypoint;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveWaypoint(idx)}
                    className={`flex min-h-[68px] cursor-pointer flex-col items-center justify-center rounded-2xl border px-2 py-2 transition-all duration-300 ${
                      selected
                        ? '-translate-y-1 border-[#B8D7F4] bg-[#3B6EA5]/40 shadow-md'
                        : 'border-[#7BA8D6]/25 bg-[#0B1A2D]/60 hover:border-[#7BA8D6]/60'
                    }`}
                  >
                    <span
                      className={`font-editorial text-sm font-semibold ${
                        selected ? 'text-[#FFFFFF]' : 'text-[#BBD6F0]'
                      }`}
                    >
                      Stop {item.chapter}
                    </span>
                    <span className="font-ui mt-0.5 text-[9.5px] text-[#CBE0F4] tabular-nums">
                      {WAYPOINT_COORDS[idx % WAYPOINT_COORDS.length]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="origami-3d-stage mt-5">
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeStory.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, rotateY: 18, scale: 0.96 }
                  }
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, rotateY: -18, scale: 0.96 }
                  }
                  transition={{ duration: 0.42, ease: EASE_AZURE }}
                  className="rounded-[22px] border border-[#C8DBEC] bg-gradient-to-b from-[#FFFFFF] to-[#EFF6FC] p-5 text-left text-[#1A3452] shadow-xl"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#3B6EA5] tabular-nums">
                    <span>
                      Waypoint {activeStory.chapter} · {activeStory.year}
                    </span>
                    <span>{activeStory.location}</span>
                  </div>
                  <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#1A3452]">
                    {activeStory.title}
                  </h3>
                  <div className="my-3 h-px w-16 bg-[#9BBCE0]" />
                  <p className="font-editorial text-[15.5px] leading-relaxed text-[#3C5978]">
                    {activeStory.story}
                  </p>
                </motion.article>
              </AnimatePresence>
            </div>
          </motion.section>
        )}

        {/* ============================================================
            CHAPTER III: BELVEDERE SEA-HORIZON WELCOME EVENING
           ============================================================ */}
        <motion.section
          id="azure-welcome"
          data-edit-section="welcome"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.6, ease: EASE_AZURE }}
          className="rounded-[28px] border border-[#C6DAEC] bg-gradient-to-b from-[#FFFFFF] via-[#F8FBFD] to-[#EDF5FB] px-5 py-8 text-center shadow-[0_18px_46px_rgba(26,52,82,0.09)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#3B6EA5] uppercase">
            03 · Cliffside Belvedere Evening
          </p>
          <h2 className="font-script mt-1 text-[2.4rem] leading-tight text-[#1A3452]">
            {content.welcomeEventTitle}
          </h2>

          <div className="mt-5">
            <CoastalColonnadeFrame
              src={AZURE_HORIZON_ARTWORK_ASSETS.ravelloBelvedere}
              alt={`${content.welcomeEventTitle} along the hydrangea-lined Ravello belvedere overlooking the Mediterranean`}
              caption={content.welcomeEventVenue}
              coordCode="BELVEDERE TERRACE"
              onOpenLightbox={(src, alt, caption) =>
                setLightbox({ src, alt, caption })
              }
            />
          </div>

          <p className="font-editorial mt-5 text-base font-semibold text-[#1A3452]">
            {content.welcomeEventDate}
          </p>
          <p className="font-editorial mx-auto mt-1.5 max-w-sm text-[15px] leading-relaxed italic text-[#3C5978]">
            {content.welcomeEventNote}
          </p>
        </motion.section>

        {/* ============================================================
            CHAPTER IV: COASTAL TERRACE BALUSTRADE ITINERARY
           ============================================================ */}
        <motion.section
          id="azure-timeline"
          data-edit-section="timeline"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.6, ease: EASE_AZURE }}
          className="rounded-[28px] border border-[#C6DAEC] bg-gradient-to-b from-[#FFFFFF] via-[#F8FBFD] to-[#EDF5FB] px-5 py-8 shadow-[0_18px_46px_rgba(26,52,82,0.09)]"
        >
          <div className="text-center">
            <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#3B6EA5] uppercase">
              04 · Riviera Schedule
            </p>
            <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#1A3452]">
              The Wedding Day
            </h2>
            <p className="font-editorial mt-1 text-sm italic text-[#3C5978]">
              {content.weddingDate} · {content.venueName}
            </p>
          </div>

          <div className="my-5 flex justify-center">
            <AzureHorizonDivider className="h-4 w-44" />
          </div>

          <ol className="space-y-3.5">
            {content.timeline.map((item, idx) => (
              <motion.li
                key={item.id}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                  ease: EASE_AZURE,
                }}
                className="rounded-2xl border border-[#C8DBEC] bg-white px-4 py-3.5 text-left shadow-[0_6px_18px_rgba(26,52,82,0.05)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-ui text-[11px] font-semibold tracking-[0.14em] text-[#3B6EA5] uppercase tabular-nums">
                    {item.time}
                  </span>
                  <span className="font-editorial text-xs italic text-[#607B96]">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-editorial mt-0.5 text-lg font-semibold text-[#1A3452]">
                  {item.title}
                </h3>
                <p className="font-editorial mt-0.5 text-[14.5px] text-[#3C5978]">
                  {item.subtitle}
                </p>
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
              className="font-ui inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#8FB2D4] bg-[#285485] px-5 py-2 text-xs font-medium text-[#F8FBFE] transition-colors hover:bg-[#1D4069]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#B8D7F4]" />
              <span>Directions to {content.venueName}</span>
            </a>
          </div>
        </motion.section>

        {/* ============================================================
            CHAPTER V: INTERACTIVE SEA-BREEZE SILK DRESS CODE
           ============================================================ */}
        <motion.section
          id="azure-attire"
          data-edit-section="attire"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.6, ease: EASE_AZURE }}
          className="rounded-[28px] border border-[#C6DAEC] bg-gradient-to-b from-[#FFFFFF] via-[#F8FBFD] to-[#EDF5FB] px-5 py-8 text-center shadow-[0_18px_46px_rgba(26,52,82,0.09)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#3B6EA5] uppercase">
            05 · Riviera Silk Palette
          </p>
          <h2 className="font-script mt-1 text-[2.4rem] leading-tight text-[#1A3452]">
            {content.dressCodeTitle}
          </h2>
          <p className="font-editorial mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-[#3C5978]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mx-auto mt-6 grid max-w-[350px] grid-cols-5 gap-2.5">
            {COASTAL_SILK_PALETTE.map((item) => {
              const selected = selectedSilk === item.name;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setSelectedSilk(item.name)}
                  aria-pressed={selected}
                  aria-label={`Select ${item.name} silk dress code swatch`}
                  className="group flex cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EA5]"
                >
                  <span
                    className={`h-16 w-full rounded-full border transition-all duration-300 ${
                      selected
                        ? '-translate-y-1.5 scale-105 border-[#1A3452] ring-2 ring-[#8FB2D4] ring-offset-2'
                        : 'border-black/10 opacity-92 group-hover:-translate-y-0.5'
                    }`}
                    style={{ backgroundColor: item.hex }}
                  />
                </button>
              );
            })}
          </div>

          <div
            className="mx-auto mt-5 max-w-[360px] rounded-2xl border border-[#C8DBEC] px-4 py-3.5 transition-colors duration-300"
            style={{ backgroundColor: activeSilk.wash }}
          >
            <p className="font-editorial text-base font-semibold text-[#1A3452]">
              {activeSilk.name}
            </p>
            <p className="font-editorial mt-0.5 text-xs italic text-[#3C5978]">
              {activeSilk.note}
            </p>
          </div>
        </motion.section>

        {/* ============================================================
            CHAPTER VI: RAVELLO CLIFFSIDE STAYS (ZERO BLOCK CODE)
           ============================================================ */}
        <motion.section
          id="azure-stay"
          data-edit-section="stay"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.6, ease: EASE_AZURE }}
          className="rounded-[28px] border border-[#C6DAEC] bg-gradient-to-b from-[#FFFFFF] via-[#F8FBFD] to-[#EDF5FB] px-5 py-8 text-center shadow-[0_18px_46px_rgba(26,52,82,0.09)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#3B6EA5] uppercase">
            06 · Coastal Accommodations
          </p>
          <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#1A3452]">
            Ravello Retreats
          </h2>
          <p className="font-editorial mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-[#3C5978]">
            {content.stayIntro}
          </p>

          <div className="mt-6 space-y-3.5 text-left">
            {content.hotels.map((hotel, idx) => (
              <div
                key={hotel.id}
                className="rounded-2xl border border-[#C8DBEC] bg-white p-4 shadow-[0_6px_18px_rgba(26,52,82,0.05)]"
              >
                <p className="font-ui text-[11px] text-[#3B6EA5]">
                  Villa 0{idx + 1} · {hotel.distance}
                </p>
                <h3 className="font-editorial mt-0.5 text-xl font-semibold text-[#1A3452]">
                  {hotel.name}
                </h3>
                <p className="font-editorial mt-1.5 text-[14.5px] leading-relaxed text-[#3C5978]">
                  {hotel.note}
                </p>
                <div className="mt-3">
                  <a
                    href={hotel.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-ui inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#285485] underline-offset-4 hover:underline"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#5B8CC2]" />
                    <span>View Villa Location</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* ============================================================
            CHAPTER VII: 3D PARTING COLONNADE SILK CURTAINS GIFT REVEAL
           ============================================================ */}
        <motion.section
          id="azure-gift"
          data-edit-section="gift"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.6, ease: EASE_AZURE }}
          className="rounded-[28px] border border-[#C6DAEC] bg-gradient-to-b from-[#FFFFFF] via-[#F8FBFD] to-[#EDF5FB] px-5 py-8 text-center shadow-[0_18px_46px_rgba(26,52,82,0.09)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#3B6EA5] uppercase">
            07 · Terrace Keepsake Registry
          </p>
          <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#1A3452]">
            Wedding Gift
          </h2>
          <p className="font-editorial mx-auto mt-2 max-w-sm text-[15.5px] leading-relaxed italic text-[#285485]">
            {content.giftHeadline}
          </p>
          <p className="font-editorial mx-auto mt-1 max-w-sm text-[14.5px] leading-relaxed text-[#3C5978]">
            {content.giftNote}
          </p>

          {/* True 3D Parting Colonnade Sheer Ivory Silk Curtains */}
          <div className="origami-3d-stage relative mx-auto mt-6 w-full max-w-[380px]">
            <div className="relative min-h-[234px] overflow-hidden rounded-[26px] border border-[#9BBBD8] bg-gradient-to-b from-[#17304D] to-[#234A75] p-5 shadow-[0_18px_42px_rgba(26,52,82,0.18)]">
              <div className="flex min-h-[192px] flex-col items-center justify-center rounded-[18px] border border-[#C8DBEC] bg-[#FFFFFF] px-5 py-5 text-center text-[#1A3452]">
                <AzureCompassCrest className="h-9 w-9" />
                <p className="font-ui mt-2 text-[10px] font-semibold tracking-[0.18em] text-[#3B6EA5] uppercase">
                  {content.giftRegistryLabel}
                </p>
                <p className="font-editorial mt-1.5 text-sm leading-relaxed text-[#3C5978]">
                  {content.giftRegistryDetails}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyGift}
                    className="font-ui inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#8FB2D4] bg-[#285485] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#1D4069]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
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
                    onClick={() => setCurtainsParted(false)}
                    className="font-ui inline-flex min-h-[38px] cursor-pointer items-center rounded-full border border-[#C8DBEC] bg-white px-3.5 py-1.5 text-xs font-medium text-[#3C5978] hover:bg-[#EDF5FB]"
                  >
                    Draw Curtains
                  </button>
                </div>
              </div>

              {/* Left Sheer Coastal Silk Curtain */}
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={
                  curtainsParted
                    ? { x: '-84%', skewX: -6, opacity: 0.25 }
                    : { x: '0%', skewX: 0, opacity: 0.96 }
                }
                transition={{ duration: 0.7, ease: EASE_AZURE }}
                className="pointer-events-none absolute inset-y-0 left-0 w-[52%] border-r border-[#C8DBEC] bg-gradient-to-r from-[#EBF3FA] via-[#F9FCFF] to-[#DFECF7]"
              />

              {/* Right Sheer Coastal Silk Curtain */}
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={
                  curtainsParted
                    ? { x: '84%', skewX: 6, opacity: 0.25 }
                    : { x: '0%', skewX: 0, opacity: 0.96 }
                }
                transition={{ duration: 0.7, ease: EASE_AZURE }}
                className="pointer-events-none absolute inset-y-0 right-0 w-[52%] border-l border-[#C8DBEC] bg-gradient-to-l from-[#EBF3FA] via-[#F9FCFF] to-[#DFECF7]"
              />

              {!curtainsParted && (
                <button
                  type="button"
                  onClick={() => setCurtainsParted(true)}
                  aria-label="Tap to part the coastal silk curtains and view wedding gift details"
                  className="absolute inset-0 z-10 flex cursor-pointer flex-col items-center justify-center bg-transparent text-[#1A3452] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#3B6EA5]"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#8FB2D4] bg-[#285485] text-white shadow-lg">
                    <Compass className="h-5 w-5" />
                  </span>
                  <span className="font-editorial mt-2.5 text-sm font-semibold tracking-[0.14em] text-[#1A3452] uppercase">
                    Part Terrace Curtains
                  </span>
                </button>
              )}
            </div>
          </div>
        </motion.section>

        {/* ============================================================
            CHAPTER VIII: CUSTOMIZABLE MULTI-GUEST RSVP SALON
           ============================================================ */}
        {content.rsvpEnabled && (
          <motion.section
            id="azure-rsvp"
            data-edit-section="rsvp"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.6, ease: EASE_AZURE }}
            className="rounded-[28px] border border-[#C6DAEC] bg-gradient-to-b from-[#FFFFFF] via-[#F8FBFD] to-[#EDF5FB] px-5 py-8 shadow-[0_18px_46px_rgba(26,52,82,0.09)]"
          >
            <div className="text-center">
              <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#3B6EA5] uppercase">
                08 · Guest Response
              </p>
              <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#1A3452]">
                Confirm Your Attendance
              </h2>
              {content.rsvpDeadline.trim() && (
                <p className="font-editorial mt-1 text-sm italic text-[#3B6EA5]">
                  {content.rsvpDeadline}
                </p>
              )}
            </div>

            <div className="my-5 flex justify-center">
              <AzureHorizonDivider className="h-4 w-44" />
            </div>

            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="azure-rsvp"
            />
          </motion.section>
        )}

        <footer className="pb-4 text-center">
          <p className="font-editorial text-lg italic text-[#285485]">
            {content.additionalMessage}
          </p>
          <p className="font-ui mt-2 text-[10px] tracking-[0.22em] text-[#607B96] uppercase">
            {content.celebrationDetails}
          </p>
          {onReplayOpening && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="font-ui mt-5 inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#B8D2EA] bg-white/85 px-5 py-2 text-xs font-medium text-[#1A3452] transition-colors hover:bg-white"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#3B6EA5]" />
              <span>Replay Azure Horizon Opening</span>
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
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.caption}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0D1E33]/92 p-5 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close fullscreen image"
              className="absolute top-5 right-5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              referrerPolicy="no-referrer"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[78dvh] max-w-full rounded-2xl border border-[#8FB2D4]/70 object-contain shadow-2xl"
            />
            <p className="font-editorial mt-4 text-center text-base italic text-[#EDF5FB]">
              {lightbox.caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
