import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Award,
  Clock,
  ExternalLink,
  HeartPulse,
  MapPin,
  RotateCcw,
  ShieldPlus,
  Stethoscope,
} from 'lucide-react';
import type {
  InvitationContent,
  RsvpSubmission,
  SupportedLanguage,
} from '../../../types/invitation';
import { buildMapsUrl } from '../../registry';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';
import { CustomFeaturePhoto } from '../../../components/media/CustomFeaturePhoto';

interface WhiteCoatChaptersProps {
  templateId: string;
  content: InvitationContent;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onOpenRsvp: () => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

const EASE_CLINICAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

const GALA_SWATCHES = [
  { name: 'Clinical Navy', hex: '#0A2431' },
  { name: 'Surgical Teal', hex: '#168A96' },
  { name: 'Caduceus Gold', hex: '#C89B3C' },
  { name: 'Lab Ivory', hex: '#FBF9F4' },
  { name: 'Midnight', hex: '#121E29' },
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

export const WhiteCoatChapters: React.FC<WhiteCoatChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [matchPulseBoost, setMatchPulseBoost] = useState(false);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [chartFlipped, setChartFlipped] = useState(false);
  const [pocketCardRaised, setPocketCardRaised] = useState(false);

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
  const safeStageIdx = Math.min(activeStageIdx, Math.max(0, milestones.length - 1));
  const activeStage = milestones[safeStageIdx];

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  return (
    <div className="relative z-10 w-full bg-gradient-to-b from-[#061822] via-[#0A222E] to-[#071923] text-[#F7F5EE]">
      <div
        aria-hidden="true"
        className="pointer-events-none h-8 w-full bg-gradient-to-b from-[#061822] to-transparent"
      />

      <div className="mx-auto flex w-full max-w-xl flex-col gap-7 px-4 pt-3 pb-24 sm:px-6">
        {/* ============================================================
            1. INTERACTIVE LIVE ECG PULSE MONITOR & STETHOSCOPE COUNTDOWN
            ============================================================ */}
        <section
          data-edit-section="countdown"
          className="relative overflow-hidden rounded-[26px] border border-[#2CE3EA]/30 bg-[#0C2634] shadow-[0_18px_44px_rgba(0,0,0,0.45)]"
        >
          <div className="relative overflow-hidden px-5 pt-6 pb-7 text-center">
            {/* Subtle Clinical Grid Overlay */}
            <div
              aria-hidden="true"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(44,227,234,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(44,227,234,0.06) 1px, transparent 1px)',
                backgroundSize: '22px 22px',
              }}
              className="pointer-events-none absolute inset-0"
            />

            <p className="font-ui relative z-10 text-[10px] font-bold tracking-[0.26em] text-[#2CE3EA] uppercase">
              {content.monogram} · PHYSICIAN’S OATH COUNTDOWN
            </p>
            <h2 className="font-editorial relative z-10 mt-1 text-2xl font-semibold text-[#FBF9F4] sm:text-[26px]">
              {content.familiesLineOne}
            </h2>
            <p className="font-editorial relative z-10 mt-0.5 text-sm italic text-[#B7DAE2]">
              {content.familiesLineTwo}
            </p>

            {/* Interactive Live-Animated ECG Heartbeat Wave + Stethoscope Button */}
            <div className="relative z-10 mt-5 rounded-2xl border border-[#2CE3EA]/25 bg-[#071822]/90 px-4 py-4">
              <div className="flex items-center justify-between text-[11px] font-medium">
                <span className="font-ui flex items-center gap-1.5 text-[#2CE3EA]">
                  <Activity className="h-3.5 w-3.5" />
                  <span>Sinus Celebration Rhythm</span>
                </span>
                <span className="font-mono tabular-nums text-[#E8C675]">
                  {matchPulseBoost ? '118 BPM · Match Joy' : '72 BPM · Steady'}
                </span>
              </div>

