import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Minus, Plus, X } from 'lucide-react';
import type { InvitationContent, RsvpSubmission } from '../types/invitation';
import { GoldFiligreeDivider } from '../templates/petal-atelier/PetalAtelierArtwork';

interface RsvpModalProps {
  open: boolean;
  templateId: string;
  content: InvitationContent;
  onClose: () => void;
  onSubmit: (submission: RsvpSubmission) => void;
}

export const RsvpModal: React.FC<RsvpModalProps> = ({
  open,
  templateId,
  content,
  onClose,
  onSubmit,
}) => {
  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState(1);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<RsvpSubmission | null>(null);

  const maxGuests = Math.max(1, Math.min(12, content.maxGuestsPerRsvp || 4));

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (guestCount > maxGuests) {
      setGuestCount(maxGuests);
    }
  }, [guestCount, maxGuests]);

  const handleFormSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedName = guestName.trim();
    if (!trimmedName) {
      setError('Please enter your name to respond.');
      return;
    }

    const entry: RsvpSubmission = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      templateId,
      guestName: trimmedName,
      attending,
      guestCount: attending === 'yes' ? guestCount : 0,
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };

    onSubmit(entry);
    setSubmitted(entry);
    setError('');
  };

  const handleResetAndClose = () => {
    setSubmitted(null);
    setGuestName('');
    setAttending('yes');
    setGuestCount(1);
    setMessage('');
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rsvp-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#2A1D1B]/65 backdrop-blur-sm"
          />

          {/* Mobile bottom sheet / Desktop centered stationery card */}
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="paper-grain relative z-10 flex max-h-[90dvh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl border border-[#C7A56B]/70 bg-[#F6EEE5] shadow-[0_24px_60px_rgba(35,25,23,0.45)] sm:rounded-3xl"
          >
            {/* Mobile grab affordance */}
            <div className="flex justify-center pt-3 sm:hidden" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-[#C7A56B]/50" />
            </div>

            {/* Header */}
            <div className="relative flex items-start justify-between px-6 pt-5 pb-3">
              <div>
                <p className="font-editorial text-xs tracking-[0.18em] text-[#9E7840] uppercase">
                  {content.monogram || 'RSVP'}
                </p>
                <h2
                  id="rsvp-modal-title"
                  className="font-editorial mt-0.5 text-2xl font-semibold text-[#6B5147]"
                >
                  Respond to the Invitation
                </h2>
                {content.rsvpDeadline.trim() && (
                  <p className="font-editorial mt-0.5 text-sm italic text-[#8C4F50]">
                    {content.rsvpDeadline}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close RSVP dialog"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C7A56B]/45 bg-[#FAF5EE] text-[#6B5147] transition-colors hover:bg-[#EFE2D5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A56B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex justify-center px-6">
              <GoldFiligreeDivider className="h-3.5 w-48" />
            </div>

            {/* Body */}
            <div className="overflow-x-hidden overflow-y-auto overscroll-x-none touch-pan-y px-6 pt-4 pb-6 pb-safe">
              {submitted ? (
                <div className="flex flex-col items-center py-4 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C7A56B] bg-[#8C4F50] text-[#F6EEE5]">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="font-editorial mt-4 text-2xl font-semibold text-[#6B5147]">
                    Thank You, {submitted.guestName}
                  </h3>
                  <p className="font-editorial mt-2 max-w-xs text-base leading-relaxed italic text-[#7D6156]">
                    {submitted.attending === 'yes'
                      ? `We are delighted to celebrate with ${
                          submitted.guestCount === 1
                            ? 'you'
                            : `your party of ${submitted.guestCount}`
                        } at ${content.venueName}.`
                      : 'Thank you for letting us know. You will be warmly in our thoughts on our wedding day.'}
                  </p>

                  <div className="mt-6 flex w-full flex-col gap-2.5 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="font-ui min-h-[44px] flex-1 rounded-full border border-[#C7A56B]/80 bg-[#FAF5EE] px-4 py-2.5 text-xs font-medium text-[#6B5147] transition-colors hover:bg-[#EFE2D5]"
                    >
                      Add Another Response
                    </button>
                    <button
                      type="button"
                      onClick={handleResetAndClose}
                      className="font-ui min-h-[44px] flex-1 rounded-full border border-[#C7A56B] bg-[#8C4F50] px-4 py-2.5 text-xs font-medium text-[#F6EEE5] transition-colors hover:bg-[#7B4344]"
                    >
                      Return to Invitation
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  {/* Guest name */}
                  <div>
                    <label
                      htmlFor="rsvp-guest-name"
                      className="font-ui block text-xs font-medium text-[#6B5147]"
                    >
                      Guest Name
                    </label>
                    <input
                      id="rsvp-guest-name"
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => {
                        setGuestName(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Elena Conti"
                      className="font-ui mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D8C3B2] bg-[#FCF9F4] px-3.5 text-sm text-[#6B5147] placeholder:text-[#A48A7E] focus:border-[#C7A56B] focus:outline-none"
                    />
                    {error && (
                      <p className="font-ui mt-1 text-xs text-[#8C4F50]" role="alert">
                        {error}
                      </p>
                    )}
                  </div>

                  {/* Attendance segmented control */}
                  <div>
                    <span className="font-ui block text-xs font-medium text-[#6B5147]">
                      Attendance
                    </span>
                    <div className="mt-1.5 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setAttending('yes')}
                        aria-pressed={attending === 'yes'}
                        className={`font-editorial min-h-[46px] rounded-xl border px-3 py-2 text-sm font-semibold transition-all ${
                          attending === 'yes'
                            ? 'border-[#C7A56B] bg-[#8C4F50] text-[#F6EEE5] shadow-sm'
                            : 'border-[#D8C3B2] bg-[#FCF9F4] text-[#6B5147] hover:border-[#C7A56B]'
                        }`}
                      >
                        Joyfully Accepts
                      </button>
                      <button
                        type="button"
                        onClick={() => setAttending('no')}
                        aria-pressed={attending === 'no'}
                        className={`font-editorial min-h-[46px] rounded-xl border px-3 py-2 text-sm font-semibold transition-all ${
                          attending === 'no'
                            ? 'border-[#C7A56B] bg-[#6B5147] text-[#F6EEE5] shadow-sm'
                            : 'border-[#D8C3B2] bg-[#FCF9F4] text-[#6B5147] hover:border-[#C7A56B]'
                        }`}
                      >
                        Regretfully Declines
                      </button>
                    </div>
                  </div>

                  {/* Number of guests */}
                  {attending === 'yes' && (
                    <div className="flex items-center justify-between rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-4 py-2.5">
                      <div>
                        <span className="font-ui block text-xs font-medium text-[#6B5147]">
                          Number of Guests
                        </span>
                        <span className="font-ui text-[11px] text-[#8A6D62]">
                          Up to {maxGuests} {maxGuests === 1 ? 'guest' : 'guests'} per party
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setGuestCount((prev) => Math.max(1, prev - 1))}
                          disabled={guestCount <= 1}
                          aria-label="Decrease guest count"
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C7A56B]/70 bg-[#F6EEE5] text-[#6B5147] transition-colors hover:bg-[#EFE2D5] disabled:opacity-40"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="font-editorial min-w-[2ch] text-center text-xl font-semibold text-[#6B5147] tabular-nums">
                          {guestCount}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setGuestCount((prev) => Math.min(maxGuests, prev + 1))
                          }
                          disabled={guestCount >= maxGuests}
                          aria-label="Increase guest count"
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C7A56B]/70 bg-[#F6EEE5] text-[#6B5147] transition-colors hover:bg-[#EFE2D5] disabled:opacity-40"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Optional message */}
                  <div>
                    <label
                      htmlFor="rsvp-message"
                      className="font-ui block text-xs font-medium text-[#6B5147]"
                    >
                      Note or Dietary Wishes (Optional)
                    </label>
                    <textarea
                      id="rsvp-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={`Warmest wishes for your celebration in ${content.venueLocation || content.venueName}...`}
                      className="font-ui mt-1.5 w-full resize-none rounded-xl border border-[#D8C3B2] bg-[#FCF9F4] px-3.5 py-2.5 text-sm text-[#6B5147] placeholder:text-[#A48A7E] focus:border-[#C7A56B] focus:outline-none"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="font-editorial mt-2 flex min-h-[48px] w-full items-center justify-center rounded-full border border-[#C7A56B] bg-gradient-to-b from-[#98595A] to-[#8C4F50] px-6 py-3 text-sm font-semibold tracking-[0.14em] text-[#F6EEE5] uppercase shadow-[0_8px_22px_rgba(140,79,80,0.28)] transition-all hover:brightness-105 active:scale-[0.98]"
                  >
                    Confirm Response
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
