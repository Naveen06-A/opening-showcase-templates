import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Disc3,
  Gift,
  Headphones,
  MapPin,
  Music2,
  Play,
  RefreshCw,
  RotateCcw,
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

interface RetroMixtapeChaptersProps {
  templateId: string;
  content: InvitationContent;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onOpenRsvp: () => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

const EASE_VINYL: [number, number, number, number] = [0.22, 1, 0.36, 1];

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

const VinylCard3D: React.FC<{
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
      transition={{ duration: 0.6, ease: EASE_VINYL }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({ rx: -py * 6, ry: px * 7 });
      }}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const RetroMixtapeChapters: React.FC<RetroMixtapeChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    getCountdown(content.weddingIsoDate),
  );
  const [rpmMode, setRpmMode] = useState<'33' | '45'>('33');
  const [cassetteSideB, setCassetteSideB] = useState(false);
  const [jewelCaseOpen, setJewelCaseOpen] = useState(false);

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
    <div className="relative mx-auto w-full max-w-[520px] space-y-8 px-4 pt-10 pb-24 text-[#FAF1DC]">
      {/* CHAPTER 1: INTERACTIVE 3D SPINNING VINYL TURNTABLE COUNTDOWN */}
      <VinylCard3D
        editSection="countdown"
        className="relative overflow-hidden rounded-[28px] border border-[#F3B552]/35 bg-gradient-to-b from-[#2B1D14] via-[#22160F] to-[#1A110B] p-6 shadow-[0_24px_54px_rgba(0,0,0,0.55)]"
      >
        <div className="text-center">
          <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#38B2B8] uppercase">
            {content.familiesLineOne}
          </p>
          <h2 className="font-editorial mt-1 text-3xl font-semibold text-[#FAF1DC]">
            Drop the Needle Countdown
          </h2>
          <p className="mt-1 text-xs text-[#CDB698]">
            {content.familiesLineTwo}
          </p>
        </div>

        {/* Interactive 3D Vinyl Platter & Tonearm */}
        <div className="relative mx-auto mt-6 flex flex-col items-center">
          <button
            type="button"
            onClick={() => setRpmMode((prev) => (prev === '33' ? '45' : '33'))}
            aria-label="Toggle turntable speed between 33 and 45 RPM"
            className="group relative flex h-44 w-44 cursor-pointer items-center justify-center rounded-full border-4 border-[#3E2C20] bg-[#110C09] shadow-[0_18px_36px_rgba(0,0,0,0.75)] focus-visible:outline-2"
          >
            {/* Spinning Grooved Disc */}
            <div
              className={`relative flex h-40 w-40 items-center justify-center rounded-full ${
                rpmMode === '45' ? 'animate-vinyl-spin-fast' : 'animate-vinyl-spin'
              }`}
              style={{
                background:
                  'repeating-radial-gradient(circle at center, #141110 0px, #141110 3px, #241F1D 4px, #120F0E 6px)',
              }}
            >
              {/* Glossy Light Reflection Sweep */}
              <div className="pointer-events-none absolute inset-0 rounded-full bg-[conic-gradient(from_45deg,transparent_0deg,rgba(255,235,190,0.16)_35deg,transparent_80deg,transparent_190deg,rgba(56,178,184,0.14)_225deg,transparent_275deg)]" />

              {/* Tangerine Center Record Label */}
              <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border-2 border-[#FAF1DC]/70 bg-gradient-to-br from-[#E27332] to-[#B94A16] text-center shadow-inner">
                <span className="font-ui text-[8px] font-bold tracking-[0.18em] text-[#FFF9EE] uppercase">
                  {content.monogram}
                </span>
                <span className="font-editorial text-[10px] font-bold text-[#1E1510]">
                  {rpmMode} RPM
                </span>
                <span className="mt-0.5 h-2 w-2 rounded-full bg-[#1C130E]" />
              </div>
            </div>

            {/* Brushed Brass Tonearm */}
            <motion.div
              animate={{ rotate: rpmMode === '45' ? 24 : 16 }}
              transition={{ duration: 0.45, ease: EASE_VINYL }}
              style={{ transformOrigin: 'top right' }}
              className="pointer-events-none absolute top-2 right-1 h-24 w-1.5 rounded-full bg-gradient-to-b from-[#F3B552] via-[#D89B3F] to-[#8C5E1F] shadow-md"
            >
              <span className="absolute -bottom-1 -left-1 block h-3 w-3.5 rounded-sm bg-[#2A8C91]" />
            </motion.div>
          </button>

          <p className="mt-3 text-[11px] font-medium text-[#F3B552]">
            Tap Vinyl to Switch Speed · Spinning at {rpmMode} RPM
          </p>
        </div>

        {/* Glowing Amber LED Deck Countdown */}
        <div className="mt-5 grid grid-cols-4 gap-2 border-t border-[#F3B552]/25 pt-5">
          {[
            { label: 'Days', value: countdown.days },
            { label: 'Hours', value: countdown.hours },
            { label: 'Mins', value: countdown.minutes },
            { label: 'Secs', value: countdown.seconds },
          ].map((unit) => (
            <div
              key={unit.label}
              className="flex flex-col items-center rounded-xl border border-[#F3B552]/30 bg-[#140D09] py-2.5 shadow-inner"
            >
              <span className="font-ui text-xl font-bold tracking-wider text-[#F3B552] drop-shadow-[0_0_8px_rgba(243,181,82,0.5)]">
                {String(unit.value).padStart(2, '0')}
              </span>
              <span className="font-ui text-[9px] font-semibold tracking-[0.18em] text-[#38B2B8] uppercase">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </VinylCard3D>

      {/* CHAPTER 2: INTERACTIVE 3D FLIPPABLE CASSETTE (SIDE A / SIDE B) */}
      <section data-edit-section="story" className="space-y-4">
        <div className="text-center">
          <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#F3B552] uppercase">
            Liner Notes · Interactive 3D Tape
          </p>
          <h2 className="font-editorial mt-1 text-3xl font-semibold text-[#FAF1DC]">
            Birthday Mixtape Deck
          </h2>
        </div>

        <CustomFeaturePhoto
          override={content.customImages?.['story-feature-photo']}
          alt={`${content.partnerOne} birthday feature photo`}
          borderClassName="border-[#F3B552]/40"
        />

        {/* 3D Flipping Teal & Tangerine Cassette */}
        <div className="tarot-3d-stage mx-auto w-full">
          <button
            type="button"
            onClick={() => setCassetteSideB((prev) => !prev)}
            className="relative w-full cursor-pointer text-left focus-visible:outline-2"
            aria-label="Flip 3D birthday cassette between Side A and Side B"
          >
            <div
              className="tarot-3d-inner relative min-h-[210px] w-full"
              style={{
                transform: cassetteSideB ? 'rotateY(180deg)' : 'rotateY(0deg)',
              }}
            >
              {/* SIDE A FRONT */}
              <div className="tarot-3d-face absolute inset-0 flex flex-col justify-between rounded-3xl border-2 border-[#38B2B8]/70 bg-gradient-to-br from-[#237A7F] via-[#1B5F64] to-[#144347] p-5 shadow-[0_18px_38px_rgba(0,0,0,0.48)]">
                <div className="flex items-center justify-between">
                  <span className="rounded bg-[#E27332] px-2 py-0.5 text-[10px] font-bold tracking-widest text-white uppercase">
                    SIDE A · LIVE
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#FAF1DC]/85">
                    <RefreshCw className="h-3 w-3" /> Tap to Flip
                  </span>
                </div>

                {/* Cream Cassette Label */}
                <div className="my-2 rounded-xl border border-[#E27332]/60 bg-[#FAF1DC] px-4 py-3 text-[#261710]">
                  <p className="font-ui text-[9px] font-bold tracking-[0.2em] text-[#C8561F] uppercase">
                    {content.monogram} · {content.partnerOne}
                  </p>
                  <p className="font-editorial mt-0.5 text-lg font-bold">
                    {content.loveStory[0]?.title ?? 'Analog Opening Groove'}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-[#5B4031]">
                    {content.loveStory[0]?.story}
                  </p>
                </div>

                {/* Spinning Tape Spools Window */}
                <div className="flex items-center justify-center gap-10 rounded-lg bg-[#16100D]/85 py-2">
                  <span className="animate-vinyl-spin flex h-6 w-6 items-center justify-center rounded-full border-2 border-dashed border-[#F3B552]" />
                  <span className="h-1.5 w-16 rounded-full bg-[#E27332]/80" />
                  <span className="animate-vinyl-spin flex h-6 w-6 items-center justify-center rounded-full border-2 border-dashed border-[#F3B552]" />
                </div>
              </div>

              {/* SIDE B BACK */}
              <div className="tarot-3d-face tarot-3d-back absolute inset-0 flex flex-col justify-between rounded-3xl border-2 border-[#E27332]/80 bg-gradient-to-br from-[#C8561F] via-[#9C3E14] to-[#6B280B] p-5 shadow-[0_18px_38px_rgba(0,0,0,0.48)]">
                <div className="flex items-center justify-between">
                  <span className="rounded bg-[#2A8C91] px-2 py-0.5 text-[10px] font-bold tracking-widest text-white uppercase">
                    SIDE B · ENCORE
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#FAF1DC]/90">
                    <RefreshCw className="h-3 w-3" /> Flip to Side A
                  </span>
                </div>

                <div className="my-2 space-y-2 rounded-xl border border-[#F3B552]/60 bg-[#FAF1DC] px-4 py-3 text-[#261710]">
                  {content.loveStory.slice(1).map((m) => (
                    <div key={m.id}>
                      <p className="font-editorial text-sm font-bold text-[#1C6F74]">
                        {m.year} · {m.title}
                      </p>
                      <p className="text-[11px] leading-snug text-[#5B4031]">
                        {m.story}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="text-center font-ui text-[10px] font-semibold tracking-[0.2em] text-[#FCE3B2] uppercase">
                  HI-FI STEREO · BIRTHDAY EDITION
                </p>
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* CHAPTER 3: SOUNDCHECK PRE-PARTY */}
      <VinylCard3D
        editSection="welcome"
        className="rounded-[26px] border border-[#38B2B8]/40 bg-gradient-to-br from-[#1C3537] via-[#221A14] to-[#2B1C13] p-6 text-center shadow-[0_16px_36px_rgba(0,0,0,0.4)]"
      >
        <Headphones className="mx-auto h-5 w-5 text-[#38B2B8]" />
        <p className="font-ui mt-2 text-[10px] font-bold tracking-[0.24em] text-[#F3B552] uppercase">
          Early Soundcheck
        </p>
        <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#FAF1DC]">
          {content.welcomeEventTitle}
        </h3>
        <p className="mt-1 text-xs font-semibold text-[#38B2B8]">
          {content.welcomeEventDate} · {content.welcomeEventVenue}
        </p>
        <p className="mt-2 text-xs leading-relaxed text-[#D8C4A8]">
          {content.welcomeEventNote}
        </p>
      </VinylCard3D>

      {/* CHAPTER 4: EQUALIZER TRACKLIST SCHEDULE */}
      <VinylCard3D
        editSection="timeline"
        className="rounded-[28px] border border-[#F3B552]/30 bg-[#241912] p-6 shadow-[0_20px_42px_rgba(0,0,0,0.45)]"
      >
        <div className="flex items-center justify-center gap-2 text-[#F3B552]">
          <Music2 className="h-4 w-4" />
          <span className="font-ui text-[10px] font-bold tracking-[0.24em] uppercase">
            Official Setlist
          </span>
        </div>
        <h2 className="font-editorial mt-1 text-center text-3xl font-semibold text-[#FAF1DC]">
          Party Tracklist
        </h2>

        <div className="mt-5 space-y-3">
          {content.timeline.map((event, idx) => (
            <div
              key={event.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-[#F3B552]/20 bg-[#18100B] p-3.5"
            >
              <div className="flex min-w-0 items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E27332]/20 text-[#F3B552]">
                  <Play className="h-3.5 w-3.5 fill-current" />
                </span>
                <div className="min-w-0">
                  <span className="font-ui text-[10px] font-bold tracking-widest text-[#38B2B8] uppercase">
                    {event.time}
                  </span>
                  <h3 className="font-editorial text-lg leading-tight font-semibold text-[#FAF1DC]">
                    {event.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#C7B092]">{event.subtitle}</p>
                </div>
              </div>

              {/* Animated Equalizer Bars */}
              <div className="flex h-6 shrink-0 items-end gap-0.5" aria-hidden="true">
                {[0, 0.22, 0.45].map((delay, bIdx) => (
                  <span
                    key={bIdx}
                    style={{ animationDelay: `${delay + idx * 0.12}s` }}
                    className="animate-eq-bar h-5 w-1 rounded-full bg-gradient-to-t from-[#E27332] to-[#F3B552]"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </VinylCard3D>

      {/* CHAPTER 5: DRESS CODE & LOFT DIRECTIONS */}
      <div className="grid grid-cols-1 gap-4">
        <VinylCard3D
          editSection="attire"
          className="rounded-[26px] border border-[#F3B552]/30 bg-[#241912] p-6 text-center"
        >
          <Disc3 className="mx-auto h-5 w-5 text-[#E27332]" />
          <p className="font-ui mt-2 text-[10px] font-bold tracking-[0.24em] text-[#38B2B8] uppercase">
            Lounge Attire
          </p>
          <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#FAF1DC]">
            {content.dressCodeTitle}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#D8C4A8]">
            {content.dressCodeSubtitle}
          </p>
          <div className="mt-4 flex items-center justify-center gap-2.5">
            {['#2A8C91', '#E27332', '#F3B552', '#FAF1DC', '#3E271D'].map((hex) => (
              <span
                key={hex}
                style={{ backgroundColor: hex }}
                className="h-7 w-7 rounded-full border-2 border-[#FAF1DC]/50 shadow-md"
              />
            ))}
          </div>
        </VinylCard3D>

        <VinylCard3D
          editSection="stay"
          className="rounded-[26px] border border-[#F3B552]/30 bg-[#241912] p-6"
        >
          <div className="text-center">
            <MapPin className="mx-auto h-5 w-5 text-[#F3B552]" />
            <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#FAF1DC]">
              Studio Location &amp; Valet
            </h3>
            <p className="mt-1 text-xs text-[#C7B092]">{content.stayIntro}</p>
            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F3B552] underline underline-offset-4"
            >
              Open {content.venueName} in Maps
            </a>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} studio photo`}
            borderClassName="border-[#F3B552]/35"
          />

          <div className="mt-4 space-y-2.5">
            {content.hotels.map((spot) => (
              <a
                key={spot.id}
                href={spot.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl border border-[#F3B552]/20 bg-[#18100B] p-3.5 transition-colors hover:border-[#38B2B8]/70"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-editorial text-base font-semibold text-[#FAF1DC]">
                    {spot.name}
                  </span>
                  <span className="text-[10px] font-semibold text-[#38B2B8]">
                    {spot.distance}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#C7B092]">{spot.note}</p>
              </a>
            ))}
          </div>
        </VinylCard3D>
      </div>

      {/* CHAPTER 6: INTERACTIVE 3D CASSETTE JEWEL CASE WISH-LIST */}
      <VinylCard3D
        editSection="gift"
        className="rounded-[28px] border border-[#F3B552]/35 bg-gradient-to-b from-[#2A1C14] to-[#1A110B] p-6 text-center"
      >
        <Gift className="mx-auto h-5 w-5 text-[#F3B552]" />
        <h3 className="font-editorial mt-1.5 text-2xl font-semibold text-[#FAF1DC]">
          {content.giftHeadline}
        </h3>
        <p className="mt-1.5 text-xs text-[#D5BEA0]">{content.giftNote}</p>

        <div className="origami-3d-stage mx-auto mt-5 max-w-[300px]">
          <button
            type="button"
            onClick={() => setJewelCaseOpen((prev) => !prev)}
            className="w-full cursor-pointer text-left focus-visible:outline-2"
          >
            <motion.div
              animate={{ rotateX: jewelCaseOpen ? -110 : 0 }}
              transition={{ duration: 0.6, ease: EASE_VINYL }}
              style={{ transformOrigin: 'top center' }}
              className="rounded-t-2xl border border-[#38B2B8]/60 bg-gradient-to-r from-[#237A7F] to-[#E27332] px-4 py-3 text-center shadow-lg"
            >
              <span className="font-ui text-[11px] font-bold tracking-[0.2em] text-white uppercase">
                {jewelCaseOpen ? 'Close Jewel Case' : 'Pop Open Cassette Case'}
              </span>
            </motion.div>
            <div className="rounded-b-2xl border-x border-b border-[#F3B552]/35 bg-[#FAF1DC] px-4 py-4 text-center text-[#261710]">
              {jewelCaseOpen ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <p className="font-editorial text-lg font-bold text-[#C8561F]">
                    {content.giftRegistryLabel}
                  </p>
                  <p className="mt-1 text-xs text-[#4F3629]">
                    {content.giftRegistryDetails}
                  </p>
                </motion.div>
              ) : (
                <p className="text-xs italic text-[#735645]">
                  Liner-note gift guide tucked inside...
                </p>
              )}
            </div>
          </button>
        </div>
      </VinylCard3D>

      {/* CHAPTER 7: MULTI-GUEST PARTY RSVP */}
      {content.rsvpEnabled && (
        <section
          data-edit-section="rsvp"
          className="rounded-[28px] border border-[#F3B552]/35 bg-[#251A13] p-6 shadow-[0_22px_48px_rgba(0,0,0,0.5)]"
        >
          <div className="mb-4 text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#38B2B8] uppercase">
              {content.rsvpDeadline}
            </p>
            <h2 className="font-editorial mt-1 text-3xl font-semibold text-[#FAF1DC]">
              Guest List &amp; Song Request
            </h2>
          </div>

          <CustomRsvpForm
            templateId={templateId}
            content={content}
            onSubmitRsvp={onSubmitRsvp}
            idPrefix="mixtape-rsvp"
          />
        </section>
      )}

      {onReplayOpening && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={onReplayOpening}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#F3B552]/50 bg-[#2B1D14] px-5 py-2 text-xs font-semibold text-[#F3B552] transition-transform active:scale-95"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Rewind &amp; Replay Tape Opening</span>
          </button>
        </div>
      )}
    </div>
  );
};
