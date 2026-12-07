import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  Copy,
  Expand,
  MapPin,
  Music,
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
  GRAND_OVERTURE_ARTWORK_ASSETS,
  buildMapsUrl,
} from '../../registry';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';
import {
  BaroqueRibbonDivider,
  OperaChandelierCrest,
  OperaCurtainStageSvg,
} from './GrandOvertureArtwork';

interface GrandOvertureChaptersProps {
  templateId: string;
  content: InvitationContent;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onOpenRsvp: () => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

const EASE_OPERA = [0.22, 1, 0.36, 1] as const;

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

const OperaVelvetSection: React.FC<{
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
      transition={{ duration: 0.72, ease: EASE_OPERA }}
      style={{ transformPerspective: 1100 }}
      className={`relative mx-auto w-full max-w-[430px] overflow-hidden rounded-[26px] border border-[#E2BC6C]/40 bg-gradient-to-b from-[#450D17] via-[#340911] to-[#23060B] px-5 py-7 text-[#FAF2E3] shadow-[0_24px_56px_rgba(14,2,5,0.68)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 rounded-[19px] border border-[#E2BC6C]/22"
      />
      <div className="relative z-10">{children}</div>
    </motion.section>
  );
};

const ATTIRE_PALETTE_SWATCHES = [
  { name: 'Opera Crimson', hex: '#6E0F1D' },
  { name: 'Baroque Gold', hex: '#E2BC6C' },
  { name: 'Velvet Noir', hex: '#1C060A' },
  { name: 'Ivory Satin', hex: '#F6EBD7' },
  { name: 'Ruby Garnet', hex: '#9B1E30' },
];

const MOVEMENT_NAMES = ['Overture', 'Act I', 'Intermezzo', 'Grand Banquet', 'Finale'];

export const GrandOvertureChapters: React.FC<GrandOvertureChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    getCountdownParts(content.weddingIsoDate),
  );
  const [activeActIndex, setActiveActIndex] = useState(0);
  const [curtainsOpen, setCurtainsOpen] = useState(false);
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
    if (activeActIndex >= content.loveStory.length) {
      setActiveActIndex(0);
    }
  }, [activeActIndex, content.loveStory.length]);

  const venueMapsUrl = useMemo(
    () =>
      buildMapsUrl(content.venueName, content.venueLocation, content.mapsUrl),
    [content.venueName, content.venueLocation, content.mapsUrl],
  );

  const activeStory =
    content.loveStory[activeActIndex] ?? content.loveStory[0];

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
      {/* CHAPTER 1: FAMILIES & 3D OPERA BOX MARQUEE COUNTDOWN */}
      <OperaVelvetSection id="overture-countdown" editSection="countdown">
        <div className="flex flex-col items-center text-center">
          <OperaChandelierCrest className="h-14 w-14" />
          <p className="font-ui mt-2 text-[10px] font-semibold tracking-[0.26em] text-[#E2BC6C] uppercase">
            A Royal Gala Presented By The Families Of
          </p>
          <p className="font-editorial mt-2 text-[17px] leading-snug font-semibold text-[#FAF2E3]">
            {content.familiesLineOne}
          </p>
          <span className="font-script my-0.5 text-[21px] leading-none text-[#E2BC6C]">
            &amp;
          </span>
          <p className="font-editorial text-[17px] leading-snug font-semibold text-[#FAF2E3]">
            {content.familiesLineTwo}
          </p>

          <BaroqueRibbonDivider className="my-5 h-6 w-52" />

          <p className="font-ui text-[10px] font-semibold tracking-[0.24em] text-[#F3D792] uppercase">
            Until The Velvet Curtain Rises
          </p>

          {/* 4 Gilded Opera Box Marquee Countdown Plaques */}
          <div className="mt-4 grid w-full grid-cols-4 gap-2">
            {[
              { label: 'Days', value: countdown.days },
              { label: 'Hours', value: countdown.hours },
              { label: 'Mins', value: countdown.minutes },
              { label: 'Secs', value: countdown.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="relative overflow-hidden rounded-xl border border-[#E2BC6C]/65 bg-gradient-to-b from-[#5A111F] via-[#3A0912] to-[#22050A] px-1 py-3.5 shadow-[0_10px_24px_rgba(12,2,5,0.55)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-2 top-0 h-5 bg-[radial-gradient(ellipse_at_top,rgba(255,240,191,0.34),transparent_75%)]"
                />
                <p className="font-editorial relative z-10 text-[24px] leading-none font-semibold text-[#FAF2E3] tabular-nums">
                  {String(item.value).padStart(2, '0')}
                </p>
                <p className="font-ui relative z-10 mt-2 text-[9px] font-semibold tracking-[0.18em] text-[#E2BC6C] uppercase">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <p className="font-editorial mt-5 whitespace-pre-line text-[13.5px] leading-relaxed italic text-[#E8D5B7]">
            {content.additionalMessage}
          </p>
        </div>
      </OperaVelvetSection>

      {/* CHAPTER 2: INTERACTIVE 3D OPERA LIBRETTO / PLAYBILL — OUR STORY */}
      <OperaVelvetSection id="overture-story" editSection="story">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-1.5 text-[#E2BC6C]">
            <Music className="h-3.5 w-3.5" />
            <span className="font-ui text-[10px] font-semibold tracking-[0.26em] uppercase">
              Our Love Story · Three-Act Libretto
            </span>
          </div>
          <h2 className="font-editorial mt-1.5 text-[24px] font-semibold text-[#FAF2E3]">
            The Royal Opera Playbill
          </h2>

          {/* Orchestra & Conductor Stage Still */}
          <button
            type="button"
            onClick={() =>
              setLightboxImage({
                src: GRAND_OVERTURE_ARTWORK_ASSETS.orchestraStage,
                caption: `${content.partnerOne} & ${content.partnerTwo} — Symphonic Stage Overture`,
              })
            }
            className="group relative mt-4 aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#E2BC6C]/50 shadow-[0_16px_34px_rgba(14,2,5,0.62)]"
          >
            <img
              src={GRAND_OVERTURE_ARTWORK_ASSETS.orchestraStage}
              alt="Symphony orchestra beneath crimson velvet stage curtains under golden spotlight"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              loading="lazy"
            />
            <div className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#F3D792]/70 bg-[#24060C]/80 text-[#F3D792] backdrop-blur-sm">
              <Expand className="h-3.5 w-3.5" />
            </div>
          </button>

          {/* 3 Interactive Libretto Act Tabs */}
          <div className="mt-5 grid w-full grid-cols-3 gap-2">
            {content.loveStory.map((chapter, idx) => {
              const isActive = idx === activeActIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setActiveActIndex(idx)}
                  className={`cursor-pointer rounded-xl border px-2 py-2.5 text-center transition-all duration-300 ${
                    isActive
                      ? 'border-[#F3D792] bg-[#E2BC6C] text-[#26080D] shadow-[0_8px_20px_rgba(226,188,108,0.28)]'
                      : 'border-[#E2BC6C]/35 bg-[#29070E]/90 text-[#E8D5B7] hover:border-[#E2BC6C]/75'
                  }`}
                >
                  <span
                    className={`font-ui block text-[8.5px] font-semibold tracking-[0.2em] uppercase ${
                      isActive ? 'text-[#5A111F]' : 'text-[#E2BC6C]'
                    }`}
                  >
                    Act {idx === 0 ? 'I' : idx === 1 ? 'II' : 'III'}
                  </span>
                  <span className="font-editorial mt-0.5 block text-[14px] font-semibold">
                    {chapter.year}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 3D Turning Parchment Libretto Page */}
          {activeStory && (
            <div className="mt-3.5 w-full overflow-hidden rounded-2xl border border-[#E2BC6C]/60 bg-gradient-to-b from-[#FAF2E3] to-[#EFE1C6] p-5 text-left text-[#350B13] shadow-[0_14px_30px_rgba(14,2,5,0.5)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStory.id}
                  initial={{ opacity: 0, rotateY: -22, x: 18 }}
                  animate={{ opacity: 1, rotateY: 0, x: 0 }}
                  exit={{ opacity: 0, rotateY: 22, x: -18 }}
                  transition={{ duration: 0.44, ease: EASE_OPERA }}
                  style={{ transformPerspective: 1000 }}
                >
                  <div className="flex items-center justify-between border-b border-[#C89C4E]/45 pb-2.5">
                    <span className="font-ui text-[10px] font-semibold tracking-[0.2em] text-[#7D1827] uppercase">
                      Act {activeStory.chapter} · {activeStory.year}
                    </span>
                    <span className="font-ui text-[10px] font-medium text-[#8B6225]">
                      {activeStory.location}
                    </span>
                  </div>
                  <h3 className="font-editorial mt-3 text-[19px] font-semibold text-[#350B13]">
                    {activeStory.title}
                  </h3>
                  <p className="font-ui mt-2 text-[12.5px] leading-relaxed text-[#59262E]">
                    {activeStory.story}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </div>
      </OperaVelvetSection>

      {/* CHAPTER 3: CHANDELIER FOYER WELCOME RECEPTION */}
      <OperaVelvetSection id="overture-welcome" editSection="welcome">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#E2BC6C] uppercase">
            Opening Night Prelude
          </p>
          <h2 className="font-editorial mt-1.5 text-[23px] font-semibold text-[#FAF2E3]">
            {content.welcomeEventTitle}
          </h2>

          <button
            type="button"
            onClick={() =>
              setLightboxImage({
                src: GRAND_OVERTURE_ARTWORK_ASSETS.operaHall,
                caption: `${content.welcomeEventTitle} — ${content.welcomeEventVenue}`,
              })
            }
            className="group relative mt-4 aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#E2BC6C]/50 shadow-[0_14px_30px_rgba(14,2,5,0.6)]"
          >
            <img
              src={GRAND_OVERTURE_ARTWORK_ASSETS.operaHall}
              alt="Grand gilded opera auditorium illuminated by crystal chandeliers"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              loading="lazy"
            />
            <div className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#F3D792]/70 bg-[#24060C]/80 text-[#F3D792] backdrop-blur-sm">
              <Expand className="h-3.5 w-3.5" />
            </div>
          </button>

          <div className="mt-4 w-full rounded-2xl border border-[#E2BC6C]/35 bg-[#29070E]/90 p-4">
            <p className="font-editorial text-[16px] font-semibold text-[#FAF2E3]">
              {content.welcomeEventVenue}
            </p>
            <p className="font-ui mt-1 text-[11.5px] font-semibold text-[#E2BC6C]">
              {content.welcomeEventDate}
            </p>
            <p className="font-ui mt-2 text-[12px] leading-relaxed text-[#E4CFAF]">
              {content.welcomeEventNote}
            </p>

            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui mt-3.5 inline-flex items-center gap-1.5 rounded-xl bg-[#E2BC6C] px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#26080D] uppercase transition-colors hover:bg-[#F3D792]"
            >
              <MapPin className="h-3.5 w-3.5" />
              Open Location Map
            </a>
          </div>
        </div>
      </OperaVelvetSection>

      {/* CHAPTER 4: RIBBONED SYMPHONIC PLAYBILL PROGRAMME */}
      <OperaVelvetSection id="overture-timeline" editSection="timeline">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#E2BC6C] uppercase">
            Evening Playbill
          </p>
          <h2 className="font-editorial mt-1.5 text-[24px] font-semibold text-[#FAF2E3]">
            Symphonic Programme
          </h2>
          <BaroqueRibbonDivider className="my-3.5 h-5 w-48" />

          {/* Cream Baroque Playbill Card with Crimson Velvet Ribbon Divider */}
          <div className="mt-1 w-full overflow-hidden rounded-2xl border-2 border-[#E2BC6C]/70 bg-gradient-to-b from-[#FAF2E3] to-[#EFE1C6] text-left text-[#350B13] shadow-[0_14px_32px_rgba(14,2,5,0.52)]">
            {content.timeline.map((event, idx) => (
              <React.Fragment key={event.id}>
                <div className="px-4 py-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-ui text-[9.5px] font-semibold tracking-[0.2em] text-[#8A1C2B] uppercase">
                      {MOVEMENT_NAMES[idx] ?? `Movement 0${idx + 1}`}
                    </span>
                    <span className="font-editorial text-[12.5px] font-semibold text-[#7A541C]">
                      {event.time}
                    </span>
                  </div>
                  <h3 className="font-editorial mt-0.5 text-[16px] font-semibold text-[#350B13]">
                    {event.title}
                  </h3>
                  <p className="font-ui mt-0.5 text-[11.5px] leading-relaxed text-[#5E2C34]">
                    {event.subtitle}
                  </p>
                </div>

                {/* Iconic Crimson Velvet Ribbon Band halfway through the playbill */}
                {idx === 1 ? (
                  <div className="flex items-center justify-center bg-gradient-to-r from-[#5D0B18] via-[#881627] to-[#5D0B18] py-1.5 shadow-inner">
                    <span className="font-ui text-[9px] font-semibold tracking-[0.28em] text-[#F3D792] uppercase">
                      {content.monogram} · Grand Gala Intermission
                    </span>
                  </div>
                ) : idx < content.timeline.length - 1 ? (
                  <div className="mx-4 h-px bg-[#D4B47B]/65" />
                ) : null}
              </React.Fragment>
            ))}
          </div>
        </div>
      </OperaVelvetSection>

      {/* CHAPTER 5: ROYAL GALA DRESS CODE */}
      <OperaVelvetSection id="overture-attire" editSection="attire">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#E2BC6C] uppercase">
            Opera Gala Attire
          </p>
          <h2 className="font-editorial mt-1.5 text-[23px] font-semibold text-[#FAF2E3]">
            {content.dressCodeTitle}
          </h2>
          <p className="font-ui mt-2.5 text-[12.5px] leading-relaxed text-[#E4CFAF]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-5 grid w-full grid-cols-5 gap-2">
            {ATTIRE_PALETTE_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex flex-col items-center">
                <div
                  className="h-12 w-full rounded-xl border border-[#E2BC6C]/60 shadow-md"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-ui mt-1.5 text-center text-[9.5px] leading-tight text-[#DFC8A6]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </OperaVelvetSection>

      {/* CHAPTER 6: GRAND HOTELS (NO BOOKING CODE) */}
      <OperaVelvetSection id="overture-stay" editSection="stay">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#E2BC6C] uppercase">
            Travel &amp; Grand Hotels
          </p>
          <h2 className="font-editorial mt-1.5 text-[23px] font-semibold text-[#FAF2E3]">
            Guest Accommodations
          </h2>
          <p className="font-ui mt-2 text-[12.5px] leading-relaxed text-[#E4CFAF]">
            {content.stayIntro}
          </p>

          <div className="mt-4 flex w-full flex-col gap-3 text-left">
            {content.hotels.map((hotel) => (
              <div
                key={hotel.id}
                className="rounded-2xl border border-[#E2BC6C]/35 bg-[#29070E]/90 p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-editorial text-[16px] font-semibold text-[#FAF2E3]">
                      {hotel.name}
                    </h3>
                    <p className="font-ui mt-0.5 text-[11px] font-medium text-[#E2BC6C]">
                      {hotel.distance}
                    </p>
                  </div>
                  <a
                    href={hotel.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${hotel.name} on map`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E2BC6C]/65 bg-[#450D17] text-[#F3D792] transition-colors hover:bg-[#5E1422]"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                  </a>
                </div>
                <p className="font-ui mt-2 text-[11.5px] leading-relaxed text-[#DEC9AA]">
                  {hotel.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </OperaVelvetSection>

      {/* CHAPTER 7: INTERACTIVE 3D PARTING VELVET CURTAINS GIFT REVEAL */}
      <OperaVelvetSection id="overture-gift" editSection="gift">
        <div className="flex flex-col items-center text-center">
          <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#E2BC6C] uppercase">
            Encore Registry · Interactive Stage
          </p>
          <h2 className="font-editorial mt-2 text-[21px] leading-snug font-semibold text-[#FAF2E3]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mt-2 text-[12px] leading-relaxed text-[#E4CFAF]">
            {content.giftNote}
          </p>

          <button
            type="button"
            onClick={() => setCurtainsOpen((prev) => !prev)}
            className="group mt-4 flex cursor-pointer flex-col items-center focus:outline-none"
            aria-expanded={curtainsOpen}
          >
            <OperaCurtainStageSvg
              curtainsOpen={curtainsOpen}
              monogram={content.monogram}
              className="h-44 w-56 transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <span className="font-ui mt-1 text-[10.5px] font-semibold tracking-[0.2em] text-[#F3D792] uppercase">
              {curtainsOpen
                ? 'Tap Stage to Draw Velvet Curtains'
                : 'Tap Stage to Part Curtains & Reveal Gift'}
            </span>
          </button>

          <AnimatePresence>
            {curtainsOpen && (
              <motion.div
                initial={{ opacity: 0, y: 14, rotateX: -10 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.44, ease: EASE_OPERA }}
                className="mt-4 w-full rounded-2xl border border-[#E2BC6C]/65 bg-[#1D0409] p-4 shadow-[0_14px_30px_rgba(12,2,5,0.7)]"
              >
                <div className="flex items-center justify-center gap-1.5 text-[#F3D792]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span className="font-ui text-[10px] font-semibold tracking-[0.2em] uppercase">
                    {content.giftRegistryLabel}
                  </span>
                </div>
                <p className="font-editorial mt-2 text-[14.5px] text-[#FAF2E3]">
                  {content.giftRegistryDetails}
                </p>
                <button
                  type="button"
                  onClick={handleCopyRegistry}
                  className="font-ui mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#E2BC6C] px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#26080D] uppercase transition-colors hover:bg-[#F3D792]"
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
      </OperaVelvetSection>

      {/* CHAPTER 8: EMBEDDED CUSTOMIZABLE MULTI-GUEST RSVP */}
      {content.rsvpEnabled && (
        <OperaVelvetSection id="overture-rsvp" editSection="rsvp">
          <div className="mb-4 flex flex-col items-center text-center">
            <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#E2BC6C] uppercase">
              Reserve Your Royal Opera Box
            </p>
            <h2 className="font-editorial mt-1.5 text-[24px] font-semibold text-[#FAF2E3]">
              Kindly Respond
            </h2>
            <p className="font-ui mt-1 text-[11.5px] text-[#DEC8A8]">
              {content.rsvpDeadline}
            </p>
          </div>
          <CustomRsvpForm
            templateId={templateId}
            content={content}
            onSubmitRsvp={onSubmitRsvp}
            idPrefix="overture-inline"
          />
        </OperaVelvetSection>
      )}

      {/* CLOSING FOOTER & REPLAY */}
      <footer className="mx-auto mt-2 flex w-full max-w-[430px] flex-col items-center px-4 text-center text-[#FAF2E3]">
        <OperaChandelierCrest className="h-12 w-12" />
        <p className="font-editorial mt-2 text-[18px] tracking-[0.14em] uppercase">
          {content.partnerOne} &amp; {content.partnerTwo}
        </p>
        <p className="font-ui mt-1 text-[10.5px] tracking-[0.2em] text-[#DEC8A8] uppercase">
          {content.celebrationDetails}
        </p>
        {onReplayOpening && (
          <button
            type="button"
            onClick={onReplayOpening}
            className="font-ui mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#E2BC6C]/65 bg-[#380A13]/90 px-4 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#F3D792] uppercase shadow-md transition-colors hover:bg-[#4F101C]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Replay Opera Opening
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#160307]/92 p-4 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88dvh] w-full max-w-[440px] overflow-hidden rounded-2xl border border-[#E2BC6C]/60 bg-[#320B12] p-2.5 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close image preview"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#1C0408]/85 text-[#FAF2E3]"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightboxImage.src}
                alt={lightboxImage.caption}
                className="max-h-[76dvh] w-full rounded-xl object-contain"
              />
              <p className="font-editorial mt-2.5 px-2 pb-1 text-center text-[13px] text-[#E8D5B7]">
                {lightboxImage.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
