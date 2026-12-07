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
  Copy,
  Expand,
  KeyRound,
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
  CHATEAU_GATES_ARTWORK_ASSETS,
  buildMapsUrl,
} from '../../registry';
import { ChateauLilyCrest, EstateIronDivider } from './ChateauGatesArtwork';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';

interface ChateauGatesChaptersProps {
  templateId: string;
  content: InvitationContent;
  onOpenRsvp: () => void;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

const EASE_MANOR = [0.22, 1, 0.36, 1] as const;

const PARTERRE_PALETTE = [
  {
    name: 'Celadon Iron',
    hex: '#89A493',
    tint: 'rgba(137, 164, 147, 0.2)',
    note: 'Dusty sage silk gowns & soft eucalyptus crepe',
  },
  {
    name: 'Lily Ivory',
    hex: '#F6F4EC',
    tint: 'rgba(232, 228, 212, 0.35)',
    note: 'Champagne linen & pearl accessories (avoid pure bridal white)',
  },
  {
    name: 'Blush Rose',
    hex: '#E5C6C3',
    tint: 'rgba(229, 198, 195, 0.28)',
    note: 'Climbing garden rose chiffon & powdery satin',
  },
  {
    name: 'Parisian Limestone',
    hex: '#D4CBBC',
    tint: 'rgba(212, 203, 188, 0.3)',
    note: 'Tailored warm stone suiting & dove grey lapels',
  },
  {
    name: 'Château Moss',
    hex: '#365443',
    tint: 'rgba(54, 84, 67, 0.18)',
    note: 'Evening velvet jackets & dark botanical formalwear',
  },
] as const;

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
 * 3D Arch-Framed Estate Illustration Plate with Pointer Tilt & Lightbox.
 */
const EstateArchFrame: React.FC<{
  src: string;
  alt: string;
  caption: string;
  folioLabel: string;
  onOpenLightbox: (src: string, alt: string, caption: string) => void;
}> = ({ src, alt, caption, folioLabel, onOpenLightbox }) => {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothX = useSpring(tiltX, { stiffness: 140, damping: 18 });
  const smoothY = useSpring(tiltY, { stiffness: 140, damping: 18 });

  return (
    <motion.figure
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.62, ease: EASE_MANOR }}
      className="origami-3d-stage mx-auto w-full max-w-[404px]"
    >
      <motion.button
        type="button"
        onPointerMove={(e) => {
          if (prefersReducedMotion) return;
          const r = e.currentTarget.getBoundingClientRect();
          tiltY.set(((e.clientX - r.left) / r.width - 0.5) * 9);
          tiltX.set(-((e.clientY - r.top) / r.height - 0.5) * 7);
        }}
        onPointerLeave={() => {
          tiltX.set(0);
          tiltY.set(0);
        }}
        onClick={() => onOpenLightbox(src, alt, caption)}
        aria-label={`Inspect illustration: ${caption}`}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX: smoothX,
                rotateY: smoothY,
                transformStyle: 'preserve-3d',
              }
        }
        className="group relative block w-full cursor-pointer rounded-t-[140px] rounded-b-[20px] border border-[#B7CBB9] bg-gradient-to-b from-[#FFFFFF] via-[#F7FAF6] to-[#EBF1EB] p-2.5 shadow-[0_18px_42px_rgba(36,56,46,0.12)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4E725E]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[130px] rounded-b-[14px] bg-[#E3EAE3]">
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
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#EEF3EC] p-6 text-center">
              <ChateauLilyCrest className="h-12 w-12" />
              <p className="font-editorial mt-2 text-sm italic text-[#465F52]">
                {caption}
              </p>
            </div>
          )}
          <span className="pointer-events-none absolute right-3 bottom-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#24382E]/75 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <Expand className="h-3.5 w-3.5" />
          </span>
        </div>
      </motion.button>

      <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 px-2">
        <span className="font-editorial text-sm italic text-[#465F52]">
          {caption}
        </span>
        <span className="font-ui shrink-0 text-[10px] tracking-[0.16em] text-[#688474] uppercase tabular-nums">
          {folioLabel}
        </span>
      </figcaption>
    </motion.figure>
  );
};

