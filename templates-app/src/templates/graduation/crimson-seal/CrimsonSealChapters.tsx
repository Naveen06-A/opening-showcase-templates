import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Feather,
  GraduationCap,
  MapPin,
  RotateCcw,
  ShieldCheck,
  Stamp,
} from 'lucide-react';
import type {
  InvitationContent,
  RsvpSubmission,
  SupportedLanguage,
} from '../../../types/invitation';
import { buildMapsUrl } from '../../registry';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';
import { CustomFeaturePhoto } from '../../../components/media/CustomFeaturePhoto';

interface CrimsonSealChaptersProps {
  templateId: string;
  content: InvitationContent;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onOpenRsvp: () => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

const EASE_CHRONICLE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ACADEMIC_MOTTOS = [
  { latin: 'Per Aspera Ad Astra', meaning: 'Through hardship to the stars' },
  { latin: 'Veritas Et Honor', meaning: 'Truth, scholarship & integrity' },
  { latin: 'Sapientia Vincit', meaning: 'Wisdom endures through every chapter' },
];

const LIBRARY_SWATCHES = [
  { name: 'Crimson Wax', hex: '#8E1B24' },
  { name: 'Mahogany', hex: '#3A1E17' },
  { name: 'Antique Brass', hex: '#C9933B' },
  { name: 'Folio Cream', hex: '#F5E8CE' },
  { name: 'Scholar Navy', hex: '#1B283C' },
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

export const CrimsonSealChapters: React.FC<CrimsonSealChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [mottoIdx, setMottoIdx] = useState(0);
  const [isStamping, setIsStamping] = useState(false);
  const [folioIdx, setFolioIdx] = useState(0);
  const [ribbonUntied, setRibbonUntied] = useState(false);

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
  const safeFolioIdx = Math.min(folioIdx, Math.max(0, milestones.length - 1));
  const currentFolio = milestones[safeFolioIdx];
  const activeMotto = ACADEMIC_MOTTOS[mottoIdx % ACADEMIC_MOTTOS.length];

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  const handlePressWaxSeal = () => {
    setIsStamping(true);
    setMottoIdx((prev) => (prev + 1) % ACADEMIC_MOTTOS.length);
    window.setTimeout(() => setIsStamping(false), 620);
  };

  return (
    <div className="relative z-10 w-full bg-gradient-to-b from-[#26140F] via-[#EFE2C9] to-[#E6D6BC] text-[#2E1812]">
      <div
        aria-hidden="true"
        className="pointer-events-none h-10 w-full bg-gradient-to-b from-[#26140F] via-[#3A1F17]/70 to-transparent"
      />

      <div className="mx-auto flex w-full max-w-xl flex-col gap-7 px-4 pt-3 pb-24 sm:px-6">
        {/* ============================================================
            1. INTERACTIVE 3D BRASS-STAMP CRIMSON WAX SEAL & COUNTDOWN
            ============================================================ */}
        <section
          data-edit-section="countdown"
          className="relative overflow-hidden rounded-[26px] border border-[#C7A77F] bg-[#FBF4E5] shadow-[0_18px_40px_rgba(46,24,18,0.2)]"
        >
          <div className="relative overflow-hidden bg-gradient-to-b from-[#321712] via-[#461D19] to-[#2B1410] px-5 pt-6 pb-7 text-center text-[#F9F0DE]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,147,59,0.34)_0%,transparent_70%)]"
            />

            <p className="font-ui relative z-10 text-[10px] font-bold tracking-[0.26em] text-[#E8C479] uppercase">
              {content.monogram} · SEALED CHRONICLE
            </p>
            <h2 className="font-editorial relative z-10 mt-1 text-2xl font-semibold text-[#FFFBF2] sm:text-[26px]">
              {content.familiesLineOne}
            </h2>
            <p className="font-editorial relative z-10 mt-0.5 text-sm italic text-[#E7D4B6]">
              {content.familiesLineTwo}
            </p>

            {/* Interactive 3D Crimson Wax Seal Press */}
            <div className="origami-3d-stage relative z-10 mt-5 flex flex-col items-center">
              <motion.button
                type="button"
                onClick={handlePressWaxSeal}
                aria-label="Press crimson wax seal to cycle academic motto"
                animate={
                  isStamping
                    ? { scale: [1, 0.86, 1.06, 1], rotateX: [0, 22, -4, 0] }
                    : { scale: 1, rotateX: 0 }
                }
                transition={{ duration: 0.56, ease: EASE_CHRONICLE }}
                className="animate-wax-seal-3d relative flex h-24 w-24 cursor-pointer items-center justify-center rounded-full border-4 border-[#B82834] bg-[radial-gradient(circle_at_35%_30%,#B62632_0%,#8E1B24_58%,#5E0D14_100%)] text-[#F6DFA2] shadow-[0_12px_26px_rgba(0,0,0,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C479]"
              >
                <div className="flex h-[74px] w-[74px] flex-col items-center justify-center rounded-full border border-[#E8C479]/65">
                  <GraduationCap className="h-7 w-7 text-[#F6DFA2]" />
                  <span className="font-ui mt-0.5 text-[8px] font-bold tracking-[0.2em] text-[#F6DFA2] uppercase">
                    SEAL
                  </span>
                </div>
              </motion.button>

              <p className="font-editorial mt-3 text-base italic text-[#F7E6BE]">
                “{activeMotto.latin}”
              </p>
              <p className="font-ui text-[11px] text-[#D9C2A0]">
                {activeMotto.meaning}
              </p>

              <button
                type="button"
                onClick={handlePressWaxSeal}
                className="font-ui mt-2.5 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border-b border-[#E8C479]/55 px-2 text-xs font-semibold tracking-[0.14em] text-[#FFFBF2] uppercase transition-opacity hover:opacity-85"
              >
                <Stamp className="h-3.5 w-3.5 text-[#E8C479]" />
                <span>Press Brass Stamp</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-4 divide-x divide-[#DECBA9] bg-[#FBF4E5] py-4 text-center">
            {[
              { label: 'Days', value: countdown.days },
              { label: 'Hours', value: countdown.hours },
              { label: 'Mins', value: countdown.minutes },
              { label: 'Secs', value: countdown.seconds },
            ].map((unit) => (
              <div key={unit.label} className="px-1">
                <p className="font-editorial text-2xl font-bold tabular-nums text-[#2E1812] sm:text-3xl">
                  {String(unit.value).padStart(2, '0')}
                </p>
                <p className="font-ui mt-0.5 text-[10px] font-semibold tracking-[0.18em] text-[#8E1B24] uppercase">
                  {unit.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            2. 3D PAGE-TURNING LIBRARY FOLIO (ACADEMIC CHRONICLE)
            ============================================================ */}
        <section
          data-edit-section="story"
          className="relative overflow-hidden rounded-[26px] border border-[#C9AF89] bg-[#F9F0DE] p-5 shadow-[0_18px_38px_rgba(46,24,18,0.14)] sm:p-6"
        >
          <div className="text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#8E1B24] uppercase">
              ARCHIVAL MANUSCRIPT
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#2E1812] sm:text-[28px]">
              Chapters of Scholarship
            </h2>
            <p className="font-ui mt-1 text-xs text-[#6E4D3E]">
              Turn the bound parchment leaves to trace the journey to hooding
            </p>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['story-feature-photo']}
            alt={`${content.partnerOne} archival graduation portrait`}
            borderClassName="border-[#C9AF89]"
          />

          {milestones.length > 0 && currentFolio && (
            <div className="mt-5">
              {/* Chapter Index Tabs */}
              <div className="grid grid-cols-4 gap-1.5">
                {milestones.map((m, idx) => {
                  const active = idx === safeFolioIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setFolioIdx(idx)}
                      aria-pressed={active}
                      className={`min-h-[44px] cursor-pointer rounded-xl border px-2 py-1.5 text-center transition-all ${
                        active
                          ? 'border-[#8E1B24] bg-[#8E1B24] text-[#FFFBF2] shadow-sm'
                          : 'border-[#D6BEA0] bg-[#FFFBF2] text-[#543328] hover:border-[#8E1B24]/60'
                      }`}
                    >
                      <span className="font-ui block text-[9px] font-bold tracking-[0.14em] uppercase opacity-80">
                        {m.chapter}
                      </span>
                      <span className="font-editorial block text-sm font-bold tabular-nums">
                        {m.year}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* 3D Hinged Leather Folio Page Turn */}
              <div className="origami-3d-stage mt-4">
                <AnimatePresence mode="wait">
                  <motion.article
                    key={currentFolio.id}
                    initial={{ opacity: 0, rotateY: -22, x: 16 }}
                    animate={{ opacity: 1, rotateY: 0, x: 0 }}
                    exit={{ opacity: 0, rotateY: 18, x: -14 }}
                    transition={{ duration: 0.44, ease: EASE_CHRONICLE }}
                    style={{ transformOrigin: 'left center' }}
                    className="folio-3d-book-edge rounded-2xl border border-[#C9AF89] bg-[#FFFBF2] p-5 text-left"
                  >
                    <div className="flex items-center justify-between border-b border-[#E5D4B8] pb-2.5">
                      <span className="font-ui inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] text-[#8E1B24] uppercase">
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>
                          {currentFolio.chapter} · {currentFolio.year}
                        </span>
                      </span>
                      <Feather className="h-4 w-4 text-[#B6822E]" />
                    </div>

                    <h3 className="font-editorial mt-3 text-xl font-bold text-[#2E1812] sm:text-2xl">
                      {currentFolio.title}
                    </h3>
                    <p className="font-ui mt-1 flex items-center gap-1.5 text-xs font-medium text-[#8E1B24]">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span>{currentFolio.location}</span>
                    </p>
                    <p className="font-editorial mt-3 text-[15px] leading-relaxed text-[#4E3026]">
                      {currentFolio.story}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-[#EAE0CA] pt-3">
                      <button
                        type="button"
                        onClick={() =>
                          setFolioIdx((prev) =>
                            prev === 0 ? milestones.length - 1 : prev - 1,
                          )
                        }
                        className="font-ui inline-flex min-h-[40px] cursor-pointer items-center gap-1 text-xs font-semibold text-[#543328] hover:text-[#8E1B24]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        <span>Previous Leaf</span>
                      </button>
                      <span className="font-ui text-[11px] font-medium tabular-nums text-[#7C594B]">
                        {safeFolioIdx + 1} / {milestones.length}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setFolioIdx((prev) => (prev + 1) % milestones.length)
                        }
                        className="font-ui inline-flex min-h-[40px] cursor-pointer items-center gap-1 text-xs font-semibold text-[#8E1B24] hover:opacity-80"
                      >
                        <span>Turn Page</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>
            </div>
          )}
        </section>

        {/* ============================================================
            3. SCHOLARS' PRELUDE & RECEPTION
            ============================================================ */}
        <section
          data-edit-section="welcome"
          className="rounded-[26px] border border-[#D4BC9B] bg-[#FFFBF2] p-6 text-center shadow-[0_14px_32px_rgba(46,24,18,0.1)]"
        >
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#8E1B24]/30 bg-[#F7E3E5] text-[#8E1B24]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <p className="font-ui mt-3 text-[10px] font-bold tracking-[0.24em] text-[#8E1B24] uppercase">
            PRE-CEREMONY GATHERING
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#2E1812]">
            {content.welcomeEventTitle}
          </h2>
          <p className="font-ui mt-1.5 text-xs font-semibold text-[#9E6E1F]">
            {content.welcomeEventDate}
          </p>
          <p className="font-editorial mt-1 text-base font-medium text-[#543328]">
            {content.welcomeEventVenue}
          </p>
          <p className="font-ui mx-auto mt-2.5 max-w-md text-xs leading-relaxed text-[#6E4D3E]">
            {content.welcomeEventNote}
          </p>
        </section>

        {/* ============================================================
            4. HOODING & BANQUET SCHEDULE
            ============================================================ */}
        <section
          data-edit-section="timeline"
          className="rounded-[26px] border border-[#D4BC9B] bg-[#FFFBF2] p-6 shadow-[0_14px_32px_rgba(46,24,18,0.1)]"
        >
          <div className="text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#8E1B24] uppercase">
              EVENING PROGRAM
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#2E1812]">
              Ceremony Schedule
            </h2>
          </div>

          <ol className="relative mt-6 space-y-4 before:absolute before:top-3 before:bottom-3 before:left-[17px] before:w-[2px] before:bg-gradient-to-b before:from-[#8E1B24] before:via-[#C9933B] before:to-[#3A1E17]">
            {content.timeline.map((item) => (
              <li key={item.id} className="relative pl-11">
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 left-2.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#FFFBF2] bg-[#8E1B24] shadow"
                />
                <div className="rounded-2xl border border-[#E5D5BC] bg-[#F9F0DE]/65 px-4 py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-editorial text-lg font-semibold text-[#2E1812]">
                      {item.title}
                    </h3>
                    <span className="font-ui inline-flex items-center gap-1 text-xs font-bold tabular-nums text-[#8E1B24]">
                      <Clock className="h-3.5 w-3.5" />
                      {item.time}
                    </span>
                  </div>
                  <p className="font-ui mt-1 text-xs leading-relaxed text-[#5D3D30]">
                    {item.subtitle}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ============================================================
            5. ACADEMIC EVENING ATTIRE
            ============================================================ */}
        <section
          data-edit-section="attire"
          className="rounded-[26px] border border-[#D4BC9B] bg-[#FFFBF2] p-6 text-center shadow-[0_14px_32px_rgba(46,24,18,0.1)]"
        >
          <p className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#8E1B24] uppercase">
            DRESS CODE &amp; REGALIA PALETTE
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#2E1812]">
            {content.dressCodeTitle}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#5D3D30]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-5 grid grid-cols-5 gap-2">
            {LIBRARY_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex flex-col items-center">
                <span
                  style={{ backgroundColor: swatch.hex }}
                  className="h-10 w-10 rounded-full border-2 border-white shadow-[0_4px_12px_rgba(46,24,18,0.18)]"
                />
                <span className="font-ui mt-1.5 text-[10px] leading-tight text-[#6E4D3E]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            6. LIBRARY HALL DIRECTIONS & STAY
            ============================================================ */}
        <section
          data-edit-section="stay"
          className="rounded-[26px] border border-[#D4BC9B] bg-[#FFFBF2] p-6 shadow-[0_14px_32px_rgba(46,24,18,0.1)]"
        >
          <div className="text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#8E1B24] uppercase">
              LIBRARY HALL &amp; ACCOMMODATIONS
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#2E1812]">
              {content.venueName}
            </h2>
            <p className="font-ui mt-1 text-xs font-medium text-[#9E6E1F]">
              {content.venueLocation}
            </p>
            <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#5D3D30]">
              {content.stayIntro}
            </p>

            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#8E1B24] px-5 text-xs font-semibold text-[#FFFBF2] transition-opacity hover:opacity-90"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Open Hall Directions</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} ceremony hall`}
            borderClassName="border-[#D4BC9B]"
          />

          {content.hotels.length > 0 && (
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {content.hotels.map((hotel) => (
                <a
                  key={hotel.id}
                  href={buildMapsUrl(hotel.name, content.venueLocation, hotel.mapsUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-[#DFCBB0] bg-[#F9F0DE]/65 p-4 transition-colors hover:border-[#8E1B24]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-editorial text-base font-bold text-[#2E1812]">
                        {hotel.name}
                      </h3>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#8E1B24] opacity-75 transition-opacity group-hover:opacity-100" />
                    </div>
                    <p className="font-ui mt-0.5 text-[11px] font-semibold text-[#9E6E1F]">
                      {hotel.distance}
                    </p>
                    <p className="font-ui mt-1.5 text-xs leading-relaxed text-[#5D3D30]">
                      {hotel.note}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>

        {/* ============================================================
            7. INTERACTIVE 3D CRIMSON VELVET RIBBON KEEPSAKE FOLIO
            ============================================================ */}
        <section
          data-edit-section="gift"
          className="origami-3d-stage rounded-[26px] border border-[#C9A87D] bg-gradient-to-b from-[#3A1C16] to-[#28120E] p-6 text-center text-[#F9F0DE] shadow-[0_18px_36px_rgba(46,24,18,0.24)]"
        >
          <p className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#E8C479] uppercase">
            SEALED KEEPSAKE FOLIO
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#FFFBF2]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#E3CEB1]">
            {content.giftNote}
          </p>

          <div className="mt-5 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setRibbonUntied((prev) => !prev)}
              aria-expanded={ribbonUntied}
              className="flex min-h-[48px] w-full max-w-sm cursor-pointer items-center justify-center gap-2.5 rounded-2xl border border-[#E8C479]/70 bg-[#8E1B24] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#FFFBF2] uppercase shadow-[0_10px_22px_rgba(0,0,0,0.3)] transition-transform active:scale-[0.98]"
            >
              <Stamp className="h-4 w-4 text-[#F6DFA2]" />
              <span>
                {ribbonUntied
                  ? 'Retie Crimson Velvet Ribbon'
                  : 'Untie Ribbon & Open Keepsake'}
              </span>
            </button>

            <motion.div
              initial={false}
              animate={{
                opacity: ribbonUntied ? 1 : 0,
                rotateX: ribbonUntied ? 0 : -45,
                height: ribbonUntied ? 'auto' : 0,
              }}
              transition={{ duration: 0.54, ease: EASE_CHRONICLE }}
              style={{ transformOrigin: 'top center' }}
              className="w-full max-w-sm overflow-hidden"
            >
              <div className="mt-3 rounded-2xl border border-[#C9933B] bg-[#FBF4E5] p-5 text-center text-[#2E1812]">
                <p className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#8E1B24] uppercase">
                  GRADUATE TRIBUTE NOTE
                </p>
                <p className="font-editorial mt-1.5 text-lg font-bold text-[#2E1812]">
                  {content.giftRegistryLabel}
                </p>
                <p className="font-ui mt-1.5 text-xs leading-relaxed text-[#5D3D30]">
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
          className="rounded-[26px] border border-[#D4BC9B] bg-[#FFFBF2] p-5 shadow-[0_18px_38px_rgba(46,24,18,0.14)] sm:p-6"
        >
          <div className="mb-5 text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#8E1B24] uppercase">
              SIGN THE CHRONICLE · RSVP
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#2E1812] sm:text-3xl">
              Confirm Your Attendance
            </h2>
            <p className="font-ui mt-1 text-xs font-medium text-[#9E6E1F]">
              {content.rsvpDeadline}
            </p>
          </div>

          {content.rsvpEnabled ? (
            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="crimson-seal-rsvp"
            />
          ) : (
            <p className="font-ui rounded-xl border border-dashed border-[#D4BC9B] py-5 text-center text-xs text-[#7C594B]">
              RSVP responses are currently paused by the host.
            </p>
          )}

          {onReplayOpening && (
            <div className="mt-6 flex justify-center border-t border-[#E6D6BC] pt-5">
              <button
                type="button"
                onClick={onReplayOpening}
                className="font-ui inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#8E1B24]/40 bg-[#F7E3E5] px-4 text-xs font-semibold text-[#2E1812] transition-opacity hover:opacity-85"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#8E1B24]" />
                <span>Replay Wax Seal Opening</span>
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
