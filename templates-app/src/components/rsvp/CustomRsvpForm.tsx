import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Minus, Plus, User } from 'lucide-react';
import type {
  InvitationContent,
  RsvpGuestDetail,
  RsvpSubmission,
} from '../../types/invitation';
import {
  getTemplateUiTheme,
  normalizeRsvpConfig,
} from '../../templates/templateTheme';

interface CustomRsvpFormProps {
  templateId: string;
  content: InvitationContent;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onDone?: () => void;
  doneLabel?: string;
  idPrefix?: string;
}

function createEmptyGuest(
  foodOptions: string[],
  drinkOptions: string[],
): RsvpGuestDetail {
  return {
    name: '',
    food: foodOptions[0] ?? '',
    drink: drinkOptions[0] ?? '',
    dietary: [],
    dietaryNote: '',
    customAnswers: {},
  };
}

export const CustomRsvpForm: React.FC<CustomRsvpFormProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onDone,
  doneLabel = 'Return to Invitation',
  idPrefix = 'rsvp',
}) => {
  const theme = useMemo(() => getTemplateUiTheme(templateId), [templateId]);
  const rsvpConfig = useMemo(
    () => normalizeRsvpConfig(content.rsvpConfig),
    [content.rsvpConfig],
  );
  const maxGuests = Math.max(1, Math.min(12, content.maxGuestsPerRsvp || 4));

  const [primaryName, setPrimaryName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState(1);
  const [guests, setGuests] = useState<RsvpGuestDetail[]>(() => [
    createEmptyGuest(rsvpConfig.foodOptions, rsvpConfig.drinkOptions),
  ]);
  const [partyCustomAnswers, setPartyCustomAnswers] = useState<
    Record<string, string>
  >({});
  const [songRequest, setSongRequest] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<RsvpSubmission | null>(null);

  // Clamp guest count if host lowers maxGuestsPerRsvp in live editor
  useEffect(() => {
    if (guestCount > maxGuests) {
      setGuestCount(maxGuests);
    }
  }, [guestCount, maxGuests]);

  // Synchronize guest detail array length whenever guestCount changes
  useEffect(() => {
    setGuests((prev) => {
      if (prev.length === guestCount) return prev;
      if (prev.length < guestCount) {
        const additions = Array.from(
          { length: guestCount - prev.length },
          () => createEmptyGuest(rsvpConfig.foodOptions, rsvpConfig.drinkOptions),
        );
        return [...prev, ...additions];
      }
      return prev.slice(0, guestCount);
    });
  }, [guestCount, rsvpConfig.foodOptions, rsvpConfig.drinkOptions]);

  // Keep selected food/drink valid if host edits options live
  useEffect(() => {
    setGuests((prev) =>
      prev.map((guest) => ({
        ...guest,
        food:
          guest.food && rsvpConfig.foodOptions.includes(guest.food)
            ? guest.food
            : rsvpConfig.foodOptions[0] ?? '',
        drink:
          guest.drink && rsvpConfig.drinkOptions.includes(guest.drink)
            ? guest.drink
            : rsvpConfig.drinkOptions[0] ?? '',
      })),
    );
  }, [rsvpConfig.foodOptions, rsvpConfig.drinkOptions]);

  const updateGuest = (
    index: number,
    updater: (current: RsvpGuestDetail) => RsvpGuestDetail,
  ) => {
    setGuests((prev) =>
      prev.map((g, idx) => (idx === index ? updater(g) : g)),
    );
  };

  const toggleGuestDietary = (guestIdx: number, tag: string) => {
    updateGuest(guestIdx, (g) => {
      const current = g.dietary ?? [];
      const exists = current.includes(tag);
      return {
        ...g,
        dietary: exists
          ? current.filter((item) => item !== tag)
          : [...current, tag],
      };
    });
  };

  const guestScopedFields = useMemo(
    () => rsvpConfig.customFields.filter((f) => f.scope === 'guest'),
    [rsvpConfig.customFields],
  );
  const partyScopedFields = useMemo(
    () => rsvpConfig.customFields.filter((f) => f.scope === 'party'),
    [rsvpConfig.customFields],
  );

  const hasPerGuestChoices =
    (rsvpConfig.foodEnabled && rsvpConfig.foodOptions.length > 0) ||
    (rsvpConfig.drinkEnabled && rsvpConfig.drinkOptions.length > 0) ||
    rsvpConfig.dietaryEnabled ||
    guestScopedFields.length > 0;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedPrimary = primaryName.trim();
    if (!trimmedPrimary) {
      setError('Please enter your full name to respond.');
      return;
    }

    if (attending === 'yes' && rsvpConfig.collectGuestNames && guestCount > 1) {
      for (let i = 1; i < guestCount; i += 1) {
        if (!guests[i]?.name?.trim()) {
          setError(`Please enter the name for Guest ${i + 1}.`);
          return;
        }
      }
    }

    const compiledGuests: RsvpGuestDetail[] =
      attending === 'yes'
        ? guests.slice(0, guestCount).map((g, idx) => ({
            name: idx === 0 ? trimmedPrimary : g.name.trim() || `Guest ${idx + 1}`,
            food: rsvpConfig.foodEnabled ? g.food || undefined : undefined,
            drink: rsvpConfig.drinkEnabled ? g.drink || undefined : undefined,
            dietary:
              rsvpConfig.dietaryEnabled && g.dietary && g.dietary.length > 0
                ? g.dietary
                : undefined,
            dietaryNote:
              rsvpConfig.dietaryEnabled && g.dietaryNote?.trim()
                ? g.dietaryNote.trim()
                : undefined,
            customAnswers:
              guestScopedFields.length > 0 && g.customAnswers
                ? g.customAnswers
                : undefined,
          }))
        : [];

    const entry: RsvpSubmission = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      templateId,
      guestName: trimmedPrimary,
      attending,
      guestCount: attending === 'yes' ? guestCount : 0,
      guests: compiledGuests.length > 0 ? compiledGuests : undefined,
      partyCustomAnswers:
        attending === 'yes' &&
        partyScopedFields.length > 0 &&
        Object.keys(partyCustomAnswers).length > 0
          ? partyCustomAnswers
          : undefined,
      songRequest:
        attending === 'yes' && rsvpConfig.songRequestEnabled && songRequest.trim()
          ? songRequest.trim()
          : undefined,
      message: rsvpConfig.messageEnabled ? message.trim() : '',
      submittedAt: new Date().toISOString(),
    };

    onSubmitRsvp(entry);
    setSubmitted(entry);
    setError('');
  };

  const handleReset = () => {
    setSubmitted(null);
    setPrimaryName('');
    setAttending('yes');
    setGuestCount(1);
    setGuests([createEmptyGuest(rsvpConfig.foodOptions, rsvpConfig.drinkOptions)]);
    setPartyCustomAnswers({});
    setSongRequest('');
    setMessage('');
    setError('');
  };

  const inputStyle: React.CSSProperties = {
    backgroundColor: theme.inputBg,
    borderColor: theme.borderColor,
    color: theme.inkPrimary,
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center py-4 text-center">
        <div
          className="flex h-13 w-13 items-center justify-center rounded-full border shadow-sm"
          style={{
            backgroundColor: theme.accent,
            borderColor: theme.strongBorderColor,
            color: theme.accentContrastText,
          }}
        >
          <Check className="h-6 w-6" />
        </div>
        <h3
          className="font-editorial mt-4 text-2xl font-semibold"
          style={{ color: theme.inkPrimary }}
        >
          Thank You, {submitted.guestName}
        </h3>
        <p
          className="font-editorial mt-1.5 max-w-sm text-[15px] leading-relaxed italic"
          style={{ color: theme.inkSecondary }}
        >
          {submitted.attending === 'yes'
            ? `We are delighted to celebrate with ${
                submitted.guestCount === 1
                  ? 'you'
                  : `your party of ${submitted.guestCount}`
              } at ${content.venueName}.`
            : 'Thank you for letting us know. You will be warmly in our thoughts on our wedding day.'}
        </p>

        {submitted.attending === 'yes' &&
          submitted.guests &&
          submitted.guests.length > 0 && (
            <div
              className="mt-4 w-full space-y-2 rounded-2xl border p-3.5 text-left"
              style={{
                backgroundColor: theme.subtleSurfaceBg,
                borderColor: theme.borderColor,
              }}
            >
              <p
                className="font-ui text-[11px] font-semibold tracking-[0.12em] uppercase"
                style={{ color: theme.inkMuted }}
              >
                Recorded Guest Selections
              </p>
              {submitted.guests.map((g, idx) => (
                <div
                  key={`${g.name}-${idx}`}
                  className="border-t pt-2 first:border-t-0 first:pt-0"
                  style={{ borderColor: theme.borderColor }}
                >
                  <p
                    className="font-editorial text-sm font-semibold"
                    style={{ color: theme.inkPrimary }}
                  >
                    {idx + 1}. {g.name}
                  </p>
                  <p
                    className="font-ui mt-0.5 text-xs"
                    style={{ color: theme.inkSecondary }}
                  >
                    {[
                      g.food,
                      g.drink,
                      g.dietary && g.dietary.length > 0
                        ? g.dietary.join(', ')
                        : null,
                      g.dietaryNote || null,
                    ]
                      .filter(Boolean)
                      .join(' · ') || 'Attendance confirmed'}
                  </p>
                </div>
              ))}
            </div>
          )}

        <div className="mt-5 flex w-full flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={handleReset}
            className="font-ui min-h-[44px] flex-1 cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-opacity hover:opacity-85"
            style={{
              backgroundColor: theme.cardBg,
              borderColor: theme.strongBorderColor,
              color: theme.inkPrimary,
            }}
          >
            Submit Another Response
          </button>
          {onDone && (
            <button
              type="button"
              onClick={() => {
                handleReset();
                onDone();
              }}
              className="font-ui min-h-[44px] flex-1 cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-opacity hover:opacity-90"
              style={{
                backgroundColor: theme.accent,
                borderColor: theme.strongBorderColor,
                color: theme.accentContrastText,
              }}
            >
              {doneLabel}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      {/* Primary Guest Full Name */}
      <div>
        <label
          htmlFor={`${idPrefix}-primary-name`}
          className="font-ui block text-xs font-medium"
          style={{ color: theme.inkPrimary }}
        >
          {guestCount > 1 ? 'Guest 1 Full Name (Primary Contact)' : 'Your Full Name'}
        </label>
        <input
          id={`${idPrefix}-primary-name`}
          type="text"
          required
          value={primaryName}
          onChange={(e) => {
            setPrimaryName(e.target.value);
            if (error) setError('');
          }}
          placeholder="Claire & Thomas Laurent"
          style={inputStyle}
          className="font-ui mt-1.5 min-h-[44px] w-full rounded-xl border px-3.5 text-sm placeholder:opacity-55 focus:outline-none"
        />
      </div>

      {/* Attendance Toggle */}
      <div>
        <span
          className="font-ui block text-xs font-medium"
          style={{ color: theme.inkPrimary }}
        >
          Attendance
        </span>
        <div className="mt-1.5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setAttending('yes')}
            aria-pressed={attending === 'yes'}
            style={
              attending === 'yes'
                ? {
                    backgroundColor: theme.accent,
                    borderColor: theme.strongBorderColor,
                    color: theme.accentContrastText,
                  }
                : {
                    backgroundColor: theme.inputBg,
                    borderColor: theme.borderColor,
                    color: theme.inkPrimary,
                  }
            }
            className="font-editorial min-h-[46px] cursor-pointer rounded-xl border px-3 py-2 text-sm font-semibold transition-all"
          >
            Joyfully Accepts
          </button>
          <button
            type="button"
            onClick={() => setAttending('no')}
            aria-pressed={attending === 'no'}
            style={
              attending === 'no'
                ? {
                    backgroundColor: theme.inkSecondary,
                    borderColor: theme.strongBorderColor,
                    color: theme.isDark ? '#0D1F17' : '#FFFFFF',
                  }
                : {
                    backgroundColor: theme.inputBg,
                    borderColor: theme.borderColor,
                    color: theme.inkPrimary,
                  }
            }
            className="font-editorial min-h-[46px] cursor-pointer rounded-xl border px-3 py-2 text-sm font-semibold transition-all"
          >
            Regretfully Declines
          </button>
        </div>
      </div>

      {/* Attending Party Controls + Dynamic Per-Guest Names, Foods, Drinks & Dietary */}
      <AnimatePresence initial={false}>
        {attending === 'yes' && (
          <motion.div
            key="attending-block"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="space-y-4"
          >
            {/* Number of Guests Stepper */}
            <div
              className="flex items-center justify-between rounded-xl border px-4 py-2.5"
              style={{
                backgroundColor: theme.subtleSurfaceBg,
                borderColor: theme.borderColor,
              }}
            >
              <div>
                <span
                  className="font-ui block text-xs font-medium"
                  style={{ color: theme.inkPrimary }}
                >
                  Number of Guests
                </span>
                <span
                  className="font-ui text-[11px]"
                  style={{ color: theme.inkMuted }}
                >
                  Up to {maxGuests} {maxGuests === 1 ? 'guest' : 'guests'} · Add names &amp; menu below
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setGuestCount((prev) => Math.max(1, prev - 1))}
                  disabled={guestCount <= 1}
                  aria-label="Decrease guest count"
                  style={{
                    backgroundColor: theme.cardBg,
                    borderColor: theme.strongBorderColor,
                    color: theme.inkPrimary,
                  }}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-opacity disabled:opacity-40"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span
                  className="font-editorial min-w-[2ch] text-center text-xl font-semibold tabular-nums"
                  style={{ color: theme.inkPrimary }}
                >
                  {guestCount}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setGuestCount((prev) => Math.min(maxGuests, prev + 1))
                  }
                  disabled={guestCount >= maxGuests}
                  aria-label="Increase guest count"
                  style={{
                    backgroundColor: theme.cardBg,
                    borderColor: theme.strongBorderColor,
                    color: theme.inkPrimary,
                  }}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-opacity disabled:opacity-40"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Per-Guest Cards (Dynamically added as guest count increases) */}
            {(hasPerGuestChoices || (rsvpConfig.collectGuestNames && guestCount > 1)) && (
              <div className="space-y-3">
                {guests.slice(0, guestCount).map((guest, idx) => {
                  const isAdditionalGuest = idx > 0;
                  const guestHeading =
                    idx === 0
                      ? primaryName.trim() || 'Guest 1 (Primary)'
                      : guest.name.trim() || `Guest ${idx + 1}`;
                  return (
                    <motion.div
                      key={`guest-card-${idx}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-3 rounded-2xl border p-3.5"
                      style={{
                        backgroundColor: theme.cardBg,
                        borderColor: theme.borderColor,
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2">
                          <span
                            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums"
                            style={{
                              backgroundColor: theme.accentSoftBg,
                              color: theme.accent,
                            }}
                          >
                            {idx + 1}
                          </span>
                          <span
                            className="font-editorial truncate text-base font-semibold"
                            style={{ color: theme.inkPrimary }}
                          >
                            {guestHeading}
                          </span>
                        </div>
                        <User
                          className="h-3.5 w-3.5 shrink-0 opacity-50"
                          style={{ color: theme.inkMuted }}
                        />
                      </div>

                      {/* Additional Guest Name Field when guestCount increases */}
                      {isAdditionalGuest && rsvpConfig.collectGuestNames && (
                        <div>
                          <label
                            htmlFor={`${idPrefix}-guest-name-${idx}`}
                            className="font-ui block text-[11px] font-medium"
                            style={{ color: theme.inkSecondary }}
                          >
                            Guest {idx + 1} Full Name
                          </label>
                          <input
                            id={`${idPrefix}-guest-name-${idx}`}
                            type="text"
                            required
                            value={guest.name}
                            onChange={(e) => {
                              const nextName = e.target.value;
                              updateGuest(idx, (g) => ({ ...g, name: nextName }));
                              if (error) setError('');
                            }}
                            placeholder={`Enter Guest ${idx + 1}'s full name`}
                            style={inputStyle}
                            className="font-ui mt-1 min-h-[42px] w-full rounded-xl border px-3 text-sm placeholder:opacity-55 focus:outline-none"
                          />
                        </div>
                      )}

                      {/* Customizable Food Selection */}
                      {rsvpConfig.foodEnabled &&
                        rsvpConfig.foodOptions.length > 0 && (
                          <div>
                            <span
                              className="font-ui block text-[11px] font-medium"
                              style={{ color: theme.inkSecondary }}
                            >
                              {rsvpConfig.foodLabel}
                            </span>
                            <div className="mt-1.5 flex flex-wrap gap-1.5">
                              {rsvpConfig.foodOptions.map((option) => {
                                const selected = guest.food === option;
                                return (
                                  <button
                                    key={option}
                                    type="button"
                                    onClick={() =>
                                      updateGuest(idx, (g) => ({
                                        ...g,
                                        food: option,
                                      }))
                                    }
                                    aria-pressed={selected}
                                    style={
                                      selected
                                        ? {
                                            backgroundColor: theme.accent,
                                            borderColor: theme.strongBorderColor,
                                            color: theme.accentContrastText,
                                          }
                                        : {
                                            backgroundColor: theme.subtleSurfaceBg,
                                            borderColor: theme.borderColor,
                                            color: theme.inkPrimary,
                                          }
                                    }
                                    className="font-ui min-h-[38px] cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors"
                                  >
                                    {option}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}

                      {/* Customizable Drink Selection */}
                      {rsvpConfig.drinkEnabled &&
                        rsvpConfig.drinkOptions.length > 0 && (
                          <div>
                            <span
                              className="font-ui block text-[11px] font-medium"
                              style={{ color: theme.inkSecondary }}
                            >
                              {rsvpConfig.drinkLabel}
                            </span>
                            <div className="mt-1.5 flex flex-wrap gap-1.5">
                              {rsvpConfig.drinkOptions.map((option) => {
                                const selected = guest.drink === option;
                                return (
                                  <button
                                    key={option}
                                    type="button"
                                    onClick={() =>
                                      updateGuest(idx, (g) => ({
                                        ...g,
                                        drink: option,
                                      }))
                                    }
                                    aria-pressed={selected}
                                    style={
                                      selected
                                        ? {
                                            backgroundColor: theme.accent,
                                            borderColor: theme.strongBorderColor,
                                            color: theme.accentContrastText,
                                          }
                                        : {
                                            backgroundColor: theme.subtleSurfaceBg,
                                            borderColor: theme.borderColor,
                                            color: theme.inkPrimary,
                                          }
                                    }
                                    className="font-ui min-h-[38px] cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors"
                                  >
                                    {option}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}

                      {/* Customizable Dietary & Allergy Options */}
                      {rsvpConfig.dietaryEnabled && (
                        <div>
                          <span
                            className="font-ui block text-[11px] font-medium"
                            style={{ color: theme.inkSecondary }}
                          >
                            {rsvpConfig.dietaryLabel}
                          </span>
                          {rsvpConfig.dietaryOptions.length > 0 && (
                            <div className="mt-1.5 flex flex-wrap gap-1.5">
                              {rsvpConfig.dietaryOptions.map((tag) => {
                                const active = (guest.dietary ?? []).includes(tag);
                                return (
                                  <button
                                    key={tag}
                                    type="button"
                                    onClick={() => toggleGuestDietary(idx, tag)}
                                    aria-pressed={active}
                                    style={
                                      active
                                        ? {
                                            backgroundColor: theme.accentSoftBg,
                                            borderColor: theme.accent,
                                            color: theme.accent,
                                          }
                                        : {
                                            backgroundColor: theme.inputBg,
                                            borderColor: theme.borderColor,
                                            color: theme.inkSecondary,
                                          }
                                    }
                                    className="font-ui min-h-[34px] cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors"
                                  >
                                    {active ? `✓ ${tag}` : tag}
                                  </button>
                                );
                              })}
                            </div>
                          )}
                          <input
                            type="text"
                            value={guest.dietaryNote ?? ''}
                            onChange={(e) =>
                              updateGuest(idx, (g) => ({
                                ...g,
                                dietaryNote: e.target.value,
                              }))
                            }
                            placeholder="Any allergies or special requests (optional)"
                            style={inputStyle}
                            className="font-ui mt-2 min-h-[38px] w-full rounded-lg border px-3 text-xs placeholder:opacity-55 focus:outline-none"
                          />
                        </div>
                      )}

                      {/* Host-Defined Per-Guest Custom Fields */}
                      {guestScopedFields.map((field) => {
                        const answer = guest.customAnswers?.[field.id] ?? '';
                        return (
                          <div key={field.id}>
                            <span
                              className="font-ui block text-[11px] font-medium"
                              style={{ color: theme.inkSecondary }}
                            >
                              {field.label}
                            </span>
                            {field.type === 'choice' &&
                            field.options.length > 0 ? (
                              <div className="mt-1.5 flex flex-wrap gap-1.5">
                                {field.options.map((opt) => {
                                  const selected = answer === opt;
                                  return (
                                    <button
                                      key={opt}
                                      type="button"
                                      onClick={() =>
                                        updateGuest(idx, (g) => ({
                                          ...g,
                                          customAnswers: {
                                            ...(g.customAnswers ?? {}),
                                            [field.id]: opt,
                                          },
                                        }))
                                      }
                                      aria-pressed={selected}
                                      style={
                                        selected
                                          ? {
                                              backgroundColor: theme.accent,
                                              borderColor: theme.strongBorderColor,
                                              color: theme.accentContrastText,
                                            }
                                          : {
                                              backgroundColor: theme.subtleSurfaceBg,
                                              borderColor: theme.borderColor,
                                              color: theme.inkPrimary,
                                            }
                                      }
                                      className="font-ui min-h-[36px] cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors"
                                    >
                                      {opt}
                                    </button>
                                  );
                                })}
                              </div>
                            ) : (
                              <input
                                type="text"
                                value={answer}
                                onChange={(e) =>
                                  updateGuest(idx, (g) => ({
                                    ...g,
                                    customAnswers: {
                                      ...(g.customAnswers ?? {}),
                                      [field.id]: e.target.value,
                                    },
                                  }))
                                }
                                placeholder={field.placeholder || 'Your response...'}
                                style={inputStyle}
                                className="font-ui mt-1 min-h-[38px] w-full rounded-lg border px-3 text-xs placeholder:opacity-55 focus:outline-none"
                              />
                            )}
                          </div>
                        );
                      })}
                    </motion.div>
                  );
                })}
              </div>
            )}

            {/* Host-Defined Per-Party Custom Questions */}
            {partyScopedFields.map((field) => {
              const answer = partyCustomAnswers[field.id] ?? '';
              return (
                <div key={field.id}>
                  <span
                    className="font-ui block text-xs font-medium"
                    style={{ color: theme.inkPrimary }}
                  >
                    {field.label}
                  </span>
                  {field.type === 'choice' && field.options.length > 0 ? (
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {field.options.map((opt) => {
                        const selected = answer === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setPartyCustomAnswers((prev) => ({
                                ...prev,
                                [field.id]: opt,
                              }))
                            }
                            aria-pressed={selected}
                            style={
                              selected
                                ? {
                                    backgroundColor: theme.accent,
                                    borderColor: theme.strongBorderColor,
                                    color: theme.accentContrastText,
                                  }
                                : {
                                    backgroundColor: theme.subtleSurfaceBg,
                                    borderColor: theme.borderColor,
                                    color: theme.inkPrimary,
                                  }
                            }
                            className="font-ui min-h-[40px] cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors"
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <input
                      type="text"
                      value={answer}
                      onChange={(e) =>
                        setPartyCustomAnswers((prev) => ({
                          ...prev,
                          [field.id]: e.target.value,
                        }))
                      }
                      placeholder={field.placeholder || 'Enter your answer...'}
                      style={inputStyle}
                      className="font-ui mt-1.5 min-h-[42px] w-full rounded-xl border px-3.5 text-sm placeholder:opacity-55 focus:outline-none"
                    />
                  )}
                </div>
              );
            })}

            {/* Song Request */}
            {rsvpConfig.songRequestEnabled && (
              <div>
                <label
                  htmlFor={`${idPrefix}-song`}
                  className="font-ui block text-xs font-medium"
                  style={{ color: theme.inkPrimary }}
                >
                  {rsvpConfig.songRequestLabel}
                </label>
                <input
                  id={`${idPrefix}-song`}
                  type="text"
                  value={songRequest}
                  onChange={(e) => setSongRequest(e.target.value)}
                  placeholder="A favorite song for the evening..."
                  style={inputStyle}
                  className="font-ui mt-1.5 min-h-[42px] w-full rounded-xl border px-3.5 text-sm placeholder:opacity-55 focus:outline-none"
                />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Personal Note / Wishes */}
      {rsvpConfig.messageEnabled && (
        <div>
          <label
            htmlFor={`${idPrefix}-message`}
            className="font-ui block text-xs font-medium"
            style={{ color: theme.inkPrimary }}
          >
            {rsvpConfig.messageLabel}
          </label>
          <textarea
            id={`${idPrefix}-message`}
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={`Warmest wishes for your celebration at ${content.venueName}...`}
            style={inputStyle}
            className="font-ui mt-1.5 w-full resize-none rounded-xl border px-3.5 py-2.5 text-sm placeholder:opacity-55 focus:outline-none"
          />
        </div>
      )}

      {error && (
        <p
          className="font-ui text-xs font-medium"
          role="alert"
          style={{ color: theme.accent }}
        >
          {error}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        style={{
          backgroundColor: theme.accent,
          borderColor: theme.strongBorderColor,
          color: theme.accentContrastText,
        }}
        className="font-editorial flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full border px-6 py-3 text-sm font-semibold tracking-[0.14em] uppercase shadow-md transition-all hover:brightness-105 active:scale-[0.98]"
      >
        Confirm Response
      </button>
    </form>
  );
};
