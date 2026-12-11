import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Anchor,
  Camera,
  Cake,
  Clock,
  Compass,
  ExternalLink,
  Heart,
  Home,
  MapPin,
  RotateCcw,
  ScrollText,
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

interface VoyageOfUsChaptersProps {
  templateId: string;
  content: InvitationContent;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onOpenRsvp: () => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

const EASE_VOYAGE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ISLAND_ICONS = [Home, Heart, Camera, Cake] as const;

const COASTAL_SWATCHES = [
  { name: 'Turquoise Sea', hex: '#1E737D' },
  { name: 'Coral Sunset', hex: '#D46252' },
  { name: 'Warm Sand', hex: '#E8CFA6' },
  { name: 'Scroll Linen', hex: '#FAF1E2' },
  { name: 'Lantern Gold', hex: '#D9A14A' },
];

const VOYAGE_STOPS = [
  { label: 'Harbor Departure', xPercent: 18, skyTint: 'from-[#F8A582] via-[#F2C38E] to-[#1E737D]' },
  { label: 'Twin Hearts Reef', xPercent: 42, skyTint: 'from-[#F18F7D] via-[#F5BD88] to-[#196873]' },
  { label: 'Postcard Lagoon', xPercent: 66, skyTint: 'from-[#E87E72] via-[#F5B47A] to-[#165D69]' },
  { label: 'Lantern Arch Cove', xPercent: 84, skyTint: 'from-[#D96D68] via-[#F0A86E] to-[#124F5B]' },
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

export const VoyageOfUsChapters: React.FC<VoyageOfUsChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [boatStopIndex, setBoatStopIndex] = useState(0);
  const [activeIslandIndex, setActiveIslandIndex] = useState(0);
  const [islandFlipped, setIslandFlipped] = useState(false);
  const [scrollUnrolled, setScrollUnrolled] = useState(false);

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

  const safeIslandIndex = Math.min(
    activeIslandIndex,
    Math.max(0, milestones.length - 1),
  );
  const activeMilestone = milestones[safeIslandIndex];
  const currentStop = VOYAGE_STOPS[boatStopIndex] ?? VOYAGE_STOPS[0];

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  const handleSailForward = () => {
    setBoatStopIndex((prev) => (prev + 1) % VOYAGE_STOPS.length);
  };

  return (
    <div className="relative z-10 w-full bg-gradient-to-b from-[#174D58] via-[#F7EFE2] to-[#E6F1EE] text-[#1D3A42]">
      {/* Subtle seamless horizon bridge from the full-bleed sea cover */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-10 w-full bg-gradient-to-b from-[#134652] via-[#1C5D68]/75 to-transparent"
      />

      <div className="mx-auto flex w-full max-w-xl flex-col gap-7 px-4 pt-3 pb-24 sm:px-6">
        {/* ============================================================
            1. INTERACTIVE 3D PAPER BOAT VOYAGE & SUNSET COUNTDOWN
            ============================================================ */}
        <section
          data-edit-section="countdown"
          className="relative overflow-hidden rounded-[26px] border border-[#D8C5A3] bg-[#FFFBF4] shadow-[0_18px_40px_rgba(20,66,76,0.16)]"
        >
          {/* Interactive Sunset Horizon + Sailing 3D Origami Boat Stage */}
          <div
            className={`relative overflow-hidden bg-gradient-to-b ${currentStop.skyTint} px-5 pt-6 pb-8 text-center text-[#FFFBF4]`}
          >
            {/* Glowing Sunset Sun Disc */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-7 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,244,198,0.95)_0%,rgba(252,202,124,0.68)_52%,transparent_74%)]"
            />

            <p className="font-ui relative z-10 text-[10px] font-bold tracking-[0.26em] text-[#FFF6E5]/95 uppercase">
              {content.monogram} · VOYAGE COUNTDOWN
            </p>
            <h2 className="font-editorial relative z-10 mt-1 text-2xl font-semibold text-[#FFFDF8] drop-shadow-[0_2px_8px_rgba(29,58,66,0.35)] sm:text-[26px]">
              {content.familiesLineOne}
            </h2>
            <p className="font-editorial relative z-10 mt-0.5 text-sm italic text-[#FFF4E0]/95">
              {content.familiesLineTwo}
            </p>

            {/* Interactive 3D Origami Paper Boat on Layered Waves */}
            <div className="origami-3d-stage relative z-10 mt-5 h-28 w-full">
              {/* Dashed sea course across the water */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-6 bottom-6 left-6 border-b-2 border-dashed border-[#FFF6E5]/45"
              />

              {/* Moving & 3D-bobbing Origami Boat */}
              <motion.button
                type="button"
                onClick={handleSailForward}
                aria-label={`Sail paper boat forward — currently at ${currentStop.label}`}
                animate={{ left: `${currentStop.xPercent}%` }}
                transition={{ duration: 0.72, ease: EASE_VOYAGE }}
                style={{ transform: 'translateX(-50%)' }}
                className="absolute bottom-5 z-20 flex min-h-[48px] min-w-[84px] -translate-x-1/2 cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <div className="animate-boat-bob-3d">
                  <svg
                    width="82"
                    height="50"
                    viewBox="0 0 82 50"
                    fill="none"
                    aria-hidden="true"
                    className="drop-shadow-[0_10px_14px_rgba(12,48,56,0.38)]"
                  >
                    {/* Back sail triangle */}
                    <polygon points="41,4 23,31 59,31" fill="#F4EAD9" />
                    {/* Left sunlit sail facet */}
                    <polygon points="41,4 41,31 24,31" fill="#FFFDF8" />
                    {/* Right shaded sail facet */}
                    <polygon points="41,4 58,31 41,31" fill="#E6D6BF" />
                    {/* Boat hull left */}
                    <polygon points="6,24 41,31 18,45" fill="#F9F2E6" />
                    {/* Boat hull right */}
                    <polygon points="76,24 41,31 64,45" fill="#DFCEB6" />
                    {/* Front hull fold */}
                    <polygon points="18,45 41,31 64,45" fill="#EFE4D2" />
                    {/* Signature crimson heart on starboard bow */}
                    <path
                      d="M57 34.4C57 33.1 58.6 32.6 59.4 33.6C60.2 32.6 61.8 33.1 61.8 34.4C61.8 36.2 59.4 37.8 59.4 37.8C59.4 37.8 57 36.2 57 34.4Z"
                      fill="#C94B3E"
                    />
                  </svg>
                </div>
              </motion.button>

              {/* Animated Foreground Ocean Waves */}
              <svg
                aria-hidden="true"
                viewBox="0 0 420 36"
                preserveAspectRatio="none"
                className="animate-wave-glide pointer-events-none absolute -right-4 bottom-0 -left-4 h-9 w-[calc(100%+2rem)] opacity-90"
              >
                <path
                  d="M0,18 Q35,6 70,18 T140,18 T210,18 T280,18 T350,18 T420,18 L420,36 L0,36 Z"
                  fill="#155763"
                />
                <path
                  d="M0,25 Q35,14 70,25 T140,25 T210,25 T280,25 T350,25 T420,25 L420,36 L0,36 Z"
                  fill="#0E4450"
                />
              </svg>
            </div>

            <button
              type="button"
              onClick={handleSailForward}
              className="font-ui relative z-10 mt-3 inline-flex min-h-[44px] cursor-pointer items-center gap-2 border-b border-[#FFF6E5]/55 px-2 text-xs font-semibold tracking-[0.14em] text-[#FFFBF4] uppercase transition-opacity hover:opacity-85"
            >
              <Compass className="h-3.5 w-3.5 text-[#FCE3B4]" />
              <span>Tap Boat to Sail · {currentStop.label}</span>
            </button>
          </div>

          {/* Crisp Tabular Countdown Row */}
          <div className="grid grid-cols-4 divide-x divide-[#E6DAC6] bg-[#FFFBF4] py-4 text-center">
            {[
              { label: 'Days', value: countdown.days },
              { label: 'Hours', value: countdown.hours },
              { label: 'Mins', value: countdown.minutes },
              { label: 'Secs', value: countdown.seconds },
            ].map((unit) => (
              <div key={unit.label} className="px-1">
                <p className="font-editorial text-2xl font-bold tabular-nums text-[#1D3A42] sm:text-3xl">
                  {String(unit.value).padStart(2, '0')}
                </p>
                <p className="font-ui mt-0.5 text-[10px] font-semibold tracking-[0.18em] text-[#7D6B58] uppercase">
                  {unit.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            2. INTERACTIVE 3D ISLAND-HOPPING MEMORY ARCHIPELAGO
            ============================================================ */}
        <section
          data-edit-section="story"
          className="relative overflow-hidden rounded-[26px] border border-[#BFD8D6] bg-gradient-to-b from-[#165C68] via-[#1C6C78] to-[#14525D] p-5 text-[#FFFBF4] shadow-[0_18px_42px_rgba(16,66,76,0.22)] sm:p-6"
        >
          <div className="text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#FCE3B4] uppercase">
              OUR YEARS TOGETHER
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#FFFDF8] sm:text-[28px]">
              Memory Archipelago
            </h2>
            <p className="font-ui mt-1 text-xs text-[#D3EAE9]">
              Tap an island stop along our dashed sea route to turn the postcard
            </p>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['story-feature-photo']}
            alt={`${content.partnerOne} and ${content.partnerTwo} anniversary memory`}
            borderClassName="border-[#FCE3B4]/45"
          />

          {/* Interactive Island Route Stepper */}
          {milestones.length > 0 && (
            <>
              <div className="relative mt-5 flex items-center justify-between gap-2 px-1">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-7 left-7 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-[#FCE3B4]/45"
                />
                {milestones.map((m, idx) => {
                  const Icon = ISLAND_ICONS[idx % ISLAND_ICONS.length];
                  const active = idx === safeIslandIndex;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setActiveIslandIndex(idx);
                        setIslandFlipped(false);
                      }}
                      aria-label={`Sail to ${m.title} (${m.year})`}
                      aria-pressed={active}
                      className={`relative z-10 flex min-h-[52px] min-w-[52px] cursor-pointer flex-col items-center justify-center rounded-2xl border px-2 py-1.5 transition-all duration-300 ${
                        active
                          ? 'scale-105 border-[#FCE3B4] bg-[#FFFBF4] text-[#1D3A42] shadow-[0_8px_20px_rgba(0,0,0,0.25)]'
                          : 'border-[#FFFBF4]/30 bg-[#124B55]/85 text-[#E4F4F3] hover:border-[#FCE3B4]/70'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 ${
                          active ? 'text-[#C94B3E]' : 'text-[#FCE3B4]'
                        }`}
                      />
                      <span className="font-ui mt-0.5 text-[10px] font-bold tabular-nums">
                        {m.year}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Interactive 3D Flippable Island Postcard */}
              {activeMilestone && (
                <div className="tarot-3d-stage mt-5">
                  <button
                    type="button"
                    onClick={() => setIslandFlipped((prev) => !prev)}
                    aria-label={
                      islandFlipped
                        ? 'Flip postcard to front'
                        : 'Flip island postcard to read keepsake stamp'
                    }
                    className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FCE3B4]"
                  >
                    <div
                      style={{
                        transform: islandFlipped
                          ? 'rotateY(180deg)'
                          : 'rotateY(0deg)',
                      }}
                      className="tarot-3d-inner relative min-h-[214px] w-full"
                    >
                      {/* Front Face: Botanical Parchment Island Card */}
                      <div className="tarot-3d-face rounded-2xl border border-[#E5D3B3] bg-[#FFFBF4] p-5 text-[#1D3A42] shadow-[0_14px_28px_rgba(9,39,46,0.28)]">
                        <div className="flex items-center justify-between border-b border-[#E8DBC5] pb-2.5">
                          <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#C94B3E] uppercase">
                            ISLE {activeMilestone.chapter} · {activeMilestone.year}
                          </span>
                          <span className="font-ui text-[10px] font-semibold tracking-[0.14em] text-[#1E737D] uppercase">
                            Tap to Flip
                          </span>
                        </div>
                        <h3 className="font-editorial mt-3 text-xl font-bold text-[#1D3A42] sm:text-2xl">
                          {activeMilestone.title}
                        </h3>
                        <p className="font-ui mt-0.5 flex items-center gap-1.5 text-xs font-medium text-[#1E737D]">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C94B3E]" />
                          <span>{activeMilestone.location}</span>
                        </p>
                        <p className="font-editorial mt-3 text-[15px] leading-relaxed text-[#465F65]">
                          {activeMilestone.story}
                        </p>
                      </div>

                      {/* Back Face: Vintage Harbor Postmark & Coordinates */}
                      <div className="tarot-3d-face tarot-3d-back absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#D9A14A] bg-[#FBF2E1] p-5 text-[#1D3A42] shadow-[0_14px_28px_rgba(9,39,46,0.28)]">
                        <div className="flex items-center justify-between">
                          <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#8E622B] uppercase">
                            SEA POSTMARK · {activeMilestone.year}
                          </span>
                          <Anchor className="h-4 w-4 text-[#1E737D]" />
                        </div>

                        <div className="my-auto text-center">
                          <p className="font-script text-3xl text-[#C94B3E]">
                            {content.partnerOne} &amp; {content.partnerTwo}
                          </p>
                          <p className="font-editorial mt-1 text-base font-semibold text-[#1D3A42]">
                            “{activeMilestone.title}”
                          </p>
                          <p className="font-ui mt-1 text-xs text-[#5E7377]">
                            Anchored at {activeMilestone.location}
                          </p>
                        </div>

                        <p className="font-ui text-center text-[10px] font-semibold tracking-[0.18em] text-[#1E737D] uppercase">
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
            3. EVENING TOAST / LANTERN PIER WELCOME
            ============================================================ */}
        <section
          data-edit-section="welcome"
          className="relative overflow-hidden rounded-[26px] border border-[#E2CEB0] bg-[#FFFBF4] p-6 text-center shadow-[0_14px_32px_rgba(29,58,66,0.1)]"
        >
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#D9A14A]/60 bg-[#FBF0DA] text-[#C94B3E]">
            <Sparkles className="h-5 w-5" />
          </div>
          <p className="font-ui mt-3 text-[10px] font-bold tracking-[0.24em] text-[#1E737D] uppercase">
            BEFORE THE LANTERNS LIGHT
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1D3A42]">
            {content.welcomeEventTitle}
          </h2>
          <p className="font-ui mt-1.5 text-xs font-semibold text-[#C94B3E]">
            {content.welcomeEventDate}
          </p>
          <p className="font-editorial mt-1 text-base font-medium text-[#2E5058]">
            {content.welcomeEventVenue}
          </p>
          <p className="font-ui mx-auto mt-2.5 max-w-md text-xs leading-relaxed text-[#5C7276]">
            {content.welcomeEventNote}
          </p>
        </section>

        {/* ============================================================
            4. ANNIVERSARY EVENING TIDE SCHEDULE
            ============================================================ */}
        <section
          data-edit-section="timeline"
          className="rounded-[26px] border border-[#D6CEBC] bg-[#FFFBF4] p-6 shadow-[0_14px_32px_rgba(29,58,66,0.1)]"
        >
          <div className="text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#C94B3E] uppercase">
              BY THE TIDE &amp; LANTERN LIGHT
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1D3A42]">
              Anniversary Schedule
            </h2>
          </div>

          <ol className="relative mt-6 space-y-4 before:absolute before:top-3 before:bottom-3 before:left-[17px] before:w-[2px] before:bg-gradient-to-b before:from-[#D9A14A] before:via-[#1E737D] before:to-[#C94B3E]">
            {content.timeline.map((item) => (
              <li key={item.id} className="relative pl-11">
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 left-2.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#FFFBF4] bg-[#1E737D] shadow"
                />
                <div className="rounded-2xl border border-[#EAE0CF] bg-white px-4 py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-editorial text-lg font-semibold text-[#1D3A42]">
                      {item.title}
                    </h3>
                    <span className="font-ui inline-flex items-center gap-1 text-xs font-bold tabular-nums text-[#C94B3E]">
                      <Clock className="h-3.5 w-3.5" />
                      {item.time}
                    </span>
                  </div>
                  <p className="font-ui mt-1 text-xs leading-relaxed text-[#5C7276]">
                    {item.subtitle}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ============================================================
            5. COASTAL SUNSET DRESS CODE
            ============================================================ */}
        <section
          data-edit-section="attire"
          className="rounded-[26px] border border-[#D6CEBC] bg-[#FFFBF4] p-6 text-center shadow-[0_14px_32px_rgba(29,58,66,0.1)]"
        >
          <p className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#1E737D] uppercase">
            WHAT TO WEAR
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1D3A42]">
            {content.dressCodeTitle}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#546B70]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-5 grid grid-cols-5 gap-2">
            {COASTAL_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex flex-col items-center">
                <span
                  style={{ backgroundColor: swatch.hex }}
                  className="h-10 w-10 rounded-full border-2 border-white shadow-[0_4px_12px_rgba(29,58,66,0.18)]"
                />
                <span className="font-ui mt-1.5 text-[10px] leading-tight text-[#5C7276]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            6. SEASIDE SANCTUARY & STAY
            ============================================================ */}
        <section
          data-edit-section="stay"
          className="rounded-[26px] border border-[#D6CEBC] bg-[#FFFBF4] p-6 shadow-[0_14px_32px_rgba(29,58,66,0.1)]"
        >
          <div className="text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#C94B3E] uppercase">
              HARBOR DIRECTIONS &amp; STAY
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1D3A42]">
              {content.venueName}
            </h2>
            <p className="font-ui mt-1 text-xs font-medium text-[#1E737D]">
              {content.venueLocation}
            </p>
            <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#546B70]">
              {content.stayIntro}
            </p>

            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#1E737D] bg-[#1E737D] px-5 text-xs font-semibold text-[#FFFBF4] transition-opacity hover:opacity-90"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Open Cove Directions</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} venue photo`}
            borderClassName="border-[#D8C5A3]"
          />

          {content.hotels.length > 0 && (
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {content.hotels.map((hotel) => (
                <a
                  key={hotel.id}
                  href={buildMapsUrl(hotel.name, content.venueLocation, hotel.mapsUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-[#E5DAC6] bg-white p-4 transition-colors hover:border-[#1E737D]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-editorial text-base font-bold text-[#1D3A42]">
                        {hotel.name}
                      </h3>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#1E737D] opacity-70 transition-opacity group-hover:opacity-100" />
                    </div>
                    <p className="font-ui mt-0.5 text-[11px] font-semibold text-[#C94B3E]">
                      {hotel.distance}
                    </p>
                    <p className="font-ui mt-1.5 text-xs leading-relaxed text-[#5C7276]">
                      {hotel.note}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>

        {/* ============================================================
            7. INTERACTIVE 3D UNTIE-THE-TWINE KEEPSAKE SCROLL
            ============================================================ */}
        <section
          data-edit-section="gift"
          className="origami-3d-stage rounded-[26px] border border-[#DFC79F] bg-gradient-to-b from-[#FBF1DF] to-[#FFFBF4] p-6 text-center shadow-[0_16px_34px_rgba(29,58,66,0.12)]"
        >
          <p className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#C94B3E] uppercase">
            MESSAGE IN A SCROLL
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1D3A42]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#546B70]">
            {content.giftNote}
          </p>

          <div className="mt-5 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setScrollUnrolled((prev) => !prev)}
              aria-expanded={scrollUnrolled}
              className="group relative flex min-h-[48px] w-full max-w-sm cursor-pointer items-center justify-center gap-2.5 rounded-2xl border border-[#C99A58] bg-[#1E737D] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#FFFBF4] uppercase shadow-[0_8px_20px_rgba(30,115,125,0.28)] transition-transform active:scale-[0.98]"
            >
              <ScrollText className="h-4 w-4 text-[#FCE3B4]" />
              <span>
                {scrollUnrolled
                  ? 'Tie Keepsake Scroll Closed'
                  : 'Untie Twine & Unroll Scroll'}
              </span>
            </button>

            <motion.div
              initial={false}
              animate={{
                opacity: scrollUnrolled ? 1 : 0,
                rotateX: scrollUnrolled ? 0 : -45,
                scaleY: scrollUnrolled ? 1 : 0.72,
                height: scrollUnrolled ? 'auto' : 0,
              }}
              transition={{ duration: 0.55, ease: EASE_VOYAGE }}
              style={{ transformOrigin: 'top center' }}
              className="w-full max-w-sm overflow-hidden"
            >
              <div className="mt-3 rounded-2xl border-2 border-[#D4B07A] bg-[#FFF9ED] p-5 text-center shadow-inner">
                <p className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#8E622B] uppercase">
                  KEEPSAKE CAPSULE
                </p>
                <p className="font-editorial mt-1.5 text-lg font-bold text-[#1D3A42]">
                  {content.giftRegistryLabel}
                </p>
                <p className="font-ui mt-1.5 text-xs leading-relaxed text-[#546B70]">
                  {content.giftRegistryDetails}
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ============================================================
            8. CUSTOMIZABLE MULTI-GUEST ANNIVERSARY RSVP
            ============================================================ */}
        <section
          data-edit-section="rsvp"
          className="rounded-[26px] border border-[#D6CEBC] bg-[#FFFBF4] p-5 shadow-[0_18px_38px_rgba(29,58,66,0.14)] sm:p-6"
        >
          <div className="mb-5 text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#1E737D] uppercase">
              SAIL WITH US · RSVP
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1D3A42] sm:text-3xl">
              Reserve Your Place by the Cove
            </h2>
            <p className="font-ui mt-1 text-xs font-medium text-[#C94B3E]">
              {content.rsvpDeadline}
            </p>
          </div>

          {content.rsvpEnabled ? (
            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="voyage-rsvp"
            />
          ) : (
            <p className="font-ui rounded-xl border border-dashed border-[#D6CEBC] py-5 text-center text-xs text-[#6D8186]">
              RSVP responses are currently paused by the hosts.
            </p>
          )}

          {onReplayOpening && (
            <div className="mt-6 flex justify-center border-t border-[#EAE0CF] pt-5">
              <button
                type="button"
                onClick={onReplayOpening}
                className="font-ui inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#1E737D]/45 bg-[#EEF5F3] px-4 text-xs font-semibold text-[#1D3A42] transition-opacity hover:opacity-85"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#1E737D]" />
                <span>Replay Paper Boat Voyage</span>
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
