import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Cake,
  Clock,
  Flame,
  Gift,
  MapPin,
  RotateCcw,
  Sparkles,
  Wind,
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

interface SugarAtelierChaptersProps {
  templateId: string;
  content: InvitationContent;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onOpenRsvp: () => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

const EASE_SUGAR: [number, number, number, number] = [0.22, 1, 0.36, 1];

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

const SugarCard3D: React.FC<{
  children: React.ReactNode;
  className?: string;
  editSection?: EditSectionId;
}> = ({ children, className = '', editSection }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  return (
    <motion.div
      data-edit-section={editSection}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: EASE_SUGAR }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({ rx: -py * 6, ry: px * 7 });
      }}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.26s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const SugarAtelierChapters: React.FC<SugarAtelierChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    getCountdown(content.weddingIsoDate),
  );
  const [candlesLit, setCandlesLit] = useState<boolean[]>([
    true,
    true,
    true,
    true,
    true,
  ]);
  const [giftBoxOpen, setGiftBoxOpen] = useState(false);

  useEffect(() => {
    setCountdown(getCountdown(content.weddingIsoDate));
    const timer = window.setInterval(() => {
      setCountdown(getCountdown(content.weddingIsoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [content.weddingIsoDate]);

  const litCount = candlesLit.filter(Boolean).length;
  const allBlownOut = litCount === 0;

  const toggleCandle = (index: number) => {
    setCandlesLit((prev) => prev.map((v, i) => (i === index ? !v : v)));
  };

  const blowAllCandles = () => {
    setCandlesLit(allBlownOut ? [true, true, true, true, true] : [false, false, false, false, false]);
  };

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  return (
    <div className="relative mx-auto w-full max-w-[520px] space-y-8 px-4 pt-10 pb-24 text-[#452016]">
      {/* CHAPTER 1: INTERACTIVE 3D BLOW-OUT-THE-CANDLES CAKE + COUNTDOWN */}
      <SugarCard3D
        editSection="countdown"
        className="relative overflow-hidden rounded-[28px] border border-[#F0BDD0] bg-gradient-to-b from-[#FFFDF9] via-[#FFF4F7] to-[#FCE4EC] p-6 shadow-[0_22px_50px_rgba(165,64,96,0.16)]"
      >
        <div className="text-center">
          <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#C43E67] uppercase">
            {content.familiesLineOne}
          </p>
          <h2 className="font-editorial mt-1.5 text-3xl font-semibold text-[#452016]">
            Make a Birthday Wish
          </h2>
          <p className="mt-1 text-xs text-[#7D4B41]">
            {allBlownOut
              ? 'Wish locked in! May this year sparkle with sweet surprises.'
              : 'Tap each glowing candle — or blow them all out at once!'}
          </p>
        </div>

        {/* Interactive 3D Patisserie Birthday Cake */}
        <div className="relative mx-auto mt-6 flex max-w-[260px] flex-col items-center">
          {/* 5 Interactive Flickering Candles */}
          <div className="z-10 flex items-end justify-center gap-4 pb-1">
            {candlesLit.map((isLit, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => toggleCandle(idx)}
                aria-label={isLit ? `Blow out candle ${idx + 1}` : `Relight candle ${idx + 1}`}
                className="group flex cursor-pointer flex-col items-center focus-visible:outline-2"
              >
                <div className="relative flex h-7 w-5 items-end justify-center">
                  {isLit ? (
                    <span className="animate-candle-flicker relative block h-5 w-3 rounded-full bg-gradient-to-t from-[#F59E0B] via-[#FDE047] to-[#FFFBEB] shadow-[0_0_16px_rgba(251,191,36,0.95)]" />
                  ) : (
                    <motion.span
                      initial={{ opacity: 0.7, y: 4, scale: 0.7 }}
                      animate={{ opacity: 0, y: -16, scale: 1.4 }}
                      transition={{ duration: 0.9 }}
                      className="block h-3 w-3 rounded-full bg-[#D1B5B9]/70 blur-[2px]"
                    />
                  )}
                </div>
                <span
                  className="block h-9 w-2.5 rounded-t-sm border border-[#E59BB0] shadow-sm transition-transform group-hover:-translate-y-0.5"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(135deg, #FFF7F9 0px, #FFF7F9 4px, #F48FB1 4px, #F48FB1 8px)',
                  }}
                />
              </button>
            ))}
          </div>

          {/* 3D Layered Chocolate Ganache & Pink Frosting Cake */}
          <div className="relative w-full overflow-hidden rounded-t-2xl rounded-b-xl border-2 border-[#D8A24A]/60 bg-[#4A2218] shadow-[0_14px_28px_rgba(69,32,22,0.24)]">
            {/* Glossy Chocolate Ganache Drip */}
            <div className="h-4 w-full bg-gradient-to-b from-[#34160F] to-[#4A2218]" />
            {/* Buttercream Center Layer */}
            <div className="h-4 w-full bg-gradient-to-r from-[#FFF1DA] via-[#FFF9EE] to-[#FFF1DA]" />
            {/* Bottom Cake Sponge + Pink Piping */}
            <div className="flex items-center justify-around bg-[#4A2218] px-2 pt-2 pb-1.5">
              {Array.from({ length: 8 }).map((_, idx) => (
                <span
                  key={idx}
                  className="h-3.5 w-3.5 rounded-full bg-gradient-to-b from-[#FBC2D4] to-[#E385A5] shadow-inner"
                />
              ))}
            </div>
          </div>

          {/* Brass Turntable Platter */}
          <div className="h-3 w-[108%] rounded-full bg-gradient-to-r from-[#C89444] via-[#F7DC9F] to-[#B78234] shadow-md" />

          <button
            type="button"
            onClick={blowAllCandles}
            className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full bg-[#C43E67] px-5 py-2 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(196,62,103,0.3)] transition-transform active:scale-95"
          >
            {allBlownOut ? (
              <>
                <Flame className="h-3.5 w-3.5" />
                <span>Relight Candles</span>
              </>
            ) : (
              <>
                <Wind className="h-3.5 w-3.5" />
                <span>Blow Out All Candles ({litCount})</span>
              </>
            )}
          </button>
        </div>

        {/* Patisserie Conveyor Countdown */}
        <div className="mt-6 grid grid-cols-4 gap-2 border-t border-[#F0BDD0]/70 pt-5">
          {[
            { label: 'Days', value: countdown.days },
            { label: 'Hours', value: countdown.hours },
            { label: 'Mins', value: countdown.minutes },
            { label: 'Secs', value: countdown.seconds },
          ].map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center rounded-2xl border border-[#F0C3D0] bg-white/90 py-2.5 shadow-sm"
            >
              <span className="font-editorial text-2xl font-bold text-[#452016]">
                {String(item.value).padStart(2, '0')}
              </span>
              <span className="font-ui text-[9px] font-semibold tracking-[0.18em] text-[#B8385E] uppercase">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </SugarCard3D>

      {/* CHAPTER 2: SWEET HIGHLIGHTS (3D TILT CARDS) */}
      <section data-edit-section="story" className="space-y-4">
        <div className="text-center">
          <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#C43E67] uppercase">
            Inside the Cake Factory
          </p>
          <h2 className="font-editorial mt-1 text-3xl font-semibold text-[#452016]">
            Party Highlights
          </h2>
        </div>

        <CustomFeaturePhoto
          override={content.customImages?.['story-feature-photo']}
          alt={`${content.partnerOne} birthday feature photo`}
          borderClassName="border-[#F0C3D0]"
        />

        <div className="space-y-3.5">
          {content.loveStory.map((item) => (
            <SugarCard3D
              key={item.id}
              className="rounded-3xl border border-[#F0C3D0] bg-white/95 p-5 shadow-[0_14px_30px_rgba(165,64,96,0.1)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#C43E67] uppercase">
                  {item.year}
                </span>
                <span className="font-ui text-[11px] font-medium text-[#9A6459]">
                  {item.location}
                </span>
              </div>
              <h3 className="font-editorial mt-1.5 text-xl font-semibold text-[#452016]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6E4036]">
                {item.story}
              </p>
            </SugarCard3D>
          ))}
        </div>
      </section>

      {/* CHAPTER 3: WELCOME BAR */}
      <SugarCard3D
        editSection="welcome"
        className="rounded-[26px] border border-[#E5B869]/65 bg-gradient-to-br from-[#FFF9F2] to-[#FDE8F0] p-6 text-center shadow-[0_16px_34px_rgba(165,64,96,0.12)]"
      >
        <Sparkles className="mx-auto h-5 w-5 text-[#C43E67]" />
        <p className="font-ui mt-2 text-[10px] font-bold tracking-[0.24em] text-[#A67022] uppercase">
          Early Treat Hour
        </p>
        <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#452016]">
          {content.welcomeEventTitle}
        </h3>
        <p className="mt-1 text-xs font-semibold text-[#B8385E]">
          {content.welcomeEventDate} · {content.welcomeEventVenue}
        </p>
        <p className="mt-2 text-xs leading-relaxed text-[#6E4036]">
          {content.welcomeEventNote}
        </p>
      </SugarCard3D>

      {/* CHAPTER 4: PATISSERIE MENU TIMELINE */}
      <SugarCard3D
        editSection="timeline"
        className="rounded-[28px] border border-[#F0C3D0] bg-white/95 p-6 shadow-[0_18px_38px_rgba(165,64,96,0.12)]"
      >
        <div className="flex items-center justify-center gap-2 text-[#C43E67]">
          <Clock className="h-4 w-4" />
          <span className="font-ui text-[10px] font-bold tracking-[0.24em] uppercase">
            Evening Tasting Menu
          </span>
        </div>
        <h2 className="font-editorial mt-1 text-center text-3xl font-semibold text-[#452016]">
          Party Schedule
        </h2>

        <div className="mt-5 space-y-4">
          {content.timeline.map((event) => (
            <div
              key={event.id}
              className="flex gap-3.5 rounded-2xl border border-[#F7D7E1] bg-[#FFF9FB] p-3.5"
            >
              <div className="shrink-0 rounded-xl bg-[#FCE3EA] px-2.5 py-1.5 text-center">
                <span className="font-ui block text-[11px] font-bold text-[#B8385E]">
                  {event.time}
                </span>
              </div>
              <div className="min-w-0">
                <h3 className="font-editorial text-lg leading-tight font-semibold text-[#452016]">
                  {event.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#7A4B42]">{event.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </SugarCard3D>

      {/* CHAPTER 5: PASTEL DRESS CODE & ARRIVAL */}
      <div className="grid grid-cols-1 gap-4">
        <SugarCard3D
          editSection="attire"
          className="rounded-[26px] border border-[#F0C3D0] bg-white/95 p-6 text-center shadow-[0_14px_30px_rgba(165,64,96,0.1)]"
        >
          <Cake className="mx-auto h-5 w-5 text-[#C43E67]" />
          <p className="font-ui mt-2 text-[10px] font-bold tracking-[0.24em] text-[#B8385E] uppercase">
            Dress Code
          </p>
          <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#452016]">
            {content.dressCodeTitle}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#6E4036]">
            {content.dressCodeSubtitle}
          </p>
          <div className="mt-4 flex items-center justify-center gap-2.5">
            {['#F4A7B9', '#FFF1E2', '#D8A24A', '#C43E67', '#4A2218'].map(
              (hex) => (
                <span
                  key={hex}
                  style={{ backgroundColor: hex }}
                  className="h-7 w-7 rounded-full border-2 border-white shadow-md"
                />
              ),
            )}
          </div>
        </SugarCard3D>

        <SugarCard3D
          editSection="stay"
          className="rounded-[26px] border border-[#F0C3D0] bg-white/95 p-6 shadow-[0_14px_30px_rgba(165,64,96,0.1)]"
        >
          <div className="text-center">
            <MapPin className="mx-auto h-5 w-5 text-[#C43E67]" />
            <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#452016]">
              Venue &amp; Arrival
            </h3>
            <p className="mt-1 text-xs text-[#7A4B42]">{content.stayIntro}</p>
            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C43E67] underline underline-offset-4"
            >
              Open {content.venueName} in Maps
            </a>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} party venue photo`}
            borderClassName="border-[#F0C3D0]"
          />

          <div className="mt-4 space-y-2.5">
            {content.hotels.map((spot) => (
              <a
                key={spot.id}
                href={spot.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl border border-[#F7D7E1] bg-[#FFF9FB] p-3.5 transition-colors hover:border-[#D66B88]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-editorial text-base font-semibold text-[#452016]">
                    {spot.name}
                  </span>
                  <span className="text-[10px] font-semibold text-[#B8385E]">
                    {spot.distance}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#7A4B42]">{spot.note}</p>
              </a>
            ))}
          </div>
        </SugarCard3D>
      </div>

      {/* CHAPTER 6: INTERACTIVE 3D RIBBON PATISSERIE GIFT BOX */}
      <SugarCard3D
        editSection="gift"
        className="rounded-[28px] border border-[#F0C3D0] bg-gradient-to-b from-[#FFFDF9] to-[#FCE6EE] p-6 text-center shadow-[0_18px_40px_rgba(165,64,96,0.14)]"
      >
        <Gift className="mx-auto h-5 w-5 text-[#C43E67]" />
        <h3 className="font-editorial mt-1.5 text-2xl font-semibold text-[#452016]">
          {content.giftHeadline}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-[#6E4036]">
          {content.giftNote}
        </p>

        <div className="origami-3d-stage mx-auto mt-5 max-w-[300px]">
          <button
            type="button"
            onClick={() => setGiftBoxOpen((prev) => !prev)}
            className="relative w-full cursor-pointer text-left focus-visible:outline-2"
          >
            {/* 3D Hinged Pink Ribbon Lid */}
            <motion.div
              animate={{
                rotateX: giftBoxOpen ? -115 : 0,
                y: giftBoxOpen ? -8 : 0,
              }}
              transition={{ duration: 0.65, ease: EASE_SUGAR }}
              style={{ transformOrigin: 'top center' }}
              className="relative z-10 rounded-t-2xl border-2 border-[#E59BB0] bg-gradient-to-r from-[#F6B4C6] via-[#FAD0DC] to-[#F6B4C6] px-4 py-3 text-center shadow-md"
            >
              <span className="font-ui text-[11px] font-bold tracking-[0.2em] text-[#5B1D30] uppercase">
                {giftBoxOpen ? 'Tap to Close Cake Box' : 'Tap Satin Bow to Open'}
              </span>
            </motion.div>

            {/* Box Interior */}
            <div className="rounded-b-2xl border-x-2 border-b-2 border-[#E59BB0] bg-white px-4 py-4 text-center shadow-inner">
              {giftBoxOpen ? (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-1"
                >
                  <p className="font-editorial text-lg font-semibold text-[#C43E67]">
                    {content.giftRegistryLabel}
                  </p>
                  <p className="text-xs text-[#6E4036]">
                    {content.giftRegistryDetails}
                  </p>
                </motion.div>
              ) : (
                <p className="text-xs italic text-[#9A6459]">
                  Sweet birthday wish-list tucked inside...
                </p>
              )}
            </div>
          </button>
        </div>
      </SugarCard3D>

      {/* CHAPTER 7: MULTI-GUEST CUSTOMIZABLE PARTY RSVP */}
      {content.rsvpEnabled && (
        <section
          data-edit-section="rsvp"
          className="rounded-[28px] border border-[#F0C3D0] bg-white p-6 shadow-[0_20px_44px_rgba(165,64,96,0.16)]"
        >
          <div className="mb-4 text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#C43E67] uppercase">
              {content.rsvpDeadline}
            </p>
            <h2 className="font-editorial mt-1 text-3xl font-semibold text-[#452016]">
              RSVP for the Party
            </h2>
          </div>

          <CustomRsvpForm
            templateId={templateId}
            content={content}
            onSubmitRsvp={onSubmitRsvp}
            idPrefix="sugar-rsvp"
          />
        </section>
      )}

      {/* Replay Footer */}
      {onReplayOpening && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={onReplayOpening}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#E59BB0] bg-white/85 px-5 py-2 text-xs font-semibold text-[#B8385E] shadow-sm transition-transform active:scale-95"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay Cake Factory Opening</span>
          </button>
        </div>
      )}
    </div>
  );
};
