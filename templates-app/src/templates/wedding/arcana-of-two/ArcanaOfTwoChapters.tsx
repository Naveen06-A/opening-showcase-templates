import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  Copy,
  Expand,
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
  ARCANA_OF_TWO_ARTWORK_ASSETS,
  buildMapsUrl,
} from '../../registry';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';
import {
  LunarPhaseDivider,
  SunMoonTarotCrest,
  TarotArcanaSymbol,
} from './ArcanaOfTwoArtwork';

interface ArcanaOfTwoChaptersProps {
  templateId: string;
  content: InvitationContent;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onOpenRsvp: () => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

const EASE_CELESTIAL = [0.22, 1, 0.36, 1] as const;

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
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

const TarotVelvetSection: React.FC<{
  id?: string;
  editSection?: string;
  children: React.ReactNode;
  className?: string;
}> = ({ id, editSection, children, className = '' }) => {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.section
      id={id}
      data-edit-section={editSection}
      initial={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 0, y: 24, rotateX: 4 }
      }
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.72, ease: EASE_CELESTIAL }}
      style={{ transformPerspective: 1100 }}
      className={`relative overflow-hidden rounded-[26px] border border-[#E0B866]/45 bg-gradient-to-b from-[#2A1334] via-[#220E2B] to-[#1A0A21] px-5 py-7 shadow-[0_22px_54px_rgba(8,2,12,0.55)] sm:px-7 ${className}`}
    >
      {/* Inner double gold tarot frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 rounded-[19px] border border-[#E0B866]/25"
      />
      <div className="relative z-10">{children}</div>
    </motion.section>
  );
};

const ARCANA_LABELS: Array<{
  numeral: string;
  title: string;
  kind: 'lovers' | 'sun' | 'star';
}> = [
  { numeral: 'VI', title: 'THE LOVERS', kind: 'lovers' },
  { numeral: 'XIX', title: 'THE SUN', kind: 'sun' },
  { numeral: 'XVII', title: 'THE STAR', kind: 'star' },
];

const ATTIRE_TALISMANS = [
  { name: 'Plum Velvet', hex: '#2D1338' },
  { name: 'Burnished Gold', hex: '#D6AC54' },
  { name: 'Candle Rose', hex: '#8A3E52' },
  { name: 'Starlight Ivory', hex: '#F3E5CA' },
  { name: 'Midnight Noir', hex: '#140B1A' },
];

export const ArcanaOfTwoChapters: React.FC<ArcanaOfTwoChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    getCountdownParts(content.weddingIsoDate),
  );
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [activeStarIndex, setActiveStarIndex] = useState(0);
  const [giftFlipped, setGiftFlipped] = useState(false);
  const [copiedGift, setCopiedGift] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  useEffect(() => {
    setCountdown(getCountdownParts(content.weddingIsoDate));
    const interval = window.setInterval(() => {
      setCountdown(getCountdownParts(content.weddingIsoDate));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [content.weddingIsoDate]);

  const venueMapsUrl = useMemo(
    () => buildMapsUrl(content.venueName, content.venueLocation, content.mapsUrl),
    [content.venueName, content.venueLocation, content.mapsUrl],
  );

  const toggleStoryCard = (id: string) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyRegistry = async () => {
    try {
      await navigator.clipboard.writeText(content.giftRegistryDetails);
      setCopiedGift(true);
      window.setTimeout(() => setCopiedGift(false), 2200);
    } catch {
      setCopiedGift(false);
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-[460px] space-y-6 px-4 pt-6 pb-20">
      {/* ============================================================
          CHAPTER 1: FAMILIES & 3D LUNAR ASTROLABE COUNTDOWN
         ============================================================ */}
      <TarotVelvetSection id="arcana-countdown" editSection="countdown">
        <div className="flex flex-col items-center text-center">
          <SunMoonTarotCrest className="h-14 w-14" />
          <p className="font-ui mt-3 text-[10px] font-semibold tracking-[0.26em] text-[#E0B866] uppercase">
            Written in the Stars
          </p>
          <h2 className="font-editorial mt-1.5 text-2xl font-semibold text-[#FAF0DC]">
            With the Blessing of Our Families
          </h2>
          <p className="font-editorial mt-2 text-base italic text-[#E7D5B8]">
            {content.familiesLineOne}
            <br />
            <span className="text-[#E0B866]">&amp;</span> {content.familiesLineTwo}
          </p>

          <LunarPhaseDivider className="my-5 h-5 w-48" />

          {/* 3D Celestial Countdown Orbs */}
          <div className="grid w-full grid-cols-4 gap-2.5">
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
                whileHover={
                  prefersReducedMotion ? undefined : { y: -4, rotateX: 8 }
                }
                transition={{ duration: 0.25 }}
                style={{
                  transformPerspective: 700,
                  animationDelay: `${idx * 0.25}s`,
                }}
                className="relative flex flex-col items-center justify-center rounded-2xl border border-[#E0B866]/45 bg-gradient-to-b from-[#341840] to-[#1D0C26] px-2 py-3.5 shadow-[inset_0_1px_12px_rgba(240,206,132,0.12)]"
              >
                <span className="font-editorial text-2xl font-semibold text-[#FAF0DC] tabular-nums">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="font-ui mt-1 text-[9px] font-medium tracking-[0.18em] text-[#E0B866] uppercase">
                  {unit.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </TarotVelvetSection>

      {/* ============================================================
          CHAPTER 2: INTERACTIVE 3D FLIPPING TAROT SPREAD (OUR STORY)
         ============================================================ */}
      <TarotVelvetSection id="arcana-story" editSection="story">
        <div className="text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#E0B866] uppercase">
            Three-Card Spread
          </p>
          <h2 className="font-script mt-1 text-[2.4rem] leading-tight text-[#FAF0DC]">
            The Tarot of Two
          </h2>
          <p className="font-editorial mt-1 text-sm italic text-[#D9C6A8]">
            Tap each gilded card to turn it and read our chapters.
          </p>
        </div>

        {/* Bespoke Fine-Art Couple Tarot Portrait with Fullscreen Lightbox */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-[#E0B866]/50 bg-[#17081E]">
          <button
            type="button"
            onClick={() =>
              setLightboxImage({
                src: ARCANA_OF_TWO_ARTWORK_ASSETS.coupleTarot,
                alt: `${content.partnerOne} and ${content.partnerTwo} celestial tarot illustration`,
              })
            }
            aria-label="Inspect celestial couple tarot artwork fullscreen"
            className="group relative block w-full cursor-pointer overflow-hidden"
          >
            <img
              src={ARCANA_OF_TWO_ARTWORK_ASSETS.coupleTarot}
              alt={`${content.partnerOne} and ${content.partnerTwo} beneath moon and stars`}
              className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              loading="lazy"
            />
            <span className="font-ui absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-[#E0B866]/70 bg-[#1C0B23]/82 px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] text-[#FAF0DC] uppercase backdrop-blur-sm">
              <Expand className="h-3 w-3 text-[#E0B866]" />
              <span>View Artwork</span>
            </span>
          </button>
        </div>

        {/* Interactive 3D Flippable Tarot Cards */}
        <div className="mt-5 space-y-3.5">
          {content.loveStory.map((chapter, idx) => {
            const arcana = ARCANA_LABELS[idx % ARCANA_LABELS.length];
            const isFlipped = Boolean(flippedCards[chapter.id]);
            return (
              <div key={chapter.id} className="tarot-3d-stage w-full">
                <button
                  type="button"
                  onClick={() => toggleStoryCard(chapter.id)}
                  aria-pressed={isFlipped}
                  className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0B866]"
                >
                  <div
                    className="tarot-3d-inner relative min-h-[168px] w-full"
                    style={{
                      transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                    }}
                  >
                    {/* Front Face: Gilded Plum Tarot Back */}
                    <div className="tarot-3d-face absolute inset-0 flex items-center justify-between gap-4 rounded-2xl border border-[#E0B866]/65 bg-gradient-to-br from-[#351742] via-[#261031] to-[#1A0A22] px-5 py-4 shadow-[0_12px_28px_rgba(8,2,12,0.45)]">
                      <div className="flex min-w-0 items-center gap-3.5">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#E0B866]/55 bg-[#1B0B23]">
                          <TarotArcanaSymbol kind={arcana.kind} className="h-11 w-11" />
                        </div>
                        <div className="min-w-0">
                          <span className="font-ui block text-[10px] font-semibold tracking-[0.22em] text-[#E0B866] uppercase">
                            {arcana.numeral} · {arcana.title} · {chapter.year}
                          </span>
                          <h3 className="font-editorial mt-1 truncate text-lg font-semibold text-[#FAF0DC]">
                            {chapter.title}
                          </h3>
                          <p className="font-ui mt-1 text-[11px] text-[#CEB99A]">
                            Tap to turn card
                          </p>
                        </div>
                      </div>
                      <Sparkles className="h-4 w-4 shrink-0 text-[#E0B866]" />
                    </div>

                    {/* Back Face: Illuminated Parchment Reading */}
                    <div className="tarot-3d-face tarot-3d-back absolute inset-0 flex flex-col justify-center rounded-2xl border border-[#D4A650] bg-gradient-to-b from-[#FBF2E0] to-[#F1DFC0] px-5 py-4 text-[#2A152E] shadow-[0_14px_32px_rgba(8,2,12,0.5)]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-ui text-[10px] font-semibold tracking-[0.18em] text-[#8F6422] uppercase">
                          {arcana.numeral} · {chapter.year} · {chapter.location}
                        </span>
                        <span className="font-ui text-[10px] font-medium text-[#704E2C]">
                          Tap to close
                        </span>
                      </div>
                      <h3 className="font-editorial mt-1 text-base font-semibold text-[#2A152E]">
                        {chapter.title}
                      </h3>
                      <p className="font-editorial mt-1.5 text-[13.5px] leading-relaxed text-[#472B3F]">
                        {chapter.story}
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </TarotVelvetSection>

      {/* ============================================================
          CHAPTER 3: WELCOME SOIRÉE & CANDLELIT OBSERVATORY
         ============================================================ */}
      <TarotVelvetSection id="arcana-welcome" editSection="welcome">
        <div className="text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#E0B866] uppercase">
            Prelude Under the Stars
          </p>
          <h2 className="font-editorial mt-1.5 text-2xl font-semibold text-[#FAF0DC]">
            {content.welcomeEventTitle}
          </h2>
          <p className="font-ui mt-1.5 text-xs font-medium tracking-[0.12em] text-[#F0CE84] uppercase">
            {content.welcomeEventDate}
          </p>
          <p className="font-editorial mt-1 text-base italic text-[#E7D5B8]">
            {content.welcomeEventVenue}
          </p>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-[#E0B866]/50">
          <button
            type="button"
            onClick={() =>
              setLightboxImage({
                src: ARCANA_OF_TWO_ARTWORK_ASSETS.candlelitBanquet,
                alt: `${content.welcomeEventTitle} candlelit observatory pavilion`,
              })
            }
            aria-label="Inspect candlelit observatory artwork fullscreen"
            className="group relative block w-full cursor-pointer overflow-hidden"
          >
            <img
              src={ARCANA_OF_TWO_ARTWORK_ASSETS.candlelitBanquet}
              alt="Candlelit royal observatory garden reception"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              loading="lazy"
            />
            <span className="font-ui absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-[#E0B866]/70 bg-[#1C0B23]/82 px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] text-[#FAF0DC] uppercase backdrop-blur-sm">
              <Expand className="h-3 w-3 text-[#E0B866]" />
              <span>Inspect</span>
            </span>
          </button>
        </div>

        <p className="font-editorial mt-4 text-center text-[15px] leading-relaxed italic text-[#DFCCA8]">
          {content.welcomeEventNote}
        </p>

        <div className="mt-4 flex justify-center">
          <a
            href={venueMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-ui inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#E0B866]/75 bg-[#31163C] px-5 py-2 text-xs font-medium tracking-[0.14em] text-[#FAF0DC] uppercase transition-colors hover:bg-[#3F1D4E]"
          >
            <MapPin className="h-3.5 w-3.5 text-[#E0B866]" />
            <span>Open Venue Directions</span>
          </a>
        </div>
      </TarotVelvetSection>

      {/* ============================================================
          CHAPTER 4: CONSTELLATION STAR-CHART SCHEDULE
         ============================================================ */}
      <TarotVelvetSection id="arcana-timeline" editSection="timeline">
        <div className="text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#E0B866] uppercase">
            Celestial Alignment
          </p>
          <h2 className="font-script mt-1 text-[2.4rem] leading-tight text-[#FAF0DC]">
            Order of the Evening
          </h2>
        </div>

        <div className="relative mt-5 space-y-3 pl-7">
          {/* Glowing golden constellation spine */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[11px] w-px bg-gradient-to-b from-[#E0B866]/20 via-[#E0B866] to-[#E0B866]/20"
          />

          {content.timeline.map((item, idx) => {
            const isSelected = activeStarIndex === idx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveStarIndex(idx)}
                className={`relative block w-full cursor-pointer rounded-2xl border px-4 py-3.5 text-left transition-all ${
                  isSelected
                    ? 'border-[#E0B866] bg-[#361844] shadow-[0_10px_24px_rgba(224,184,102,0.16)]'
                    : 'border-[#E0B866]/30 bg-[#1E0C26]/90 hover:border-[#E0B866]/65'
                }`}
              >
                {/* Star node on spine */}
                <span
                  aria-hidden="true"
                  className={`absolute top-5 -left-[25px] flex h-5 w-5 items-center justify-center rounded-full border transition-transform ${
                    isSelected
                      ? 'scale-110 border-[#FAF0DC] bg-[#E0B866] text-[#1A0B20]'
                      : 'border-[#E0B866]/75 bg-[#230E2C] text-[#E0B866]'
                  }`}
                >
                  <Sparkles className="h-2.5 w-2.5" />
                </span>

                <span className="font-ui block text-[10px] font-semibold tracking-[0.2em] text-[#E0B866] uppercase tabular-nums">
                  {item.time}
                </span>
                <h3 className="font-editorial mt-0.5 text-lg font-semibold text-[#FAF0DC]">
                  {item.title}
                </h3>
                <p className="font-editorial mt-0.5 text-sm italic text-[#D8C5A6]">
                  {item.subtitle}
                </p>
              </button>
            );
          })}
        </div>
      </TarotVelvetSection>

      {/* ============================================================
          CHAPTER 5: VELVET & STARLIGHT DRESS CODE
         ============================================================ */}
      <TarotVelvetSection id="arcana-attire" editSection="attire">
        <div className="text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#E0B866] uppercase">
            Evening Attire
          </p>
          <h2 className="font-editorial mt-1.5 text-2xl font-semibold text-[#FAF0DC]">
            {content.dressCodeTitle}
          </h2>
          <p className="font-editorial mt-2 text-[15px] leading-relaxed italic text-[#DFCCA8]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-5 grid grid-cols-5 gap-2">
            {ATTIRE_TALISMANS.map((swatch) => (
              <div
                key={swatch.name}
                className="flex flex-col items-center rounded-xl border border-[#E0B866]/35 bg-[#1B0A23] px-1.5 py-2.5"
              >
                <span
                  className="h-8 w-8 rounded-full border border-[#E0B866]/70 shadow-inner"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-ui mt-2 text-center text-[9px] leading-tight text-[#DFCCA8]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </TarotVelvetSection>

      {/* ============================================================
          CHAPTER 6: NOCTURNE RESIDENCES (TRAVEL & STAY)
         ============================================================ */}
      <TarotVelvetSection id="arcana-stay" editSection="stay">
        <div className="text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#E0B866] uppercase">
            Sanctuaries for the Night
          </p>
          <h2 className="font-script mt-1 text-[2.3rem] leading-tight text-[#FAF0DC]">
            Travel &amp; Stay
          </h2>
          <p className="font-editorial mt-1.5 text-sm leading-relaxed italic text-[#DFCCA8]">
            {content.stayIntro}
          </p>
        </div>

        <div className="mt-5 space-y-3">
          {content.hotels.map((hotel) => (
            <div
              key={hotel.id}
              className="rounded-2xl border border-[#E0B866]/40 bg-[#1B0B24] p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-editorial text-lg font-semibold text-[#FAF0DC]">
                    {hotel.name}
                  </h3>
                  <p className="font-ui mt-0.5 text-[11px] font-medium text-[#E0B866]">
                    {hotel.distance}
                  </p>
                </div>
                <a
                  href={buildMapsUrl(hotel.name, content.venueLocation, hotel.mapsUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open directions to ${hotel.name}`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E0B866]/60 bg-[#2C1338] text-[#F0CE84] transition-colors hover:bg-[#3C1B4C]"
                >
                  <MapPin className="h-4 w-4" />
                </a>
              </div>
              <p className="font-editorial mt-2 text-sm italic text-[#D9C6A8]">
                {hotel.note}
              </p>
            </div>
          ))}
        </div>
      </TarotVelvetSection>

      {/* ============================================================
          CHAPTER 7: INTERACTIVE 3D ORACLE GIFT CARD REVEAL
         ============================================================ */}
      <TarotVelvetSection id="arcana-gift" editSection="gift">
        <div className="text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#E0B866] uppercase">
            X · Fortuna
          </p>
          <h2 className="font-editorial mt-1.5 text-2xl font-semibold text-[#FAF0DC]">
            {content.giftHeadline}
          </h2>
          <p className="font-editorial mt-1.5 text-sm italic text-[#DFCCA8]">
            {content.giftNote}
          </p>
        </div>

        {/* 3D Flippable Velvet Oracle Card */}
        <div className="tarot-3d-stage mx-auto mt-5 w-full max-w-[300px]">
          <button
            type="button"
            onClick={() => setGiftFlipped((prev) => !prev)}
            aria-pressed={giftFlipped}
            className="block w-full cursor-pointer text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0B866]"
          >
            <div
              className="tarot-3d-inner relative h-[225px] w-full"
              style={{
                transform: giftFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
              }}
            >
              {/* Front: Sealed Gold-Foil Velvet Tarot Card */}
              <div className="tarot-3d-face absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#E0B866] bg-gradient-to-b from-[#3A1949] via-[#261031] to-[#1A0922] px-5 py-5 shadow-[0_18px_38px_rgba(8,2,12,0.55)]">
                <SunMoonTarotCrest className="h-16 w-16" />
                <span className="font-editorial mt-3 text-lg font-semibold tracking-[0.14em] text-[#FAF0DC] uppercase">
                  The Gift Oracle
                </span>
                <span className="font-ui mt-1.5 text-[11px] font-medium tracking-[0.18em] text-[#E0B866] uppercase">
                  Tap Card to Reveal
                </span>
              </div>

              {/* Back: Illuminated Parchment Registry Card */}
              <div className="tarot-3d-face tarot-3d-back absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#D4A650] bg-gradient-to-b from-[#FDF5E4] to-[#F0DEC0] px-5 py-5 text-[#2A152E] shadow-[0_18px_38px_rgba(8,2,12,0.55)]">
                <span className="font-ui text-[10px] font-semibold tracking-[0.2em] text-[#8F6422] uppercase">
                  {content.giftRegistryLabel}
                </span>
                <p className="font-editorial mt-2.5 text-sm leading-relaxed font-medium text-[#2A152E]">
                  {content.giftRegistryDetails}
                </p>
                <span className="font-ui mt-3 text-[10px] tracking-[0.14em] text-[#7D5728] uppercase">
                  Tap card to fold back
                </span>
              </div>
            </div>
          </button>

          {giftFlipped && (
            <div className="mt-3 flex justify-center">
              <button
                type="button"
                onClick={handleCopyRegistry}
                className="font-ui inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#E0B866]/75 bg-[#31163C] px-4 py-1.5 text-xs font-medium text-[#FAF0DC] transition-colors hover:bg-[#411E50]"
              >
                {copiedGift ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#E0B866]" />
                    <span>Reference Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#E0B866]" />
                    <span>Copy Registry Details</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </TarotVelvetSection>

      {/* ============================================================
          CHAPTER 8: CUSTOMIZABLE MULTI-GUEST RSVP
         ============================================================ */}
      {content.rsvpEnabled && (
        <TarotVelvetSection id="arcana-rsvp" editSection="rsvp">
          <div className="text-center">
            <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#E0B866] uppercase">
              Confirm Your Presence
            </p>
            <h2 className="font-script mt-1 text-[2.4rem] leading-tight text-[#FAF0DC]">
              Kindly Respond
            </h2>
            {content.rsvpDeadline.trim() && (
              <p className="font-editorial mt-1 text-sm italic text-[#E0B866]">
                {content.rsvpDeadline}
              </p>
            )}
          </div>

          <div className="mt-6">
            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="arcana-inline"
            />
          </div>
        </TarotVelvetSection>
      )}

      {/* ============================================================
          CLOSING CELESTIAL CREST & REPLAY OPENING
         ============================================================ */}
      <footer className="flex flex-col items-center pt-2 text-center">
        <SunMoonTarotCrest className="h-14 w-14" />
        <p className="font-script mt-2 text-3xl text-[#FAF0DC]">
          {content.partnerOne} &amp; {content.partnerTwo}
        </p>
        <p className="font-editorial mt-1 text-xs tracking-[0.2em] text-[#E0B866] uppercase">
          {content.weddingDate} · {content.venueLocation}
        </p>
        {onReplayOpening && (
          <button
            type="button"
            onClick={onReplayOpening}
            className="font-ui mt-5 inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#E0B866]/70 bg-[#271131] px-5 py-2 text-xs font-medium tracking-[0.14em] text-[#FAF0DC] uppercase transition-colors hover:bg-[#361844]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#E0B866]" />
            <span>Replay Tarot Opening</span>
          </button>
        )}
      </footer>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close fullscreen artwork"
              className="absolute top-4 right-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E0B866]/70 bg-[#1F0D28]/90 text-[#FAF0DC]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88dvh] max-w-full rounded-2xl border border-[#E0B866]/55 object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
