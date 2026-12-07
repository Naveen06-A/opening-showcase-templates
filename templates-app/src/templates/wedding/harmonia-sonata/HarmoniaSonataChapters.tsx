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
  MapPin,
  Music,
  RotateCcw,
  X,
} from 'lucide-react';
import type {
  InvitationContent,
  RsvpSubmission,
  SupportedLanguage,
} from '../../../types/invitation';
import {
  HARMONIA_SONATA_ARTWORK_ASSETS,
  buildMapsUrl,
} from '../../registry';
import { GoldenHarpCrest, MusicalStaveDivider } from './HarmoniaSonataArtwork';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';

interface HarmoniaSonataChaptersProps {
  templateId: string;
  content: InvitationContent;
  onOpenRsvp: () => void;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

const EASE_SONATA = [0.22, 1, 0.36, 1] as const;

const HARP_CHORD_PALETTE = [
  {
    name: 'Crimson Tiger Lily',
    chord: 'C Maj',
    hex: '#C44825',
    wash: 'rgba(196, 72, 37, 0.14)',
    note: 'Terracotta-vermilion silk gowns & warm Florentine velvet',
  },
  {
    name: 'Champagne Ribbon',
    chord: 'E Min',
    hex: '#EED6B5',
    wash: 'rgba(238, 214, 181, 0.32)',
    note: 'Luminous champagne satin & golden organza drapery',
  },
  {
    name: 'Antique Harp Gold',
    chord: 'G Maj',
    hex: '#C99648',
    wash: 'rgba(201, 150, 72, 0.22)',
    note: 'Warm gilded accents, brass clutches & brocade ties',
  },
  {
    name: 'Porcelain Ivory',
    chord: 'A Min',
    hex: '#F9F2E7',
    wash: 'rgba(249, 242, 231, 0.5)',
    note: 'Soft alabaster evening wraps & pearl jewellery',
  },
  {
    name: 'Espresso Velvet',
    chord: 'D Maj',
    hex: '#4A2619',
    wash: 'rgba(74, 38, 25, 0.14)',
    note: 'Tailored dark espresso tuxedos & midnight formalwear',
  },
] as const;

const MOVEMENT_NAMES = ['Adagio', 'Andante', 'Finale'] as const;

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
 * 3D Gilded Florentine Frame with Pointer Tilt & Lightbox.
 */
const GiltSonataFrame: React.FC<{
  src: string;
  alt: string;
  caption: string;
  opusCode: string;
  onOpenLightbox: (src: string, alt: string, caption: string) => void;
}> = ({ src, alt, caption, opusCode, onOpenLightbox }) => {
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
      transition={{ duration: 0.62, ease: EASE_SONATA }}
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
        aria-label={`Inspect painting: ${caption}`}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX: smoothX,
                rotateY: smoothY,
                transformStyle: 'preserve-3d',
              }
        }
        className="group relative block w-full cursor-pointer rounded-[26px] border-2 border-[#D4A662] bg-gradient-to-br from-[#FFFDF9] via-[#FAF0E2] to-[#F1DFC7] p-2.5 shadow-[0_20px_46px_rgba(71,37,24,0.16)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B94726]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-[#EEDCC7]">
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
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#FAF0E2] p-6 text-center">
              <GoldenHarpCrest className="h-12 w-12" />
              <p className="font-editorial mt-2 text-sm italic text-[#6F402B]">
                {caption}
              </p>
            </div>
          )}
          <span className="pointer-events-none absolute right-3 bottom-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#472518]/80 text-[#FFF8EE] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <Expand className="h-3.5 w-3.5" />
          </span>
        </div>
      </motion.button>

      <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 px-2">
        <span className="font-editorial text-sm italic text-[#6F402B]">
          {caption}
        </span>
        <span className="font-ui shrink-0 text-[10px] tracking-[0.16em] text-[#B94726] uppercase tabular-nums">
          {opusCode}
        </span>
      </figcaption>
    </motion.figure>
  );
};

