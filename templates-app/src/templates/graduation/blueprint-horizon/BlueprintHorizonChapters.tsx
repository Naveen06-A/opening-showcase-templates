import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Box,
  Clock,
  Compass,
  ExternalLink,
  FolderOpen,
  Layers,
  MapPin,
  RotateCcw,
  Ruler,
} from 'lucide-react';
import type {
  InvitationContent,
  RsvpSubmission,
  SupportedLanguage,
} from '../../../types/invitation';
import { buildMapsUrl } from '../../registry';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';
import { CustomFeaturePhoto } from '../../../components/media/CustomFeaturePhoto';

interface BlueprintHorizonChaptersProps {
  templateId: string;
  content: InvitationContent;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onOpenRsvp: () => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

const EASE_DRAFT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const STUDIO_SWATCHES = [
  { name: 'Blueprint Slate', hex: '#1E293B' },
  { name: 'Studio Copper', hex: '#C86428' },
  { name: 'Balsa Sand', hex: '#DDD1BE' },
  { name: 'Drafting White', hex: '#FAF9F6' },
  { name: 'Graphite', hex: '#525B66' },
];

const FLOORPLAN_PINS = [
  { x: '22%', y: '34%', zone: 'Drafting Mezzanine' },
  { x: '68%', y: '28%', zone: 'Timber Workshop' },
  { x: '34%', y: '68%', zone: 'Research Atrium' },
  { x: '76%', y: '66%', zone: 'Glass Pavilion' },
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

export const BlueprintHorizonChapters: React.FC<BlueprintHorizonChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [modelExtruded, setModelExtruded] = useState(true);
  const [activePinIdx, setActivePinIdx] = useState(0);
  const [tubeOpen, setTubeOpen] = useState(false);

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
  const safePinIdx = Math.min(activePinIdx, Math.max(0, milestones.length - 1));
  const activeMilestone = milestones[safePinIdx];

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  return (
    <div className="relative z-10 w-full bg-gradient-to-b from-[#E5E3DD] via-[#F5F3EE] to-[#EAE7E0] text-[#1E293B]">
      <div
        aria-hidden="true"
        className="pointer-events-none h-8 w-full bg-gradient-to-b from-[#DFDDD6] to-transparent"
      />

      <div className="mx-auto flex w-full max-w-xl flex-col gap-7 px-4 pt-3 pb-24 sm:px-6">
        {/* ============================================================
            1. INTERACTIVE 3D ISOMETRIC EXTRUDING PAVILION & COUNTDOWN
            ============================================================ */}
        <section
          data-edit-section="countdown"
          className="relative overflow-hidden rounded-[26px] border border-[#D4CFC6] bg-[#FAF9F6] shadow-[0_18px_40px_rgba(30,41,59,0.12)]"
        >
          <div className="relative overflow-hidden bg-gradient-to-b from-[#172231] via-[#1E2E42] to-[#26384F] px-5 pt-6 pb-8 text-center text-[#FAF9F6]">
            {/* Subtle Architectural Blueprint Grid */}
            <div
              aria-hidden="true"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(250,249,246,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(250,249,246,0.06) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
              className="animate-blueprint-grid-pan pointer-events-none absolute -inset-4"
            />

            <p className="font-mono relative z-10 text-[10px] font-bold tracking-[0.24em] text-[#E69A6B] uppercase">
              {content.monogram} · ELEVATION COUNTDOWN
            </p>
            <h2 className="font-editorial relative z-10 mt-1 text-2xl font-semibold text-[#FAF9F6] sm:text-[26px]">
              {content.familiesLineOne}
            </h2>
            <p className="font-editorial relative z-10 mt-0.5 text-sm italic text-[#CBD5E1]">
              {content.familiesLineTwo}
            </p>

            {/* Interactive 3D Isometric Extruding Pavilion Model */}
            <div className="origami-3d-stage relative z-10 mt-5 flex h-36 items-center justify-center">
              <button
                type="button"
                onClick={() => setModelExtruded((prev) => !prev)}
                aria-label={
                  modelExtruded
                    ? 'Flatten 3D pavilion model to 2D blueprint'
                    : 'Extrude 2D blueprint into 3D architectural model'
                }
                aria-pressed={modelExtruded}
                className="relative flex h-32 w-52 cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E69A6B]"
              >
                {/* Base Drafting Ground Plane */}
                <div
                  style={{
                    transform: 'rotateX(56deg) rotateZ(-32deg)',
                    transformStyle: 'preserve-3d',
                  }}
                  className="relative h-24 w-32 rounded-sm border border-[#E69A6B]/60 bg-[#0F1B29]/80 shadow-[0_18px_28px_rgba(0,0,0,0.4)] transition-all duration-500"
                >
                  {/* Grid Lines on Blueprint Plane */}
                  <div
                    aria-hidden="true"
                    style={{
                      backgroundImage:
                        'linear-gradient(rgba(230,154,107,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(230,154,107,0.22) 1px, transparent 1px)',
                      backgroundSize: '16px 16px',
                    }}
                    className="absolute inset-0"
                  />

                  {/* Main Pavilion Core Extrusion */}
                  <motion.div
                    animate={{
                      translateZ: modelExtruded ? 26 : 2,
                      opacity: 1,
                    }}
                    transition={{ duration: 0.65, ease: EASE_DRAFT }}
                    style={{ transformStyle: 'preserve-3d' }}
                    className={`absolute inset-x-4 inset-y-4 border transition-colors duration-500 ${
                      modelExtruded
                        ? 'border-[#F3D5BE] bg-[#E8DFD1]/95 shadow-[0_18px_22px_rgba(200,100,40,0.28)]'
                        : 'border-[#E69A6B] bg-transparent'
                    }`}
                  />

                  {/* Upper Cantilevered Glass Roof Deck */}
                  <motion.div
                    animate={{
                      translateZ: modelExtruded ? 46 : 4,
                      scale: modelExtruded ? 1.06 : 0.96,
                    }}
                    transition={{ duration: 0.72, ease: EASE_DRAFT }}
                    className={`absolute inset-x-2 inset-y-6 border-2 transition-colors duration-500 ${
                      modelExtruded
                        ? 'border-[#C86428] bg-[#FAF9F6]/92 shadow-[0_12px_20px_rgba(0,0,0,0.32)]'
                        : 'border-dashed border-[#E69A6B]/85 bg-transparent'
                    }`}
                  />
                </div>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setModelExtruded((prev) => !prev)}
              className="font-ui relative z-10 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#E69A6B]/55 bg-[#0F1B29]/85 px-4 text-xs font-semibold text-[#FAF9F6] transition-colors hover:border-[#FAF9F6]"
            >
              {modelExtruded ? (
                <Layers className="h-3.5 w-3.5 text-[#E69A6B]" />
              ) : (
                <Box className="h-3.5 w-3.5 text-[#E69A6B]" />
              )}
              <span>
                {modelExtruded
                  ? '3D Pavilion Extruded · Tap for 2D Blueprint'
                  : '2D Floorplan Mode · Tap to Extrude 3D Model'}
              </span>
            </button>
          </div>

          {/* Crisp Monospace & Editorial Countdown Row */}
          <div className="grid grid-cols-4 divide-x divide-[#E2DDD4] bg-[#FAF9F6] py-4 text-center">
            {[
              { label: 'Days', value: countdown.days },
              { label: 'Hours', value: countdown.hours },
              { label: 'Mins', value: countdown.minutes },
              { label: 'Secs', value: countdown.seconds },
            ].map((unit) => (
              <div key={unit.label} className="px-1">
                <p className="font-editorial text-2xl font-bold tabular-nums text-[#1E293B] sm:text-3xl">
                  {String(unit.value).padStart(2, '0')}
                </p>
                <p className="font-mono mt-0.5 text-[10px] font-semibold tracking-[0.16em] text-[#C86428] uppercase">
                  {unit.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            2. INTERACTIVE 3D FLOORPLAN PIN EXPLORER (STUDIO MILESTONES)
            ============================================================ */}
        <section
          data-edit-section="story"
          className="relative overflow-hidden rounded-[26px] border border-[#D4CFC6] bg-white p-5 shadow-[0_18px_38px_rgba(30,41,59,0.1)] sm:p-6"
        >
          <div className="text-center">
            <p className="font-mono text-[10px] font-bold tracking-[0.24em] text-[#C86428] uppercase">
              STUDIO FLOORPLAN ARCHIVE
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1E293B] sm:text-[28px]">
              Academic Elevations
            </h2>
            <p className="font-ui mt-1 text-xs text-[#64748B]">
              Tap any copper pin on the architectural site plan to inspect each studio milestone
            </p>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['story-feature-photo']}
            alt={`${content.partnerOne} architectural thesis portrait`}
            borderClassName="border-[#D4CFC6]"
          />

          {milestones.length > 0 && activeMilestone && (
            <>
              {/* Interactive Top-Down Architectural Floorplan with Copper Pins */}
              <div
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(30,41,59,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(30,41,59,0.06) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
                className="relative mt-5 h-44 w-full overflow-hidden rounded-2xl border border-[#CFCAC0] bg-[#FAF9F6]"
              >
                {/* Floorplan Room Partitions SVG */}
                <svg
                  viewBox="0 0 400 180"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <rect
                    x="18"
                    y="16"
                    width="364"
                    height="148"
                    fill="none"
                    stroke="#94A3B8"
                    strokeWidth="1.4"
                  />
                  <line x1="185" y1="16" x2="185" y2="164" stroke="#CBD5E1" strokeWidth="1.2" />
                  <line x1="18" y1="92" x2="382" y2="92" stroke="#CBD5E1" strokeWidth="1.2" />
                  <path
                    d="M88,62 L272,50 L136,122 L304,118"
                    fill="none"
                    stroke="#C86428"
                    strokeWidth="1.4"
                    strokeDasharray="4 4"
                    opacity="0.65"
                  />
                </svg>

                {milestones.slice(0, 4).map((m, idx) => {
                  const pin = FLOORPLAN_PINS[idx % FLOORPLAN_PINS.length];
                  const active = idx === safePinIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActivePinIdx(idx)}
                      style={{ left: pin.x, top: pin.y }}
                      aria-label={`Inspect ${m.title} (${m.year})`}
                      aria-pressed={active}
                      className={`absolute z-10 flex min-h-[44px] min-w-[44px] -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-xl border px-2 py-1 transition-all duration-300 ${
                        active
                          ? 'scale-110 border-[#C86428] bg-[#C86428] text-[#FAF9F6] shadow-[0_8px_20px_rgba(200,100,40,0.4)]'
                          : 'border-[#1E293B]/30 bg-white/95 text-[#1E293B] hover:border-[#C86428]'
                      }`}
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      <span className="font-mono text-[9px] font-bold tabular-nums">
                        {m.year}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Architectural Vellum Card */}
              <div className="origami-3d-stage mt-4">
                <AnimatePresence mode="wait">
                  <motion.article
                    key={activeMilestone.id}
                    initial={{ opacity: 0, rotateX: 14, y: 10 }}
                    animate={{ opacity: 1, rotateX: 0, y: 0 }}
                    exit={{ opacity: 0, rotateX: -10, y: -8 }}
                    transition={{ duration: 0.38, ease: EASE_DRAFT }}
                    className="rounded-2xl border border-[#D4CFC6] bg-[#FAF9F6] p-5 text-left"
                  >
                    <div className="flex items-center justify-between border-b border-[#E2DDD4] pb-2.5">
                      <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#C86428] uppercase">
                        {activeMilestone.chapter} · {activeMilestone.year}
                      </span>
                      <Ruler className="h-4 w-4 text-[#64748B]" />
                    </div>
                    <h3 className="font-editorial mt-3 text-xl font-bold text-[#1E293B] sm:text-2xl">
                      {activeMilestone.title}
                    </h3>
                    <p className="font-ui mt-1 flex items-center gap-1.5 text-xs font-medium text-[#C86428]">
                      <Compass className="h-3.5 w-3.5 shrink-0" />
                      <span>{activeMilestone.location}</span>
                    </p>
                    <p className="font-editorial mt-3 text-[15px] leading-relaxed text-[#475569]">
                      {activeMilestone.story}
                    </p>
                  </motion.article>
                </AnimatePresence>
              </div>
            </>
          )}
        </section>

        {/* ============================================================
            3. THESIS EXHIBITION GALLERY PREVIEW
            ============================================================ */}
        <section
          data-edit-section="welcome"
          className="rounded-[26px] border border-[#D4CFC6] bg-[#FAF9F6] p-6 text-center shadow-[0_14px_32px_rgba(30,41,59,0.08)]"
        >
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-[#C86428]/40 bg-[#F9EAE0] text-[#C86428]">
            <Box className="h-5 w-5" />
          </div>
          <p className="font-mono mt-3 text-[10px] font-bold tracking-[0.24em] text-[#C86428] uppercase">
            GALLERY PREVIEW
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1E293B]">
            {content.welcomeEventTitle}
          </h2>
          <p className="font-ui mt-1.5 text-xs font-semibold text-[#C86428]">
            {content.welcomeEventDate}
          </p>
          <p className="font-editorial mt-1 text-base font-medium text-[#334155]">
            {content.welcomeEventVenue}
          </p>
          <p className="font-ui mx-auto mt-2.5 max-w-md text-xs leading-relaxed text-[#64748B]">
            {content.welcomeEventNote}
          </p>
        </section>

        {/* ============================================================
            4. EXHIBITION & PAVILION SCHEDULE
            ============================================================ */}
        <section
          data-edit-section="timeline"
          className="rounded-[26px] border border-[#D4CFC6] bg-white p-6 shadow-[0_14px_32px_rgba(30,41,59,0.08)]"
        >
          <div className="text-center">
            <p className="font-mono text-[10px] font-bold tracking-[0.24em] text-[#C86428] uppercase">
              ELEVATION TIMELINE
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1E293B]">
              Ceremony Schedule
            </h2>
          </div>

          <ol className="relative mt-6 space-y-4 before:absolute before:top-3 before:bottom-3 before:left-[17px] before:w-[2px] before:bg-gradient-to-b before:from-[#1E293B] before:via-[#C86428] before:to-[#94A3B8]">
            {content.timeline.map((item) => (
              <li key={item.id} className="relative pl-11">
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 left-2.5 flex h-4 w-4 items-center justify-center rounded-sm border-2 border-white bg-[#C86428] shadow"
                />
                <div className="rounded-2xl border border-[#E2DDD4] bg-[#FAF9F6] px-4 py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-editorial text-lg font-semibold text-[#1E293B]">
                      {item.title}
                    </h3>
                    <span className="font-mono inline-flex items-center gap-1 text-xs font-bold tabular-nums text-[#C86428]">
                      <Clock className="h-3.5 w-3.5" />
                      {item.time}
                    </span>
                  </div>
                  <p className="font-ui mt-1 text-xs leading-relaxed text-[#525B66]">
                    {item.subtitle}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ============================================================
            5. MODERN ARCHITECTURAL ATTIRE
            ============================================================ */}
        <section
          data-edit-section="attire"
          className="rounded-[26px] border border-[#D4CFC6] bg-[#FAF9F6] p-6 text-center shadow-[0_14px_32px_rgba(30,41,59,0.08)]"
        >
          <p className="font-mono text-[10px] font-bold tracking-[0.24em] text-[#C86428] uppercase">
            MATERIAL PALETTE &amp; ATTIRE
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1E293B]">
            {content.dressCodeTitle}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#525B66]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-5 grid grid-cols-5 gap-2">
            {STUDIO_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex flex-col items-center">
                <span
                  style={{ backgroundColor: swatch.hex }}
                  className="h-10 w-10 rounded-lg border border-black/15 shadow-sm"
                />
                <span className="font-ui mt-1.5 text-[10px] leading-tight text-[#525B66]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            6. PAVILION SITE DIRECTIONS & HOTELS
            ============================================================ */}
        <section
          data-edit-section="stay"
          className="rounded-[26px] border border-[#D4CFC6] bg-white p-6 shadow-[0_14px_32px_rgba(30,41,59,0.08)]"
        >
          <div className="text-center">
            <p className="font-mono text-[10px] font-bold tracking-[0.24em] text-[#C86428] uppercase">
              SITE PLAN &amp; ACCOMMODATIONS
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1E293B]">
              {content.venueName}
            </h2>
            <p className="font-ui mt-1 text-xs font-medium text-[#C86428]">
              {content.venueLocation}
            </p>
            <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#525B66]">
              {content.stayIntro}
            </p>

            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1E293B] px-5 text-xs font-semibold text-[#FAF9F6] transition-opacity hover:opacity-90"
            >
              <MapPin className="h-3.5 w-3.5 text-[#E69A6B]" />
              <span>Open Pavilion Map</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} architectural hall`}
            borderClassName="border-[#D4CFC6]"
          />

          {content.hotels.length > 0 && (
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {content.hotels.map((hotel) => (
                <a
                  key={hotel.id}
                  href={buildMapsUrl(hotel.name, content.venueLocation, hotel.mapsUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-[#DFDAD0] bg-[#FAF9F6] p-4 transition-colors hover:border-[#C86428]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-editorial text-base font-bold text-[#1E293B]">
                        {hotel.name}
                      </h3>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#C86428] opacity-75 transition-opacity group-hover:opacity-100" />
                    </div>
                    <p className="font-mono mt-0.5 text-[11px] font-semibold text-[#C86428]">
                      {hotel.distance}
                    </p>
                    <p className="font-ui mt-1.5 text-xs leading-relaxed text-[#525B66]">
                      {hotel.note}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>

        {/* ============================================================
            7. INTERACTIVE 3D DRAFTING TUBE PORTFOLIO REVEAL
            ============================================================ */}
        <section
          data-edit-section="gift"
          className="origami-3d-stage rounded-[26px] border border-[#D4CFC6] bg-gradient-to-b from-[#1E293B] to-[#131D2B] p-6 text-center text-[#FAF9F6] shadow-[0_18px_36px_rgba(30,41,59,0.2)]"
        >
          <p className="font-mono text-[10px] font-bold tracking-[0.24em] text-[#E69A6B] uppercase">
            STUDIO PORTFOLIO &amp; FUTURE FUND
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#FAF9F6]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#CBD5E1]">
            {content.giftNote}
          </p>

          <div className="mt-5 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setTubeOpen((prev) => !prev)}
              aria-expanded={tubeOpen}
              className="flex min-h-[48px] w-full max-w-sm cursor-pointer items-center justify-center gap-2.5 rounded-2xl border border-[#E69A6B]/70 bg-[#C86428] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#FAF9F6] uppercase shadow-[0_10px_22px_rgba(0,0,0,0.28)] transition-transform active:scale-[0.98]"
            >
              <FolderOpen className="h-4 w-4" />
              <span>
                {tubeOpen
                  ? 'Seal Drafting Tube Closed'
                  : 'Unseal Drafting Tube & Portfolio'}
              </span>
            </button>

            <motion.div
              initial={false}
              animate={{
                opacity: tubeOpen ? 1 : 0,
                rotateX: tubeOpen ? 0 : -44,
                height: tubeOpen ? 'auto' : 0,
              }}
              transition={{ duration: 0.5, ease: EASE_DRAFT }}
              style={{ transformOrigin: 'top center' }}
              className="w-full max-w-sm overflow-hidden"
            >
              <div className="mt-3 rounded-2xl border border-[#E69A6B]/55 bg-[#FAF9F6] p-5 text-center text-[#1E293B]">
                <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#C86428] uppercase">
                  DRAFTING SHEET · SPEC 2026
                </p>
                <p className="font-editorial mt-1.5 text-lg font-bold text-[#1E293B]">
                  {content.giftRegistryLabel}
                </p>
                <p className="font-ui mt-1.5 text-xs leading-relaxed text-[#525B66]">
                  {content.giftRegistryDetails}
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ============================================================
            8. CUSTOMIZABLE MULTI-GUEST ARCHITECTURAL GRADUATION RSVP
            ============================================================ */}
        <section
          data-edit-section="rsvp"
          className="rounded-[26px] border border-[#D4CFC6] bg-white p-5 shadow-[0_18px_38px_rgba(30,41,59,0.12)] sm:p-6"
        >
          <div className="mb-5 text-center">
            <p className="font-mono text-[10px] font-bold tracking-[0.24em] text-[#C86428] uppercase">
              PAVILION EXHIBITION · RSVP
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1E293B] sm:text-3xl">
              Reserve Your Place at the Pavilion
            </h2>
            <p className="font-ui mt-1 text-xs font-medium text-[#C86428]">
              {content.rsvpDeadline}
            </p>
          </div>

          {content.rsvpEnabled ? (
            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="blueprint-horizon-rsvp"
            />
          ) : (
            <p className="font-ui rounded-xl border border-dashed border-[#D4CFC6] py-5 text-center text-xs text-[#64748B]">
              RSVP responses are currently paused by the host.
            </p>
          )}

          {onReplayOpening && (
            <div className="mt-6 flex justify-center border-t border-[#E6E2DA] pt-5">
              <button
                type="button"
                onClick={onReplayOpening}
                className="font-ui inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#C86428]/45 bg-[#F9EAE0] px-4 text-xs font-semibold text-[#1E293B] transition-opacity hover:opacity-85"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#C86428]" />
                <span>Replay Blueprint 3D Extrusion</span>
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