              <div className="my-3 h-14 w-full overflow-hidden">
                <svg
                  viewBox="0 0 420 60"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  <path
                    d="M0,34 L65,34 L78,26 L88,38 L98,8 L110,54 L122,22 L134,34 L210,34 L224,25 L234,39 L244,6 L256,55 L268,20 L280,34 L350,34 L364,26 L374,38 L384,10 L396,52 L408,26 L420,34"
                    fill="none"
                    stroke="rgba(44,227,234,0.18)"
                    strokeWidth="2"
                  />
                  <path
                    d="M0,34 L65,34 L78,26 L88,38 L98,8 L110,54 L122,22 L134,34 L210,34 L224,25 L234,39 L244,6 L256,55 L268,20 L280,34 L350,34 L364,26 L374,38 L384,10 L396,52 L408,26 L420,34"
                    fill="none"
                    stroke={matchPulseBoost ? '#E8C675' : '#2CE3EA'}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                      animationDuration: matchPulseBoost ? '1.4s' : '2.6s',
                      filter: matchPulseBoost
                        ? 'drop-shadow(0 0 6px rgba(232,198,117,0.85))'
                        : 'drop-shadow(0 0 6px rgba(44,227,234,0.85))',
                    }}
                    className="animate-ecg-sweep"
                  />
                </svg>
              </div>

              <button
                type="button"
                onClick={() => setMatchPulseBoost((prev) => !prev)}
                aria-pressed={matchPulseBoost}
                className="font-ui inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#2CE3EA]/45 bg-[#103444] px-4 text-xs font-semibold text-[#F7F5EE] transition-colors hover:border-[#E8C675]"
              >
                <Stethoscope className="h-4 w-4 text-[#2CE3EA]" />
                <span>
                  {matchPulseBoost
                    ? 'Calm to Resting Pulse'
                    : 'Tap Stethoscope · Boost Celebration Pulse'}
                </span>
              </button>
            </div>
          </div>

          {/* Crisp Tabular Clinical Countdown */}
          <div className="grid grid-cols-4 divide-x divide-[#2CE3EA]/20 border-t border-[#2CE3EA]/20 bg-[#081C27] py-4 text-center">
            {[
              { label: 'Days', value: countdown.days },
              { label: 'Hours', value: countdown.hours },
              { label: 'Mins', value: countdown.minutes },
              { label: 'Secs', value: countdown.seconds },
            ].map((unit) => (
              <div key={unit.label} className="px-1">
                <p className="font-editorial text-2xl font-bold tabular-nums text-[#FBF9F4] sm:text-3xl">
                  {String(unit.value).padStart(2, '0')}
                </p>
                <p className="font-ui mt-0.5 text-[10px] font-semibold tracking-[0.18em] text-[#2CE3EA] uppercase">
                  {unit.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            2. 3D CLINICAL ROTATIONS CHART & MD MILESTONES
            ============================================================ */}
        <section
          data-edit-section="story"
          className="relative overflow-hidden rounded-[26px] border border-[#C89B3C]/35 bg-[#0D2A39] p-5 shadow-[0_18px_40px_rgba(0,0,0,0.4)] sm:p-6"
        >
          <div className="text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#E8C675] uppercase">
              ROAD TO THE WHITE COAT
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#FBF9F4] sm:text-[28px]">
              Clinical Milestones
            </h2>
            <p className="font-ui mt-1 text-xs text-[#A9CED8]">
              Select a stage and tap the clinical chart to flip for the Caduceus Honors Seal
            </p>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['story-feature-photo']}
            alt={`${content.partnerOne} medical graduation portrait`}
            borderClassName="border-[#2CE3EA]/35"
          />

          {milestones.length > 0 && activeStage && (
            <>
              <div className="mt-5 grid grid-cols-4 gap-1.5">
                {milestones.map((m, idx) => {
                  const active = idx === safeStageIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setActiveStageIdx(idx);
                        setChartFlipped(false);
                      }}
                      aria-pressed={active}
                      className={`min-h-[48px] cursor-pointer rounded-xl border px-1.5 py-1.5 text-center transition-all ${
                        active
                          ? 'border-[#2CE3EA] bg-[#168A96] text-[#FBF9F4] shadow-[0_8px_18px_rgba(22,138,150,0.4)]'
                          : 'border-[#2CE3EA]/25 bg-[#081D28] text-[#A9CED8] hover:border-[#2CE3EA]/60'
                      }`}
                    >
                      <span className="font-ui block text-[9px] font-bold tracking-[0.12em] uppercase opacity-80">
                        {m.chapter}
                      </span>
                      <span className="font-mono block text-xs font-bold tabular-nums">
                        {m.year}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="tarot-3d-stage mt-4">
                <button
                  type="button"
                  onClick={() => setChartFlipped((prev) => !prev)}
                  aria-label={
                    chartFlipped
                      ? 'Flip clinical chart back to milestone story'
                      : 'Flip clinical chart to inspect caduceus honor stamp'
                  }
                  className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2CE3EA]"
                >
                  <div
                    style={{
                      transform: chartFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                    }}
                    className="tarot-3d-inner relative min-h-[214px] w-full"
                  >
                    {/* Front Face: Crisp Warm Ivory Clinical Folio */}
                    <div className="tarot-3d-face rounded-2xl border border-[#C89B3C]/65 bg-[#FBF9F4] p-5 text-[#0A2431] shadow-[0_14px_30px_rgba(0,0,0,0.35)]">
                      <div className="flex items-center justify-between border-b border-[#D7E4E8] pb-2.5">
                        <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#168A96] uppercase">
                          {activeStage.chapter} · {activeStage.year}
                        </span>
                        <span className="font-ui text-[10px] font-semibold tracking-[0.14em] text-[#A27922] uppercase">
                          Tap to Flip
                        </span>
                      </div>
                      <h3 className="font-editorial mt-3 text-xl font-bold text-[#0A2431] sm:text-2xl">
                        {activeStage.title}
                      </h3>
                      <p className="font-ui mt-0.5 flex items-center gap-1.5 text-xs font-medium text-[#168A96]">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        <span>{activeStage.location}</span>
                      </p>
                      <p className="font-editorial mt-3 text-[15px] leading-relaxed text-[#2C4A56]">
                        {activeStage.story}
                      </p>
                    </div>

                    {/* Back Face: Midnight Caduceus Distinction */}
                    <div className="tarot-3d-face tarot-3d-back absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#2CE3EA]/55 bg-gradient-to-b from-[#081D28] to-[#0E3142] p-5 text-center text-[#FBF9F4] shadow-[0_14px_30px_rgba(0,0,0,0.35)]">
                      <div className="flex items-center justify-between">
                        <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#2CE3EA] uppercase">
                          MD HONORS SEAL · {activeStage.year}
                        </span>
                        <ShieldPlus className="h-4 w-4 text-[#E8C675]" />
                      </div>

                      <div className="my-auto flex flex-col items-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#E8C675] bg-[#0A2431] text-[#2CE3EA]">
                          <HeartPulse className="h-7 w-7" />
                        </div>
                        <p className="font-editorial mt-2 text-lg font-bold text-[#FBF9F4]">
                          {content.partnerOne}
                        </p>
                        <p className="font-ui mt-0.5 text-xs text-[#B7DAE2]">
                          {activeStage.title} · {activeStage.location}
                        </p>
                      </div>

                      <p className="font-ui text-[10px] font-semibold tracking-[0.18em] text-[#E8C675] uppercase">
                        Tap to Return to Clinical Note
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            </>
          )}
        </section>

        {/* ============================================================
            3. PRE-GALA STETHOSCOPE & CHAMPAGNE TOAST
            ============================================================ */}
        <section
          data-edit-section="welcome"
          className="rounded-[26px] border border-[#2CE3EA]/25 bg-[#0D2A39] p-6 text-center shadow-[0_14px_32px_rgba(0,0,0,0.32)]"
        >
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#E8C675]/55 bg-[#081C27] text-[#E8C675]">
            <Award className="h-5 w-5" />
          </div>
          <p className="font-ui mt-3 text-[10px] font-bold tracking-[0.24em] text-[#2CE3EA] uppercase">
            RECEPTION PRELUDE
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#FBF9F4]">
            {content.welcomeEventTitle}
          </h2>
          <p className="font-ui mt-1.5 text-xs font-semibold text-[#E8C675]">
            {content.welcomeEventDate}
          </p>
          <p className="font-editorial mt-1 text-base font-medium text-[#D2E6EC]">
            {content.welcomeEventVenue}
          </p>
          <p className="font-ui mx-auto mt-2.5 max-w-md text-xs leading-relaxed text-[#A5C6D0]">
            {content.welcomeEventNote}
          </p>
        </section>

        {/* ============================================================
            4. HOODING & ATRIUM GALA SCHEDULE
            ============================================================ */}
        <section
          data-edit-section="timeline"
          className="rounded-[26px] border border-[#2CE3EA]/25 bg-[#0D2A39] p-6 shadow-[0_14px_32px_rgba(0,0,0,0.32)]"
        >
          <div className="text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#E8C675] uppercase">
              ORDER OF EVENING
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#FBF9F4]">
              Ceremony Schedule
            </h2>
          </div>

          <ol className="relative mt-6 space-y-4 before:absolute before:top-3 before:bottom-3 before:left-[17px] before:w-[2px] before:bg-gradient-to-b before:from-[#2CE3EA] before:via-[#168A96] before:to-[#C89B3C]">
            {content.timeline.map((item) => (
              <li key={item.id} className="relative pl-11">
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 left-2.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#0D2A39] bg-[#2CE3EA] shadow-[0_0_10px_rgba(44,227,234,0.6)]"
                />
                <div className="rounded-2xl border border-[#2CE3EA]/20 bg-[#081D28]/90 px-4 py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-editorial text-lg font-semibold text-[#FBF9F4]">
                      {item.title}
                    </h3>
                    <span className="font-ui inline-flex items-center gap-1 text-xs font-bold tabular-nums text-[#E8C675]">
                      <Clock className="h-3.5 w-3.5" />
                      {item.time}
                    </span>
                  </div>
                  <p className="font-ui mt-1 text-xs leading-relaxed text-[#A8C9D3]">
                    {item.subtitle}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ============================================================
            5. GALA ATTIRE & PALETTE
            ============================================================ */}
        <section
          data-edit-section="attire"
          className="rounded-[26px] border border-[#2CE3EA]/25 bg-[#0D2A39] p-6 text-center shadow-[0_14px_32px_rgba(0,0,0,0.32)]"
        >
          <p className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#2CE3EA] uppercase">
            GALA ATTIRE
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#FBF9F4]">
            {content.dressCodeTitle}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#A8C9D3]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-5 grid grid-cols-5 gap-2">
            {GALA_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex flex-col items-center">
                <span
                  style={{ backgroundColor: swatch.hex }}
                  className="h-10 w-10 rounded-full border-2 border-[#E8C675]/60 shadow-md"
                />
                <span className="font-ui mt-1.5 text-[10px] leading-tight text-[#C2DCE4]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            6. PAVILION DIRECTIONS & STAY
            ============================================================ */}
        <section
          data-edit-section="stay"
          className="rounded-[26px] border border-[#2CE3EA]/25 bg-[#0D2A39] p-6 shadow-[0_14px_32px_rgba(0,0,0,0.32)]"
        >
          <div className="text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#E8C675] uppercase">
              MEDICAL PAVILION &amp; STAY
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#FBF9F4]">
              {content.venueName}
            </h2>
            <p className="font-ui mt-1 text-xs font-medium text-[#2CE3EA]">
              {content.venueLocation}
            </p>
            <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#A8C9D3]">
              {content.stayIntro}
            </p>

            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1FA9B4] px-5 text-xs font-semibold text-[#061820] transition-opacity hover:opacity-90"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Open Pavilion Directions</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} pavilion photo`}
            borderClassName="border-[#2CE3EA]/35"
          />

          {content.hotels.length > 0 && (
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {content.hotels.map((hotel) => (
                <a
                  key={hotel.id}
                  href={buildMapsUrl(hotel.name, content.venueLocation, hotel.mapsUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-[#2CE3EA]/20 bg-[#081D28] p-4 transition-colors hover:border-[#2CE3EA]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-editorial text-base font-bold text-[#FBF9F4]">
                        {hotel.name}
                      </h3>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#2CE3EA] opacity-75 transition-opacity group-hover:opacity-100" />
                    </div>
                    <p className="font-ui mt-0.5 text-[11px] font-semibold text-[#E8C675]">
                      {hotel.distance}
                    </p>
                    <p className="font-ui mt-1.5 text-xs leading-relaxed text-[#A8C9D3]">
                      {hotel.note}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>

        {/* ============================================================
            7. INTERACTIVE 3D WHITE-COAT BREAST POCKET TRIBUTE CARD
            ============================================================ */}
        <section
          data-edit-section="gift"
          className="origami-3d-stage rounded-[26px] border border-[#C89B3C]/50 bg-[#FBF9F4] p-6 text-center text-[#0A2431] shadow-[0_18px_40px_rgba(0,0,0,0.35)]"
        >
          <p className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#168A96] uppercase">
            RESIDENCY LAUNCH &amp; WISHES
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#0A2431]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#3B5A66]">
            {content.giftNote}
          </p>

          <div className="mt-5 flex flex-col items-center">
            <motion.div
              initial={false}
              animate={{
                y: pocketCardRaised ? 0 : 12,
                opacity: pocketCardRaised ? 1 : 0,
                height: pocketCardRaised ? 'auto' : 0,
              }}
              transition={{ duration: 0.48, ease: EASE_CLINICAL }}
              className="w-full max-w-sm overflow-hidden"
            >
              <div className="mb-3 rounded-2xl border-2 border-[#C89B3C] bg-[#0A2431] p-5 text-center text-[#FBF9F4] shadow-lg">
                <p className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#2CE3EA] uppercase">
                  EMBROIDERED MD TRIBUTE
                </p>
                <p className="font-editorial mt-1.5 text-lg font-bold text-[#FBF9F4]">
                  {content.giftRegistryLabel}
                </p>
                <p className="font-ui mt-1.5 text-xs leading-relaxed text-[#C2DCE4]">
                  {content.giftRegistryDetails}
                </p>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={() => setPocketCardRaised((prev) => !prev)}
              aria-expanded={pocketCardRaised}
              className="flex min-h-[52px] w-full max-w-sm cursor-pointer items-center justify-center gap-2.5 rounded-b-2xl rounded-t-md border-2 border-dashed border-[#168A96]/55 bg-white px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#0A2431] uppercase shadow-sm transition-transform active:scale-[0.98]"
            >
              <Stethoscope className="h-4 w-4 text-[#168A96]" />
              <span>
                {pocketCardRaised
                  ? 'Tuck Note into White Coat Pocket'
                  : 'Tap White Coat Pocket to Reveal Note'}
              </span>
            </button>
          </div>
        </section>

        {/* ============================================================
            8. CUSTOMIZABLE MULTI-GUEST MEDICAL GRADUATION RSVP
            ============================================================ */}
        <section
          data-edit-section="rsvp"
          className="rounded-[26px] border border-[#2CE3EA]/30 bg-[#0D2A39] p-5 shadow-[0_18px_40px_rgba(0,0,0,0.4)] sm:p-6"
        >
          <div className="mb-5 text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#2CE3EA] uppercase">
              ATRIUM GALA · RSVP
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#FBF9F4] sm:text-3xl">
              Celebrate {content.partnerOne}
            </h2>
            <p className="font-ui mt-1 text-xs font-medium text-[#E8C675]">
              {content.rsvpDeadline}
            </p>
          </div>

          {content.rsvpEnabled ? (
            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="white-coat-rsvp"
            />
          ) : (
            <p className="font-ui rounded-xl border border-dashed border-[#2CE3EA]/30 py-5 text-center text-xs text-[#8EB2BE]">
              RSVP responses are currently paused by the host.
            </p>
          )}

          {onReplayOpening && (
            <div className="mt-6 flex justify-center border-t border-[#2CE3EA]/20 pt-5">
              <button
                type="button"
                onClick={onReplayOpening}
                className="font-ui inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#2CE3EA]/45 bg-[#081D28] px-4 text-xs font-semibold text-[#FBF9F4] transition-opacity hover:opacity-85"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#2CE3EA]" />
                <span>Replay ECG &amp; White Coat Opening</span>
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
