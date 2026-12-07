import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  Clapperboard,
  Copy,
  Expand,
  Film,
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
  LUMIERE_CINEMA_ARTWORK_ASSETS,
  buildMapsUrl,
} from '../../registry';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';
import {
  CinemaReelCrest,
  ClapperboardSvg,
  FilmSprocketDivider,
} from './LumiereCinemaArtwork';

interface LumiereCinemaChaptersProps {
  templateId: string;
  content: InvitationContent;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onOpenRsvp: () => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const;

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

const CinemaAtelierSection: React.FC<{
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
      transition={{ duration: 0.72, ease: EASE_CINEMA }}
      style={{ transformPerspective: 1100 }}
      className={`relative mx-auto w-full max-w-[430px] overflow-hidden rounded-[26px] border border-[#C4A47C]/40 bg-gradient-to-b from-[#FAF6F1] via-[#F6EFE7] to-[#EFE6DB] px-5 py-7 text-[#2A3C45] shadow-[0_22px_52px_rgba(14,25,31,0.34)] ${className}`}
    >
      {/* Subtle vintage 35mm brass film frame trim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 rounded-[19px] border border-[#C4A47C]/30"
      />
      <div className="relative z-10">{children}</div>
    </motion.section>
  );
};

const ATTIRE_PALETTE_SWATCHES = [
  { name: 'Slate Cinema', hex: '#38515C' },
  { name: 'Blush Lily', hex: '#EAB5B5' },
  { name: 'Bronze Reel', hex: '#B4916B' },
  { name: 'Ivory Screen', hex: '#F3EAE0' },
  { name: 'Midnight Noir', hex: '#1F2D34' },
];

export const LumiereCinemaChapters: React.FC<LumiereCinemaChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    getCountdownParts(content.weddingIsoDate),
  );
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [activeReelId, setActiveReelId] = useState<string>(
    content.timeline[0]?.id ?? '',
  );
  const [clapperSnapped, setClapperSnapped] = useState(false);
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
    if (activeSceneIndex >= content.loveStory.length) {
      setActiveSceneIndex(0);
    }
  }, [activeSceneIndex, content.loveStory.length]);

  useEffect(() => {
    if (!content.timeline.some((t) => t.id === activeReelId)) {
      setActiveReelId(content.timeline[0]?.id ?? '');
    }
  }, [activeReelId, content.timeline]);

  const venueMapsUrl = useMemo(
    () =>
      buildMapsUrl(content.venueName, content.venueLocation, content.mapsUrl),
    [content.venueName, content.venueLocation, content.mapsUrl],
  );

  const activeStory =
    content.loveStory[activeSceneIndex] ?? content.loveStory[0];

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
      {/* CHAPTER 1: FAMILIES & 3D MECHANICAL SPLIT-FLAP PREMIERE COUNTDOWN */}
      <CinemaAtelierSection id="lumiere-countdown" editSection="countdown">
        <div className="flex flex-col items-center text-center">
          <CinemaReelCrest className="h-11 w-11" spinning />
          <p className="font-ui mt-3 text-[10px] font-semibold tracking-[0.26em] text-[#7A6453] uppercase">
            A Feature Presentation By The Families Of
          </p>
          <p className="font-editorial mt-2 text-[17px] leading-snug font-semibold text-[#24363F]">
            {content.familiesLineOne}
          </p>
          <span className="font-script my-0.5 text-[20px] leading-none text-[#B48A64]">
            &amp;
          </span>
          <p className="font-editorial text-[17px] leading-snug font-semibold text-[#24363F]">
            {content.familiesLineTwo}
          </p>

          <FilmSprocketDivider className="my-5 h-6 w-52" />

          <p className="font-ui text-[10px] font-semibold tracking-[0.24em] text-[#5B7079] uppercase">
            Premiere Countdown · Reel 01
          </p>

          {/* 3D Mechanical Split-Flap Cinema Board */}
          <div className="mt-4 grid w-full grid-cols-4 gap-2">
            {[
              { label: 'Days', value: countdown.days },
              { label: 'Hours', value: countdown.hours },
              { label: 'Mins', value: countdown.minutes },
              { label: 'Secs', value: countdown.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="relative overflow-hidden rounded-xl border border-[#C4A47C]/55 bg-gradient-to-b from-[#2A3E47] via-[#21323A] to-[#19272E] px-1 py-3 shadow-[0_10px_22px_rgba(20,33,40,0.28)]"
              >
                {/* Split-flap middle mechanical hinge seam */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-[47%] h-[1.5px] bg-[#0F181D]/85 shadow-[0_1px_0_rgba(255,255,255,0.12)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[45%] left-0.5 h-1.5 w-1 rounded-r-sm bg-[#C4A47C]/80"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[45%] right-0.5 h-1.5 w-1 rounded-l-sm bg-[#C4A47C]/80"
                />
                <p className="font-editorial relative z-10 text-[24px] leading-none font-semibold text-[#FAF6F1] tabular-nums">
                  {String(item.value).padStart(2, '0')}
                </p>
                <p className="font-ui relative z-10 mt-2 text-[9px] font-medium tracking-[0.18em] text-[#E5CBA6] uppercase">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <p className="font-editorial mt-5 whitespace-pre-line text-[13.5px] leading-relaxed italic text-[#5B4D42]">
            {content.additionalMessage}
          </p>
        </div>
      </CinemaAtelierSection>

      {/* CHAPTER 2: INTERACTIVE 3D 35MM FILMSTRIP REEL — OUR STORY */}
      <CinemaAtelierSection id="lumiere-story" editSection="story">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2 text-[#7A6453]">
            <Film className="h-3.5 w-3.5 text-[#B48A64]" />
            <span className="font-ui text-[10px] font-semibold tracking-[0.26em] uppercase">
              Our Love Story · 35mm Feature Reel
            </span>
          </div>
          <h2 className="font-editorial mt-1.5 text-[24px] font-semibold text-[#22343D]">
            Three Acts of Forever
          </h2>

          {/* Bespoke Cinema Couple Terrace Portrait with 35mm Sprocket Frame */}
          <div className="mt-4 w-full overflow-hidden rounded-2xl border border-[#C4A47C]/55 bg-[#1E2E36] p-2 shadow-[0_14px_30px_rgba(20,34,42,0.26)]">
            <div className="mb-1.5 flex items-center justify-between px-1.5">
              <div className="flex gap-1.5">
                {[0, 1, 2, 3, 4].map((dot) => (
                  <span
                    key={dot}
                    className="h-1.5 w-2.5 rounded-[1.5px] bg-[#FAF6F1]/75"
                  />
                ))}
              </div>
              <span className="font-ui text-[8.5px] tracking-[0.2em] text-[#E5CBA6] uppercase">
                LUMIÈRE · 35MM
              </span>
              <div className="flex gap-1.5">
                {[0, 1, 2, 3, 4].map((dot) => (
                  <span
                    key={dot}
                    className="h-1.5 w-2.5 rounded-[1.5px] bg-[#FAF6F1]/75"
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setLightboxImage({
                  src: LUMIERE_CINEMA_ARTWORK_ASSETS.coupleCinema,
                  caption: `${content.partnerOne} & ${content.partnerTwo} — French Riviera Premiere Portrait`,
                })
              }
              className="group relative block aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-xl"
            >
              <img
                src={LUMIERE_CINEMA_ARTWORK_ASSETS.coupleCinema}
                alt={`${content.partnerOne} and ${content.partnerTwo} romantic cinema portrait`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
              <div className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#FAF6F1]/70 bg-[#1F2F37]/75 text-[#FAF6F1] backdrop-blur-sm">
                <Expand className="h-3.5 w-3.5" />
              </div>
            </button>
          </div>

          {/* Clickable 35mm Film Frame Selector Tabs */}
          <div className="mt-5 grid w-full grid-cols-3 gap-2">
            {content.loveStory.map((chapter, idx) => {
              const isActive = idx === activeSceneIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setActiveSceneIndex(idx)}
                  className={`relative cursor-pointer rounded-xl border px-2 py-2.5 text-center transition-all duration-300 ${
                    isActive
                      ? 'border-[#C4A47C] bg-[#24363F] text-[#FAF6F1] shadow-[0_8px_18px_rgba(24,39,46,0.28)]'
                      : 'border-[#C4A47C]/40 bg-[#FAF6F1] text-[#354B55] hover:border-[#C4A47C]'
                  }`}
                >
                  <span
                    className={`font-ui block text-[8.5px] font-semibold tracking-[0.2em] uppercase ${
                      isActive ? 'text-[#F2B8B8]' : 'text-[#8C7462]'
                    }`}
                  >
                    Scene 0{idx + 1}
                  </span>
                  <span className="font-editorial mt-0.5 block text-[14px] font-semibold">
                    {chapter.year}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Animated 3D Film Frame Projection Card */}
          {activeStory && (
            <div className="mt-3.5 w-full overflow-hidden rounded-2xl border border-[#C4A47C]/45 bg-[#23353E] p-5 text-left text-[#FAF6F1] shadow-[0_12px_28px_rgba(19,31,37,0.28)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStory.id}
                  initial={{ opacity: 0, x: 24, rotateY: -8 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  exit={{ opacity: 0, x: -24, rotateY: 8 }}
                  transition={{ duration: 0.42, ease: EASE_CINEMA }}
                  style={{ transformPerspective: 900 }}
                >
                  <div className="flex items-center justify-between border-b border-[#C4A47C]/30 pb-2.5">
                    <span className="font-ui text-[10px] font-semibold tracking-[0.2em] text-[#F2B8B8] uppercase">
                      Act {activeStory.chapter} · {activeStory.year}
                    </span>
                    <span className="font-ui text-[10px] tracking-[0.1em] text-[#D9BE99]">
                      {activeStory.location}
                    </span>
                  </div>
                  <h3 className="font-editorial mt-3 text-[19px] font-semibold text-[#FAF6F1]">
                    {activeStory.title}
                  </h3>
                  <p className="font-ui mt-2 text-[12.5px] leading-relaxed text-[#D8E4E8]">
                    {activeStory.story}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </div>
      </CinemaAtelierSection>

      {/* CHAPTER 3: OPENING NIGHT WELCOME RECEPTION */}
      <CinemaAtelierSection id="lumiere-welcome" editSection="welcome">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#7A6453] uppercase">
            Pre-Premiere Evening
          </p>
          <h2 className="font-editorial mt-1.5 text-[23px] font-semibold text-[#22343D]">
            {content.welcomeEventTitle}
          </h2>

          <button
            type="button"
            onClick={() =>
              setLightboxImage({
                src: LUMIERE_CINEMA_ARTWORK_ASSETS.premiereCourtyard,
                caption: `${content.welcomeEventTitle} — ${content.welcomeEventVenue}`,
              })
            }
            className="group relative mt-4 aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#C4A47C]/50 shadow-[0_14px_28px_rgba(22,35,43,0.22)]"
          >
            <img
              src={LUMIERE_CINEMA_ARTWORK_ASSETS.premiereCourtyard}
              alt="Starlit open-air cinema courtyard reception"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              loading="lazy"
            />
            <div className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#FAF6F1]/70 bg-[#1F2F37]/75 text-[#FAF6F1] backdrop-blur-sm">
              <Expand className="h-3.5 w-3.5" />
            </div>
          </button>

          <div className="mt-4 w-full rounded-2xl border border-[#C4A47C]/40 bg-[#FAF6F1]/90 p-4">
            <p className="font-editorial text-[16px] font-semibold text-[#23353E]">
              {content.welcomeEventVenue}
            </p>
            <p className="font-ui mt-1 text-[11.5px] font-semibold tracking-[0.06em] text-[#8E6A49]">
              {content.welcomeEventDate}
            </p>
            <p className="font-ui mt-2 text-[12px] leading-relaxed text-[#4C6069]">
              {content.welcomeEventNote}
            </p>

            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui mt-3.5 inline-flex items-center gap-1.5 rounded-xl border border-[#C4A47C]/65 bg-[#24363F] px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#FAF6F1] uppercase transition-colors hover:bg-[#314954]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#F2B8B8]" />
              Open Location Map
            </a>
          </div>
        </div>
      </CinemaAtelierSection>

      {/* CHAPTER 4: DIRECTOR'S PREMIERE PROGRAMME (SCHEDULE) */}
      <CinemaAtelierSection id="lumiere-timeline" editSection="timeline">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#7A6453] uppercase">
            Director&apos;s Call Sheet
          </p>
          <h2 className="font-editorial mt-1.5 text-[24px] font-semibold text-[#22343D]">
            Evening Programme
          </h2>
          <FilmSprocketDivider className="my-3.5 h-5 w-48" />

          <div className="mt-1 flex w-full flex-col gap-2.5 text-left">
            {content.timeline.map((event, idx) => {
              const isSelected = activeReelId === event.id;
              return (
                <button
                  key={event.id}
                  type="button"
                  onClick={() => setActiveReelId(event.id)}
                  className={`group relative flex w-full cursor-pointer items-start gap-3.5 rounded-2xl border p-3.5 text-left transition-all duration-300 ${
                    isSelected
                      ? 'border-[#C4A47C] bg-[#24363F] text-[#FAF6F1] shadow-[0_12px_26px_rgba(22,36,43,0.28)]'
                      : 'border-[#C4A47C]/35 bg-[#FAF6F1]/90 text-[#2A3C45] hover:border-[#C4A47C]/75'
                  }`}
                >
                  {/* Film Reel Index Column */}
                  <div
                    className={`flex shrink-0 flex-col items-center rounded-xl border px-2.5 py-2 ${
                      isSelected
                        ? 'border-[#F2B8B8]/45 bg-[#1B2A31] text-[#F2B8B8]'
                        : 'border-[#C4A47C]/35 bg-[#F2EAE0] text-[#7C5F47]'
                    }`}
                  >
                    <span className="font-ui text-[8.5px] font-semibold tracking-[0.18em] uppercase">
                      Reel 0{idx + 1}
                    </span>
                    <span
                      className={`font-editorial mt-0.5 text-[12px] font-semibold whitespace-nowrap ${
                        isSelected ? 'text-[#FAF6F1]' : 'text-[#23353E]'
                      }`}
                    >
                      {event.time}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3
                      className={`font-editorial text-[16px] font-semibold ${
                        isSelected ? 'text-[#FAF6F1]' : 'text-[#22343D]'
                      }`}
                    >
                      {event.title}
                    </h3>
                    <p
                      className={`font-ui mt-0.5 text-[11.5px] leading-relaxed ${
                        isSelected ? 'text-[#D3E0E5]' : 'text-[#556A73]'
                      }`}
                    >
                      {event.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </CinemaAtelierSection>

      {/* CHAPTER 5: PREMIERE DRESS CODE */}
      <CinemaAtelierSection id="lumiere-attire" editSection="attire">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#7A6453] uppercase">
            Wardrobe Direction
          </p>
          <h2 className="font-editorial mt-1.5 text-[23px] font-semibold text-[#22343D]">
            {content.dressCodeTitle}
          </h2>
          <p className="font-ui mt-2.5 text-[12.5px] leading-relaxed text-[#4E626B]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-5 grid w-full grid-cols-5 gap-2">
            {ATTIRE_PALETTE_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex flex-col items-center">
                <div
                  className="h-12 w-full rounded-xl border border-[#C4A47C]/55 shadow-sm"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-ui mt-1.5 text-center text-[9.5px] leading-tight font-medium text-[#4A5E67]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </CinemaAtelierSection>

      {/* CHAPTER 6: GUEST RESIDENCES (TRAVEL & STAY — NO BOOKING CODE) */}
      <CinemaAtelierSection id="lumiere-stay" editSection="stay">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#7A6453] uppercase">
            Travel &amp; Accommodations
          </p>
          <h2 className="font-editorial mt-1.5 text-[23px] font-semibold text-[#22343D]">
            Guest Residences
          </h2>
          <p className="font-ui mt-2 text-[12.5px] leading-relaxed text-[#4E626B]">
            {content.stayIntro}
          </p>

          <div className="mt-4 flex w-full flex-col gap-3 text-left">
            {content.hotels.map((hotel) => (
              <div
                key={hotel.id}
                className="rounded-2xl border border-[#C4A47C]/45 bg-[#FAF6F1] p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-editorial text-[16px] font-semibold text-[#22343D]">
                      {hotel.name}
                    </h3>
                    <p className="font-ui mt-0.5 text-[11px] font-medium text-[#8C6A4A]">
                      {hotel.distance}
                    </p>
                  </div>
                  <a
                    href={hotel.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${hotel.name} on map`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C4A47C]/55 bg-[#24363F] text-[#FAF6F1] transition-colors hover:bg-[#314A56]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#F2B8B8]" />
                  </a>
                </div>
                <p className="font-ui mt-2 text-[11.5px] leading-relaxed text-[#52666F]">
                  {hotel.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </CinemaAtelierSection>

      {/* CHAPTER 7: INTERACTIVE 3D DIRECTOR'S CLAPPERBOARD GIFT REVEAL */}
      <CinemaAtelierSection id="lumiere-gift" editSection="gift">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-1.5 text-[#7A6453]">
            <Clapperboard className="h-3.5 w-3.5 text-[#B48A64]" />
            <span className="font-ui text-[10px] font-semibold tracking-[0.26em] uppercase">
              Gift Registry · Interactive Take
            </span>
          </div>
          <h2 className="font-editorial mt-2 text-[21px] leading-snug font-semibold text-[#22343D]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mt-2 text-[12px] leading-relaxed text-[#50646D]">
            {content.giftNote}
          </p>

          {/* Interactive Hinged Clapperboard Trigger */}
          <button
            type="button"
            onClick={() => setClapperSnapped((prev) => !prev)}
            className="group mt-5 flex cursor-pointer flex-col items-center focus:outline-none"
            aria-expanded={clapperSnapped}
          >
            <div className="transition-transform duration-300 group-hover:scale-[1.03] active:scale-[0.98]">
              <ClapperboardSvg
                isSnapped={clapperSnapped}
                monogram={content.monogram}
                sceneLabel={
                  clapperSnapped ? 'TAKE COMPLETE' : 'TAP TO CLAP · REVEAL'
                }
                className="h-40 w-52 drop-shadow-[0_14px_24px_rgba(24,38,46,0.28)]"
              />
            </div>
            <span className="font-ui mt-1 text-[10.5px] font-semibold tracking-[0.2em] text-[#7D5E43] uppercase">
              {clapperSnapped
                ? 'Tap Clapperboard to Reset'
                : 'Tap Clapperboard to Reveal Gift Details'}
            </span>
          </button>

          <AnimatePresence>
            {clapperSnapped && (
              <motion.div
                initial={{ opacity: 0, y: 14, rotateX: -12 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: 8, rotateX: -8 }}
                transition={{ duration: 0.45, ease: EASE_CINEMA }}
                className="mt-4 w-full rounded-2xl border border-[#C4A47C]/60 bg-[#23353E] p-4 text-[#FAF6F1] shadow-[0_14px_30px_rgba(20,33,40,0.3)]"
              >
                <div className="flex items-center justify-center gap-1.5 text-[#F2B8B8]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span className="font-ui text-[10px] font-semibold tracking-[0.2em] uppercase">
                    {content.giftRegistryLabel}
                  </span>
                </div>
                <p className="font-editorial mt-2 text-[14.5px] text-[#FAF6F1]">
                  {content.giftRegistryDetails}
                </p>
                <button
                  type="button"
                  onClick={handleCopyRegistry}
                  className="font-ui mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#C4A47C]/70 bg-[#FAF6F1] px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#22343D] uppercase transition-colors hover:bg-[#EFE6DB]"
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
      </CinemaAtelierSection>

      {/* CHAPTER 8: EMBEDDED CUSTOMIZABLE MULTI-GUEST RSVP */}
      {content.rsvpEnabled && (
        <CinemaAtelierSection id="lumiere-rsvp" editSection="rsvp">
          <div className="mb-4 flex flex-col items-center text-center">
            <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#7A6453] uppercase">
              Reserve Your Premiere Seat
            </p>
            <h2 className="font-editorial mt-1.5 text-[24px] font-semibold text-[#22343D]">
              Kindly Respond
            </h2>
            <p className="font-ui mt-1 text-[11.5px] text-[#5B6F78]">
              {content.rsvpDeadline}
            </p>
          </div>
          <CustomRsvpForm
            templateId={templateId}
            content={content}
            onSubmitRsvp={onSubmitRsvp}
            idPrefix="lumiere-inline"
          />
        </CinemaAtelierSection>
      )}

      {/* CLOSING CINEMA REEL FOOTER & REPLAY OPENING */}
      <footer className="mx-auto mt-2 flex w-full max-w-[430px] flex-col items-center px-4 text-center text-[#FAF6F1]">
        <CinemaReelCrest className="h-12 w-12" />
        <p className="font-editorial mt-3 text-[18px] tracking-[0.14em] uppercase">
          {content.partnerOne} &amp; {content.partnerTwo}
        </p>
        <p className="font-ui mt-1 text-[10.5px] tracking-[0.2em] text-[#D7E4E8] uppercase">
          {content.celebrationDetails}
        </p>
        {onReplayOpening && (
          <button
            type="button"
            onClick={onReplayOpening}
            className="font-ui mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#C4A47C]/65 bg-[#1E2E36]/90 px-4 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#FAF6F1] uppercase shadow-md transition-colors hover:bg-[#2B404B]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#F2B8B8]" />
            Replay Cinema Opening
          </button>
        )}
      </footer>

      {/* FULLSCREEN ARTWORK LIGHTBOX */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#121D22]/90 p-4 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88dvh] w-full max-w-[440px] overflow-hidden rounded-2xl border border-[#C4A47C]/55 bg-[#1B2B33] p-2.5 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close artwork preview"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#152228]/85 text-[#FAF6F1]"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightboxImage.src}
                alt={lightboxImage.caption}
                className="max-h-[76dvh] w-full rounded-xl object-contain"
              />
              <p className="font-editorial mt-2.5 px-2 pb-1 text-center text-[13px] text-[#E8DFD3]">
                {lightboxImage.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
