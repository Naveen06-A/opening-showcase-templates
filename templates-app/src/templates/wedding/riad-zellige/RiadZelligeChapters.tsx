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
  RIAD_ZELLIGE_ARTWORK_ASSETS,
  buildMapsUrl,
} from '../../registry';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';
import {
  MoorishBrassLanternSvg,
  ZelligeStarCrest,
  ZelligeTileDivider,
} from './RiadZelligeArtwork';

interface RiadZelligeChaptersProps {
  templateId: string;
  content: InvitationContent;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onOpenRsvp: () => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

const EASE_RIAD = [0.22, 1, 0.36, 1] as const;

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

const RiadMosaicSection: React.FC<{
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
          : { opacity: 0, y: 26, rotateX: -6, scale: 0.985 }
      }
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.72, ease: EASE_RIAD }}
      style={{ transformPerspective: 1100 }}
      className={`relative mx-auto w-full max-w-[430px] overflow-hidden rounded-[26px] border border-[#D4C3A8] bg-gradient-to-b from-[#FCF8F1] via-[#F9F3E9] to-[#F3E9D9] px-5 py-7 text-[#173252] shadow-[0_22px_50px_rgba(20,52,92,0.18)] ${className}`}
    >
      {/* Subtle geometric Moroccan mosaic top hairline accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-[linear-gradient(90deg,#1A4B84_0%,#1A4B84_25%,#E3A02B_25%,#E3A02B_50%,#C45735_50%,#C45735_75%,#1C7A6E_75%,#1C7A6E_100%)] opacity-85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 rounded-[19px] border border-[#1A4B84]/16"
      />
      <div className="relative z-10">{children}</div>
    </motion.section>
  );
};

const COUNTDOWN_TILE_COLORS = [
  'from-[#1A4B84] to-[#123661] border-[#E3A02B]/70',
  'from-[#1C7A6E] to-[#135A51] border-[#E3A02B]/70',
  'from-[#C45735] to-[#983F23] border-[#F0C872]/70',
  'from-[#D69224] to-[#A96F14] border-[#FCE6AE]/75',
];

const ATTIRE_PALETTE_SWATCHES = [
  { name: 'Majorelle Blue', hex: '#1A4B84' },
  { name: 'Bougainvillea', hex: '#D83C74' },
  { name: 'Saffron Gold', hex: '#E3A02B' },
  { name: 'Riad Emerald', hex: '#1C7A6E' },
  { name: 'Terracotta', hex: '#C45735' },
];

export const RiadZelligeChapters: React.FC<RiadZelligeChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    getCountdownParts(content.weddingIsoDate),
  );
  const [flippedTiles, setFlippedTiles] = useState<Record<string, boolean>>(() => {
    const firstId = content.loveStory[0]?.id;
    return firstId ? { [firstId]: true } : {};
  });
  const [lanternLit, setLanternLit] = useState(false);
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

  const venueMapsUrl = useMemo(
    () =>
      buildMapsUrl(content.venueName, content.venueLocation, content.mapsUrl),
    [content.venueName, content.venueLocation, content.mapsUrl],
  );

  const toggleStoryTile = (id: string) => {
    setFlippedTiles((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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
      {/* CHAPTER 1: FAMILIES & 3D GLAZED ZELLIGE CERAMIC COUNTDOWN */}
      <RiadMosaicSection id="riad-countdown" editSection="countdown">
        <div className="flex flex-col items-center text-center">
          <ZelligeStarCrest className="h-14 w-14" />
          <p className="font-ui mt-2 text-[10px] font-semibold tracking-[0.26em] text-[#C45735] uppercase">
            In The Courtyard Of Joy · Families Of
          </p>
          <p className="font-editorial mt-2 text-[17px] leading-snug font-semibold text-[#173252]">
            {content.familiesLineOne}
          </p>
          <span className="font-script my-0.5 text-[21px] leading-none text-[#D83C74]">
            &amp;
          </span>
          <p className="font-editorial text-[17px] leading-snug font-semibold text-[#173252]">
            {content.familiesLineTwo}
          </p>

          <ZelligeTileDivider className="my-5 h-6 w-52" />

          <p className="font-ui text-[10px] font-semibold tracking-[0.24em] text-[#1A4B84] uppercase">
            Until The Riad Doors Open
          </p>

          {/* 4 Glazed Ceramic Zellige Tile Countdown Blocks */}
          <div className="mt-4 grid w-full grid-cols-4 gap-2">
            {[
              { label: 'Days', value: countdown.days },
              { label: 'Hours', value: countdown.hours },
              { label: 'Mins', value: countdown.minutes },
              { label: 'Secs', value: countdown.seconds },
            ].map((item, idx) => (
              <div
                key={item.label}
                className={`relative overflow-hidden rounded-xl border bg-gradient-to-br px-1 py-3.5 text-[#FBF7F0] shadow-[0_10px_20px_rgba(20,52,92,0.22)] ${COUNTDOWN_TILE_COLORS[idx % COUNTDOWN_TILE_COLORS.length]}`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 -right-2 h-6 w-6 rotate-45 bg-white/15"
                />
                <p className="font-editorial text-[24px] leading-none font-semibold tabular-nums">
                  {String(item.value).padStart(2, '0')}
                </p>
                <p className="font-ui mt-2 text-[9px] font-semibold tracking-[0.18em] text-[#FCE9C0] uppercase">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <p className="font-editorial mt-5 whitespace-pre-line text-[13.5px] leading-relaxed italic text-[#425B78]">
            {content.additionalMessage}
          </p>
        </div>
      </RiadMosaicSection>

      {/* CHAPTER 2: INTERACTIVE 3D FLIPPING MOROCCAN ZELLIGE TILES — OUR STORY */}
      <RiadMosaicSection id="riad-story" editSection="story">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#C45735] uppercase">
            Our Love Story · Interactive Mosaic Tiles
          </p>
          <h2 className="font-editorial mt-1.5 text-[24px] font-semibold text-[#173252]">
            Crafted Tile By Tile
          </h2>
          <p className="font-ui mt-1 text-[11px] text-[#556D88]">
            Tap any glazed Moroccan tile below to flip it open in 3D
          </p>

          {/* Zellige Star Rosette Scene Photo */}
          <button
            type="button"
            onClick={() =>
              setLightboxImage({
                src: RIAD_ZELLIGE_ARTWORK_ASSETS.mosaicStar,
                caption: `${content.partnerOne} & ${content.partnerTwo} — Hand-Cut Zellige Star Mosaic`,
              })
            }
            className="group relative mt-4 aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#D4C3A8] shadow-[0_14px_28px_rgba(20,52,92,0.18)]"
          >
            <img
              src={RIAD_ZELLIGE_ARTWORK_ASSETS.mosaicStar}
              alt="Hand-crafted blue, saffron, and terracotta Moroccan zellige star mosaic"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              loading="lazy"
            />
            <div className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#FBF7F0]/75 bg-[#173252]/80 text-[#FBF7F0] backdrop-blur-sm">
              <Expand className="h-3.5 w-3.5" />
            </div>
          </button>

          {/* 3 Interactive 3D Flipping Zellige Story Tiles */}
          <div className="mt-5 flex w-full flex-col gap-3">
            {content.loveStory.map((chapter, idx) => {
              const isFlipped = Boolean(flippedTiles[chapter.id]);
              const tileThemes = [
                { bg: 'from-[#1A4B84] to-[#123661]', accent: '#E3A02B' },
                { bg: 'from-[#C45735] to-[#983F23]', accent: '#FCE2A6' },
                { bg: 'from-[#1C7A6E] to-[#135A51]', accent: '#F3C972' },
              ];
              const theme = tileThemes[idx % tileThemes.length];
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => toggleStoryTile(chapter.id)}
                  className="tarot-3d-stage h-[176px] w-full cursor-pointer text-left focus:outline-none"
                  aria-expanded={isFlipped}
                >
                  <div
                    className="tarot-3d-inner relative h-full w-full"
                    style={{
                      transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                    }}
                  >
                    {/* FRONT FACE: Glazed Zellige Tile Emblem */}
                    <div
                      className={`tarot-3d-face absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#E3A02B]/70 bg-gradient-to-br p-5 text-center text-[#FBF7F0] shadow-md ${theme.bg}`}
                    >
                      <span
                        className="font-ui text-[9.5px] font-semibold tracking-[0.26em] uppercase"
                        style={{ color: theme.accent }}
                      >
                        Zellige Tile 0{idx + 1} · {chapter.year}
                      </span>
                      <h3 className="font-editorial mt-2 text-[20px] font-semibold">
                        {chapter.title}
                      </h3>
                      <span className="font-ui mt-3 text-[10px] tracking-[0.2em] text-[#FBF7F0]/80 uppercase">
                        Tap Tile to Flip Open
                      </span>
                    </div>

                    {/* BACK FACE: Story Chapter Reveal */}
                    <div className="tarot-3d-face tarot-3d-back absolute inset-0 flex flex-col justify-center rounded-2xl border border-[#1A4B84]/35 bg-[#FFFDF9] p-5 text-left shadow-md">
                      <div className="flex items-center justify-between border-b border-[#E5D8C5] pb-2">
                        <span className="font-ui text-[10px] font-semibold tracking-[0.18em] text-[#C45735] uppercase">
                          Chapter {chapter.chapter} · {chapter.year}
                        </span>
                        <span className="font-ui text-[10px] text-[#1A4B84]">
                          {chapter.location}
                        </span>
                      </div>
                      <h3 className="font-editorial mt-2 text-[17px] font-semibold text-[#173252]">
                        {chapter.title}
                      </h3>
                      <p className="font-ui mt-1.5 line-clamp-3 text-[12px] leading-relaxed text-[#425B78]">
                        {chapter.story}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </RiadMosaicSection>

      {/* CHAPTER 3: FOUNTAIN COURTYARD WELCOME RECEPTION */}
      <RiadMosaicSection id="riad-welcome" editSection="welcome">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#D83C74] uppercase">
            Courtyard Welcome Evening
          </p>
          <h2 className="font-editorial mt-1.5 text-[23px] font-semibold text-[#173252]">
            {content.welcomeEventTitle}
          </h2>

          <button
            type="button"
            onClick={() =>
              setLightboxImage({
                src: RIAD_ZELLIGE_ARTWORK_ASSETS.riadCourtyard,
                caption: `${content.welcomeEventTitle} — ${content.welcomeEventVenue}`,
              })
            }
            className="group relative mt-4 aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#D4C3A8] shadow-[0_14px_28px_rgba(20,52,92,0.18)]"
          >
            <img
              src={RIAD_ZELLIGE_ARTWORK_ASSETS.riadCourtyard}
              alt="Moroccan riad courtyard with marble fountain, lanterns, and magenta bougainvillea"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              loading="lazy"
            />
            <div className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#FBF7F0]/75 bg-[#173252]/80 text-[#FBF7F0] backdrop-blur-sm">
              <Expand className="h-3.5 w-3.5" />
            </div>
          </button>

          <div className="mt-4 w-full rounded-2xl border border-[#DDD0BC] bg-[#FFFDF9] p-4">
            <p className="font-editorial text-[16px] font-semibold text-[#173252]">
              {content.welcomeEventVenue}
            </p>
            <p className="font-ui mt-1 text-[11.5px] font-semibold text-[#C45735]">
              {content.welcomeEventDate}
            </p>
            <p className="font-ui mt-2 text-[12px] leading-relaxed text-[#435D7A]">
              {content.welcomeEventNote}
            </p>

            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui mt-3.5 inline-flex items-center gap-1.5 rounded-xl bg-[#1A4B84] px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#FBF7F0] uppercase transition-colors hover:bg-[#123866]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#E3A02B]" />
              Open Location Map
            </a>
          </div>
        </div>
      </RiadMosaicSection>

      {/* CHAPTER 4: MOORISH ARCHWAY COURTYARD PROGRAMME */}
      <RiadMosaicSection id="riad-timeline" editSection="timeline">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#1A4B84] uppercase">
            Riad Courtyard Schedule
          </p>
          <h2 className="font-editorial mt-1.5 text-[24px] font-semibold text-[#173252]">
            Celebration Programme
          </h2>
          <ZelligeTileDivider className="my-3.5 h-5 w-48" />

          <div className="mt-1 flex w-full flex-col gap-3 text-left">
            {content.timeline.map((event, idx) => (
              <div
                key={event.id}
                className="flex items-start gap-3.5 rounded-2xl border border-[#DDD0BC] bg-[#FFFDF9] p-3.5 shadow-sm"
              >
                <div className="flex shrink-0 flex-col items-center rounded-t-full rounded-b-lg border border-[#E3A02B]/70 bg-[#1A4B84] px-2.5 py-2 text-[#FBF7F0]">
                  <span className="font-ui text-[8.5px] font-semibold tracking-[0.16em] text-[#FCE2A6] uppercase">
                    0{idx + 1}
                  </span>
                  <span className="font-editorial mt-0.5 text-[11.5px] font-semibold whitespace-nowrap">
                    {event.time}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-editorial text-[16px] font-semibold text-[#173252]">
                    {event.title}
                  </h3>
                  <p className="font-ui mt-0.5 text-[11.5px] leading-relaxed text-[#48627F]">
                    {event.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </RiadMosaicSection>

      {/* CHAPTER 5: ATTIRE PALETTE */}
      <RiadMosaicSection id="riad-attire" editSection="attire">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#D83C74] uppercase">
            Courtyard Dress Code
          </p>
          <h2 className="font-editorial mt-1.5 text-[23px] font-semibold text-[#173252]">
            {content.dressCodeTitle}
          </h2>
          <p className="font-ui mt-2.5 text-[12.5px] leading-relaxed text-[#435D7A]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-5 grid w-full grid-cols-5 gap-2">
            {ATTIRE_PALETTE_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex flex-col items-center">
                <div
                  className="h-12 w-full rounded-xl border border-[#D4C3A8] shadow-sm"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-ui mt-1.5 text-center text-[9.5px] leading-tight font-medium text-[#3B5572]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </RiadMosaicSection>

      {/* CHAPTER 6: RIAD STAYS (NO BOOKING CODE) */}
      <RiadMosaicSection id="riad-stay" editSection="stay">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#1A4B84] uppercase">
            Travel &amp; Riads
          </p>
          <h2 className="font-editorial mt-1.5 text-[23px] font-semibold text-[#173252]">
            Sanctuary Stays
          </h2>
          <p className="font-ui mt-2 text-[12.5px] leading-relaxed text-[#435D7A]">
            {content.stayIntro}
          </p>

          <div className="mt-4 flex w-full flex-col gap-3 text-left">
            {content.hotels.map((hotel) => (
              <div
                key={hotel.id}
                className="rounded-2xl border border-[#DDD0BC] bg-[#FFFDF9] p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-editorial text-[16px] font-semibold text-[#173252]">
                      {hotel.name}
                    </h3>
                    <p className="font-ui mt-0.5 text-[11px] font-medium text-[#C45735]">
                      {hotel.distance}
                    </p>
                  </div>
                  <a
                    href={hotel.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${hotel.name} on map`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1A4B84] text-[#FBF7F0] transition-colors hover:bg-[#123866]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#E3A02B]" />
                  </a>
                </div>
                <p className="font-ui mt-2 text-[11.5px] leading-relaxed text-[#48627F]">
                  {hotel.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </RiadMosaicSection>

      {/* CHAPTER 7: INTERACTIVE 3D MOORISH BRASS LANTERN GIFT REVEAL */}
      <RiadMosaicSection id="riad-gift" editSection="gift">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#C45735] uppercase">
            Lantern Blessing Registry
          </p>
          <h2 className="font-editorial mt-2 text-[21px] leading-snug font-semibold text-[#173252]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mt-2 text-[12px] leading-relaxed text-[#48627F]">
            {content.giftNote}
          </p>

          <button
            type="button"
            onClick={() => setLanternLit((prev) => !prev)}
            className="group mt-4 flex cursor-pointer flex-col items-center focus:outline-none"
            aria-expanded={lanternLit}
          >
            <MoorishBrassLanternSvg
              illuminated={lanternLit}
              monogram={content.monogram}
              className="h-44 w-36 transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="font-ui text-[10.5px] font-semibold tracking-[0.2em] text-[#1A4B84] uppercase">
              {lanternLit
                ? 'Lantern Illuminated · Tap to Dim'
                : 'Tap Brass Lantern to Illuminate Gift Details'}
            </span>
          </button>

          <AnimatePresence>
            {lanternLit && (
              <motion.div
                initial={{ opacity: 0, y: 14, rotateX: -10 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.42, ease: EASE_RIAD }}
                className="mt-4 w-full rounded-2xl border border-[#E3A02B]/75 bg-[#173252] p-4 text-[#FBF7F0] shadow-md"
              >
                <div className="flex items-center justify-center gap-1.5 text-[#F3C972]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span className="font-ui text-[10px] font-semibold tracking-[0.2em] uppercase">
                    {content.giftRegistryLabel}
                  </span>
                </div>
                <p className="font-editorial mt-2 text-[14.5px] text-[#FBF7F0]">
                  {content.giftRegistryDetails}
                </p>
                <button
                  type="button"
                  onClick={handleCopyRegistry}
                  className="font-ui mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#E3A02B] px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#173252] uppercase transition-colors hover:bg-[#F0B84B]"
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
      </RiadMosaicSection>

      {/* CHAPTER 8: EMBEDDED CUSTOMIZABLE MULTI-GUEST RSVP */}
      {content.rsvpEnabled && (
        <RiadMosaicSection id="riad-rsvp" editSection="rsvp">
          <div className="mb-4 flex flex-col items-center text-center">
            <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#1A4B84] uppercase">
              Reserve Your Place In The Courtyard
            </p>
            <h2 className="font-editorial mt-1.5 text-[24px] font-semibold text-[#173252]">
              Kindly Respond
            </h2>
            <p className="font-ui mt-1 text-[11.5px] text-[#566F8A]">
              {content.rsvpDeadline}
            </p>
          </div>
          <CustomRsvpForm
            templateId={templateId}
            content={content}
            onSubmitRsvp={onSubmitRsvp}
            idPrefix="riad-inline"
          />
        </RiadMosaicSection>
      )}

      {/* CLOSING FOOTER & REPLAY */}
      <footer className="mx-auto mt-2 flex w-full max-w-[430px] flex-col items-center px-4 text-center text-[#173252]">
        <ZelligeStarCrest className="h-12 w-12" />
        <p className="font-editorial mt-2 text-[18px] tracking-[0.14em] uppercase">
          {content.partnerOne} &amp; {content.partnerTwo}
        </p>
        <p className="font-ui mt-1 text-[10.5px] tracking-[0.2em] text-[#4C6580] uppercase">
          {content.celebrationDetails}
        </p>
        {onReplayOpening && (
          <button
            type="button"
            onClick={onReplayOpening}
            className="font-ui mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#1A4B84]/55 bg-[#FFFDF9]/95 px-4 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#1A4B84] uppercase shadow-sm transition-colors hover:bg-[#EDF3FA]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#C45735]" />
            Replay Mosaic Opening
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F233B]/90 p-4 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88dvh] w-full max-w-[440px] overflow-hidden rounded-2xl border border-[#E3A02B]/65 bg-[#173252] p-2.5 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close image preview"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#0D1E33]/85 text-[#FBF7F0]"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightboxImage.src}
                alt={lightboxImage.caption}
                className="max-h-[76dvh] w-full rounded-xl object-contain"
              />
              <p className="font-editorial mt-2.5 px-2 pb-1 text-center text-[13px] text-[#F3E5CE]">
                {lightboxImage.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
