import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Eye,
  Globe,
  Info,
  Loader2,
  Share2,
  X,
} from 'lucide-react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../types/invitation';
import { getTemplateUiTheme } from '../../templates/templateTheme';
import type { PublishedInvitationRecord } from '../../utils/publishInvitation';

interface PublishInvitationModalProps {
  open: boolean;
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  record: PublishedInvitationRecord | null;
  isExportingPng?: boolean;
  onDownloadPng: (mode?: 'full' | 'cover') => void;
  onPreviewPublished: () => void;
  onClose: () => void;
}

export const PublishInvitationModal: React.FC<PublishInvitationModalProps> = ({
  open,
  template,
  content,
  record,
  isExportingPng = false,
  onDownloadPng,
  onPreviewPublished,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) setCopied(false);
  }, [open]);

  if (!open || !record) return null;

  const theme = getTemplateUiTheme(template);
  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const eventTitle =
    template.category === 'birthday' || template.category === 'graduation'
      ? `${content.partnerOne} · ${content.partnerTwo}`
      : `${content.partnerOne} & ${content.partnerTwo}`;

  const publishedTime = new Date(record.publishedAt).toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(record.shareUrl);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = record.shareUrl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
      } finally {
        textarea.remove();
      }
    }
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    try {
      await navigator.share({
        title: `${eventTitle} — ${template.name}`,
        text: `You're invited to ${eventTitle} on ${content.weddingDate}.`,
        url: record.shareUrl,
      });
    } catch {
      // User dismissed share sheet
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="publish-modal-title"
      className="font-ui fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: theme.sheetBg,
          borderColor: theme.borderColor,
          color: theme.inkPrimary,
        }}
        className="w-full max-w-md overflow-hidden rounded-t-3xl border shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:rounded-2xl"
      >
        {/* Header */}
        <div
          style={{
            backgroundColor: theme.sheetHeaderBg,
            borderColor: theme.borderColor,
          }}
          className="flex items-start justify-between gap-3 border-b px-5 py-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <div
              style={{
                backgroundColor: theme.accent,
                color: theme.accentContrastText,
              }}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
            >
              <Globe className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h2
                id="publish-modal-title"
                className="font-editorial truncate text-xl font-semibold"
                style={{ color: theme.inkPrimary }}
              >
                Invitation Published
              </h2>
              <p
                className="truncate text-xs"
                style={{ color: theme.inkMuted }}
              >
                {eventTitle} · {template.name} · Live {publishedTime}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close publish window"
            style={{
              backgroundColor: theme.cardBg,
              borderColor: theme.borderColor,
              color: theme.inkPrimary,
            }}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-opacity hover:opacity-80"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-4 px-5 py-5 pb-safe">
          <div className="space-y-1.5">
            <label
              htmlFor="published-invite-link"
              className="block text-xs font-medium"
              style={{ color: theme.inkSecondary }}
            >
              Shareable Guest Link
            </label>
            <div className="flex items-center gap-2">
              <input
                id="published-invite-link"
                type="text"
                readOnly
                value={record.shareUrl}
                onFocus={(e) => e.currentTarget.select()}
                style={{
                  backgroundColor: theme.inputBg,
                  borderColor: theme.borderColor,
                  color: theme.inkPrimary,
                }}
                className="min-h-[44px] min-w-0 flex-1 rounded-xl border px-3 text-xs focus:outline-none"
              />
              <button
                type="button"
                onClick={() => void handleCopyLink()}
                style={{
                  backgroundColor: theme.accent,
                  color: theme.accentContrastText,
                }}
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-4 text-xs font-semibold whitespace-nowrap transition-opacity active:opacity-85"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {record.hasLocalMedia && (
            <div
              style={{
                backgroundColor: theme.cardBg,
                borderColor: theme.borderColor,
                color: theme.inkSecondary,
              }}
              className="flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs leading-relaxed"
            >
              <Info
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: theme.accent }}
              />
              <span>
                Your uploaded custom photos and audio are saved on this device and included when you export the full invitation PNG.
              </span>
            </div>
          )}

          {/* Primary Actions */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={onPreviewPublished}
              style={{
                backgroundColor: theme.accent,
                color: theme.accentContrastText,
              }}
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold whitespace-nowrap transition-opacity active:opacity-85"
            >
              <Eye className="h-4 w-4" />
              <span>Preview as Guest</span>
            </button>

            <button
              type="button"
              onClick={() => onDownloadPng('full')}
              disabled={isExportingPng}
              style={{
                backgroundColor: theme.cardBg,
                borderColor: theme.strongBorderColor,
                color: theme.inkPrimary,
              }}
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold whitespace-nowrap transition-opacity active:opacity-80 disabled:opacity-55"
            >
              {isExportingPng ? (
                <Loader2
                  className="h-4 w-4 animate-spin"
                  style={{ color: theme.accent }}
                />
              ) : (
                <Download
                  className="h-4 w-4"
                  style={{ color: theme.accent }}
                />
              )}
              <span>{isExportingPng ? 'Exporting...' : 'Download PNG'}</span>
            </button>
          </div>

          {canNativeShare && (
            <button
              type="button"
              onClick={() => void handleNativeShare()}
              style={{
                backgroundColor: theme.subtleSurfaceBg,
                borderColor: theme.borderColor,
                color: theme.inkPrimary,
              }}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 text-xs font-semibold whitespace-nowrap transition-opacity active:opacity-80"
            >
              <Share2 className="h-4 w-4" style={{ color: theme.accent }} />
              <span>Share via Device Apps</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