export const ChateauGatesChapters: React.FC<ChateauGatesChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [countdown, setCountdown] = useState(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [activeWing, setActiveWing] = useState(0);
  const [selectedColumn, setSelectedColumn] = useState<string>(
    PARTERRE_PALETTE[0].name,
  );
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [lightbox, setLightbox] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);

  const stories = content.loveStory;
  const activeStory = stories[activeWing] ?? stories[0];
  const activeSwatch =
    PARTERRE_PALETTE.find((s) => s.name === selectedColumn) ??
    PARTERRE_PALETTE[0];

  useEffect(() => {
    setCountdown(computeCountdown(content.weddingIsoDate));
    const timer = window.setInterval(
      () => setCountdown(computeCountdown(content.weddingIsoDate)),
      1000,
    );
    return () => window.clearInterval(timer);
  }, [content.weddingIsoDate]);

  useEffect(() => {
    if (activeWing >= stories.length && stories.length > 0) setActiveWing(0);
  }, [stories.length, activeWing]);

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
      // Ignore restricted iframe clipboard
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="origami-3d-stage relative w-full max-w-full overflow-x-hidden bg-gradient-to-b from-[#E9EDE8] via-[#F4F7F3] to-[#E9EFE8] text-[#24382E]">
      <div
        className="pointer-events-none h-10 w-full bg-gradient-to-b from-[#DCE4DB]/60 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto flex w-full max-w-[540px] flex-col gap-11 px-5 pt-2 pb-28">
        {/* ============================================================
            CHAPTER I: 3D TIERED FOUNTAIN PLINTH COUNTDOWN
           ============================================================ */}
        <motion.section
          id="chateau-countdown"
          data-edit-section="countdown"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.6, ease: EASE_MANOR }}
          className="relative overflow-hidden rounded-[28px] border border-[#C6D5C7] bg-gradient-to-b from-[#FFFFFF] via-[#FAFBF8] to-[#F1F5F0] px-5 py-8 text-center shadow-[0_18px_46px_rgba(36,56,46,0.09)]"
        >
          <div className="mx-auto flex flex-col items-center">
            <ChateauLilyCrest className="h-14 w-14" />
            <p className="font-ui mt-3 text-[11px] font-medium tracking-[0.2em] text-[#4E725E] uppercase">
              01 · Grand Courtyard Countdown
            </p>
            <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#24382E]">
              Opening the Manor Gates
            </h2>
            <p className="font-editorial mt-2 max-w-sm text-[15px] leading-relaxed italic text-[#4A6256]">
              With the blessing of our families, {content.familiesLineOne} &amp;{' '}
              {content.familiesLineTwo}, we invite you to gather behind the
              limestone arches of {content.venueName}.
            </p>
          </div>

          <div className="my-5 flex justify-center">
            <EstateIronDivider className="h-4 w-44" />
          </div>

          {/* Four 3D Architectural Limestone Plinth Columns */}
          {countdown.isPast ? (
            <p className="font-editorial py-3 text-lg font-medium text-[#4E725E]">
              The manor gates have opened at {content.venueName}.
            </p>
          ) : (
            <div className="mx-auto grid max-w-[360px] grid-cols-4 items-end gap-2.5 pt-2">
              {[
                { label: 'Days', value: countdown.days, lift: 'pb-5 pt-4' },
                { label: 'Hours', value: countdown.hours, lift: 'pb-6 pt-5' },
                { label: 'Min', value: countdown.minutes, lift: 'pb-6 pt-5' },
                { label: 'Sec', value: countdown.seconds, lift: 'pb-5 pt-4' },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className={`relative flex flex-col items-center rounded-t-[26px] rounded-b-[10px] border border-[#C6D5C7] bg-gradient-to-b from-[#FFFFFF] via-[#F7FAF6] to-[#E6EEE6] px-2 ${unit.lift} shadow-[0_10px_22px_rgba(36,56,46,0.09)]`}
                >
                  <span className="font-editorial text-[1.6rem] font-semibold leading-none text-[#24382E] tabular-nums">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="font-ui mt-1.5 text-[9px] font-semibold tracking-[0.15em] text-[#9A7840] uppercase">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-[#4A6256]">
            <span className="font-semibold text-[#24382E]">
              {content.weddingDate}
            </span>
            <span aria-hidden="true">·</span>
            <span>{content.venueName}</span>
            <span aria-hidden="true">·</span>
            <span>{content.venueLocation}</span>
          </div>

          <div className="mt-7">
            <EstateArchFrame
              src={CHATEAU_GATES_ARTWORK_ASSETS.coupleFountain}
              alt={`${content.partnerOne} and ${content.partnerTwo} on the grand limestone steps beside the chateau fountain`}
              caption={`${content.partnerOne} & ${content.partnerTwo} · Grand Fountain Steps`}
              folioLabel="ESTATE PLATE I"
              onOpenLightbox={(src, alt, caption) =>
                setLightbox({ src, alt, caption })
              }
            />
          </div>
        </motion.section>

        {/* ============================================================
            CHAPTER II: 3D SWINGING MANOR SHUTTER LOVE STORY
           ============================================================ */}
        {activeStory && (
          <motion.section
            id="chateau-story"
            data-edit-section="story"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.6, ease: EASE_MANOR }}
            className="relative overflow-hidden rounded-[28px] border border-[#5B7E6A]/45 bg-gradient-to-b from-[#2A4235] via-[#23382D] to-[#1C2E24] px-5 py-8 text-[#F5F8F4] shadow-[0_22px_50px_rgba(22,36,28,0.3)]"
          >
            <div className="text-center">
              <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#B8D2C0] uppercase">
                02 · Manor Wing Chronicles
              </p>
              <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#FFFFFF]">
                Our Love Story
              </h2>
              <p className="font-editorial mt-1 text-sm italic text-[#D3E3D8]">
                Unlatch each estate wing to swing open our cherished chapters.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Love story wings"
              className="mt-6 grid grid-cols-3 gap-2"
            >
              {stories.map((item, idx) => {
                const selected = idx === activeWing;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveWing(idx)}
                    className={`flex min-h-[64px] cursor-pointer flex-col items-center justify-center rounded-t-[20px] rounded-b-lg border px-2 py-2 transition-all duration-300 ${
                      selected
                        ? '-translate-y-1 border-[#DFC690] bg-[#FFFFFF]/14 shadow-md'
                        : 'border-[#89A896]/25 bg-[#18281F]/65 hover:border-[#89A896]/60'
                    }`}
                  >
                    <span
                      className={`font-editorial text-sm font-semibold ${
                        selected ? 'text-[#F3DEB0]' : 'text-[#BFD6C7]'
                      }`}
                    >
                      Wing {item.chapter}
                    </span>
                    <span className="font-ui mt-0.5 text-[10px] text-[#DCEAE1] tabular-nums">
                      {item.year}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 3D French Shutter Card Transition */}
            <div className="origami-3d-stage mt-5">
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeStory.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, rotateY: -22, x: -16 }
                  }
                  animate={{ opacity: 1, rotateY: 0, x: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, rotateY: 22, x: 16 }
                  }
                  transition={{ duration: 0.42, ease: EASE_MANOR }}
                  style={{ transformOrigin: 'left center' }}
                  className="rounded-[22px] border border-[#C6D5C7]/70 bg-gradient-to-b from-[#FFFFFF] to-[#F4F7F3] p-5 text-left text-[#24382E] shadow-xl"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#4E725E] tabular-nums">
                    <span>
                      Chapter {activeStory.chapter} · {activeStory.year}
                    </span>
                    <span>{activeStory.location}</span>
                  </div>
                  <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#24382E]">
                    {activeStory.title}
                  </h3>
                  <div className="my-3 h-px w-16 bg-[#C6D5C7]" />
                  <p className="font-editorial text-[15.5px] leading-relaxed text-[#465F52]">
                    {activeStory.story}
                  </p>
                </motion.article>
              </AnimatePresence>
            </div>
          </motion.section>
        )}

        {/* ============================================================
            CHAPTER III: COURTYARD ROSE-ARCH WELCOME EVENING
           ============================================================ */}
        <motion.section
          id="chateau-welcome"
          data-edit-section="welcome"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.6, ease: EASE_MANOR }}
          className="rounded-[28px] border border-[#C6D5C7] bg-gradient-to-b from-[#FFFFFF] via-[#FAFBF8] to-[#F1F5F0] px-5 py-8 text-center shadow-[0_18px_46px_rgba(36,56,46,0.09)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#4E725E] uppercase">
            03 · Twilight Courtyard Soirée
          </p>
          <h2 className="font-script mt-1 text-[2.4rem] leading-tight text-[#24382E]">
            {content.welcomeEventTitle}
          </h2>

          <div className="mt-5">
            <EstateArchFrame
              src={CHATEAU_GATES_ARTWORK_ASSETS.gardenBanquet}
              alt={`${content.welcomeEventTitle} inside the candlelit French chateau courtyard`}
              caption={content.welcomeEventVenue}
              folioLabel="ESTATE PLATE II"
              onOpenLightbox={(src, alt, caption) =>
                setLightbox({ src, alt, caption })
              }
            />
          </div>

          <p className="font-editorial mt-5 text-base font-semibold text-[#24382E]">
            {content.welcomeEventDate}
          </p>
          <p className="font-editorial mx-auto mt-1.5 max-w-sm text-[15px] leading-relaxed italic text-[#4A6256]">
            {content.welcomeEventNote}
          </p>
        </motion.section>

        {/* ============================================================
            CHAPTER IV: GRAND LIMESTONE STAIRCASE 3D ITINERARY
           ============================================================ */}
        <motion.section
          id="chateau-timeline"
          data-edit-section="timeline"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.6, ease: EASE_MANOR }}
          className="rounded-[28px] border border-[#C6D5C7] bg-gradient-to-b from-[#FFFFFF] via-[#FAFBF8] to-[#F1F5F0] px-5 py-8 shadow-[0_18px_46px_rgba(36,56,46,0.09)]"
        >
          <div className="text-center">
            <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#4E725E] uppercase">
              04 · Order of the Estate Day
            </p>
            <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#24382E]">
              The Wedding Day
            </h2>
            <p className="font-editorial mt-1 text-sm italic text-[#4A6256]">
              {content.weddingDate} · {content.venueName}
            </p>
          </div>

          <div className="my-5 flex justify-center">
            <EstateIronDivider className="h-4 w-44" />
          </div>

          <ol className="space-y-3.5">
            {content.timeline.map((item, idx) => (
              <motion.li
                key={item.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 14, rotateX: 8 }
                }
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                  ease: EASE_MANOR,
                }}
                className="relative rounded-2xl border border-[#CEDBCE] bg-white px-4 py-3.5 text-left shadow-[0_6px_18px_rgba(36,56,46,0.06)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-ui text-[11px] font-semibold tracking-[0.14em] text-[#9A7840] uppercase tabular-nums">
                    {item.time}
                  </span>
                  <span className="font-editorial text-xs italic text-[#5B7E6A]">
                    Step 0{idx + 1}
                  </span>
                </div>
                <h3 className="font-editorial mt-0.5 text-lg font-semibold text-[#24382E]">
                  {item.title}
                </h3>
                <p className="font-editorial mt-0.5 text-[14.5px] text-[#4A6256]">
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
              className="font-ui inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#8CA897] bg-[#365443] px-5 py-2 text-xs font-medium text-[#FAFBF8] transition-colors hover:bg-[#2A4235]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#DFC690]" />
              <span>Directions to {content.venueName}</span>
            </a>
          </div>
        </motion.section>

        {/* ============================================================
            CHAPTER V: INTERACTIVE PARTERRE MARBLE COLUMN DRESS CODE
           ============================================================ */}
        <motion.section
          id="chateau-attire"
          data-edit-section="attire"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.6, ease: EASE_MANOR }}
          className="rounded-[28px] border border-[#C6D5C7] bg-gradient-to-b from-[#FFFFFF] via-[#FAFBF8] to-[#F1F5F0] px-5 py-8 text-center shadow-[0_18px_46px_rgba(36,56,46,0.09)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#4E725E] uppercase">
            05 · Parterre Attire Palette
          </p>
          <h2 className="font-script mt-1 text-[2.4rem] leading-tight text-[#24382E]">
            {content.dressCodeTitle}
          </h2>
          <p className="font-editorial mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-[#4A6256]">
            {content.dressCodeSubtitle}
          </p>

          {/* Interactive Sculpted Estate Columns */}
          <div className="mx-auto mt-6 grid max-w-[350px] grid-cols-5 items-end gap-2.5">
            {PARTERRE_PALETTE.map((col, idx) => {
              const selected = selectedColumn === col.name;
              const heights = ['h-16', 'h-20', 'h-22', 'h-20', 'h-16'];
              return (
                <button
                  key={col.name}
                  type="button"
                  onClick={() => setSelectedColumn(col.name)}
                  aria-pressed={selected}
                  aria-label={`Select ${col.name} dress code swatch`}
                  className="group flex cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E725E]"
                >
                  <span
                    className={`w-full rounded-t-full rounded-b-md border transition-all duration-300 ${heights[idx]} ${
                      selected
                        ? '-translate-y-1.5 border-[#385746] ring-2 ring-[#8CA897] ring-offset-2'
                        : 'border-black/10 opacity-90 group-hover:-translate-y-0.5'
                    }`}
                    style={{ backgroundColor: col.hex }}
                  />
                </button>
              );
            })}
          </div>

          <div
            className="mx-auto mt-5 max-w-[360px] rounded-2xl border border-[#CEDBCE] px-4 py-3.5 transition-colors duration-300"
            style={{ backgroundColor: activeSwatch.tint }}
          >
            <p className="font-editorial text-base font-semibold text-[#24382E]">
              {activeSwatch.name}
            </p>
            <p className="font-editorial mt-0.5 text-xs italic text-[#465F52]">
              {activeSwatch.note}
            </p>
          </div>
        </motion.section>

        {/* ============================================================
            CHAPTER VI: LOIRE VALLEY ESTATE STAYS (ZERO BLOCK CODE)
           ============================================================ */}
        <motion.section
          id="chateau-stay"
          data-edit-section="stay"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.6, ease: EASE_MANOR }}
          className="rounded-[28px] border border-[#C6D5C7] bg-gradient-to-b from-[#FFFFFF] via-[#FAFBF8] to-[#F1F5F0] px-5 py-8 text-center shadow-[0_18px_46px_rgba(36,56,46,0.09)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#4E725E] uppercase">
            06 · Countryside Hospitality
          </p>
          <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#24382E]">
            Estate Residences
          </h2>
          <p className="font-editorial mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-[#4A6256]">
            {content.stayIntro}
          </p>

          <div className="mt-6 space-y-3.5 text-left">
            {content.hotels.map((hotel, idx) => (
              <div
                key={hotel.id}
                className="rounded-2xl border border-[#CEDBCE] bg-white p-4 shadow-[0_6px_18px_rgba(36,56,46,0.05)]"
              >
                <p className="font-ui text-[11px] text-[#4E725E]">
                  Residence 0{idx + 1} · {hotel.distance}
                </p>
                <h3 className="font-editorial mt-0.5 text-xl font-semibold text-[#24382E]">
                  {hotel.name}
                </h3>
                <p className="font-editorial mt-1.5 text-[14.5px] leading-relaxed text-[#4A6256]">
                  {hotel.note}
                </p>
                <div className="mt-3">
                  <a
                    href={hotel.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-ui inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#385746] underline-offset-4 hover:underline"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#9A7840]" />
                    <span>View Estate Location</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* ============================================================
            CHAPTER VII: 3D DOUBLE ESTATE FRENCH DOORS GIFT REVEAL
           ============================================================ */}
        <motion.section
          id="chateau-gift"
          data-edit-section="gift"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.6, ease: EASE_MANOR }}
          className="rounded-[28px] border border-[#C6D5C7] bg-gradient-to-b from-[#FFFFFF] via-[#FAFBF8] to-[#F1F5F0] px-5 py-8 text-center shadow-[0_18px_46px_rgba(36,56,46,0.09)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#4E725E] uppercase">
            07 · Estate Keepsake Salon
          </p>
          <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#24382E]">
            Wedding Gift
          </h2>
          <p className="font-editorial mx-auto mt-2 max-w-sm text-[15.5px] leading-relaxed italic text-[#385746]">
            {content.giftHeadline}
          </p>
          <p className="font-editorial mx-auto mt-1 max-w-sm text-[14.5px] leading-relaxed text-[#4A6256]">
            {content.giftNote}
          </p>

          {/* True 3D Swinging Celadon French Glass Doors */}
          <div className="origami-3d-stage relative mx-auto mt-6 w-full max-w-[380px]">
            <div className="relative min-h-[236px] overflow-hidden rounded-t-[140px] rounded-b-[22px] border border-[#A9C0AE] bg-gradient-to-b from-[#2A4235] to-[#1D3126] p-5 shadow-[0_18px_40px_rgba(36,56,46,0.18)]">
              {/* Interior Embossed Gift Registry Card */}
              <div className="flex h-full min-h-[196px] flex-col items-center justify-center rounded-t-[120px] rounded-b-[14px] border border-[#DFC690]/55 bg-[#FAFBF8] px-5 py-6 text-center text-[#24382E]">
                <p className="font-ui text-[10px] font-semibold tracking-[0.18em] text-[#9A7840] uppercase">
                  {content.giftRegistryLabel}
                </p>
                <p className="font-editorial mt-2 text-sm leading-relaxed text-[#385746]">
                  {content.giftRegistryDetails}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyGift}
                    className="font-ui inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#8CA897] bg-[#365443] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#2A4235]"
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
                    onClick={() => setDoorsOpen(false)}
                    className="font-ui inline-flex min-h-[38px] cursor-pointer items-center rounded-full border border-[#C6D5C7] bg-white px-3.5 py-1.5 text-xs font-medium text-[#465F52] hover:bg-[#EEF3EC]"
                  >
                    Close Doors
                  </button>
                </div>
              </div>

              {/* Left 3D French Estate Door */}
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={
                  doorsOpen
                    ? { rotateY: -108, opacity: 0.15 }
                    : { rotateY: 0, opacity: 1 }
                }
                transition={{ duration: 0.72, ease: EASE_MANOR }}
                style={{ transformOrigin: 'left center' }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 border-r border-[#DFC690]/75 bg-gradient-to-br from-[#95AF9F] via-[#7A9886] to-[#5B7A67] shadow-inner"
              >
                <div className="m-3 h-[calc(100%-24px)] rounded-tl-[110px] border border-[#E7EFE9]/55" />
              </motion.div>

              {/* Right 3D French Estate Door */}
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={
                  doorsOpen
                    ? { rotateY: 108, opacity: 0.15 }
                    : { rotateY: 0, opacity: 1 }
                }
                transition={{ duration: 0.72, ease: EASE_MANOR }}
                style={{ transformOrigin: 'right center' }}
                className="pointer-events-none absolute inset-y-0 right-0 w-1/2 border-l border-[#DFC690]/75 bg-gradient-to-bl from-[#95AF9F] via-[#7A9886] to-[#5B7A67] shadow-inner"
              >
                <div className="m-3 h-[calc(100%-24px)] rounded-tr-[110px] border border-[#E7EFE9]/55" />
              </motion.div>

              {/* Tap Brass Door Latch Overlay */}
              {!doorsOpen && (
                <button
                  type="button"
                  onClick={() => setDoorsOpen(true)}
                  aria-label="Tap to open the estate French doors and view wedding gift details"
                  className="absolute inset-0 z-10 flex cursor-pointer flex-col items-center justify-center bg-transparent text-[#FAFBF8] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#DFC690]"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#DFC690] bg-[#24382E]/90 shadow-lg">
                    <KeyRound className="h-5 w-5 text-[#F3DEB0]" />
                  </span>
                  <span className="font-editorial mt-2.5 text-sm font-semibold tracking-[0.14em] uppercase [text-shadow:0_2px_10px_rgba(20,34,26,0.85)]">
                    Open Estate Doors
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
            id="chateau-rsvp"
            data-edit-section="rsvp"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.6, ease: EASE_MANOR }}
            className="rounded-[28px] border border-[#C6D5C7] bg-gradient-to-b from-[#FFFFFF] via-[#FAFBF8] to-[#F1F5F0] px-5 py-8 shadow-[0_18px_46px_rgba(36,56,46,0.09)]"
          >
            <div className="text-center">
              <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#4E725E] uppercase">
                08 · Répondez S&apos;il Vous Plaît
              </p>
              <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#24382E]">
                Confirm Your Attendance
              </h2>
              {content.rsvpDeadline.trim() && (
                <p className="font-editorial mt-1 text-sm italic text-[#9A7840]">
                  {content.rsvpDeadline}
                </p>
              )}
            </div>

            <div className="my-5 flex justify-center">
              <EstateIronDivider className="h-4 w-44" />
            </div>

            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="chateau-rsvp"
            />
          </motion.section>
        )}

        {/* Finale & Replay Opening */}
        <footer className="pb-4 text-center">
          <p className="font-editorial text-lg italic text-[#385746]">
            {content.additionalMessage}
          </p>
          <p className="font-ui mt-2 text-[10px] tracking-[0.22em] text-[#687E72] uppercase">
            {content.celebrationDetails}
          </p>
          {onReplayOpening && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="font-ui mt-5 inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#B7CBB9] bg-white/85 px-5 py-2 text-xs font-medium text-[#24382E] transition-colors hover:bg-white"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#4E725E]" />
              <span>Replay Château Gates Opening</span>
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
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#18261E]/90 p-5 backdrop-blur-md"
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
              className="max-h-[78dvh] max-w-full rounded-2xl border border-[#C6D5C7]/60 object-contain shadow-2xl"
            />
            <p className="font-editorial mt-4 text-center text-base italic text-[#EFF4EF]">
              {lightbox.caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
