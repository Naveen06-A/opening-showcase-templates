import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  BookOpen,
  Clock,
  ExternalLink,
  GraduationCap,
  MapPin,
  RotateCcw,
  ScrollText,
  Sparkles,
  Trophy,
} from 'lucide-react';
import type {
  InvitationContent,
  RsvpSubmission,
  SupportedLanguage,
} from '../../../types/invitation';
import { buildMapsUrl } from '../../registry';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';
import { CustomFeaturePhoto } from '../../../components/media/CustomFeaturePhoto';

interface GoldenTasselChaptersProps {
  templateId: string;
  content: InvitationContent;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onOpenRsvp: () => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

const EASE_GRAD: [number, number, number, number] = [0.22, 1, 0.36, 1];

const REGALIA_SWATCHES = [
  { name: 'Regalia Gold', hex: '#C6922B' },
  { name: 'Ivory Scroll', hex: '#FAF4E6' },
  { name: 'Navy Gown', hex: '#1C2538' },
  { name: 'Laurel Sage', hex: '#5D7052' },
  { name: 'Champagne', hex: '#E6CFA0' },
];

const MILESTONE_ICONS = [BookOpen, Award, Trophy, GraduationCap] as const;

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

export const GoldenTasselChapters: React.FC<GoldenTasselChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [capTossCount, setCapTossCount] = useState(0);
  const [isTossing, setIsTossing] = useState(false);
  const [activeYearIdx, setActiveYearIdx] = useState(0);
  const [medallionFlipped, setMedallionFlipped] = useState(false);
  const [diplomaUnrolled, setDiplomaUnrolled] = useState(false);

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
  const safeYearIdx = Math.min(activeYearIdx, Math.max(0, milestones.length - 1));
  const activeMilestone = milestones[safeYearIdx];

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  const handleTossCap = () => {
    setCapTossCount((prev) => prev + 1);
    setIsTossing(true);
    window.setTimeout(() => setIsTossing(false), 900);
  };

  return (
    <div className="relative z-10 w-full bg-gradient-to-b from-[#EFE5D0] via-[#FAF5E8] to-[#F2E8D2] text-[#241D14]">
      <div
        aria-hidden="true"
        className="pointer-events-none h-8 w-full bg-gradient-to-b from-[#E7DAC0] to-transparent"
      />

      <div className="mx-auto flex w-full max-w-xl flex-col gap-7 px-4 pt-3 pb-24 sm:px-6">
        {/* ============================================================
            1. INTERACTIVE 3D MORTARBOARD CAP-TOSS STAGE & COUNTDOWN
            ============================================================ */}
        <section
          data-edit-section="countdown"
          className="relative overflow-hidden rounded-[26px] border border-[#D9BE82] bg-[#FAF5E8] shadow-[0_18px_40px_rgba(68,46,12,0.14)]"
        >
          <div className="relative overflow-hidden bg-gradient-to-b from-[#1E2230] via-[#2C282B] to-[#4A3820] px-5 pt-6 pb-8 text-center text-[#FAF5E8]">
            {/* Sunset Halo Ring from Opening Video */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-10 left-1/2 h-36 w-36 -translate-x-1/2 rounded-full border border-[#E8BE5B]/45 shadow-[0_0_48px_rgba(232,190,91,0.34)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-14 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full border border-[#F6DE99]/35"
            />

            <p className="font-ui relative z-10 text-[10px] font-bold tracking-[0.26em] text-[#F2CF76] uppercase">
              {content.monogram} · COMMENCEMENT COUNTDOWN
            </p>
            <h2 className="font-editorial relative z-10 mt-1 text-2xl font-semibold text-[#FFFDF7] sm:text-[26px]">
              {content.familiesLineOne}
            </h2>
            <p className="font-editorial relative z-10 mt-0.5 text-sm italic text-[#EEDDB8]">
              {content.familiesLineTwo}
            </p>

            {/* Interactive 3D Mortarboard Launch Stage */}
            <div className="origami-3d-stage relative z-10 mt-5 flex h-28 flex-col items-center justify-center">
              <AnimatePresence>
                {isTossing && (
                  <motion.div
                    key={`burst-${capTossCount}`}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: [0, 1, 0], scale: [0.6, 1.35, 1.6] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.85, ease: EASE_GRAD }}
                    aria-hidden="true"
                    className="pointer-events-none absolute h-24 w-24 rounded-full border-2 border-[#F2CF76]/75 shadow-[0_0_28px_rgba(242,207,118,0.65)]"
                  />
                )}
              </AnimatePresence>

              <motion.button
                type="button"
                onClick={handleTossCap}
                aria-label="Toss graduation cap into the air"
                animate={
                  isTossing
                    ? {
                        y: [-4, -42, 0],
                        rotateX: [0, 32, 0],
                        rotateZ: [0, -18, 12, 0],
                        scale: [1, 1.12, 1],
                      }
                    : { y: 0, rotateX: 0, rotateZ: 0, scale: 1 }
                }
                transition={{ duration: 0.82, ease: EASE_GRAD }}
                className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2CF76]"
              >
                <div className="animate-grad-cap-3d">
                  <svg
                    width="104"
                    height="64"
                    viewBox="0 0 104 64"
                    fill="none"
                    aria-hidden="true"
                    className="drop-shadow-[0_12px_18px_rgba(0,0,0,0.48)]"
                  >
                    {/* Mortarboard top diamond */}
                    <polygon
                      points="52,6 98,22 52,38 6,22"
                      fill="#1B1F2C"
                      stroke="#E2B652"
                      strokeWidth="1.6"
                    />
                    <polygon points="52,6 98,22 52,38" fill="#2A2F42" opacity="0.65" />
                    {/* Cap crown */}
                    <path
                      d="M27,29 L27,45 C27,51 38,55 52,55 C66,55 77,51 77,45 L77,29 L52,38 Z"
                      fill="#151822"
                      stroke="#C6922B"
                      strokeWidth="1.2"
                    />
                    {/* Gold button + flowing tassel */}
                    <circle cx="52" cy="22" r="3" fill="#F2CF76" />
                    <path
                      d="M52,22 L84,26 L86,44"
                      stroke="#E2B652"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M82,44 L90,44 L92,56 L80,56 Z"
                      fill="#F2CF76"
                    />
                  </svg>
                </div>
              </motion.button>
            </div>

