import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Binoculars,
  Compass,
  ExternalLink,
  Gift,
  MapPin,
  PawPrint,
  RotateCcw,
  Shirt,
  Sparkles,
  Sun,
  Tent,
} from 'lucide-react';
import type {
  InvitationContent,
  RsvpSubmission,
  SupportedLanguage,
} from '../../../types/invitation';
import { buildMapsUrl } from '../../registry';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';
import { CustomFeaturePhoto } from '../../../components/media/CustomFeaturePhoto';

interface JungleSafariChaptersProps {
  templateId: string;
  content: InvitationContent;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onOpenRsvp?: () => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeCountdown(isoDate: string): CountdownParts {
  const target = new Date(isoDate).getTime();
  const diff = Math.max(0, (Number.isNaN(target) ? Date.now() : target) - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

interface SafariBadge {
  id: string;
  animal: string;
  title: string;
  clue: string;
  accent: string;
  bg: string;
  ring: string;
  glyph: string;
}

const SAFARI_BADGES: SafariBadge[] = [
  {
    id: 'elephant',
    animal: 'Elephant',
    title: 'Splash Oasis',
    clue: 'Bubble cannons & cool berry lemonade station',
    accent: '#2B6E8C',
    bg: '#E8F4F8',
    ring: '#8EC5D9',
    glyph: 'EL',
  },
  {
    id: 'lion',
    animal: 'Lion',
    title: 'Roar Parade',
    clue: 'Crown-making craft table & jungle drum circle',
    accent: '#C87616',
    bg: '#FDF3DF',
    ring: '#EBB664',
    glyph: 'LN',
  },
  {
    id: 'giraffe',
    animal: 'Giraffe',
    title: 'Treetop Treats',
    clue: 'Safari cupcakes, fruit skewers & birthday cake',
    accent: '#9C5E18',
    bg: '#FAF0DC',
    ring: '#DFB170',
    glyph: 'GR',
  },
  {
    id: 'zebra',
    animal: 'Zebra',
    title: 'Wild Stripes',
    clue: 'Treasure map hunt & safari keepsake goodie bags',
    accent: '#2D6A4F',
    bg: '#E8F3EB',
    ring: '#8FC2A3',
    glyph: 'ZB',
  },
];

const COMPASS_HEADINGS = [
  'N · SAFARI BASECAMP',
  'E · WATERING HOLE',
  'S · CAKE CANOPY',
  'W · TREASURE TRAIL',
];

const SAFARI_SWATCHES = [
  { name: 'Canopy Green', hex: '#2D6A4F' },
  { name: 'Savanna Gold', hex: '#E89B2D' },
  { name: 'Khaki Sand', hex: '#D8C39A' },
  { name: 'Leaf Moss', hex: '#6BA368' },
  { name: 'Trail Cocoa', hex: '#6B4423' },
];

export const JungleSafariChapters: React.FC<JungleSafariChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [compassAngle, setCompassAngle] = useState(28);
  const [headingIdx, setHeadingIdx] = useState(0);
  const [flippedBadges, setFlippedBadges] = useState<Record<string, boolean>>({});
  const [trunkOpen, setTrunkOpen] = useState(false);

  useEffect(() => {
    setCountdown(computeCountdown(content.weddingIsoDate));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(content.weddingIsoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [content.weddingIsoDate]);

  const handleSpinCompass = () => {
    setCompassAngle((prev) => prev + 270 + Math.floor(Math.random() * 140));
    setHeadingIdx((prev) => (prev + 1) % COMPASS_HEADINGS.length);
  };

  const toggleBadge = (id: string) => {
    setFlippedBadges((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const stampedCount = Object.values(flippedBadges).filter(Boolean).length;

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  return (
    <div className="relative w-full overflow-x-hidden bg-gradient-to-b from-[#F5EED8] via-[#FBF7E8] to-[#EFE5C6] pb-24 text-[#2F2416]">
      {/* Subtle Sun-Dappled Canopy Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 12%, rgba(45,106,79,0.12) 0%, transparent 40%), radial-gradient(circle at 86% 36%, rgba(232,155,45,0.14) 0%, transparent 42%), radial-gradient(circle at 24% 78%, rgba(107,163,104,0.14) 0%, transparent 44%)',
        }}
      />

      <div className="relative mx-auto flex max-w-xl flex-col gap-12 px-5 pt-10 sm:px-7">
        {/* ======================== 1. INTERACTIVE 3D BRASS EXPLORER COMPASS & COUNTDOWN ======================== */}
        <section
          data-edit-section="countdown"
          className="relative rounded-3xl border-2 border-[#D7C496] bg-[#FFFDF5]/95 p-6 shadow-[0_18px_40px_rgba(68,46,20,0.12)]"
        >
          <div className="flex flex-col items-center text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#2D6A4F] uppercase">
              Expedition Launch
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#3B2614]">
              {content.partnerOne}&apos;s Wild Countdown
            </h2>
            <p className="font-ui mt-1 text-xs text-[#6B573A]">
              {content.familiesLineOne}
              {content.familiesLineTwo ? ` · ${content.familiesLineTwo}` : ''}
            </p>

            {/* Interactive 3D Brass Explorer Compass */}
            <div className="mt-5 flex flex-col items-center">
              <button
                type="button"
                onClick={handleSpinCompass}
                aria-label="Spin the 3D safari explorer compass"
                className="group relative flex h-36 w-36 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D6A4F]"
                style={{ perspective: '900px' }}
              >
                {/* Outer Engraved Brass Rim */}
                <div
                  className="relative flex h-36 w-36 items-center justify-center rounded-full border-[5px] border-[#B68232] bg-gradient-to-br from-[#F9E7B6] via-[#D9A244] to-[#8F5B18] shadow-[0_14px_26px_rgba(88,56,16,0.28),inset_0_2px_6px_rgba(255,255,255,0.6)] transition-transform duration-500 group-hover:[transform:rotateX(12deg)_rotateY(-8deg)]"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Inner Parchment Dial */}
                  <div className="relative flex h-[118px] w-[118px] items-center justify-center rounded-full border-2 border-[#7E521C]/50 bg-[#FDF7E4] shadow-inner">
                    <span className="font-ui absolute top-1.5 text-[10px] font-extrabold text-[#B84A27]">
                      N
                    </span>
                    <span className="font-ui absolute right-2 text-[9px] font-bold text-[#5E482C]">
                      E
                    </span>
                    <span className="font-ui absolute bottom-1.5 text-[9px] font-bold text-[#5E482C]">
                      S
                    </span>
                    <span className="font-ui absolute left-2 text-[9px] font-bold text-[#5E482C]">
                      W
                    </span>

                    {/* Decorative Compass Star Ring */}
                    <div className="h-20 w-20 rounded-full border border-dashed border-[#C7A86A]" />

                    {/* Spinning 3D Magnetic Needle */}
                    <div
                      className="absolute inset-0 flex items-center justify-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{ transform: `rotate(${compassAngle}deg)` }}
                    >
                      <div className="relative flex h-24 w-4 flex-col items-center justify-center">
                        <div
                          className="h-11 w-0 border-r-[6px] border-b-[42px] border-l-[6px] border-r-transparent border-b-[#C94B2B] border-l-transparent drop-shadow-sm"
                          aria-hidden="true"
                        />
                        <div
                          className="h-11 w-0 border-t-[42px] border-r-[6px] border-l-[6px] border-t-[#2D6A4F] border-r-transparent border-l-transparent"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    {/* Brass Center Pin */}
                    <div className="relative z-10 h-4 w-4 rounded-full border-2 border-[#FFF8DF] bg-[#B68232] shadow" />
                  </div>
                </div>
              </button>

              <p className="font-ui mt-3 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.16em] text-[#2D6A4F] uppercase">
                <Compass className="h-3.5 w-3.5 text-[#C87616]" />
                <span>{COMPASS_HEADINGS[headingIdx]}</span>
              </p>
              <span className="font-ui mt-0.5 text-[10px] text-[#7D6848]">
                Tap brass compass to chart the party trail
              </span>
            </div>

            {/* Wooden Trail-Sign Countdown Blocks */}
            <div className="mt-6 grid w-full grid-cols-4 gap-2.5">
              {[
                { label: 'Days', value: countdown.days },
                { label: 'Hours', value: countdown.hours },
                { label: 'Mins', value: countdown.minutes },
                { label: 'Secs', value: countdown.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="flex flex-col items-center rounded-2xl border-2 border-[#7C532B] bg-gradient-to-b from-[#6B4423] to-[#4F3118] px-2 py-3 text-[#FFF9E8] shadow-[0_8px_16px_rgba(68,42,16,0.22)]"
                >
                  <span className="font-editorial text-2xl leading-none font-bold tabular-nums text-[#FCD475]">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="font-ui mt-1 text-[9px] font-semibold tracking-[0.18em] text-[#EAD8B4] uppercase">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================== 2. INTERACTIVE 3D SAFARI STICKER PASSPORT + TRAIL STORY ======================== */}
        <section data-edit-section="story" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#2D6A4F] uppercase">
                Junior Explorer Passport
              </span>
              <h2 className="font-editorial text-2xl font-bold text-[#3B2614]">
                Tap Each Animal Stamp
              </h2>
            </div>
            <span className="font-ui text-xs font-bold text-[#C87616]">
              {stampedCount}/{SAFARI_BADGES.length} Stamps Collected
            </span>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['story-feature-photo']}
            alt={`${content.partnerOne} safari birthday photo`}
            borderClassName="border-[#D8C79B]"
          />

          {/* 4 Interactive 3D Flipping Animal Passport Badges */}
          <div className="grid grid-cols-2 gap-3">
            {SAFARI_BADGES.map((badge) => {
              const isFlipped = Boolean(flippedBadges[badge.id]);
              return (
                <button
                  key={badge.id}
                  type="button"
                  onClick={() => toggleBadge(badge.id)}
                  aria-pressed={isFlipped}
                  className="h-36 w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6A4F]"
                  style={{ perspective: '900px' }}
                >
                  <div
                    className="relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                    }}
                  >
                    {/* Front Face */}
                    <div
                      className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 p-3 text-center shadow-[0_8px_20px_rgba(68,46,20,0.09)]"
                      style={{
                        backgroundColor: badge.bg,
                        borderColor: badge.ring,
                        backfaceVisibility: 'hidden',
                      }}
                    >
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-full border-2 font-editorial text-sm font-bold text-white shadow-sm"
                        style={{
                          backgroundColor: badge.accent,
                          borderColor: '#FFFDF5',
                        }}
                      >
                        {badge.glyph}
                      </div>
                      <p
                        className="font-editorial mt-2 text-base font-bold"
                        style={{ color: badge.accent }}
                      >
                        {badge.animal}
                      </p>
                      <span className="font-ui mt-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#6B5A42] uppercase">
                        Tap to Stamp
                      </span>
                    </div>

                    {/* Back Face (3D Flipped Clue) */}
                    <div
                      className="absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-[#2D6A4F] bg-[#214E3A] p-3.5 text-[#FFFDF5] shadow-[0_12px_24px_rgba(27,67,50,0.28)]"
                      style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-ui text-[9px] font-bold tracking-[0.18em] text-[#FCD475] uppercase">
                          Stamped!
                        </span>
                        <PawPrint className="h-3.5 w-3.5 text-[#FCD475]" />
                      </div>
                      <div>
                        <p className="font-editorial text-sm font-bold text-white">
                          {badge.title}
                        </p>
                        <p className="font-ui mt-1 text-[11px] leading-snug text-[#D8EFE2]">
                          {badge.clue}
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Trail Field-Journal Story Milestones */}
          <div className="space-y-3 pt-2">
            {content.loveStory.map((chapter, idx) => (
              <motion.article
                key={chapter.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="rounded-2xl border border-[#D8C79B] bg-[#FFFDF6] p-4 shadow-[0_8px_20px_rgba(74,50,22,0.08)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-ui text-[10px] font-bold tracking-[0.2em] text-[#2D6A4F] uppercase">
                    Field Note {chapter.chapter} · {chapter.year}
                  </span>
                  <span className="font-ui text-[11px] font-medium text-[#9A6E32]">
                    {chapter.location}
                  </span>
                </div>
                <h3 className="font-editorial mt-1 text-lg font-bold text-[#3B2614]">
                  {chapter.title}
                </h3>
                <p className="font-ui mt-1.5 text-sm leading-relaxed text-[#5C4B35]">
                  {chapter.story}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ======================== 3. BASECAMP CHECK-IN (WELCOME) ======================== */}
        <section
          data-edit-section="welcome"
          className="relative overflow-hidden rounded-3xl border-2 border-dashed border-[#B68D4C] bg-[#24533E] p-6 text-[#FFFDF5] shadow-[0_16px_34px_rgba(27,67,50,0.24)]"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E89B2D] text-[#2B1B0A] shadow">
              <Tent className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#FCD475] uppercase">
                Basecamp Check-In
              </span>
              <h2 className="font-editorial mt-0.5 text-xl font-bold text-white">
                {content.welcomeEventTitle}
              </h2>
              <p className="font-ui mt-1 text-xs font-semibold text-[#D6EFE1]">
                {content.welcomeEventDate}
              </p>
              <p className="font-ui mt-0.5 text-xs text-[#BCE2CE]">
                {content.welcomeEventVenue}
              </p>
              <p className="font-ui mt-2.5 text-sm leading-relaxed text-[#F2FAF5]">
                {content.welcomeEventNote}
              </p>
            </div>
          </div>
        </section>

        {/* ======================== 4. PAW-PRINT TRAIL SCHEDULE ======================== */}
        <section data-edit-section="timeline" className="space-y-4">
          <div className="text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#2D6A4F] uppercase">
              Safari Map Itinerary
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#3B2614]">
              Expedition Trail Schedule
            </h2>
          </div>

          <div className="relative space-y-3 pl-7">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3 w-0.5 border-l-2 border-dashed border-[#B68D4C]"
            />
            {content.timeline.map((item) => (
              <div
                key={item.id}
                className="relative rounded-2xl border border-[#DFCEA4] bg-[#FFFDF6] p-4 shadow-[0_6px_16px_rgba(74,50,22,0.07)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-4 -left-[26px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#FFFDF6] bg-[#2D6A4F] text-[#FCD475] shadow"
                >
                  <PawPrint className="h-2.5 w-2.5" />
                </span>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-editorial text-base font-bold text-[#3B2614]">
                    {item.title}
                  </h3>
                  <span className="font-ui text-xs font-bold tabular-nums text-[#C87616]">
                    {item.time}
                  </span>
                </div>
                <p className="font-ui mt-1 text-xs leading-relaxed text-[#625038]">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 5. SAFARI PLAYWEAR & BASECAMP DIRECTIONS ======================== */}
        <section
          data-edit-section="attire"
          className="rounded-3xl border border-[#D8C79B] bg-[#FFFDF6] p-6 shadow-[0_12px_28px_rgba(74,50,22,0.08)]"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F3EB] text-[#2D6A4F]">
              <Shirt className="h-5 w-5" />
            </div>
            <div>
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#2D6A4F] uppercase">
                Explorer Dress Code
              </span>
              <h2 className="font-editorial text-xl font-bold text-[#3B2614]">
                {content.dressCodeTitle}
              </h2>
            </div>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#5C4B35]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {SAFARI_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex items-center gap-1.5">
                <span
                  className="h-5 w-5 rounded-full border-2 border-white shadow"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-ui text-[11px] font-medium text-[#5C4B35]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section
          data-edit-section="stay"
          className="rounded-3xl border border-[#D8C79B] bg-[#FFFDF6] p-6 shadow-[0_12px_28px_rgba(74,50,22,0.08)]"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF3DF] text-[#C87616]">
                <Binoculars className="h-5 w-5" />
              </div>
              <div>
                <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#C87616] uppercase">
                  Park &amp; Parking Guide
                </span>
                <h2 className="font-editorial text-xl font-bold text-[#3B2614]">
                  Finding Basecamp
                </h2>
              </div>
            </div>
            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#2D6A4F] px-3 text-xs font-semibold text-[#FFFDF5] transition-opacity hover:opacity-90"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Map</span>
            </a>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#5C4B35]">
            {content.stayIntro}
          </p>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} safari venue photo`}
            borderClassName="border-[#D8C79B]"
          />

          <div className="mt-4 space-y-2.5">
            {content.hotels.map((spot) => (
              <div
                key={spot.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[#EAE0C3] bg-[#FBF7E9] p-3.5"
              >
                <div className="min-w-0">
                  <h3 className="font-editorial text-base font-bold text-[#3B2614]">
                    {spot.name}
                  </h3>
                  <p className="font-ui text-[11px] font-semibold text-[#2D6A4F]">
                    {spot.distance}
                  </p>
                  <p className="font-ui mt-1 text-xs text-[#625038]">
                    {spot.note}
                  </p>
                </div>
                {spot.mapsUrl && (
                  <a
                    href={spot.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open directions for ${spot.name}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D8C79B] bg-white text-[#2D6A4F]"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 6. INTERACTIVE 3D WOODEN TREASURE TRUNK (GIFT) ======================== */}
        <section
          data-edit-section="gift"
          className="rounded-3xl border-2 border-[#C8A664] bg-gradient-to-b from-[#FFFDF6] to-[#F7EED5] p-6 text-center shadow-[0_16px_34px_rgba(74,50,22,0.12)]"
        >
          <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#C87616] uppercase">
            Explorer Treasure Trunk
          </span>
          <h2 className="font-editorial mt-1 text-2xl font-bold text-[#3B2614]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-sm text-[#5C4B35]">
            {content.giftNote}
          </p>

          {/* Interactive 3D Hinged Wooden Chest */}
          <div className="mx-auto mt-6 max-w-xs" style={{ perspective: '1000px' }}>
            <button
              type="button"
              onClick={() => setTrunkOpen((prev) => !prev)}
              aria-expanded={trunkOpen}
              className="relative w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D6A4F]"
            >
              {/* Hinged Top Chest Lid */}
              <div
                className="relative z-20 flex h-16 w-full items-center justify-between rounded-t-2xl border-2 border-[#4A2E14] bg-gradient-to-b from-[#8A5A2F] to-[#6B421E] px-5 shadow-md transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transformOrigin: 'top center',
                  transform: trunkOpen ? 'rotateX(108deg)' : 'rotateX(0deg)',
                }}
              >
                <span className="h-full w-3 bg-[#C89B42]/80" />
                <div className="flex items-center gap-1.5 rounded-lg border border-[#F5D37B] bg-[#B68232] px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-[#FFFDF5] uppercase shadow">
                  <Gift className="h-3.5 w-3.5" />
                  <span>{trunkOpen ? 'Close Trunk' : 'Unbuckle Trunk'}</span>
                </div>
                <span className="h-full w-3 bg-[#C89B42]/80" />
              </div>

              {/* Lower Wooden Chest Body */}
              <div className="relative z-10 overflow-hidden rounded-b-2xl border-x-2 border-b-2 border-[#4A2E14] bg-gradient-to-b from-[#5E3A1B] to-[#472B12] px-5 py-5 text-center text-[#FFFDF5] shadow-[0_14px_26px_rgba(68,42,16,0.26)]">
                {trunkOpen ? (
                  <div className="animate-birthday-pop-in space-y-2 rounded-xl border border-[#F5D37B]/60 bg-[#24533E] p-4">
                    <div className="flex items-center justify-center gap-1.5 text-[#FCD475]">
                      <Sparkles className="h-4 w-4" />
                      <span className="font-ui text-[10px] font-bold tracking-[0.2em] uppercase">
                        {content.giftRegistryLabel}
                      </span>
                    </div>
                    <p className="font-ui text-xs leading-relaxed text-[#EAF7F0]">
                      {content.giftRegistryDetails}
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center py-2">
                    <Sun className="h-5 w-5 text-[#FCD475]" />
                    <p className="font-ui mt-1.5 text-xs font-medium text-[#EFE0BE]">
                      Tap the brass latch to peek inside Leo&apos;s wish chest
                    </p>
                  </div>
                )}
              </div>
            </button>
          </div>
        </section>

        {/* ======================== 7. CUSTOM MULTI-GUEST PARTY RSVP ======================== */}
        {content.rsvpEnabled && (
          <section
            data-edit-section="rsvp"
            className="rounded-3xl border-2 border-[#2D6A4F]/30 bg-[#FFFDF6] p-6 shadow-[0_16px_34px_rgba(45,106,79,0.12)]"
          >
            <div className="mb-5 text-center">
              <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#2D6A4F] uppercase">
                Join the Expedition
              </span>
              <h2 className="font-editorial mt-1 text-2xl font-bold text-[#3B2614]">
                Safari Party RSVP
              </h2>
              <p className="font-ui mt-1 text-xs text-[#6B573A]">
                {content.rsvpDeadline}
              </p>
            </div>

            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="jungle-safari"
            />
          </section>
        )}

        {/* Footer & Replay */}
        <footer className="flex flex-col items-center gap-3 pt-2 text-center">
          <p className="font-editorial text-sm italic text-[#5C4B35]">
            {content.additionalMessage}
          </p>
          {onReplayOpening && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="font-ui inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#C8B280] bg-[#FFFDF6] px-5 text-xs font-semibold tracking-[0.16em] text-[#2D6A4F] uppercase shadow-sm transition-transform active:scale-95"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Safari Scroll</span>
            </button>
          )}
        </footer>
      </div>
    </div>
  );
};
