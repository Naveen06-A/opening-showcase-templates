import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  Copy,
  Expand,
  MapPin,
  Moon,
  RotateCcw,
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
  X,
} from 'lucide-react';
import type {
  InvitationContent,
  RsvpSubmission,
  SupportedLanguage,
} from '../../../types/invitation';
import {
  SAHARA_SOLSTICE_ARTWORK_ASSETS,
  buildMapsUrl,
} from '../../registry';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';
import {
  DesertSunCrest,
  MacrameCordDivider,
  MacrameGiftPouchSvg,
} from './SaharaSolsticeArtwork';

interface SaharaSolsticeChaptersProps {
  templateId: string;
  content: InvitationContent;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onOpenRsvp: () => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

const EASE_DUNE = [0.22, 1, 0.36, 1] as const;

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getCountdownParts(isoDate: string): CountdownParts {
  const target = new Date(isoDate).getTime();
  const now = Date.now();
  if (!Number.isFinite(target) || target <= now) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const diff = target - now;
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const SaharaAtelierSection: React.FC<{
  id: string;
  editSection: string;
  children: React.ReactNode;
  className?: string;
}> = ({ id, editSection, children, className = '' }) => {
  const prefersReduced = useReducedMotion();
  return (
    <motion.section
      id={id}
      data-edit-section={editSection}
      initial={
        prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, y: 26, rotateY: -5, scale: 0.985 }
      }
      whileInView={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.72, ease: EASE_DUNE }}
      style={{ transformPerspective: 1100 }}
      className={`relative mx-auto w-full max-w-[430px] overflow-hidden rounded-[26px] border border-[#D9AE88]/65 bg-gradient-to-b from-[#FCF6EE] via-[#F8EFE2] to-[#F3E5D3] px-5 py-7 text-[#4B2F20] shadow-[0_20px_48px_rgba(125,62,32,0.18)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 rounded-[19px] border border-[#C66B43]/22"
      />
      <div className="relative z-10">{children}</div>
    </motion.section>
  );
};

const ATTIRE_PALETTE_SWATCHES = [
  { name: 'Terracotta', hex: '#C66B43' },
  { name: 'Pampas Cream', hex: '#E8CFAF' },
  { name: 'Sunset Blush', hex: '#E5A08B' },
  { name: 'Desert Sage', hex: '#8F9B7E' },
  { name: 'Canyon Clay', hex: '#8E4326' },
];

export const SaharaSolsticeChapters: React.FC<SaharaSolsticeChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    getCountdownParts(content.weddingIsoDate),
  );
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [activeSunIndex, setActiveSunIndex] = useState(0);
  const [pouchUntied, setPouchUntied] = useState(false);
  const [copiedGift, setCopiedGift] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    caption: string;
  } | null>(null);

  useEffect(() => {
    setCountdown(getCountdownParts(content.weddingIsoDate));
    const timer = window.setInterval(() => {
      setCountdown(getCountdownParts(content.weddingIsoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [content.weddingIsoDate]);

  useEffect(() => {
    if (activeCardIndex >= content.loveStory.length) {
      setActiveCardIndex(0);
    }
  }, [activeCardIndex, content.loveStory.length]);

  useEffect(() => {
    if (activeSunIndex >= content.timeline.length) {
      setActiveSunIndex(0);
    }
  }, [activeSunIndex, content.timeline.length]);

  const venueMapsUrl = useMemo(
    () =>
      buildMapsUrl(content.venueName, content.venueLocation, content.mapsUrl),
    [content.venueName, content.venueLocation, content.mapsUrl],
  );

  const activeStory =
    content.loveStory[activeCardIndex] ?? content.loveStory[0];
  const activeSunEvent =
    content.timeline[activeSunIndex] ?? content.timeline[0];

  const handleCopyRegistry = async () => {
    try {
      await navigator.clipboard.writeText(content.giftRegistryDetails);
      setCopiedGift(true);
      window.setTimeout(() => setCopiedGift(false), 2400);
    } catch {
      setCopiedGift(false);
    }
  };

  const renderSolarIcon = (index: number, total: number) => {
    if (index === 0) return <Sunrise className="h-4 w-4" />;
    if (index === total - 1) return <Moon className="h-4 w-4" />;
    if (index >= total - 2) return <Sunset className="h-4 w-4" />;
    return <Sun className="h-4 w-4" />;
  };

  return (
    <div className="relative flex w-full flex-col gap-6 px-3 pt-4 pb-24">
      {/* CHAPTER 1: FAMILIES & 3D SOLAR SUNDIAL ARCH COUNTDOWN */}
      <SaharaAtelierSection id="sahara-countdown" editSection="countdown">
        <div className="flex flex-col items-center text-center">
          <DesertSunCrest className="h-14 w-14" />
          <p className="font-ui mt-2 text-[10px] font-semibold tracking-[0.26em] text-[#A14B29] uppercase">
            Together With Their Families
          </p>
          <p className="font-editorial mt-2 text-[17px] leading-snug font-semibold text-[#4B2F20]">
            {content.familiesLineOne}
          </p>
          <span className="font-script my-0.5 text-[21px] leading-none text-[#C66B43]">
            &amp;
          </span>
          <p className="font-editorial text-[17px] leading-snug font-semibold text-[#4B2F20]">
            {content.familiesLineTwo}
          </p>

          <MacrameCordDivider className="my-4 h-7 w-52" />

          <p className="font-ui text-[10px] font-semibold tracking-[0.24em] text-[#8E5639] uppercase">
            Counting Down To Golden Hour
          </p>

          {/* 4 Sculpted Desert Arch Countdown Stones */}
          <div className="mt-4 grid w-full grid-cols-4 gap-2">
            {[
              { label: 'Days', value: countdown.days },
              { label: 'Hours', value: countdown.hours },
              { label: 'Mins', value: countdown.minutes },
              { label: 'Secs', value: countdown.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="relative overflow-hidden rounded-t-[26px] rounded-b-[12px] border border-[#D49A74]/70 bg-gradient-to-b from-[#E5A08B]/30 via-[#F8EBDC] to-[#EFE0CC] px-1 py-3.5 shadow-[0_8px_18px_rgba(145,74,40,0.12)]"
              >
                <p className="font-editorial text-[24px] leading-none font-semibold text-[#5E2D18] tabular-nums">
                  {String(item.value).padStart(2, '0')}
                </p>
                <p className="font-ui mt-2 text-[9px] font-semibold tracking-[0.18em] text-[#9A5838] uppercase">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <p className="font-editorial mt-5 whitespace-pre-line text-[13.5px] leading-relaxed italic text-[#734A34]">
            {content.additionalMessage}
          </p>
        </div>
      </SaharaAtelierSection>

      {/* CHAPTER 2: INTERACTIVE 3D WOVEN DESERT POSTCARD STORY */}
      <SaharaAtelierSection id="sahara-story" editSection="story">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#B85B35] uppercase">
            Our Desert Story · Woven Chapters
          </p>
          <h2 className="font-editorial mt-1.5 text-[24px] font-semibold text-[#4B2F20]">
            Across Golden Horizons
          </h2>

          <button
            type="button"
            onClick={() =>
              setLightboxImage({
                src: SAHARA_SOLSTICE_ARTWORK_ASSETS.macrameArch,
                caption: `${content.partnerOne} & ${content.partnerTwo} — Sunset Macramé Arch`,
              })
            }
            className="group relative mt-4 aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#D49A74]/65 shadow-[0_14px_28px_rgba(128,62,31,0.2)]"
          >
            <img
              src={SAHARA_SOLSTICE_ARTWORK_ASSETS.macrameArch}
              alt="Boho macrame wedding arch framed by golden pampas grass at desert sunset"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              loading="lazy"
            />
            <div className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#FFFBF5]/75 bg-[#4B2F20]/75 text-[#FFFBF5] backdrop-blur-sm">
              <Expand className="h-3.5 w-3.5" />
            </div>
          </button>

          {/* Boho Woven Postcard Selector */}
          <div className="mt-5 grid w-full grid-cols-3 gap-2">
            {content.loveStory.map((chapter, idx) => {
              const isActive = idx === activeCardIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setActiveCardIndex(idx)}
                  className={`cursor-pointer rounded-2xl border px-2 py-2.5 text-center transition-all duration-300 ${
                    isActive
                      ? 'border-[#B85B35] bg-[#B85B35] text-[#FFFBF5] shadow-[0_8px_18px_rgba(184,91,53,0.28)]'
                      : 'border-[#DFC5AA] bg-[#FCF7F0] text-[#5E3926] hover:border-[#C66B43]'
                  }`}
                >
                  <span
                    className={`font-ui block text-[8.5px] font-semibold tracking-[0.2em] uppercase ${
                      isActive ? 'text-[#FBDDC8]' : 'text-[#9B6B4F]'
                    }`}
                  >
                    Dune 0{idx + 1}
                  </span>
                  <span className="font-editorial mt-0.5 block text-[14px] font-semibold">
                    {chapter.year}
                  </span>
                </button>
              );
            })}
          </div>

          {activeStory && (
            <div className="mt-3.5 w-full overflow-hidden rounded-2xl border border-[#D8B493] bg-[#FFFDF9] p-5 text-left shadow-sm">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStory.id}
                  initial={{ opacity: 0, x: 22, rotateY: -8 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  exit={{ opacity: 0, x: -22, rotateY: 8 }}
                  transition={{ duration: 0.42, ease: EASE_DUNE }}
                  style={{ transformPerspective: 900 }}
                >
                  <div className="flex items-center justify-between border-b border-[#EAD7C4] pb-2.5">
                    <span className="font-ui text-[10px] font-semibold tracking-[0.2em] text-[#B85B35] uppercase">
                      Chapter {activeStory.chapter} · {activeStory.year}
                    </span>
                    <span className="font-ui text-[10px] text-[#8E6147]">
                      {activeStory.location}
                    </span>
                  </div>
                  <h3 className="font-editorial mt-3 text-[19px] font-semibold text-[#4B2F20]">
                    {activeStory.title}
                  </h3>
                  <p className="font-ui mt-2 text-[12.5px] leading-relaxed text-[#6E4935]">
                    {activeStory.story}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </div>
      </SaharaAtelierSection>

      {/* CHAPTER 3: SUNSET DUNES WELCOME CELEBRATION */}
      <SaharaAtelierSection id="sahara-welcome" editSection="welcome">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#B85B35] uppercase">
            Desert Eve Gathering
          </p>
          <h2 className="font-editorial mt-1.5 text-[23px] font-semibold text-[#4B2F20]">
            {content.welcomeEventTitle}
          </h2>

          <button
            type="button"
            onClick={() =>
              setLightboxImage({
                src: SAHARA_SOLSTICE_ARTWORK_ASSETS.goldenDunes,
                caption: `${content.welcomeEventTitle} — ${content.welcomeEventVenue}`,
              })
            }
            className="group relative mt-4 aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#D49A74]/65 shadow-[0_14px_28px_rgba(128,62,31,0.18)]"
          >
            <img
              src={SAHARA_SOLSTICE_ARTWORK_ASSETS.goldenDunes}
              alt="Golden hour desert dunes wedding ceremony pavilion"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              loading="lazy"
            />
            <div className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#FFFBF5]/75 bg-[#4B2F20]/75 text-[#FFFBF5] backdrop-blur-sm">
              <Expand className="h-3.5 w-3.5" />
            </div>
          </button>

          <div className="mt-4 w-full rounded-2xl border border-[#DFC5AA] bg-[#FFFDF9] p-4">
            <p className="font-editorial text-[16px] font-semibold text-[#4B2F20]">
              {content.welcomeEventVenue}
            </p>
            <p className="font-ui mt-1 text-[11.5px] font-semibold text-[#B85B35]">
              {content.welcomeEventDate}
            </p>
            <p className="font-ui mt-2 text-[12px] leading-relaxed text-[#714C37]">
              {content.welcomeEventNote}
            </p>

            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui mt-3.5 inline-flex items-center gap-1.5 rounded-xl bg-[#B85B35] px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#FFFBF5] uppercase transition-colors hover:bg-[#964423]"
            >
              <MapPin className="h-3.5 w-3.5" />
              Open Location Map
            </a>
          </div>
        </div>
      </SaharaAtelierSection>

      {/* CHAPTER 4: THE SUN JOURNEY — INTERACTIVE CURVED SOLAR ARC TIMELINE */}
      <SaharaAtelierSection id="sahara-timeline" editSection="timeline">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#B85B35] uppercase">
            Our Celebration Timeline
          </p>
          <h2 className="font-editorial mt-1.5 text-[24px] font-semibold text-[#4B2F20]">
            The Sun Journey
          </h2>
          <p className="font-ui mt-1 text-[11px] text-[#8A5D44]">
            Tap any sun stop along the desert arc to preview each moment
          </p>

          {/* Curved Solar Horizon Arc */}
          <div className="relative mt-5 w-full px-1 pt-2 pb-1">
            <svg
              viewBox="0 0 340 44"
              fill="none"
              className="pointer-events-none mx-auto h-10 w-full"
              aria-hidden="true"
            >
              <path
                d="M14 38 Q170 -6 326 38"
                stroke="#C66B43"
                strokeWidth="1.6"
                strokeDasharray="4 4"
                opacity="0.7"
              />
            </svg>
            <div className="-mt-6 grid grid-cols-5 gap-1.5">
              {content.timeline.map((event, idx) => {
                const isSelected = idx === activeSunIndex;
                const arcOffset =
                  idx === 2
                    ? '-translate-y-4'
                    : idx === 1 || idx === 3
                      ? '-translate-y-2'
                      : 'translate-y-0';
                return (
                  <button
                    key={event.id}
                    type="button"
                    onClick={() => setActiveSunIndex(idx)}
                    className={`flex cursor-pointer flex-col items-center transition-all duration-300 ${arcOffset}`}
                  >
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all ${
                        isSelected
                          ? 'scale-110 border-[#A14B29] bg-[#C66B43] text-[#FFFBF5] shadow-[0_6px_16px_rgba(198,107,67,0.4)]'
                          : 'border-[#D49A74] bg-[#FFFDF9] text-[#B85B35] hover:border-[#B85B35]'
                      }`}
                    >
                      {renderSolarIcon(idx, content.timeline.length)}
                    </span>
                    <span
                      className={`font-ui mt-1.5 text-[9px] font-semibold ${
                        isSelected ? 'text-[#A14B29]' : 'text-[#875D46]'
                      }`}
                    >
                      {event.time}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Solar Milestone Sandstone Card */}
          {activeSunEvent && (
            <div className="mt-4 w-full rounded-2xl border border-[#D49A74]/70 bg-gradient-to-br from-[#FFFDF9] to-[#F7E9D7] p-4 text-left shadow-sm">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSunEvent.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.32, ease: EASE_DUNE }}
                >
                  <span className="font-ui text-[10px] font-semibold tracking-[0.2em] text-[#B85B35] uppercase">
                    Stop 0{activeSunIndex + 1} · {activeSunEvent.time}
                  </span>
                  <h3 className="font-editorial mt-1 text-[18px] font-semibold text-[#4B2F20]">
                    {activeSunEvent.title}
                  </h3>
                  <p className="font-ui mt-1 text-[12px] leading-relaxed text-[#6E4935]">
                    {activeSunEvent.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          )}

          {/* Complete Quiet Schedule Summary List */}
          <div className="mt-3 flex w-full flex-col divide-y divide-[#E4CEB7] rounded-2xl border border-[#E4CEB7]/80 bg-[#FFFDF9]/85 px-3.5 text-left">
            {content.timeline.map((event, idx) => (
              <button
                key={event.id}
                type="button"
                onClick={() => setActiveSunIndex(idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-2 py-2.5 text-left transition-opacity hover:opacity-80"
              >
                <span
                  className={`font-editorial text-[14px] ${
                    idx === activeSunIndex
                      ? 'font-semibold text-[#A14B29]'
                      : 'text-[#4B2F20]'
                  }`}
                >
                  {event.title}
                </span>
                <span className="font-ui shrink-0 text-[10.5px] font-medium text-[#8C6047]">
                  {event.time}
                </span>
              </button>
            ))}
          </div>
        </div>
      </SaharaAtelierSection>

      {/* CHAPTER 5: DESERT ATTIRE PALETTE */}
      <SaharaAtelierSection id="sahara-attire" editSection="attire">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#B85B35] uppercase">
            Desert Dress Code
          </p>
          <h2 className="font-editorial mt-1.5 text-[23px] font-semibold text-[#4B2F20]">
            {content.dressCodeTitle}
          </h2>
          <p className="font-ui mt-2.5 text-[12.5px] leading-relaxed text-[#6F4B37]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-5 grid w-full grid-cols-5 gap-2">
            {ATTIRE_PALETTE_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex flex-col items-center">
                <div
                  className="h-12 w-full rounded-t-full rounded-b-lg border border-[#C66B43]/40 shadow-sm"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-ui mt-1.5 text-center text-[9.5px] leading-tight font-medium text-[#6B4734]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </SaharaAtelierSection>

      {/* CHAPTER 6: DESERT OASIS STAY (NO BOOKING CODE) */}
      <SaharaAtelierSection id="sahara-stay" editSection="stay">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#B85B35] uppercase">
            Travel &amp; Oasis Retreats
          </p>
          <h2 className="font-editorial mt-1.5 text-[23px] font-semibold text-[#4B2F20]">
            Desert Accommodations
          </h2>
          <p className="font-ui mt-2 text-[12.5px] leading-relaxed text-[#6F4B37]">
            {content.stayIntro}
          </p>

          <div className="mt-4 flex w-full flex-col gap-3 text-left">
            {content.hotels.map((hotel) => (
              <div
                key={hotel.id}
                className="rounded-2xl border border-[#DFC5AA] bg-[#FFFDF9] p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-editorial text-[16px] font-semibold text-[#4B2F20]">
                      {hotel.name}
                    </h3>
                    <p className="font-ui mt-0.5 text-[11px] font-medium text-[#B85B35]">
                      {hotel.distance}
                    </p>
                  </div>
                  <a
                    href={hotel.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${hotel.name} on map`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#B85B35] text-[#FFFBF5] transition-colors hover:bg-[#964423]"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                  </a>
                </div>
                <p className="font-ui mt-2 text-[11.5px] leading-relaxed text-[#714D39]">
                  {hotel.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </SaharaAtelierSection>

      {/* CHAPTER 7: INTERACTIVE 3D MACRAMÉ TASSEL POUCH GIFT REVEAL */}
      <SaharaAtelierSection id="sahara-gift" editSection="gift">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#B85B35] uppercase">
            Woven Keepsake Registry
          </p>
          <h2 className="font-editorial mt-2 text-[21px] leading-snug font-semibold text-[#4B2F20]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mt-2 text-[12px] leading-relaxed text-[#714C37]">
            {content.giftNote}
          </p>

          <button
            type="button"
            onClick={() => setPouchUntied((prev) => !prev)}
            className="group mt-4 flex cursor-pointer flex-col items-center focus:outline-none"
            aria-expanded={pouchUntied}
          >
            <MacrameGiftPouchSvg
              untied={pouchUntied}
              monogram={content.monogram}
              className="h-40 w-44 transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="font-ui text-[10.5px] font-semibold tracking-[0.2em] text-[#A14B29] uppercase">
              {pouchUntied
                ? 'Tap Macramé Pouch to Close'
                : 'Tap Macramé Pouch to Untie Gift Details'}
            </span>
          </button>

          <AnimatePresence>
            {pouchUntied && (
              <motion.div
                initial={{ opacity: 0, y: 14, rotateX: -10 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.42, ease: EASE_DUNE }}
                className="mt-4 w-full rounded-2xl border border-[#C66B43]/60 bg-[#4B2F20] p-4 text-[#FCF6EE] shadow-md"
              >
                <div className="flex items-center justify-center gap-1.5 text-[#F0C09B]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span className="font-ui text-[10px] font-semibold tracking-[0.2em] uppercase">
                    {content.giftRegistryLabel}
                  </span>
                </div>
                <p className="font-editorial mt-2 text-[14.5px] text-[#FFFBF5]">
                  {content.giftRegistryDetails}
                </p>
                <button
                  type="button"
                  onClick={handleCopyRegistry}
                  className="font-ui mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#F3E5D3] px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#4B2F20] uppercase transition-colors hover:bg-[#FFFFFF]"
                >
                  {copiedGift ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2E6B4E]" />
                      Copied Details
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Registry Info
                    </>
                  )}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </SaharaAtelierSection>

      {/* CHAPTER 8: EMBEDDED CUSTOMIZABLE MULTI-GUEST RSVP */}
      {content.rsvpEnabled && (
        <SaharaAtelierSection id="sahara-rsvp" editSection="rsvp">
          <div className="mb-4 flex flex-col items-center text-center">
            <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#B85B35] uppercase">
              Join Us In The Dunes
            </p>
            <h2 className="font-editorial mt-1.5 text-[24px] font-semibold text-[#4B2F20]">
              Kindly Respond
            </h2>
            <p className="font-ui mt-1 text-[11.5px] text-[#855B43]">
              {content.rsvpDeadline}
            </p>
          </div>
          <CustomRsvpForm
            templateId={templateId}
            content={content}
            onSubmitRsvp={onSubmitRsvp}
            idPrefix="sahara-inline"
          />
        </SaharaAtelierSection>
      )}

      {/* CLOSING FOOTER & REPLAY */}
      <footer className="mx-auto mt-2 flex w-full max-w-[430px] flex-col items-center px-4 text-center text-[#4B2F20]">
        <DesertSunCrest className="h-12 w-12" />
        <p className="font-editorial mt-2 text-[18px] tracking-[0.14em] uppercase">
          {content.partnerOne} &amp; {content.partnerTwo}
        </p>
        <p className="font-ui mt-1 text-[10.5px] tracking-[0.2em] text-[#875B43] uppercase">
          {content.celebrationDetails}
        </p>
        {onReplayOpening && (
          <button
            type="button"
            onClick={onReplayOpening}
            className="font-ui mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#C66B43]/65 bg-[#FFFDF9]/90 px-4 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#8C4122] uppercase shadow-sm transition-colors hover:bg-[#F7E8D8]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Replay Sunset Opening
          </button>
        )}
      </footer>

      {/* FULLSCREEN LIGHTBOX */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E1A10]/90 p-4 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88dvh] w-full max-w-[440px] overflow-hidden rounded-2xl border border-[#D49A74]/60 bg-[#3E2417] p-2.5 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close image preview"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#24130B]/85 text-[#FCF6EE]"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightboxImage.src}
                alt={lightboxImage.caption}
                className="max-h-[76dvh] w-full rounded-xl object-contain"
              />
              <p className="font-editorial mt-2.5 px-2 pb-1 text-center text-[13px] text-[#F3E2CE]">
                {lightboxImage.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