export const HarmoniaSonataChapters: React.FC<HarmoniaSonataChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [countdown, setCountdown] = useState(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [activeMovement, setActiveMovement] = useState(0);
  const [selectedChord, setSelectedChord] = useState<string>(
    HARP_CHORD_PALETTE[0].name,
  );
  const [pluckPulse, setPluckPulse] = useState(0);
  const [boxOpened, setBoxOpened] = useState(false);
  const [copied, setCopied] = useState(false);
  const [lightbox, setLightbox] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);

  const stories = content.loveStory;
  const activeStory = stories[activeMovement] ?? stories[0];
  const activeChord =
    HARP_CHORD_PALETTE.find((c) => c.name === selectedChord) ??
    HARP_CHORD_PALETTE[0];

  useEffect(() => {
    setCountdown(computeCountdown(content.weddingIsoDate));
    const timer = window.setInterval(
      () => setCountdown(computeCountdown(content.weddingIsoDate)),
      1000,
    );
    return () => window.clearInterval(timer);
  }, [content.weddingIsoDate]);

  useEffect(() => {
    if (activeMovement >= stories.length && stories.length > 0) {
      setActiveMovement(0);
    }
  }, [stories.length, activeMovement]);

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
    <div className="origami-3d-stage relative w-full max-w-full overflow-x-hidden bg-gradient-to-b from-[#F2E5D8] via-[#FAF3EA] to-[#F1E2D3] text-[#472518]">
      <div
        className="pointer-events-none h-10 w-full bg-gradient-to-b from-[#E7D2BC]/60 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto flex w-full max-w-[540px] flex-col gap-11 px-5 pt-2 pb-28">
        {/* ============================================================
            CHAPTER I: 3D BRASS MUSIC-CYLINDER DRUM COUNTDOWN
           ============================================================ */}
        <motion.section
          id="harmonia-countdown"
          data-edit-section="countdown"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.6, ease: EASE_SONATA }}
          className="relative overflow-hidden rounded-[28px] border border-[#DFC39B] bg-gradient-to-b from-[#FFFDF9] via-[#FCF6EE] to-[#F7EBD9] px-5 py-8 text-center shadow-[0_18px_46px_rgba(71,37,24,0.1)]"
        >
          <div className="mx-auto flex flex-col items-center">
            <GoldenHarpCrest className="h-14 w-14" />
            <p className="font-ui mt-3 text-[11px] font-medium tracking-[0.2em] text-[#B94726] uppercase">
              01 · Overture Countdown
            </p>
            <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#472518]">
              Until the First Chord
            </h2>
            <p className="font-editorial mt-2 max-w-sm text-[15px] leading-relaxed italic text-[#6F402B]">
              Together with our families, {content.familiesLineOne} &amp;{' '}
              {content.familiesLineTwo}, we welcome you to an evening of music
              and vows at {content.venueName}.
            </p>
          </div>

          <div className="my-5 flex justify-center">
            <MusicalStaveDivider className="h-5 w-48" />
          </div>

          {/* 3D Engraved Brass Music-Cylinder Tumblers */}
          {countdown.isPast ? (
            <p className="font-editorial py-3 text-lg font-medium text-[#B94726]">
              Our wedding sonata at {content.venueName} has begun.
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
                  className="relative overflow-hidden rounded-2xl border border-[#D4A662] px-2 py-3.5 shadow-[inset_0_2px_6px_rgba(255,255,255,0.85),0_10px_22px_rgba(71,37,24,0.12)]"
                  style={{
                    background:
                      'linear-gradient(180deg, #F8E8CB 0%, #FFFDF9 36%, #F5DFBA 100%)',
                  }}
                >
                  <span className="font-editorial block text-[1.6rem] font-semibold leading-none text-[#472518] tabular-nums">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="font-ui mt-1.5 block text-[9px] font-semibold tracking-[0.16em] text-[#B94726] uppercase">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-[#6F402B]">
            <span className="font-semibold text-[#472518]">
              {content.weddingDate}
            </span>
            <span aria-hidden="true">·</span>
            <span>{content.venueName}</span>
            <span aria-hidden="true">·</span>
            <span>{content.venueLocation}</span>
          </div>

          <div className="mt-7">
            <GiltSonataFrame
              src={HARMONIA_SONATA_ARTWORK_ASSETS.couplePalazzo}
              alt={`${content.partnerOne} and ${content.partnerTwo} dancing beside a golden concert harp in a Florentine palazzo`}
              caption={`${content.partnerOne} & ${content.partnerTwo} · Palazzo Music Salon`}
              opusCode="OPUS I"
              onOpenLightbox={(src, alt, caption) =>
                setLightbox({ src, alt, caption })
              }
            />
          </div>
        </motion.section>

        {/* ============================================================
            CHAPTER II: 3D SONATA MOVEMENTS LOVE STORY SCORE
           ============================================================ */}
        {activeStory && (
          <motion.section
            id="harmonia-story"
            data-edit-section="story"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.6, ease: EASE_SONATA }}
            className="relative overflow-hidden rounded-[28px] border border-[#C99648]/55 bg-gradient-to-b from-[#4E2316] via-[#3E1B11] to-[#2F140C] px-5 py-8 text-[#FDF7EF] shadow-[0_24px_52px_rgba(47,20,12,0.34)]"
          >
            <div className="text-center">
              <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#F1CD8E] uppercase">
                02 · Three Movements in Love
              </p>
              <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#FFFBF4]">
                Our Love Story
              </h2>
              <p className="font-editorial mt-1 text-sm italic text-[#F1DFC7]">
                Select each musical movement to turn the pages of our score.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Love story movements"
              className="mt-6 grid grid-cols-3 gap-2"
            >
              {stories.map((item, idx) => {
                const selected = idx === activeMovement;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveMovement(idx)}
                    className={`flex min-h-[66px] cursor-pointer flex-col items-center justify-center rounded-2xl border px-2 py-2 transition-all duration-300 ${
                      selected
                        ? '-translate-y-1 border-[#F3D695] bg-[#B94726]/45 shadow-md'
                        : 'border-[#D4A662]/30 bg-[#2A110A]/60 hover:border-[#D4A662]/65'
                    }`}
                  >
                    <span
                      className={`font-editorial text-sm font-semibold ${
                        selected ? 'text-[#FFE2A8]' : 'text-[#E7C999]'
                      }`}
                    >
                      {MOVEMENT_NAMES[idx % MOVEMENT_NAMES.length]}
                    </span>
                    <span className="font-ui mt-0.5 text-[10px] text-[#F5E6D3] tabular-nums">
                      {item.year}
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
                      : { opacity: 0, rotateX: 18, y: 14 }
                  }
                  animate={{ opacity: 1, rotateX: 0, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, rotateX: -14, y: -12 }
                  }
                  transition={{ duration: 0.4, ease: EASE_SONATA }}
                  className="rounded-[22px] border border-[#E5CFAF] bg-gradient-to-b from-[#FFFDF9] to-[#F9EFE0] p-5 text-left text-[#472518] shadow-xl"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#B94726] tabular-nums">
                    <span>
                      Movement {activeStory.chapter} · {activeStory.year}
                    </span>
                    <span>{activeStory.location}</span>
                  </div>
                  <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#472518]">
                    {activeStory.title}
                  </h3>
                  <div className="my-3 h-px w-16 bg-[#D4A662]" />
                  <p className="font-editorial text-[15.5px] leading-relaxed text-[#6F402B]">
                    {activeStory.story}
                  </p>
                </motion.article>
              </AnimatePresence>
            </div>
          </motion.section>
        )}

        {/* ============================================================
            CHAPTER III: CANDLELIT LOGGIA WELCOME EVENING
           ============================================================ */}
        <motion.section
          id="harmonia-welcome"
          data-edit-section="welcome"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.6, ease: EASE_SONATA }}
          className="rounded-[28px] border border-[#DFC39B] bg-gradient-to-b from-[#FFFDF9] via-[#FCF6EE] to-[#F7EBD9] px-5 py-8 text-center shadow-[0_18px_46px_rgba(71,37,24,0.1)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#B94726] uppercase">
            03 · Candlelit Prelude
          </p>
          <h2 className="font-script mt-1 text-[2.4rem] leading-tight text-[#472518]">
            {content.welcomeEventTitle}
          </h2>

          <div className="mt-5">
            <GiltSonataFrame
              src={HARMONIA_SONATA_ARTWORK_ASSETS.florenceCourtyard}
              alt={`${content.welcomeEventTitle} in a candlelit Florentine palazzo courtyard`}
              caption={content.welcomeEventVenue}
              opusCode="OPUS II"
              onOpenLightbox={(src, alt, caption) =>
                setLightbox({ src, alt, caption })
              }
            />
          </div>

          <p className="font-editorial mt-5 text-base font-semibold text-[#472518]">
            {content.welcomeEventDate}
          </p>
          <p className="font-editorial mx-auto mt-1.5 max-w-sm text-[15px] leading-relaxed italic text-[#6F402B]">
            {content.welcomeEventNote}
          </p>
        </motion.section>

        {/* ============================================================
            CHAPTER IV: GOLDEN MUSICAL-STAVE ITINERARY
           ============================================================ */}
        <motion.section
          id="harmonia-timeline"
          data-edit-section="timeline"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.6, ease: EASE_SONATA }}
          className="rounded-[28px] border border-[#DFC39B] bg-gradient-to-b from-[#FFFDF9] via-[#FCF6EE] to-[#F7EBD9] px-5 py-8 shadow-[0_18px_46px_rgba(71,37,24,0.1)]"
        >
          <div className="text-center">
            <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#B94726] uppercase">
              04 · Programme of the Day
            </p>
            <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#472518]">
              The Wedding Day
            </h2>
            <p className="font-editorial mt-1 text-sm italic text-[#6F402B]">
              {content.weddingDate} · {content.venueName}
            </p>
          </div>

          <div className="my-5 flex justify-center">
            <MusicalStaveDivider className="h-5 w-48" />
          </div>

          <ol className="space-y-3.5">
            {content.timeline.map((item, idx) => (
              <motion.li
                key={item.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, x: idx % 2 === 0 ? -14 : 14 }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                  ease: EASE_SONATA,
                }}
                className="rounded-2xl border border-[#E5CFAF] bg-white px-4 py-3.5 text-left shadow-[0_6px_18px_rgba(71,37,24,0.06)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-ui text-[11px] font-semibold tracking-[0.14em] text-[#B94726] uppercase tabular-nums">
                    {item.time}
                  </span>
                  <span className="font-editorial text-xs italic text-[#B8843B]">
                    ♪ 0{idx + 1}
                  </span>
                </div>
                <h3 className="font-editorial mt-0.5 text-lg font-semibold text-[#472518]">
                  {item.title}
                </h3>
                <p className="font-editorial mt-0.5 text-[14.5px] text-[#6F402B]">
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
              className="font-ui inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D4A662] bg-[#B94726] px-5 py-2 text-xs font-medium text-[#FFFBF5] transition-colors hover:bg-[#96351A]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#F6DFB0]" />
              <span>Directions to {content.venueName}</span>
            </a>
          </div>
        </motion.section>

        {/* ============================================================
            CHAPTER V: INTERACTIVE GOLDEN HARP-CHORD DRESS CODE
           ============================================================ */}
        <motion.section
          id="harmonia-attire"
          data-edit-section="attire"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.6, ease: EASE_SONATA }}
          className="rounded-[28px] border border-[#DFC39B] bg-gradient-to-b from-[#FFFDF9] via-[#FCF6EE] to-[#F7EBD9] px-5 py-8 text-center shadow-[0_18px_46px_rgba(71,37,24,0.1)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#B94726] uppercase">
            05 · Golden Harp Palette
          </p>
          <h2 className="font-script mt-1 text-[2.4rem] leading-tight text-[#472518]">
            {content.dressCodeTitle}
          </h2>
          <p className="font-editorial mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-[#6F402B]">
            {content.dressCodeSubtitle}
          </p>

          {/* Interactive Harp-String Swatches */}
          <div className="mx-auto mt-6 grid max-w-[350px] grid-cols-5 gap-2.5">
            {HARP_CHORD_PALETTE.map((item) => {
              const selected = selectedChord === item.name;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => {
                    setSelectedChord(item.name);
                    setPluckPulse((p) => p + 1);
                  }}
                  aria-pressed={selected}
                  aria-label={`Pluck ${item.name} harp chord swatch`}
                  className="group flex cursor-pointer flex-col items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B94726]"
                >
                  <span
                    className={`relative flex h-20 w-full flex-col items-center justify-center rounded-2xl border transition-all duration-300 ${
                      selected
                        ? '-translate-y-1.5 border-[#472518] ring-2 ring-[#C99648] ring-offset-2'
                        : 'border-black/10 opacity-92 group-hover:-translate-y-0.5'
                    }`}
                    style={{ backgroundColor: item.hex }}
                  >
                    <span
                      aria-hidden="true"
                      className="h-12 w-px bg-white/55"
                    />
                  </span>
                  <span className="font-ui text-[9.5px] font-semibold text-[#8D5F49]">
                    {item.chord}
                  </span>
                </button>
              );
            })}
          </div>

          <motion.div
            key={`chord-${pluckPulse}`}
            initial={prefersReducedMotion ? undefined : { scale: 0.98 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.28 }}
            className="mx-auto mt-4 max-w-[360px] rounded-2xl border border-[#DFC39B] px-4 py-3.5"
            style={{ backgroundColor: activeChord.wash }}
          >
            <p className="font-editorial text-base font-semibold text-[#472518]">
              {activeChord.name}
            </p>
            <p className="font-editorial mt-0.5 text-xs italic text-[#6F402B]">
              {activeChord.note}
            </p>
          </motion.div>
        </motion.section>

        {/* ============================================================
            CHAPTER VI: FLORENTINE PALAZZO STAYS (ZERO BLOCK CODE)
           ============================================================ */}
        <motion.section
          id="harmonia-stay"
          data-edit-section="stay"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.6, ease: EASE_SONATA }}
          className="rounded-[28px] border border-[#DFC39B] bg-gradient-to-b from-[#FFFDF9] via-[#FCF6EE] to-[#F7EBD9] px-5 py-8 text-center shadow-[0_18px_46px_rgba(71,37,24,0.1)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#B94726] uppercase">
            06 · Florentine Hospitality
          </p>
          <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#472518]">
            Palazzo Stays
          </h2>
          <p className="font-editorial mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-[#6F402B]">
            {content.stayIntro}
          </p>

          <div className="mt-6 space-y-3.5 text-left">
            {content.hotels.map((hotel, idx) => (
              <div
                key={hotel.id}
                className="rounded-2xl border border-[#E5CFAF] bg-white p-4 shadow-[0_6px_18px_rgba(71,37,24,0.05)]"
              >
                <p className="font-ui text-[11px] text-[#B94726]">
                  Stay 0{idx + 1} · {hotel.distance}
                </p>
                <h3 className="font-editorial mt-0.5 text-xl font-semibold text-[#472518]">
                  {hotel.name}
                </h3>
                <p className="font-editorial mt-1.5 text-[14.5px] leading-relaxed text-[#6F402B]">
                  {hotel.note}
                </p>
                <div className="mt-3">
                  <a
                    href={hotel.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-ui inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#B94726] underline-offset-4 hover:underline"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#C99648]" />
                    <span>View Hotel Location</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* ============================================================
            CHAPTER VII: 3D HINGED PORCELAIN MUSIC-BOX GIFT REVEAL
           ============================================================ */}
        <motion.section
          id="harmonia-gift"
          data-edit-section="gift"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.6, ease: EASE_SONATA }}
          className="rounded-[28px] border border-[#DFC39B] bg-gradient-to-b from-[#FFFDF9] via-[#FCF6EE] to-[#F7EBD9] px-5 py-8 text-center shadow-[0_18px_46px_rgba(71,37,24,0.1)]"
        >
          <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#B94726] uppercase">
            07 · Porcelain Music-Box Keepsake
          </p>
          <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#472518]">
            Wedding Gift
          </h2>
          <p className="font-editorial mx-auto mt-2 max-w-sm text-[15.5px] leading-relaxed italic text-[#5B301E]">
            {content.giftHeadline}
          </p>
          <p className="font-editorial mx-auto mt-1 max-w-sm text-[14.5px] leading-relaxed text-[#6F402B]">
            {content.giftNote}
          </p>

          {/* True 3D Hinged Porcelain Music-Box Lid Reveal */}
          <div className="origami-3d-stage relative mx-auto mt-6 w-full max-w-[380px]">
            <div className="relative min-h-[234px] overflow-hidden rounded-[26px] border-2 border-[#D4A662] bg-gradient-to-b from-[#4A2215] to-[#32150C] p-5 shadow-[0_18px_42px_rgba(71,37,24,0.2)]">
              {/* Revealed Velvet & Gold Registry Interior */}
              <div className="flex min-h-[192px] flex-col items-center justify-center rounded-[18px] border border-[#E5C58A]/60 bg-[#FFFDF9] px-5 py-5 text-center text-[#472518]">
                <GoldenHarpCrest className="h-9 w-9" />
                <p className="font-ui mt-2 text-[10px] font-semibold tracking-[0.18em] text-[#B94726] uppercase">
                  {content.giftRegistryLabel}
                </p>
                <p className="font-editorial mt-1.5 text-sm leading-relaxed text-[#6F402B]">
                  {content.giftRegistryDetails}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyGift}
                    className="font-ui inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#D4A662] bg-[#B94726] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#96351A]"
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
                    onClick={() => setBoxOpened(false)}
                    className="font-ui inline-flex min-h-[38px] cursor-pointer items-center rounded-full border border-[#E5CFAF] bg-white px-3.5 py-1.5 text-xs font-medium text-[#6F402B] hover:bg-[#F7EBD9]"
                  >
                    Close Music Box
                  </button>
                </div>
              </div>

              {/* 3D Hinged Domed Porcelain Lid */}
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={
                  boxOpened
                    ? { rotateX: 112, opacity: 0.08 }
                    : { rotateX: 0, opacity: 1 }
                }
                transition={{ duration: 0.72, ease: EASE_SONATA }}
                style={{ transformOrigin: 'top center' }}
                className="pointer-events-none absolute inset-0 rounded-[24px] border-2 border-[#E7CA94] bg-gradient-to-br from-[#FBF4E7] via-[#F2DEC1] to-[#E5C192]"
              >
                <div className="m-3 h-[calc(100%-24px)] rounded-[16px] border border-[#C99648]/65" />
              </motion.div>

              {!boxOpened && (
                <button
                  type="button"
                  onClick={() => setBoxOpened(true)}
                  aria-label="Tap to wind the porcelain music box and view wedding gift details"
                  className="absolute inset-0 z-10 flex cursor-pointer flex-col items-center justify-center bg-transparent text-[#472518] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#B94726]"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#C99648] bg-[#B94726] text-[#FFFBF5] shadow-lg">
                    <Music className="h-5 w-5" />
                  </span>
                  <span className="font-editorial mt-2.5 text-sm font-semibold tracking-[0.14em] text-[#472518] uppercase">
                    Wind &amp; Open Music Box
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
            id="harmonia-rsvp"
            data-edit-section="rsvp"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.6, ease: EASE_SONATA }}
            className="rounded-[28px] border border-[#DFC39B] bg-gradient-to-b from-[#FFFDF9] via-[#FCF6EE] to-[#F7EBD9] px-5 py-8 shadow-[0_18px_46px_rgba(71,37,24,0.1)]"
          >
            <div className="text-center">
              <p className="font-ui text-[11px] font-medium tracking-[0.2em] text-[#B94726] uppercase">
                08 · Guest Response
              </p>
              <h2 className="font-script mt-1 text-[2.45rem] leading-tight text-[#472518]">
                Confirm Your Attendance
              </h2>
              {content.rsvpDeadline.trim() && (
                <p className="font-editorial mt-1 text-sm italic text-[#B94726]">
                  {content.rsvpDeadline}
                </p>
              )}
            </div>

            <div className="my-5 flex justify-center">
              <MusicalStaveDivider className="h-5 w-48" />
            </div>

            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="harmonia-rsvp"
            />
          </motion.section>
        )}

        <footer className="pb-4 text-center">
          <p className="font-editorial text-lg italic text-[#5B301E]">
            {content.additionalMessage}
          </p>
          <p className="font-ui mt-2 text-[10px] tracking-[0.22em] text-[#8D5F49] uppercase">
            {content.celebrationDetails}
          </p>
          {onReplayOpening && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="font-ui mt-5 inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#D4A662] bg-white/85 px-5 py-2 text-xs font-medium text-[#472518] transition-colors hover:bg-white"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#B94726]" />
              <span>Replay Harmonia Sonata Opening</span>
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
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#28120B]/92 p-5 backdrop-blur-md"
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
              className="max-h-[78dvh] max-w-full rounded-2xl border border-[#D4A662]/70 object-contain shadow-2xl"
            />
            <p className="font-editorial mt-4 text-center text-base italic text-[#FAF0E2]">
              {lightbox.caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
