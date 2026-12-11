import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Gift,
  MapPin,
  Orbit,
  Radio,
  Rocket,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type {
  EditSectionId,
  InvitationContent,
  RsvpSubmission,
  SupportedLanguage,
} from '../../../types/invitation';
import { buildMapsUrl } from '../../registry';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';
import { CustomFeaturePhoto } from '../../../components/media/CustomFeaturePhoto';

interface CosmicOrbitChaptersProps {
  templateId: string;
  content: InvitationContent;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onOpenRsvp: () => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

const EASE_COSMIC: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getCountdown(iso: string): CountdownState {
  const target = new Date(iso).getTime();
  if (!Number.isFinite(target)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
}

const HoloCard3D: React.FC<{
  children: React.ReactNode;
  className?: string;
  editSection?: EditSectionId;
}> = ({ children, className = '', editSection }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  return (
    <motion.div
      data-edit-section={editSection}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: EASE_COSMIC }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({ rx: -py * 7, ry: px * 8 });
      }}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const CosmicOrbitChapters: React.FC<CosmicOrbitChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    getCountdown(content.weddingIsoDate),
  );
  const [warpBoost, setWarpBoost] = useState(false);
  const [holoCoreOpen, setHoloCoreOpen] = useState(false);

  useEffect(() => {
    setCountdown(getCountdown(content.weddingIsoDate));
    const timer = window.setInterval(() => {
      setCountdown(getCountdown(content.weddingIsoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [content.weddingIsoDate]);

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  return (
    <div className="relative mx-auto w-full max-w-[520px] space-y-8 px-4 pt-10 pb-24 text-[#F4F7FF]">
      {/* CHAPTER 1: 3D SPINNING PLANETARY ORBIT COUNTDOWN */}
      <HoloCard3D
        editSection="countdown"
        className="relative overflow-hidden rounded-[28px] border border-[#38E8FF]/35 bg-gradient-to-b from-[#160B36] via-[#100729] to-[#0A041B] p-6 shadow-[0_24px_60px_rgba(92,24,180,0.34)]"
      >
        <div
          aria-hidden="true"
          className="animate-holo-scanline pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#38E8FF]/12 to-transparent"
        />

        <div className="text-center">
          <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#5CF0FF] uppercase">
            {content.familiesLineOne}
          </p>
          <h2 className="font-editorial mt-1 text-3xl font-semibold text-white">
            Orbital Launch Countdown
          </h2>
          <p className="mt-1 text-xs text-[#B6C2EC]">
            {content.familiesLineTwo}
          </p>
        </div>

        {/* Interactive 3D Planetary Orbit Widget */}
        <div className="relative mx-auto my-6 flex h-44 flex-col items-center justify-center">
          <button
            type="button"
            onClick={() => setWarpBoost((prev) => !prev)}
            aria-label="Toggle planetary warp orbit speed"
            className="relative flex h-40 w-40 cursor-pointer items-center justify-center focus-visible:outline-2"
          >
            {/* Glowing Planet Core */}
            <div className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_30%,#68E8FF_0%,#7C2AE8_50%,#210847_100%)] shadow-[0_0_38px_rgba(230,57,181,0.55),inset_0_0_18px_rgba(56,232,255,0.6)]">
              <span className="font-ui text-[9px] font-bold tracking-[0.2em] text-[#9AF6FF] uppercase">
                {content.monogram}
              </span>
              <span className="font-editorial text-sm font-bold text-white">
                {warpBoost ? 'WARP 2X' : 'ORBIT'}
              </span>
            </div>

            {/* Tilted 3D Orbital Ring with Orbiting Moons */}
            <div
              style={{
                transform: 'perspective(650px) rotateX(66deg) rotateY(-12deg)',
              }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div
                style={{
                  animationDuration: warpBoost ? '4s' : '14s',
                }}
                className="animate-cosmic-ring-orbit relative h-40 w-40 rounded-full border-2 border-[#FF66D4]/80 shadow-[0_0_24px_rgba(230,57,181,0.75)]"
              >
                <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-[#38E8FF] shadow-[0_0_14px_#38E8FF]" />
                <span className="absolute -bottom-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[#FF8BE0] shadow-[0_0_14px_#E639B5]" />
              </div>
            </div>
          </button>

          <p className="mt-1 text-[11px] font-medium text-[#5CF0FF]">
            Tap Planet to Engage {warpBoost ? 'Cruise Orbit' : 'Hyperdrive Ring'}
          </p>
        </div>

        {/* Holographic T-Minus Telemetry Grid */}
        <div className="grid grid-cols-4 gap-2 border-t border-[#38E8FF]/25 pt-5">
          {[
            { label: 'Days', value: countdown.days },
            { label: 'Hours', value: countdown.hours },
            { label: 'Mins', value: countdown.minutes },
            { label: 'Secs', value: countdown.seconds },
          ].map((u) => (
            <div
              key={u.label}
              className="flex flex-col items-center rounded-xl border border-[#38E8FF]/30 bg-[#0A051D]/90 py-2.5 shadow-[inset_0_0_14px_rgba(56,232,255,0.12)]"
            >
              <span className="font-ui text-xl font-bold text-[#5CF0FF] drop-shadow-[0_0_10px_rgba(56,232,255,0.6)]">
                {String(u.value).padStart(2, '0')}
              </span>
              <span className="font-ui text-[9px] font-semibold tracking-[0.18em] text-[#FF8BE0] uppercase">
                {u.label}
              </span>
            </div>
          ))}
        </div>
      </HoloCard3D>

      {/* CHAPTER 2: HOLOGRAPHIC MISSION SECTORS */}
      <section data-edit-section="story" className="space-y-4">
        <div className="text-center">
          <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#FF8BE0] uppercase">
            Galaxy Experience Deck
          </p>
          <h2 className="font-editorial mt-1 text-3xl font-semibold text-white">
            Party Sectors
          </h2>
        </div>

        <CustomFeaturePhoto
          override={content.customImages?.['story-feature-photo']}
          alt={`${content.partnerOne} cosmic birthday photo`}
          borderClassName="border-[#38E8FF]/35"
        />

        <div className="space-y-3.5">
          {content.loveStory.map((sector) => (
            <HoloCard3D
              key={sector.id}
              className="rounded-3xl border border-[#38E8FF]/28 bg-gradient-to-br from-[#1A0E3D]/95 to-[#100729]/95 p-5 shadow-[0_14px_34px_rgba(10,3,30,0.6)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#5CF0FF] uppercase">
                  {sector.year}
                </span>
                <span className="font-ui text-[11px] text-[#FF8BE0]">
                  {sector.location}
                </span>
              </div>
              <h3 className="font-editorial mt-1.5 text-xl font-semibold text-white">
                {sector.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#C6D2F7]">
                {sector.story}
              </p>
            </HoloCard3D>
          ))}
        </div>
      </section>

      {/* CHAPTER 3: PRE-LAUNCH OBSERVATORY */}
      <HoloCard3D
        editSection="welcome"
        className="rounded-[26px] border border-[#E639B5]/45 bg-gradient-to-br from-[#230E48] via-[#150933] to-[#0E1838] p-6 text-center"
      >
        <Rocket className="mx-auto h-5 w-5 text-[#5CF0FF]" />
        <p className="font-ui mt-2 text-[10px] font-bold tracking-[0.24em] text-[#FF8BE0] uppercase">
          Pre-Launch Deck
        </p>
        <h3 className="font-editorial mt-1 text-2xl font-semibold text-white">
          {content.welcomeEventTitle}
        </h3>
        <p className="mt-1 text-xs font-semibold text-[#5CF0FF]">
          {content.welcomeEventDate} · {content.welcomeEventVenue}
        </p>
        <p className="mt-2 text-xs leading-relaxed text-[#C6D2F7]">
          {content.welcomeEventNote}
        </p>
      </HoloCard3D>

      {/* CHAPTER 4: WARP-SPEED MISSION TIMELINE */}
      <HoloCard3D
        editSection="timeline"
        className="rounded-[28px] border border-[#38E8FF]/30 bg-[#12092D]/95 p-6 shadow-[0_20px_46px_rgba(0,0,0,0.5)]"
      >
        <div className="flex items-center justify-center gap-2 text-[#5CF0FF]">
          <Orbit className="h-4 w-4" />
          <span className="font-ui text-[10px] font-bold tracking-[0.24em] uppercase">
            Flight Sequence
          </span>
        </div>
        <h2 className="font-editorial mt-1 text-center text-3xl font-semibold text-white">
          Mission Timeline
        </h2>

        <div className="mt-5 space-y-3.5">
          {content.timeline.map((phase) => (
            <div
              key={phase.id}
              className="flex gap-3.5 rounded-2xl border border-[#7C2AE8]/40 bg-[#0A051D]/90 p-3.5"
            >
              <div className="shrink-0 rounded-xl border border-[#38E8FF]/35 bg-[#160D38] px-2.5 py-1.5 text-center">
                <span className="font-ui block text-[11px] font-bold text-[#5CF0FF]">
                  {phase.time}
                </span>
              </div>
              <div className="min-w-0">
                <h3 className="font-editorial text-lg leading-tight font-semibold text-white">
                  {phase.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#B6C2EC]">{phase.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </HoloCard3D>

      {/* CHAPTER 5: COSMIC GLOW ATTIRE & LAUNCHPAD */}
      <div className="grid grid-cols-1 gap-4">
        <HoloCard3D
          editSection="attire"
          className="rounded-[26px] border border-[#38E8FF]/30 bg-[#12092D]/95 p-6 text-center"
        >
          <Sparkles className="mx-auto h-5 w-5 text-[#FF8BE0]" />
          <p className="font-ui mt-2 text-[10px] font-bold tracking-[0.24em] text-[#5CF0FF] uppercase">
            Dress Code
          </p>
          <h3 className="font-editorial mt-1 text-2xl font-semibold text-white">
            {content.dressCodeTitle}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#C6D2F7]">
            {content.dressCodeSubtitle}
          </p>
          <div className="mt-4 flex items-center justify-center gap-2.5">
            {['#38E8FF', '#E639B5', '#7C2AE8', '#D8E3FF', '#12082E'].map(
              (hex) => (
                <span
                  key={hex}
                  style={{ backgroundColor: hex }}
                  className="h-7 w-7 rounded-full border-2 border-white/60 shadow-[0_0_14px_rgba(56,232,255,0.4)]"
                />
              ),
            )}
          </div>
        </HoloCard3D>

        <HoloCard3D
          editSection="stay"
          className="rounded-[26px] border border-[#38E8FF]/30 bg-[#12092D]/95 p-6"
        >
          <div className="text-center">
            <MapPin className="mx-auto h-5 w-5 text-[#5CF0FF]" />
            <h3 className="font-editorial mt-1 text-2xl font-semibold text-white">
              Launchpad Coordinates
            </h3>
            <p className="mt-1 text-xs text-[#B6C2EC]">{content.stayIntro}</p>
            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5CF0FF] underline underline-offset-4"
            >
              Navigate to {content.venueName}
            </a>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} launchpad photo`}
            borderClassName="border-[#38E8FF]/35"
          />

          <div className="mt-4 space-y-2.5">
            {content.hotels.map((spot) => (
              <a
                key={spot.id}
                href={spot.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl border border-[#7C2AE8]/35 bg-[#0A051D]/90 p-3.5 transition-colors hover:border-[#38E8FF]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-editorial text-base font-semibold text-white">
                    {spot.name}
                  </span>
                  <span className="text-[10px] font-semibold text-[#FF8BE0]">
                    {spot.distance}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#B6C2EC]">{spot.note}</p>
              </a>
            ))}
          </div>
        </HoloCard3D>
      </div>

      {/* CHAPTER 6: INTERACTIVE 3D HOLOGRAM CORE WISH-LIST */}
      <HoloCard3D
        editSection="gift"
        className="rounded-[28px] border border-[#38E8FF]/35 bg-gradient-to-b from-[#170C3A] to-[#0B0520] p-6 text-center"
      >
        <Gift className="mx-auto h-5 w-5 text-[#5CF0FF]" />
        <h3 className="font-editorial mt-1.5 text-2xl font-semibold text-white">
          {content.giftHeadline}
        </h3>
        <p className="mt-1.5 text-xs text-[#C6D2F7]">{content.giftNote}</p>

        <div className="mt-5 flex flex-col items-center">
          <button
            type="button"
            onClick={() => setHoloCoreOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#38E8FF] bg-gradient-to-r from-[#7C2AE8] to-[#E639B5] px-6 py-2.5 text-xs font-bold tracking-wider text-white uppercase shadow-[0_0_24px_rgba(230,57,181,0.5)] transition-transform active:scale-95"
          >
            <Radio className="h-4 w-4" />
            <span>
              {holoCoreOpen ? 'Close Hologram Core' : 'Beam Wish-List Hologram'}
            </span>
          </button>

          {holoCoreOpen && (
            <motion.div
              initial={{ opacity: 0, scaleY: 0.7, y: 10 }}
              animate={{ opacity: 1, scaleY: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_COSMIC }}
              className="mt-4 w-full rounded-2xl border border-[#38E8FF]/60 bg-[#0A051E]/90 p-4 shadow-[0_0_28px_rgba(56,232,255,0.22)]"
            >
              <p className="font-editorial text-lg font-semibold text-[#5CF0FF]">
                {content.giftRegistryLabel}
              </p>
              <p className="mt-1 text-xs text-[#D2DCFA]">
                {content.giftRegistryDetails}
              </p>
            </motion.div>
          )}
        </div>
      </HoloCard3D>

      {/* CHAPTER 7: MULTI-GUEST PARTY RSVP */}
      {content.rsvpEnabled && (
        <section
          data-edit-section="rsvp"
          className="rounded-[28px] border border-[#38E8FF]/35 bg-[#11092A] p-6 shadow-[0_22px_50px_rgba(0,0,0,0.55)]"
        >
          <div className="mb-4 text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#5CF0FF] uppercase">
              {content.rsvpDeadline}
            </p>
            <h2 className="font-editorial mt-1 text-3xl font-semibold text-white">
              Boarding Pass RSVP
            </h2>
          </div>

          <CustomRsvpForm
            templateId={templateId}
            content={content}
            onSubmitRsvp={onSubmitRsvp}
            idPrefix="cosmic-rsvp"
          />
        </section>
      )}

      {onReplayOpening && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={onReplayOpening}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#38E8FF]/55 bg-[#160B36] px-5 py-2 text-xs font-semibold text-[#5CF0FF] transition-transform active:scale-95"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay Galaxy Launch</span>
          </button>
        </div>
      )}
    </div>
  );
};
