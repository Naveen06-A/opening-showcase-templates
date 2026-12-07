import React, { useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import type { InvitationContent, RsvpSubmission } from '../../types/invitation';
import { getTemplateUiTheme } from '../../templates/templateTheme';
import { CustomRsvpForm } from './CustomRsvpForm';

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
  const theme = useMemo(() => getTemplateUiTheme(templateId), [templateId]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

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
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Theme-matched mobile bottom sheet / desktop centered stationery card */}
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{
              backgroundColor: theme.sheetBg,
              borderColor: theme.strongBorderColor,
              color: theme.inkPrimary,
            }}
            className="relative z-10 flex max-h-[90dvh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl border shadow-[0_24px_60px_rgba(15,20,24,0.42)] sm:rounded-3xl"
          >
            {/* Mobile grab affordance */}
            <div className="flex justify-center pt-3 sm:hidden" aria-hidden="true">
              <span
                className="h-1 w-10 rounded-full opacity-55"
                style={{ backgroundColor: theme.strongBorderColor }}
              />
            </div>

            {/* Header */}
            <div
              className="relative flex items-start justify-between border-b px-6 pt-4 pb-3.5"
              style={{ borderColor: theme.borderColor }}
            >
              <div>
                <p
                  className="font-editorial text-xs tracking-[0.18em] uppercase"
                  style={{ color: theme.accent }}
                >
                  {content.monogram || 'RSVP'}
                </p>
                <h2
                  id="rsvp-modal-title"
                  className="font-editorial mt-0.5 text-2xl font-semibold"
                  style={{ color: theme.inkPrimary }}
                >
                  Respond to the Invitation
                </h2>
                {content.rsvpDeadline.trim() && (
                  <p
                    className="font-editorial mt-0.5 text-sm italic"
                    style={{ color: theme.inkSecondary }}
                  >
                    {content.rsvpDeadline}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close RSVP dialog"
                style={{
                  backgroundColor: theme.cardBg,
                  borderColor: theme.borderColor,
                  color: theme.inkPrimary,
                }}
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-opacity hover:opacity-80"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-x-hidden overflow-y-auto overscroll-x-none touch-pan-y px-6 pt-4 pb-6 pb-safe">
              <CustomRsvpForm
                templateId={templateId}
                content={content}
                onSubmitRsvp={onSubmit}
                onDone={onClose}
                doneLabel="Return to Invitation"
                idPrefix="modal-rsvp"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
