import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  ExternalLink,
  Gem,
  Heart,
  MapPin,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type {
  InvitationContent,
  RsvpSubmission,
  SupportedLanguage,
} from '../../../types/invitation';
import { buildMapsUrl } from '../../registry';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';
import { CustomFeaturePhoto } from '../../../components/media/CustomFeaturePhoto';

interface StainedHeartChaptersProps {
  templateId: string;
  content: InvitationContent;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onOpenRsvp: () => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

const EASE_CATHEDRAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

const PRISM_MODES = [
  {
    name: 'Ruby Devotion',
    rayBg:
      'radial-gradient(circle at 50% 24%, rgba(206, 46, 68, 0.42) 0%, rgba(219, 178, 92, 0.18) 44%, transparent 74%)',
    accent: '#E25368',
    tiltY: -10,
    tiltX: 6,
  },
  {
    name: 'Sapphire Fidelity',
    rayBg:
      'radial-gradient(circle at 50% 24%, rgba(44, 108, 224, 0.42) 0%, rgba(219, 178, 92, 0.18) 44%, transparent 74%)',
    accent: '#6DA2FF',
    tiltY: 12,
    tiltX: -5,
  },
  {
    name: 'Amber Radiance',
    rayBg:
      'radial-gradient(circle at 50% 24%, rgba(235, 168, 56, 0.45) 0%, rgba(196, 46, 68, 0.18) 44%, transparent 74%)',
    accent: '#F5CE75',
    tiltY: 0,
    tiltX: 8,
  },
];

const GEM_ACCENTS = ['#D6354B', '#3C7CE8', '#E9A842', '#DFC180'] as const;

const CATHEDRAL_SWATCHES = [
  { name: 'Ruby Velvet', hex: '#9F1D2C' },
  { name: 'Royal Sapphire', hex: '#1D4E9E' },
  { name: 'Burnished Gold', hex: '#DBB25C' },
  { name: 'Amber Glass', hex: '#D4852A' },
  { name: 'Velvet Noir', hex: '#230C11' },
];

function computeCountdown(iso: string) {
  const target = new Date(iso).getTime();
  if (Number.isNaN(target)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export const StainedHeartChapters: React.FC<StainedHeartChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [prismIdx, setPrismIdx] = useState(0);
  const [activeLancetIdx, setActiveLancetIdx] = useState(0);
  const [lancetFlipped, setLancetFlipped] = useState(false);
  const [waxSealBroken, setWaxSealBroken] = useState(false);

  useEffect(() => {
    setCountdown(computeCountdown(content.weddingIsoDate));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(content.weddingIsoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [content.weddingIsoDate]);

  const milestones = useMemo(
    () => (content.loveStory.length > 0 ? content.loveStory : []),
    [content.loveStory],
  );

  const safeLancetIdx = Math.min(
    activeLancetIdx,
    Math.max(0, milestones.length - 1),
  );
  const activeMilestone = milestones[safeLancetIdx];
  const activePrism = PRISM_MODES[prismIdx] ?? PRISM_MODES[0];

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  return (
    <div className="relative z-10 w-full bg-gradient-to-b from-[#17060A] via-[#220A10] to-[#140508] text-[#FBF3E4]">
      {/* Seamless dark velvet bridge below the candlelit parchment cover */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-10 w-full bg-gradient-to-b from-[#140508] via-[#1C080D]/80 to-transparent"
      />

      <div className="mx-auto flex w-full max-w-xl flex-col gap-7 px-4 pt-2 pb-24 sm:px-6">
        {/* ============================================================
            1. INTERACTIVE 3D STAINED-GLASS HEART ROSETTE COUNTDOWN
            ============================================================ */}
        <section
          data-edit-section="countdown"
          className="relative overflow-hidden rounded-[26px] border border-[#DBB25C]/40 bg-[#240B11] p-6 text-center shadow-[0_22px_50px_rgba(0,0,0,0.48)]"
        >
          {/* Dynamic Prismatic Sunbeam Wash */}
          <div
            aria-hidden="true"
            style={{ background: activePrism.rayBg }}
            className="pointer-events-none absolute inset-0 transition-all duration-700"
          />

          <div className="relative z-10">
            <p className="font-ui text-[10px] font-bold tracking-[0.28em] text-[#F2CE7D] uppercase">
              {content.monogram} · CATHEDRAL COUNTDOWN
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#FFF8EC] sm:text-[27px]">
              {content.familiesLineOne}
            </h2>
            <p className="font-editorial mt-0.5 text-sm italic text-[#DEC7A9]">
              {content.familiesLineTwo}
            </p>

            {/* Interactive 3D Faceted Stained-Glass Heart Window */}
            <div className="origami-3d-stage mt-5 flex flex-col items-center">
              <motion.button
                type="button"
                onClick={() => setPrismIdx((prev) => (prev + 1) % PRISM_MODES.length)}
                aria-label={`Shift stained glass sunbeam — currently ${activePrism.name}`}
                animate={{
                  rotateY: activePrism.tiltY,
                  rotateX: activePrism.tiltX,
                }}
                transition={{ duration: 0.68, ease: EASE_CATHEDRAL }}
                className="relative flex h-36 w-32 cursor-pointer items-center justify-center rounded-t-[64px] rounded-b-xl border-2 border-[#DBB25C]/75 bg-[#150609]/85 p-3 shadow-[0_14px_34px_rgba(0,0,0,0.55)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2CE7D]"
              >
                {/* Sweeping Prismatic Specular Light */}
                <span
                  aria-hidden="true"
                  className="animate-prism-refract pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />

                <svg
                  viewBox="0 0 120 130"
                  className="h-full w-full drop-shadow-[0_0_14px_rgba(242,206,125,0.45)]"
                  aria-hidden="true"
                >
                  {/* Gothic Arch Lead Frame */}
                  <path
                    d="M12,122 L12,56 Q12,12 60,6 Q108,12 108,56 L108,122 Z"
                    fill="#1A0A0E"
                    stroke="#DBB25C"
                    strokeWidth="2.5"
                  />
                  {/* Upper Crown Amber Facet */}
                  <polygon
                    points="60,12 48,34 60,44 72,34"
                    fill="#E5A23C"
                    stroke="#3C2412"
                    strokeWidth="1.4"
                  />
                  {/* Ruby Upper Heart Lobes */}
                  <path
                    d="M60,54 C48,36 22,40 24,62 C25,74 40,86 60,104 Z"
                    fill={prismIdx === 1 ? '#2A63C9' : '#B81D32'}
                    stroke="#2A150E"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M60,54 C72,36 98,40 96,62 C95,74 80,86 60,104 Z"
                    fill={prismIdx === 2 ? '#E8A538' : '#C9283E'}
                    stroke="#2A150E"
                    strokeWidth="1.8"
                  />
                  {/* Sapphire Inner Heart Wing */}
                  <path
                    d="M27,63 C28,76 42,88 57,100 L54,68 Z"
                    fill={prismIdx === 0 ? '#1F56B8' : '#D4384E'}
                    stroke="#2A150E"
                    strokeWidth="1.6"
                  />
                  {/* Amber Inner Heart Wing */}
                  <path
                    d="M93,63 C92,76 78,88 63,100 L66,68 Z"
                    fill="#F2B84B"
                    stroke="#2A150E"
                    strokeWidth="1.6"
                  />
                  {/* Gold Center Filigree Lead Lines */}
                  <line x1="60" y1="44" x2="60" y2="118" stroke="#DBB25C" strokeWidth="1.4" />
                  <circle cx="60" cy="68" r="5" fill="#FCE5A8" stroke="#DBB25C" strokeWidth="1.2" />
                </svg>
              </motion.button>

              <button
                type="button"
                onClick={() => setPrismIdx((prev) => (prev + 1) % PRISM_MODES.length)}
                className="font-ui mt-3 inline-flex min-h-[44px] cursor-pointer items-center gap-2 border-b border-[#DBB25C]/55 px-2 text-xs font-semibold tracking-[0.16em] text-[#F5D993] uppercase transition-opacity hover:opacity-85"
              >
                <Gem className="h-3.5 w-3.5" style={{ color: activePrism.accent }} />
                <span>Tap Glass to Refract · {activePrism.name}</span>
              </button>
            </div>

            {/* Countdown Numerals */}
            <div className="mt-5 grid grid-cols-4 gap-2 border-t border-[#DBB25C]/25 pt-4">
              {[
                { label: 'Days', value: countdown.days },
                { label: 'Hours', value: countdown.hours },
                { label: 'Mins', value: countdown.minutes },
                { label: 'Secs', value: countdown.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-xl border border-[#DBB25C]/28 bg-[#18070B]/75 py-3"
                >
                  <p className="font-editorial text-2xl font-bold tabular-nums text-[#FFF7E6] sm:text-3xl">
                    {String(unit.value).padStart(2, '0')}
                  </p>
                  <p className="font-ui mt-0.5 text-[10px] font-semibold tracking-[0.18em] text-[#C8A889] uppercase">
                    {unit.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            2. INTERACTIVE 3D CATHEDRAL LANCET CHAPTER RELIQUARY
            ============================================================ */}
        <section
          data-edit-section="story"
          className="rounded-[26px] border border-[#DBB25C]/38 bg-gradient-to-b from-[#290D14] to-[#1D080D] p-5 shadow-[0_20px_46px_rgba(0,0,0,0.45)] sm:p-6"
        >
          <div className="text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#F2CE7D] uppercase">
              OUR YEARS IN LIGHT
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#FFF8EC] sm:text-[28px]">
              Stained-Glass Chronicles
            </h2>
            <p className="font-ui mt-1 text-xs text-[#CCAFA0]">
              Choose a jewel facet and tap the Gothic window to turn the glass
            </p>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['story-feature-photo']}
            alt={`${content.partnerOne} and ${content.partnerTwo} anniversary portrait`}
            borderClassName="border-[#DBB25C]/45"
          />

          {milestones.length > 0 && (
            <>
              {/* Faceted Gemstone Year Selector */}
              <div className="mt-5 grid grid-cols-4 gap-2">
                {milestones.map((m, idx) => {
                  const active = idx === safeLancetIdx;
                  const gemColor = GEM_ACCENTS[idx % GEM_ACCENTS.length];
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setActiveLancetIdx(idx);
                        setLancetFlipped(false);
                      }}
                      aria-pressed={active}
                      className={`flex min-h-[48px] cursor-pointer flex-col items-center justify-center rounded-xl border px-1.5 py-2 transition-all duration-300 ${
                        active
                          ? 'border-[#F2CE7D] bg-[#3B141D] text-[#FFF8EC] shadow-[0_8px_18px_rgba(0,0,0,0.35)]'
                          : 'border-[#DBB25C]/25 bg-[#19070B]/80 text-[#C8A994] hover:border-[#DBB25C]/60'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: gemColor }}
                        className="h-2.5 w-2.5 rotate-45 rounded-[2px]"
                      />
                      <span className="font-ui mt-1 text-[11px] font-bold tabular-nums">
                        {m.year}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* 3D Flipping Cathedral Lancet Card */}
              {activeMilestone && (
                <div className="tarot-3d-stage mt-5">
                  <button
                    type="button"
                    onClick={() => setLancetFlipped((prev) => !prev)}
                    aria-label={
                      lancetFlipped
                        ? 'Turn stained-glass window back to chapter story'
                        : 'Turn stained-glass window to view prism inscription'
                    }
                    className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2CE7D]"
                  >
                    <div
                      style={{
                        transform: lancetFlipped
                          ? 'rotateY(180deg)'
                          : 'rotateY(0deg)',
                      }}
                      className="tarot-3d-inner relative min-h-[224px] w-full"
                    >
                      {/* Front Face: Illuminated Parchment Lancet */}
                      <div className="tarot-3d-face rounded-t-[44px] rounded-b-2xl border-2 border-[#DBB25C]/70 bg-gradient-to-b from-[#FAF0DD] to-[#F3E2C5] p-6 text-[#2C0E14] shadow-[0_16px_34px_rgba(0,0,0,0.45)]">
                        <div className="flex items-center justify-between border-b border-[#C69E56]/45 pb-2.5">
                          <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#9F1D2C] uppercase">
                            PANE {activeMilestone.chapter} · {activeMilestone.year}
                          </span>
                          <span className="font-ui text-[10px] font-semibold tracking-[0.14em] text-[#7D5A22] uppercase">
                            Tap to Turn
                          </span>
                        </div>
                        <h3 className="font-editorial mt-3 text-xl font-bold text-[#2C0E14] sm:text-2xl">
                          {activeMilestone.title}
                        </h3>
                        <p className="font-ui mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-[#1D4E9E]">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#9F1D2C]" />
                          <span>{activeMilestone.location}</span>
                        </p>
                        <p className="font-editorial mt-3 text-[15px] leading-relaxed text-[#4C262B]">
                          {activeMilestone.story}
                        </p>
                      </div>

                      {/* Back Face: Deep Velvet & Gold Cathedral Prism Crest */}
                      <div className="tarot-3d-face tarot-3d-back absolute inset-0 flex flex-col justify-between rounded-t-[44px] rounded-b-2xl border-2 border-[#F2CE7D] bg-[radial-gradient(circle_at_50%_30%,#4D1622_0%,#240A10_68%,#160509_100%)] p-6 text-center text-[#FBF3E4] shadow-[0_16px_34px_rgba(0,0,0,0.5)]">
                        <p className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#F2CE7D] uppercase">
                          PRISM INSCRIPTION · {activeMilestone.year}
                        </p>

                        <div className="my-auto">
                          <Heart className="mx-auto h-7 w-7 text-[#F2CE7D]" />
                          <p className="font-script mt-2 text-3xl text-[#FFF7E6]">
                            {content.partnerOne} &amp; {content.partnerTwo}
                          </p>
                          <p className="font-editorial mt-1 text-base italic text-[#E7D0B0]">
                            “{activeMilestone.title}”
                          </p>
                        </div>

                        <p className="font-ui text-[10px] font-semibold tracking-[0.2em] text-[#DBB25C] uppercase">
                          Tap to Return
                        </p>
                      </div>
                    </div>
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        {/* ============================================================
            3. CANDLELIT CLOISTER WELCOME RECEPTION
            ============================================================ */}
        <section
          data-edit-section="welcome"
          className="relative overflow-hidden rounded-[26px] border border-[#DBB25C]/40 bg-[#270D13] p-6 text-center shadow-[0_16px_38px_rgba(0,0,0,0.4)]"
        >
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#DBB25C]/65 bg-[#3B131D] text-[#F2CE7D]">
            <Sparkles className="h-5 w-5" />
          </div>
          <p className="font-ui mt-3 text-[10px] font-bold tracking-[0.26em] text-[#F2CE7D] uppercase">
            CANDLELIT PRELUDE
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#FFF8EC]">
            {content.welcomeEventTitle}
          </h2>
          <p className="font-ui mt-1.5 text-xs font-semibold text-[#E88A95]">
            {content.welcomeEventDate}
          </p>
          <p className="font-editorial mt-1 text-base text-[#F0DFC2]">
            {content.welcomeEventVenue}
          </p>
          <p className="font-ui mx-auto mt-2.5 max-w-md text-xs leading-relaxed text-[#C9AFA0]">
            {content.welcomeEventNote}
          </p>
        </section>

        {/* ============================================================
            4. CATHEDRAL BELL-CHIME EVENING SCHEDULE
            ============================================================ */}
        <section
          data-edit-section="timeline"
          className="rounded-[26px] border border-[#DBB25C]/36 bg-[#240B11] p-6 shadow-[0_16px_38px_rgba(0,0,0,0.42)]"
        >
          <div className="text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#F2CE7D] uppercase">
              EVENING ORDER OF CELEBRATION
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#FFF8EC]">
              Anniversary Gala Schedule
            </h2>
          </div>

          <ol className="relative mt-6 space-y-4 before:absolute before:top-3 before:bottom-3 before:left-[17px] before:w-[1.5px] before:bg-gradient-to-b before:from-[#D6354B] before:via-[#DBB25C] before:to-[#3C7CE8]">
            {content.timeline.map((item, idx) => (
              <li key={item.id} className="relative pl-11">
                <span
                  aria-hidden="true"
                  style={{
                    backgroundColor: GEM_ACCENTS[idx % GEM_ACCENTS.length],
                  }}
                  className="absolute top-3 left-2.5 h-3.5 w-3.5 rotate-45 rounded-[2px] border border-[#FBF3E4]/80 shadow"
                />
                <div className="rounded-2xl border border-[#DBB25C]/25 bg-[#1B070C]/85 px-4 py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-editorial text-lg font-semibold text-[#FFF7E8]">
                      {item.title}
                    </h3>
                    <span className="font-ui inline-flex items-center gap-1 text-xs font-bold tabular-nums text-[#F2CE7D]">
                      <Clock className="h-3.5 w-3.5" />
                      {item.time}
                    </span>
                  </div>
                  <p className="font-ui mt-1 text-xs leading-relaxed text-[#C9AFA0]">
                    {item.subtitle}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ============================================================
            5. BLACK TIE & JEWEL-TONE VELVET DRESS CODE
            ============================================================ */}
        <section
          data-edit-section="attire"
          className="rounded-[26px] border border-[#DBB25C]/36 bg-[#240B11] p-6 text-center shadow-[0_16px_38px_rgba(0,0,0,0.42)]"
        >
          <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#F2CE7D] uppercase">
            GALA ATTIRE
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#FFF8EC]">
            {content.dressCodeTitle}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#C9AFA0]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-5 grid grid-cols-5 gap-2">
            {CATHEDRAL_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex flex-col items-center">
                <span
                  style={{ backgroundColor: swatch.hex }}
                  className="h-9 w-9 rotate-45 rounded-md border border-[#F2CE7D]/65 shadow-[0_6px_14px_rgba(0,0,0,0.45)]"
                />
                <span className="font-ui mt-2.5 text-[10px] leading-tight text-[#D7BEA8]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            6. HISTORIC CLOISTER & ESTATE STAY
            ============================================================ */}
        <section
          data-edit-section="stay"
          className="rounded-[26px] border border-[#DBB25C]/36 bg-[#240B11] p-6 shadow-[0_16px_38px_rgba(0,0,0,0.42)]"
        >
          <div className="text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#F2CE7D] uppercase">
              VENUE &amp; ESTATE STAY
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#FFF8EC]">
              {content.venueName}
            </h2>
            <p className="font-ui mt-1 text-xs font-medium text-[#E8C57B]">
              {content.venueLocation}
            </p>
            <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#C9AFA0]">
              {content.stayIntro}
            </p>

            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#DBB25C] bg-[#DBB25C] px-5 text-xs font-bold text-[#1B070B] transition-opacity hover:opacity-90"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Open Cloister Directions</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} venue photo`}
            borderClassName="border-[#DBB25C]/40"
          />

          {content.hotels.length > 0 && (
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {content.hotels.map((hotel) => (
                <a
                  key={hotel.id}
                  href={buildMapsUrl(hotel.name, content.venueLocation, hotel.mapsUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-[#DBB25C]/28 bg-[#1B070C]/85 p-4 transition-colors hover:border-[#F2CE7D]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-editorial text-base font-bold text-[#FFF7E8]">
                        {hotel.name}
                      </h3>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#F2CE7D] opacity-75 transition-opacity group-hover:opacity-100" />
                    </div>
                    <p className="font-ui mt-0.5 text-[11px] font-semibold text-[#E88A95]">
                      {hotel.distance}
                    </p>
                    <p className="font-ui mt-1.5 text-xs leading-relaxed text-[#C9AFA0]">
                      {hotel.note}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>

        {/* ============================================================
            7. INTERACTIVE 3D BREAKABLE GOLDEN HEART WAX-SEAL LETTER
            ============================================================ */}
        <section
          data-edit-section="gift"
          className="origami-3d-stage rounded-[26px] border border-[#DBB25C]/45 bg-gradient-to-b from-[#2E0E16] to-[#1D080D] p-6 text-center shadow-[0_18px_42px_rgba(0,0,0,0.45)]"
        >
          <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#F2CE7D] uppercase">
            SEALED IN GOLD WAX
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#FFF8EC]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#C9AFA0]">
            {content.giftNote}
          </p>

          <div className="mx-auto mt-5 max-w-sm">
            {/* Crimson Silk Ribbon + Embossed Golden Heart Wax Seal Trigger */}
            <button
              type="button"
              onClick={() => setWaxSealBroken((prev) => !prev)}
              aria-expanded={waxSealBroken}
              className="relative flex min-h-[58px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-[#DBB25C]/75 bg-[#5E111E] px-5 py-3 shadow-[0_10px_26px_rgba(0,0,0,0.45)] transition-transform active:scale-[0.98]"
            >
              {/* Horizontal silk ribbon highlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 bg-gradient-to-r from-[#450A14] via-[#8F192A] to-[#450A14] opacity-90"
              />
              <span className="relative z-10 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#FCE3A2] bg-[radial-gradient(circle_at_35%_30%,#FCE3A2_0%,#C9963A_65%,#8B611D_100%)] text-[#3B1908] shadow-[0_4px_12px_rgba(0,0,0,0.45)]">
                  <Heart className="h-4 w-4 fill-current" />
                </span>
                <span className="font-ui text-xs font-bold tracking-[0.14em] text-[#FFF7E6] uppercase">
                  {waxSealBroken
                    ? 'Reseal Golden Heart Wax'
                    : 'Break Golden Wax Seal'}
                </span>
              </span>
            </button>

            {/* 3D Unfolding Parchment Tribute Letter */}
            <motion.div
              initial={false}
              animate={{
                opacity: waxSealBroken ? 1 : 0,
                rotateX: waxSealBroken ? 0 : -60,
                height: waxSealBroken ? 'auto' : 0,
              }}
              transition={{ duration: 0.58, ease: EASE_CATHEDRAL }}
              style={{ transformOrigin: 'top center' }}
              className="overflow-hidden"
            >
              <div className="mt-3 rounded-2xl border-2 border-[#DBB25C] bg-gradient-to-b from-[#FAF0DD] to-[#F1DFC1] p-5 text-center text-[#2B0E14] shadow-[0_12px_28px_rgba(0,0,0,0.38)]">
                <p className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#9F1D2C] uppercase">
                  ANNIVERSARY TRIBUTE
                </p>
                <p className="font-editorial mt-1.5 text-lg font-bold text-[#2B0E14]">
                  {content.giftRegistryLabel}
                </p>
                <p className="font-ui mt-1.5 text-xs leading-relaxed text-[#572D32]">
                  {content.giftRegistryDetails}
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ============================================================
            8. CUSTOMIZABLE MULTI-GUEST SILVER GALA RSVP
            ============================================================ */}
        <section
          data-edit-section="rsvp"
          className="rounded-[26px] border border-[#DBB25C]/40 bg-[#240B11] p-5 shadow-[0_20px_48px_rgba(0,0,0,0.48)] sm:p-6"
        >
          <div className="mb-5 text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#F2CE7D] uppercase">
              SILVER ANNIVERSARY GALA · RSVP
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#FFF8EC] sm:text-3xl">
              Confirm Your Attendance
            </h2>
            <p className="font-ui mt-1 text-xs font-medium text-[#E88A95]">
              {content.rsvpDeadline}
            </p>
          </div>

          {content.rsvpEnabled ? (
            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="cathedral-rsvp"
            />
          ) : (
            <p className="font-ui rounded-xl border border-dashed border-[#DBB25C]/30 py-5 text-center text-xs text-[#BE9F8A]">
              RSVP responses are currently paused by the hosts.
            </p>
          )}

          {onReplayOpening && (
            <div className="mt-6 flex justify-center border-t border-[#DBB25C]/25 pt-5">
              <button
                type="button"
                onClick={onReplayOpening}
                className="font-ui inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#DBB25C]/45 bg-[#331018] px-4 text-xs font-semibold text-[#FBF3E4] transition-opacity hover:opacity-85"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#F2CE7D]" />
                <span>Replay Stained-Glass Opening</span>
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