            <button
              type="button"
              onClick={handleTossCap}
              className="font-ui relative z-10 mt-2 inline-flex min-h-[44px] cursor-pointer items-center gap-2 border-b border-[#F2CF76]/60 px-2 text-xs font-semibold tracking-[0.14em] text-[#FFFDF7] uppercase transition-opacity hover:opacity-85"
            >
              <GraduationCap className="h-4 w-4 text-[#F2CF76]" />
              <span>
                {capTossCount > 0
                  ? `Toss Cap Again · ${capTossCount} Cheers`
                  : 'Tap Cap to Toss & Celebrate'}
              </span>
            </button>
          </div>

          {/* Tabular Commencement Countdown */}
          <div className="grid grid-cols-4 divide-x divide-[#E3D3B1] bg-[#FFFDF8] py-4 text-center">
            {[
              { label: 'Days', value: countdown.days },
              { label: 'Hours', value: countdown.hours },
              { label: 'Mins', value: countdown.minutes },
              { label: 'Secs', value: countdown.seconds },
            ].map((unit) => (
              <div key={unit.label} className="px-1">
                <p className="font-editorial text-2xl font-bold tabular-nums text-[#241D14] sm:text-3xl">
                  {String(unit.value).padStart(2, '0')}
                </p>
                <p className="font-ui mt-0.5 text-[10px] font-semibold tracking-[0.18em] text-[#8A6D3B] uppercase">
                  {unit.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            2. ACADEMIC MILESTONES — 3D FLIPPING GOLD HONOR MEDALLION
            ============================================================ */}
        <section
          data-edit-section="story"
          className="relative overflow-hidden rounded-[26px] border border-[#D9BE82] bg-gradient-to-b from-[#232024] via-[#2B2520] to-[#1D1A1C] p-5 text-[#FAF5E8] shadow-[0_18px_42px_rgba(36,24,10,0.22)] sm:p-6"
        >
          <div className="text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#F2CF76] uppercase">
              ACADEMIC JOURNEY
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#FFFDF7] sm:text-[28px]">
              Honors &amp; Milestones
            </h2>
            <p className="font-ui mt-1 text-xs text-[#D9C7A3]">
              Select a year and tap the plaque to flip the 3D honor medallion
            </p>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['story-feature-photo']}
            alt={`${content.partnerOne} graduation milestone portrait`}
            borderClassName="border-[#E2B652]/45"
          />

          {milestones.length > 0 && (
            <>
              <div className="relative mt-5 flex items-center justify-between gap-2 px-1">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-7 left-7 top-1/2 -translate-y-1/2 border-t border-[#E2B652]/45"
                />
                {milestones.map((m, idx) => {
                  const Icon = MILESTONE_ICONS[idx % MILESTONE_ICONS.length];
                  const active = idx === safeYearIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setActiveYearIdx(idx);
                        setMedallionFlipped(false);
                      }}
                      aria-label={`View ${m.title} (${m.year})`}
                      aria-pressed={active}
                      className={`relative z-10 flex min-h-[52px] min-w-[54px] cursor-pointer flex-col items-center justify-center rounded-2xl border px-2 py-1.5 transition-all duration-300 ${
                        active
                          ? 'scale-105 border-[#F2CF76] bg-[#FAF5E8] text-[#241D14] shadow-[0_8px_20px_rgba(0,0,0,0.3)]'
                          : 'border-[#E2B652]/30 bg-[#1B1819]/90 text-[#EAD9B5] hover:border-[#F2CF76]/70'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 ${
                          active ? 'text-[#B88320]' : 'text-[#F2CF76]'
                        }`}
                      />
                      <span className="font-ui mt-0.5 text-[10px] font-bold tabular-nums">
                        {m.year}
                      </span>
                    </button>
                  );
                })}
              </div>

              {activeMilestone && (
                <div className="tarot-3d-stage mt-5">
                  <button
                    type="button"
                    onClick={() => setMedallionFlipped((prev) => !prev)}
                    aria-label={
                      medallionFlipped
                        ? 'Flip milestone plaque to front'
                        : 'Flip milestone plaque to view embossed gold honor seal'
                    }
                    className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2CF76]"
                  >
                    <div
                      style={{
                        transform: medallionFlipped
                          ? 'rotateY(180deg)'
                          : 'rotateY(0deg)',
                      }}
                      className="tarot-3d-inner relative min-h-[214px] w-full"
                    >
                      {/* Front Face */}
                      <div className="tarot-3d-face rounded-2xl border border-[#DFC285] bg-[#FAF5E8] p-5 text-[#241D14] shadow-[0_14px_28px_rgba(0,0,0,0.32)]">
                        <div className="flex items-center justify-between border-b border-[#E5D3AC] pb-2.5">
                          <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#9E6E16] uppercase">
                            {activeMilestone.chapter} · {activeMilestone.year}
                          </span>
                          <span className="font-ui text-[10px] font-semibold tracking-[0.14em] text-[#6B573C] uppercase">
                            Tap to Flip
                          </span>
                        </div>
                        <h3 className="font-editorial mt-3 text-xl font-bold text-[#241D14] sm:text-2xl">
                          {activeMilestone.title}
                        </h3>
                        <p className="font-ui mt-0.5 flex items-center gap-1.5 text-xs font-medium text-[#9E6E16]">
                          <MapPin className="h-3.5 w-3.5 shrink-0" />
                          <span>{activeMilestone.location}</span>
                        </p>
                        <p className="font-editorial mt-3 text-[15px] leading-relaxed text-[#4E3F2B]">
                          {activeMilestone.story}
                        </p>
                      </div>

                      {/* Back Face: Gold Medallion Seal */}
                      <div className="tarot-3d-face tarot-3d-back absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#E2B652] bg-gradient-to-b from-[#F9EED7] to-[#EFE0BE] p-5 text-center text-[#241D14] shadow-[0_14px_28px_rgba(0,0,0,0.32)]">
                        <div className="flex items-center justify-between">
                          <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#8F641B] uppercase">
                            HONOR MEDALLION · {activeMilestone.year}
                          </span>
                          <Award className="h-4 w-4 text-[#B88320]" />
                        </div>

                        <div className="my-auto flex flex-col items-center">
                          <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#C6922B] bg-[#FFFDF7] text-[#B88320] shadow-inner">
                            <GraduationCap className="h-7 w-7" />
                          </div>
                          <p className="font-editorial mt-2 text-lg font-bold text-[#241D14]">
                            {content.partnerOne}
                          </p>
                          <p className="font-ui mt-0.5 text-xs font-medium text-[#7A5922]">
                            {activeMilestone.title} · {activeMilestone.location}
                          </p>
                        </div>

                        <p className="font-ui text-[10px] font-semibold tracking-[0.18em] text-[#8F641B] uppercase">
                          Tap to Return to Story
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
            3. PRE-CEREMONY HONORS RECEPTION
            ============================================================ */}
        <section
          data-edit-section="welcome"
          className="rounded-[26px] border border-[#DFCCA4] bg-[#FFFDF8] p-6 text-center shadow-[0_14px_32px_rgba(68,46,12,0.09)]"
        >
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#C6922B]/55 bg-[#F9EED7] text-[#9E6E16]">
            <Sparkles className="h-5 w-5" />
          </div>
          <p className="font-ui mt-3 text-[10px] font-bold tracking-[0.24em] text-[#9E6E16] uppercase">
            BEFORE THE PROCESSIONAL
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#241D14]">
            {content.welcomeEventTitle}
          </h2>
          <p className="font-ui mt-1.5 text-xs font-semibold text-[#B88320]">
            {content.welcomeEventDate}
          </p>
          <p className="font-editorial mt-1 text-base font-medium text-[#4E3F2B]">
            {content.welcomeEventVenue}
          </p>
          <p className="font-ui mx-auto mt-2.5 max-w-md text-xs leading-relaxed text-[#6E5C45]">
            {content.welcomeEventNote}
          </p>
        </section>

        {/* ============================================================
            4. COMMENCEMENT DAY SCHEDULE
            ============================================================ */}
        <section
          data-edit-section="timeline"
          className="rounded-[26px] border border-[#DFCCA4] bg-[#FFFDF8] p-6 shadow-[0_14px_32px_rgba(68,46,12,0.09)]"
        >
          <div className="text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#9E6E16] uppercase">
              ORDER OF EXERCISES
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#241D14]">
              Ceremony Schedule
            </h2>
          </div>

          <ol className="relative mt-6 space-y-4 before:absolute before:top-3 before:bottom-3 before:left-[17px] before:w-[2px] before:bg-gradient-to-b before:from-[#E2B652] before:via-[#C6922B] before:to-[#7A5922]">
            {content.timeline.map((item) => (
              <li key={item.id} className="relative pl-11">
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 left-2.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#FFFDF8] bg-[#C6922B] shadow"
                />
                <div className="rounded-2xl border border-[#EAE0CA] bg-[#FAF5E8]/60 px-4 py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-editorial text-lg font-semibold text-[#241D14]">
                      {item.title}
                    </h3>
                    <span className="font-ui inline-flex items-center gap-1 text-xs font-bold tabular-nums text-[#9E6E16]">
                      <Clock className="h-3.5 w-3.5" />
                      {item.time}
                    </span>
                  </div>
                  <p className="font-ui mt-1 text-xs leading-relaxed text-[#5E4D36]">
                    {item.subtitle}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ============================================================
            5. REGALIA & COMMENCEMENT ATTIRE
            ============================================================ */}
        <section
          data-edit-section="attire"
          className="rounded-[26px] border border-[#DFCCA4] bg-[#FFFDF8] p-6 text-center shadow-[0_14px_32px_rgba(68,46,12,0.09)]"
        >
          <p className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#9E6E16] uppercase">
            GUEST ATTIRE &amp; PALETTE
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#241D14]">
            {content.dressCodeTitle}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#5E4D36]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-5 grid grid-cols-5 gap-2">
            {REGALIA_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex flex-col items-center">
                <span
                  style={{ backgroundColor: swatch.hex }}
                  className="h-10 w-10 rounded-full border-2 border-white shadow-[0_4px_12px_rgba(36,24,10,0.16)]"
                />
                <span className="font-ui mt-1.5 text-[10px] leading-tight text-[#6E5C45]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            6. CAMPUS DIRECTIONS, PARKING & STAY
            ============================================================ */}
        <section
          data-edit-section="stay"
          className="rounded-[26px] border border-[#DFCCA4] bg-[#FFFDF8] p-6 shadow-[0_14px_32px_rgba(68,46,12,0.09)]"
        >
          <div className="text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#9E6E16] uppercase">
              CAMPUS HALL &amp; ARRIVAL
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#241D14]">
              {content.venueName}
            </h2>
            <p className="font-ui mt-1 text-xs font-medium text-[#8F641B]">
              {content.venueLocation}
            </p>
            <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#5E4D36]">
              {content.stayIntro}
            </p>

            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#241D14] px-5 text-xs font-semibold text-[#FAF5E8] transition-opacity hover:opacity-90"
            >
              <MapPin className="h-3.5 w-3.5 text-[#E2B652]" />
              <span>Open Campus Directions</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} campus photo`}
            borderClassName="border-[#DFCCA4]"
          />

          {content.hotels.length > 0 && (
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {content.hotels.map((hotel) => (
                <a
                  key={hotel.id}
                  href={buildMapsUrl(hotel.name, content.venueLocation, hotel.mapsUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-[#E5D7B8] bg-[#FAF5E8]/60 p-4 transition-colors hover:border-[#C6922B]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-editorial text-base font-bold text-[#241D14]">
                        {hotel.name}
                      </h3>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#9E6E16] opacity-75 transition-opacity group-hover:opacity-100" />
                    </div>
                    <p className="font-ui mt-0.5 text-[11px] font-semibold text-[#B88320]">
                      {hotel.distance}
                    </p>
                    <p className="font-ui mt-1.5 text-xs leading-relaxed text-[#5E4D36]">
                      {hotel.note}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>

        {/* ============================================================
            7. INTERACTIVE 3D UNROLLABLE GOLDEN DIPLOMA SCROLL
            ============================================================ */}
        <section
          data-edit-section="gift"
          className="origami-3d-stage rounded-[26px] border border-[#D9BE82] bg-gradient-to-b from-[#F9EED7] to-[#FFFDF8] p-6 text-center shadow-[0_16px_34px_rgba(68,46,12,0.1)]"
        >
          <p className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#9E6E16] uppercase">
            GRADUATION WISHES &amp; FUTURE FUND
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#241D14]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#5E4D36]">
            {content.giftNote}
          </p>

          <div className="mt-5 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setDiplomaUnrolled((prev) => !prev)}
              aria-expanded={diplomaUnrolled}
              className="flex min-h-[48px] w-full max-w-sm cursor-pointer items-center justify-center gap-2.5 rounded-2xl border border-[#C6922B] bg-[#B88320] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#FFFDF7] uppercase shadow-[0_8px_20px_rgba(150,104,19,0.28)] transition-transform active:scale-[0.98]"
            >
              <ScrollText className="h-4 w-4 text-[#FAF0D4]" />
              <span>
                {diplomaUnrolled
                  ? 'Roll Diploma Scroll Closed'
                  : 'Unroll Golden Diploma Scroll'}
              </span>
            </button>

            <motion.div
              initial={false}
              animate={{
                opacity: diplomaUnrolled ? 1 : 0,
                rotateX: diplomaUnrolled ? 0 : -48,
                scaleY: diplomaUnrolled ? 1 : 0.72,
                height: diplomaUnrolled ? 'auto' : 0,
              }}
              transition={{ duration: 0.54, ease: EASE_GRAD }}
              style={{ transformOrigin: 'top center' }}
              className="w-full max-w-sm overflow-hidden"
            >
              <div className="mt-3 rounded-2xl border-2 border-[#D4B062] bg-[#FFFDF6] p-5 text-center shadow-inner">
                <p className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#8F641B] uppercase">
                  NEXT CHAPTER TRIBUTE
                </p>
                <p className="font-editorial mt-1.5 text-lg font-bold text-[#241D14]">
                  {content.giftRegistryLabel}
                </p>
                <p className="font-ui mt-1.5 text-xs leading-relaxed text-[#5E4D36]">
                  {content.giftRegistryDetails}
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ============================================================
            8. CUSTOMIZABLE MULTI-GUEST GRADUATION RSVP
            ============================================================ */}
        <section
          data-edit-section="rsvp"
          className="rounded-[26px] border border-[#DFCCA4] bg-[#FFFDF8] p-5 shadow-[0_18px_38px_rgba(68,46,12,0.12)] sm:p-6"
        >
          <div className="mb-5 text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#9E6E16] uppercase">
              CELEBRATE WITH US · RSVP
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#241D14] sm:text-3xl">
              Reserve Your Seat on the Quad
            </h2>
            <p className="font-ui mt-1 text-xs font-medium text-[#B88320]">
              {content.rsvpDeadline}
            </p>
          </div>

          {content.rsvpEnabled ? (
            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="golden-tassel-rsvp"
            />
          ) : (
            <p className="font-ui rounded-xl border border-dashed border-[#DFCCA4] py-5 text-center text-xs text-[#78664E]">
              RSVP responses are currently paused by the host.
            </p>
          )}

          {onReplayOpening && (
            <div className="mt-6 flex justify-center border-t border-[#ECE1C8] pt-5">
              <button
                type="button"
                onClick={onReplayOpening}
                className="font-ui inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#C6922B]/50 bg-[#F9EED7] px-4 text-xs font-semibold text-[#241D14] transition-opacity hover:opacity-85"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#9E6E16]" />
                <span>Replay Commencement Opening</span>
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
