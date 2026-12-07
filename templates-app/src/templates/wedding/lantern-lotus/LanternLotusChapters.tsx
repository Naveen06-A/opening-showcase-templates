import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  Copy,
  Expand,
  Flame,
  MapPin,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import type {
  InvitationContent,
  RsvpSubmission,
  SupportedLanguage,
} from '../../../types/invitation';
import {
  LANTERN_LOTUS_ARTWORK_ASSETS,
  buildMapsUrl,
} from '../../registry';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';
import {
  LotusMoonCrest,
  SkyLanternSvg,
  WaterLanternDivider,
} from './LanternLotusArtwork';

interface LanternLotusChaptersProps {
  templateId: string;
  content: InvitationContent;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onOpenRsvp: () => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

const EASE_LANTERN = [0.22, 1, 0.36, 1] as const;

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

const LanternNightSection: React.FC<{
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
          : { opacity: 0, y: 28, rotateX: 6, scale: 0.985 }
      }
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.72, ease: EASE_LANTERN }}
      style={{ transformPerspective: 1100 }}
      className={`relative mx-auto w-full max-w-[430px] overflow-hidden rounded-[26px] border border-[#F7B955]/35 bg-gradient-to-b from-[#132444] via-[#0F1E3A] to-[#0B162C] px-5 py-7 text-[#FAF0DA] shadow-[0_24px_54px_rgba(4,9,20,0.62)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 rounded-[19px] border border-[#F7B955]/20"
      />
      <div className="relative z-10">{children}</div>
    </motion.section>
  );
};

const ATTIRE_PALETTE_SWATCHES = [
  { name: 'Midnight Indigo', hex: '#13264A' },
  { name: 'Lantern Gold', hex: '#F3B44E' },
  { name: 'Lotus Rose', hex: '#EEA0B0' },
  { name: 'Moon Ivory', hex: '#F8EED8' },
  { name: 'Deep Sapphire', hex: '#0B172C' },
];

export const LanternLotusChapters: React.FC<LanternLotusChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    getCountdownParts(content.weddingIsoDate),
  );
  const [activeWishIndex, setActiveWishIndex] = useState(0);
  const [lanternReleased, setLanternReleased] = useState(false);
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
    if (activeWishIndex >= content.loveStory.length) {
      setActiveWishIndex(0);
    }
  }, [activeWishIndex, content.loveStory.length]);

  const venueMapsUrl = useMemo(
    () =>
      buildMapsUrl(content.venueName, content.venueLocation, content.mapsUrl),
    [content.venueName, content.venueLocation, content.mapsUrl],
  );

  const activeStory =
    content.loveStory[activeWishIndex] ?? content.loveStory[0];

  const handleCopyRegistry = async () => {
    try {
      await navigator.clipboard.writeText(content.giftRegistryDetails);
      setCopiedGift(true);
      window.setTimeout(() => setCopiedGift(false), 2400);
    } catch {
      setCopiedGift(false);
    }
  };

  return (
    <div className="relative flex w-full flex-col gap-6 px-3 pt-4 pb-24">
      {/* CHAPTER 1: FAMILIES & 3D RISING PAPER-LANTERN COUNTDOWN */}
      <LanternNightSection id="lantern-countdown" editSection="countdown">
        <div className="flex flex-col items-center text-center">
          <LotusMoonCrest className="h-14 w-14" />
          <p className="font-ui mt-2 text-[10px] font-semibold tracking-[0.26em] text-[#F7B955] uppercase">
            With The Blessings Of Our Families
          </p>
          <p className="font-editorial mt-2 text-[17px] leading-snug font-semibold text-[#FAF0DA]">
            {content.familiesLineOne}
          </p>
          <span className="font-script my-0.5 text-[21px] leading-none text-[#F4A2B2]">
            &amp;
          </span>
          <p className="font-editorial text-[17px] leading-snug font-semibold text-[#FAF0DA]">
            {content.familiesLineTwo}
          </p>

          <WaterLanternDivider className="my-5 h-6 w-52" />

          <p className="font-ui text-[10px] font-semibold tracking-[0.24em] text-[#FFDF9E] uppercase">
            Until The Sky Lanterns Rise
          </p>

          {/* 4 Glowing 3D Paper Lantern Countdown Pods */}
          <div className="mt-4 grid w-full grid-cols-4 gap-2">
            {[
              { label: 'Days', value: countdown.days, lift: '-translate-y-1' },
              { label: 'Hours', value: countdown.hours, lift: 'translate-y-0.5' },
              { label: 'Mins', value: countdown.minutes, lift: '-translate-y-0.5' },
              { label: 'Secs', value: countdown.seconds, lift: 'translate-y-1' },
            ].map((item) => (
              <div
                key={item.label}
                className={`relative overflow-hidden rounded-t-[20px] rounded-b-[14px] border border-[#FFDF9E]/55 bg-gradient-to-b from-[#3E281B]/95 via-[#9A5B24]/80 to-[#F6B44C]/90 px-1 py-3.5 shadow-[0_12px_26px_rgba(247,185,85,0.22)] transition-transform ${item.lift}`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-3 bottom-1 h-4 rounded-full bg-[#FFF7D6]/45 blur-md"
                />
                <p className="font-editorial relative z-10 text-[24px] leading-none font-semibold text-[#FFFDF5] tabular-nums drop-shadow-[0_1px_6px_rgba(62,30,8,0.65)]">
                  {String(item.value).padStart(2, '0')}
                </p>
                <p className="font-ui relative z-10 mt-2 text-[9px] font-semibold tracking-[0.18em] text-[#2F1607] uppercase">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <p className="font-editorial mt-5 whitespace-pre-line text-[13.5px] leading-relaxed italic text-[#E7D4B2]">
            {content.additionalMessage}
          </p>
        </div>
      </LanternNightSection>

      {/* CHAPTER 2: INTERACTIVE 3D FLOATING LOTUS WISH-LANTERN STORY */}
      <LanternNightSection id="lantern-story" editSection="story">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-1.5 text-[#F7B955]">
            <Flame className="h-3.5 w-3.5" />
            <span className="font-ui text-[10px] font-semibold tracking-[0.26em] uppercase">
              Our Love Story · Three Illuminated Wishes
            </span>
          </div>
          <h2 className="font-editorial mt-1.5 text-[24px] font-semibold text-[#FAF0DA]">
            Written Across Midnight Waters
          </h2>

          {/* Cinematic Lantern Lake Frame */}
          <button
            type="button"
            onClick={() =>
              setLightboxImage({
                src: LANTERN_LOTUS_ARTWORK_ASSETS.lanternSky,
                caption: `${content.partnerOne} & ${content.partnerTwo} — Floating Sky Lanterns`,
              })
            }
            className="group relative mt-4 aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#F7B955]/45 shadow-[0_16px_34px_rgba(4,9,20,0.58)]"
          >
            <img
              src={LANTERN_LOTUS_ARTWORK_ASSETS.lanternSky}
              alt="Glowing sky lanterns ascending above a tranquil moonlit lake"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B162C]/70 via-transparent to-transparent" />
            <div className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#FFDF9E]/65 bg-[#0C1830]/80 text-[#FFDF9E] backdrop-blur-sm">
              <Expand className="h-3.5 w-3.5" />
            </div>
          </button>

          {/* 3 Interactive Floating Lotus Wish Tabs */}
          <div className="mt-5 grid w-full grid-cols-3 gap-2">
            {content.loveStory.map((chapter, idx) => {
              const isActive = idx === activeWishIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setActiveWishIndex(idx)}
                  className={`cursor-pointer rounded-2xl border px-2 py-2.5 text-center transition-all duration-300 ${
                    isActive
                      ? 'border-[#FFDF9E] bg-gradient-to-b from-[#F7B955]/28 to-[#F4A2B2]/16 text-[#FFF6E3] shadow-[0_8px_20px_rgba(247,185,85,0.22)]'
                      : 'border-[#F7B955]/25 bg-[#0C1932]/85 text-[#C7D2E2] hover:border-[#F7B955]/60'
                  }`}
                >
                  <span
                    className={`font-ui block text-[8.5px] font-semibold tracking-[0.2em] uppercase ${
                      isActive ? 'text-[#FFDF9E]' : 'text-[#9CB0CA]'
                    }`}
                  >
                    Wish 0{idx + 1}
                  </span>
                  <span className="font-editorial mt-0.5 block text-[14px] font-semibold">
                    {chapter.year}
                  </span>
                </button>
              );
            })}
          </div>

          {activeStory && (
            <div className="mt-3.5 w-full overflow-hidden rounded-2xl border border-[#F7B955]/35 bg-[#0B172E]/95 p-5 text-left shadow-inner">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStory.id}
                  initial={{ opacity: 0, y: 18, rotateX: 10 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, y: -16, rotateX: -10 }}
                  transition={{ duration: 0.44, ease: EASE_LANTERN }}
                  style={{ transformPerspective: 900 }}
                >
                  <div className="flex items-center justify-between border-b border-[#F7B955]/25 pb-2.5">
                    <span className="font-ui text-[10px] font-semibold tracking-[0.2em] text-[#F4A2B2] uppercase">
                      Lantern {activeStory.chapter} · {activeStory.year}
                    </span>
                    <span className="font-ui text-[10px] text-[#FFDF9E]">
                      {activeStory.location}
                    </span>
                  </div>
                  <h3 className="font-editorial mt-3 text-[19px] font-semibold text-[#FAF0DA]">
                    {activeStory.title}
                  </h3>
                  <p className="font-ui mt-2 text-[12.5px] leading-relaxed text-[#D7E1EE]">
                    {activeStory.story}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </div>
      </LanternNightSection>

      {/* CHAPTER 3: MOONLIT PAVILION WELCOME RECEPTION */}
      <LanternNightSection id="lantern-welcome" editSection="welcome">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#F4A2B2] uppercase">
            Evening Before The Vows
          </p>
          <h2 className="font-editorial mt-1.5 text-[23px] font-semibold text-[#FAF0DA]">
            {content.welcomeEventTitle}
          </h2>

          <button
            type="button"
            onClick={() =>
              setLightboxImage({
                src: LANTERN_LOTUS_ARTWORK_ASSETS.lakePavilion,
                caption: `${content.welcomeEventTitle} — ${content.welcomeEventVenue}`,
              })
            }
            className="group relative mt-4 aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#F7B955]/45 shadow-[0_14px_30px_rgba(4,9,20,0.55)]"
          >
            <img
              src={LANTERN_LOTUS_ARTWORK_ASSETS.lakePavilion}
              alt="Moonlit lakeside pavilion surrounded by floating lotus candles"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              loading="lazy"
            />
            <div className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#FFDF9E]/65 bg-[#0C1830]/80 text-[#FFDF9E] backdrop-blur-sm">
              <Expand className="h-3.5 w-3.5" />
            </div>
          </button>

          <div className="mt-4 w-full rounded-2xl border border-[#F7B955]/30 bg-[#0C1932]/90 p-4">
            <p className="font-editorial text-[16px] font-semibold text-[#FAF0DA]">
              {content.welcomeEventVenue}
            </p>
            <p className="font-ui mt-1 text-[11.5px] font-semibold text-[#F7B955]">
              {content.welcomeEventDate}
            </p>
            <p className="font-ui mt-2 text-[12px] leading-relaxed text-[#D0DBE9]">
              {content.welcomeEventNote}
            </p>

            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui mt-3.5 inline-flex items-center gap-1.5 rounded-xl border border-[#F7B955]/75 bg-[#F7B955] px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#0C1830] uppercase transition-colors hover:bg-[#FFCE7A]"
            >
              <MapPin className="h-3.5 w-3.5" />
              Open Location Map
            </a>
          </div>
        </div>
      </LanternNightSection>

      {/* CHAPTER 4: LANTERN NIGHT SCHEDULE */}
      <LanternNightSection id="lantern-timeline" editSection="timeline">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#F7B955] uppercase">
            Order Of Illumination
          </p>
          <h2 className="font-editorial mt-1.5 text-[24px] font-semibold text-[#FAF0DA]">
            Wedding Evening Timeline
          </h2>
          <WaterLanternDivider className="my-3.5 h-5 w-48" />

          <div className="relative mt-2 flex w-full flex-col gap-3 text-left">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-4 bottom-4 left-[19px] w-px bg-gradient-to-b from-[#F7B955]/70 via-[#F4A2B2]/50 to-[#F7B955]/25"
            />
            {content.timeline.map((item) => (
              <div
                key={item.id}
                className="relative flex items-start gap-3.5 rounded-2xl border border-[#F7B955]/25 bg-[#0C1932]/90 p-3.5"
              >
                <div className="relative z-10 mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#FFDF9E] bg-[#2D1D11] shadow-[0_0_12px_rgba(247,185,85,0.65)]">
                  <span className="h-2 w-2 rounded-full bg-[#FFDF9E]" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="font-ui text-[10.5px] font-semibold tracking-[0.14em] text-[#F7B955] uppercase">
                    {item.time}
                  </span>
                  <h3 className="font-editorial mt-0.5 text-[16px] font-semibold text-[#FAF0DA]">
                    {item.title}
                  </h3>
                  <p className="font-ui mt-0.5 text-[11.5px] leading-relaxed text-[#C7D4E5]">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </LanternNightSection>

      {/* CHAPTER 5: ATTIRE PALETTE */}
      <LanternNightSection id="lantern-attire" editSection="attire">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#F4A2B2] uppercase">
            Evening Attire
          </p>
          <h2 className="font-editorial mt-1.5 text-[23px] font-semibold text-[#FAF0DA]">
            {content.dressCodeTitle}
          </h2>
          <p className="font-ui mt-2.5 text-[12.5px] leading-relaxed text-[#D0DCEB]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-5 grid w-full grid-cols-5 gap-2">
            {ATTIRE_PALETTE_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex flex-col items-center">
                <div
                  className="h-12 w-full rounded-xl border border-[#F7B955]/55 shadow-md"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-ui mt-1.5 text-center text-[9.5px] leading-tight text-[#DFD1B8]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </LanternNightSection>

      {/* CHAPTER 6: LAKESIDE STAY (NO BOOKING CODE) */}
      <LanternNightSection id="lantern-stay" editSection="stay">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#F7B955] uppercase">
            Travel &amp; Sanctuary
          </p>
          <h2 className="font-editorial mt-1.5 text-[23px] font-semibold text-[#FAF0DA]">
            Lakeside Accommodations
          </h2>
          <p className="font-ui mt-2 text-[12.5px] leading-relaxed text-[#D0DCEB]">
            {content.stayIntro}
          </p>

          <div className="mt-4 flex w-full flex-col gap-3 text-left">
            {content.hotels.map((hotel) => (
              <div
                key={hotel.id}
                className="rounded-2xl border border-[#F7B955]/30 bg-[#0C1932]/90 p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-editorial text-[16px] font-semibold text-[#FAF0DA]">
                      {hotel.name}
                    </h3>
                    <p className="font-ui mt-0.5 text-[11px] font-medium text-[#F7B955]">
                      {hotel.distance}
                    </p>
                  </div>
                  <a
                    href={hotel.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${hotel.name} on map`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F7B955]/60 bg-[#16294B] text-[#FFDF9E] transition-colors hover:bg-[#1E3661]"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                  </a>
                </div>
                <p className="font-ui mt-2 text-[11.5px] leading-relaxed text-[#C7D4E5]">
                  {hotel.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </LanternNightSection>

      {/* CHAPTER 7: INTERACTIVE 3D "RELEASE A SKY LANTERN" GIFT REVEAL */}
      <LanternNightSection id="lantern-gift" editSection="gift">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#F7B955] uppercase">
            Blessing &amp; Keepsake Registry
          </p>
          <h2 className="font-editorial mt-2 text-[21px] leading-snug font-semibold text-[#FAF0DA]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mt-2 text-[12px] leading-relaxed text-[#CEDAE8]">
            {content.giftNote}
          </p>

          <button
            type="button"
            onClick={() => setLanternReleased((prev) => !prev)}
            className="group mt-4 flex cursor-pointer flex-col items-center focus:outline-none"
            aria-expanded={lanternReleased}
          >
            <SkyLanternSvg
              released={lanternReleased}
              monogram={content.monogram}
              className="h-44 w-36 transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="font-ui text-[10.5px] font-semibold tracking-[0.2em] text-[#FFDF9E] uppercase">
              {lanternReleased
                ? 'Lantern Released · Tap to Lower'
                : 'Tap Lantern to Release & Reveal Gift'}
            </span>
          </button>

          <AnimatePresence>
            {lanternReleased && (
              <motion.div
                initial={{ opacity: 0, y: 14, rotateX: 10 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.44, ease: EASE_LANTERN }}
                className="mt-4 w-full rounded-2xl border border-[#F7B955]/55 bg-[#0A1428] p-4 shadow-[0_14px_30px_rgba(3,7,18,0.65)]"
              >
                <div className="flex items-center justify-center gap-1.5 text-[#F4A2B2]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span className="font-ui text-[10px] font-semibold tracking-[0.2em] uppercase">
                    {content.giftRegistryLabel}
                  </span>
                </div>
                <p className="font-editorial mt-2 text-[14.5px] text-[#FAF0DA]">
                  {content.giftRegistryDetails}
                </p>
                <button
                  type="button"
                  onClick={handleCopyRegistry}
                  className="font-ui mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#F7B955] px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#0C1830] uppercase transition-colors hover:bg-[#FFCE7A]"
                >
                  {copiedGift ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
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
      </LanternNightSection>

      {/* CHAPTER 8: EMBEDDED CUSTOMIZABLE MULTI-GUEST RSVP */}
      {content.rsvpEnabled && (
        <LanternNightSection id="lantern-rsvp" editSection="rsvp">
          <div className="mb-4 flex flex-col items-center text-center">
            <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#F7B955] uppercase">
              Celebrate Under The Lanterns
            </p>
            <h2 className="font-editorial mt-1.5 text-[24px] font-semibold text-[#FAF0DA]">
              Kindly Respond
            </h2>
            <p className="font-ui mt-1 text-[11.5px] text-[#C8D4E5]">
              {content.rsvpDeadline}
            </p>
          </div>
          <CustomRsvpForm
            templateId={templateId}
            content={content}
            onSubmitRsvp={onSubmitRsvp}
            idPrefix="lantern-inline"
          />
        </LanternNightSection>
      )}

      {/* CLOSING FOOTER & REPLAY */}
      <footer className="mx-auto mt-2 flex w-full max-w-[430px] flex-col items-center px-4 text-center text-[#FAF0DA]">
        <LotusMoonCrest className="h-12 w-12" />
        <p className="font-editorial mt-2 text-[18px] tracking-[0.14em] uppercase">
          {content.partnerOne} &amp; {content.partnerTwo}
        </p>
        <p className="font-ui mt-1 text-[10.5px] tracking-[0.2em] text-[#DFC89D] uppercase">
          {content.celebrationDetails}
        </p>
        {onReplayOpening && (
          <button
            type="button"
            onClick={onReplayOpening}
            className="font-ui mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#F7B955]/65 bg-[#122342]/90 px-4 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#FFDF9E] uppercase shadow-md transition-colors hover:bg-[#193059]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Replay Lantern Opening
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#060D1A]/92 p-4 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88dvh] w-full max-w-[440px] overflow-hidden rounded-2xl border border-[#F7B955]/55 bg-[#0F1E3A] p-2.5 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close image preview"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#091325]/85 text-[#FAF0DA]"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightboxImage.src}
                alt={lightboxImage.caption}
                className="max-h-[76dvh] w-full rounded-xl object-contain"
              />
              <p className="font-editorial mt-2.5 px-2 pb-1 text-center text-[13px] text-[#E7D4B2]">
                {lightboxImage.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
