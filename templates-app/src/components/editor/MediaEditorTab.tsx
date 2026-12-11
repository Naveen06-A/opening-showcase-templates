import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Crosshair,
  Image as ImageIcon,
  Music,
  Pause,
  Play,
  RotateCcw,
  Upload,
} from 'lucide-react';
import type {
  CustomImageOverride,
  EditSectionId,
  ImageFitMode,
  ImageFocalPosition,
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../types/invitation';
import type { TemplateUiTheme } from '../../templates/templateTheme';
import {
  getEditableImageSlotsForTemplate,
  type EditableImageSlot,
} from '../../templates/templateImages';
import {
  deleteMediaRef,
  formatFileSize,
  saveMediaFile,
  validateAudioFile,
  validateImageFile,
} from '../../utils/mediaStore';
import { getResolvedUrl } from '../../hooks/useResolvedTemplateMedia';

export interface MediaEditChangeMeta {
  section: EditSectionId;
  fieldLabel: string;
  matchText?: string;
}

interface MediaEditorTabProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  theme: TemplateUiTheme;
  resolvedMediaMap: Record<string, string>;
  onChangeContent: (
    next: InvitationContent,
    meta?: MediaEditChangeMeta,
  ) => void;
  onFocusSection: (
    section: EditSectionId,
    fieldLabel?: string,
    matchText?: string,
  ) => void;
  renderToggle: (
    checked: boolean,
    onToggle: () => void,
    ariaLabel: string,
  ) => React.ReactNode;
}

const FOCAL_POSITIONS: Array<{ id: ImageFocalPosition; label: string }> = [
  { id: 'center', label: 'Center' },
  { id: 'top', label: 'Top' },
  { id: 'bottom', label: 'Bottom' },
  { id: 'left', label: 'Left' },
  { id: 'right', label: 'Right' },
];

export const MediaEditorTab: React.FC<MediaEditorTabProps> = ({
  template,
  content,
  theme,
  resolvedMediaMap,
  onChangeContent,
  onFocusSection,
  renderToggle,
}) => {
  const imageSlots = useMemo(
    () => getEditableImageSlotsForTemplate(template),
    [template],
  );

  const [slotErrors, setSlotErrors] = useState<Record<string, string>>({});
  const [uploadingSlotKey, setUploadingSlotKey] = useState<string | null>(null);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [uploadingAudio, setUploadingAudio] = useState(false);
  const [isPreviewPlaying, setIsPreviewPlaying] = useState(false);

  const audioPreviewRef = useRef<HTMLAudioElement | null>(null);

  const resolvedAudioUrl =
    getResolvedUrl(content.customAudioMeta?.mediaRef, resolvedMediaMap) ??
    getResolvedUrl(content.musicUrl, resolvedMediaMap) ??
    content.musicUrl;

  useEffect(() => {
    setSlotErrors({});
    setAudioError(null);
    if (audioPreviewRef.current) {
      audioPreviewRef.current.pause();
      setIsPreviewPlaying(false);
    }
  }, [template.id]);

  useEffect(() => {
    return () => {
      if (audioPreviewRef.current) {
        audioPreviewRef.current.pause();
      }
    };
  }, []);

  const inputStyle: React.CSSProperties = {
    backgroundColor: theme.inputBg,
    borderColor: theme.borderColor,
    color: theme.inkPrimary,
  };

  const cardStyle: React.CSSProperties = {
    backgroundColor: theme.cardBg,
    borderColor: theme.borderColor,
  };

  const getSlotOverride = (
    slot: EditableImageSlot,
  ): CustomImageOverride | undefined => {
    if (slot.isCover) return content.customCoverImage;
    return content.customImages?.[slot.key];
  };

  const handleImageUpload = async (
    slot: EditableImageSlot,
    file: File | undefined,
  ) => {
    if (!file) return;
    const validationErr = validateImageFile(file);
    if (validationErr) {
      setSlotErrors((prev) => ({ ...prev, [slot.key]: validationErr }));
      return;
    }

    setSlotErrors((prev) => {
      const next = { ...prev };
      delete next[slot.key];
      return next;
    });
    setUploadingSlotKey(slot.key);

    try {
      const previousRef = getSlotOverride(slot)?.mediaRef;
      const saved = await saveMediaFile(file);
      const existing = getSlotOverride(slot);
      const override: CustomImageOverride = {
        mediaRef: saved.mediaRef,
        fileName: saved.fileName,
        fileSize: saved.fileSize,
        fit: existing?.fit ?? 'cover',
        position: existing?.position ?? 'center',
      };

      if (slot.isCover) {
        onChangeContent(
          {
            ...content,
            customCoverImage: override,
          },
          { section: 'cover', fieldLabel: slot.label },
        );
      } else {
        onChangeContent(
          {
            ...content,
            customImages: {
              ...(content.customImages ?? {}),
              [slot.key]: override,
            },
          },
          { section: slot.section, fieldLabel: slot.label },
        );
      }

      if (previousRef && previousRef !== saved.mediaRef) {
        void deleteMediaRef(previousRef);
      }
    } catch {
      setSlotErrors((prev) => ({
        ...prev,
        [slot.key]: 'Could not save this image. Please try another file.',
      }));
    } finally {
      setUploadingSlotKey(null);
    }
  };

  const handleUpdateImageFit = (
    slot: EditableImageSlot,
    patch: Partial<Pick<CustomImageOverride, 'fit' | 'position'>>,
  ) => {
    const existing = getSlotOverride(slot);
    if (!existing) return;
    const updated: CustomImageOverride = { ...existing, ...patch };

    if (slot.isCover) {
      onChangeContent(
        {
          ...content,
          customCoverImage: updated,
        },
        { section: 'cover', fieldLabel: `${slot.label} Fit` },
      );
    } else {
      onChangeContent(
        {
          ...content,
          customImages: {
            ...(content.customImages ?? {}),
            [slot.key]: updated,
          },
        },
        { section: slot.section, fieldLabel: `${slot.label} Fit` },
      );
    }
  };

  const handleResetSlot = (slot: EditableImageSlot) => {
    const existing = getSlotOverride(slot);
    if (existing?.mediaRef) {
      void deleteMediaRef(existing.mediaRef);
    }
    setSlotErrors((prev) => {
      const next = { ...prev };
      delete next[slot.key];
      return next;
    });

    if (slot.isCover) {
      const next = { ...content };
      delete next.customCoverImage;
      onChangeContent(next, {
        section: 'cover',
        fieldLabel: 'Default Cover Restored',
      });
    } else {
      const nextImages = { ...(content.customImages ?? {}) };
      delete nextImages[slot.key];
      onChangeContent(
        {
          ...content,
          customImages:
            Object.keys(nextImages).length > 0 ? nextImages : undefined,
        },
        { section: slot.section, fieldLabel: `${slot.label} Reset` },
      );
    }
  };

  const handleAudioUpload = async (file: File | undefined) => {
    if (!file) return;
    const validationErr = validateAudioFile(file);
    if (validationErr) {
      setAudioError(validationErr);
      return;
    }

    setAudioError(null);
    setUploadingAudio(true);

    try {
      if (audioPreviewRef.current) {
        audioPreviewRef.current.pause();
        setIsPreviewPlaying(false);
      }

      const previousRef = content.customAudioMeta?.mediaRef;
      const saved = await saveMediaFile(file);
      const cleanTrackTitle = file.name
        .replace(/\.[^.]+$/, '')
        .replace(/[_-]+/g, ' ')
        .trim();

      onChangeContent(
        {
          ...content,
          musicEnabled: true,
          musicUrl: saved.mediaRef,
          musicTitle: cleanTrackTitle || content.musicTitle || 'Custom Track',
          customAudioMeta: {
            mediaRef: saved.mediaRef,
            fileName: saved.fileName,
            fileSize: saved.fileSize,
          },
        },
        { section: 'cover', fieldLabel: 'Custom Audio Track' },
      );

      if (previousRef && previousRef !== saved.mediaRef) {
        void deleteMediaRef(previousRef);
      }
    } catch {
      setAudioError('Could not save this audio file. Please try another file.');
    } finally {
      setUploadingAudio(false);
    }
  };

  const handleResetAudio = () => {
    if (audioPreviewRef.current) {
      audioPreviewRef.current.pause();
      setIsPreviewPlaying(false);
    }
    if (content.customAudioMeta?.mediaRef) {
      void deleteMediaRef(content.customAudioMeta.mediaRef);
    }
    setAudioError(null);
    const next = {
      ...content,
      musicUrl: template.defaultContent.musicUrl,
      musicTitle: template.defaultContent.musicTitle,
    };
    delete next.customAudioMeta;
    onChangeContent(next, {
      section: 'cover',
      fieldLabel: 'Default Audio Restored',
    });
  };

  const toggleAudioPreview = async () => {
    const audio = audioPreviewRef.current;
    if (!audio || !resolvedAudioUrl) return;
    if (isPreviewPlaying) {
      audio.pause();
      setIsPreviewPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPreviewPlaying(true);
      } catch {
        setAudioError(
          'Browser blocked audio preview. Tap Play again or check the audio format.',
        );
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* ==================== CUSTOM BACKGROUND AUDIO (MAX 20 MB) ==================== */}
      <section
        style={cardStyle}
        className="space-y-3.5 rounded-2xl border p-4"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <Music className="h-4 w-4 shrink-0" style={{ color: theme.accent }} />
              <h3
                className="text-xs font-semibold tracking-[0.08em] uppercase"
                style={{ color: theme.accent }}
              >
                Background Audio (Max 20 MB)
              </h3>
            </div>
            <p className="mt-1 text-xs leading-relaxed" style={{ color: theme.inkMuted }}>
              Upload your own MP3, WAV, M4A, AAC, OGG, or FLAC track up to 20 MB.
            </p>
          </div>
          {renderToggle(
            content.musicEnabled,
            () =>
              onChangeContent(
                { ...content, musicEnabled: !content.musicEnabled },
                { section: 'cover', fieldLabel: 'Background Music' },
              ),
            'Toggle background audio',
          )}
        </div>

        <div>
          <label
            htmlFor="media-music-title"
            className="block text-xs font-medium"
            style={{ color: theme.inkSecondary }}
          >
            Track Display Name
          </label>
          <input
            id="media-music-title"
            type="text"
            value={content.musicTitle}
            onChange={(e) =>
              onChangeContent(
                { ...content, musicTitle: e.target.value },
                { section: 'cover', fieldLabel: 'Audio Track Title' },
              )
            }
            placeholder="Song or soundtrack title"
            style={inputStyle}
            className="mt-1 min-h-[44px] w-full rounded-xl border px-3 text-base focus:outline-none sm:text-sm"
          />
        </div>

        {/* Active Track Info + Inline Preview Player */}
        <div
          style={{
            backgroundColor: theme.subtleSurfaceBg,
            borderColor: theme.borderColor,
          }}
          className="flex items-center justify-between gap-2.5 rounded-xl border px-3 py-2.5"
        >
          <div className="min-w-0">
            <p
              className="truncate text-xs font-semibold"
              style={{ color: theme.inkPrimary }}
            >
              {content.customAudioMeta
                ? content.customAudioMeta.fileName
                : content.musicTitle || 'Template Default Audio'}
            </p>
            <p className="text-[11px] tabular-nums" style={{ color: theme.inkMuted }}>
              {content.customAudioMeta
                ? `Custom upload · ${formatFileSize(content.customAudioMeta.fileSize)}`
                : 'Built-in soundtrack'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => void toggleAudioPreview()}
            disabled={!resolvedAudioUrl}
            aria-label={isPreviewPlaying ? 'Pause audio preview' : 'Play audio preview'}
            style={{
              backgroundColor: theme.accent,
              color: theme.accentContrastText,
            }}
            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition-opacity active:opacity-80 disabled:opacity-45"
          >
            {isPreviewPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                <span>Test</span>
              </>
            )}
          </button>

          <audio
            ref={audioPreviewRef}
            src={resolvedAudioUrl}
            onEnded={() => setIsPreviewPlaying(false)}
            onPause={() => setIsPreviewPlaying(false)}
            preload="metadata"
            className="hidden"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label
            style={{
              backgroundColor: theme.accent,
              color: theme.accentContrastText,
            }}
            className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 text-xs font-semibold whitespace-nowrap transition-opacity active:opacity-85"
          >
            <Upload className="h-4 w-4 shrink-0" />
            <span>
              {uploadingAudio
                ? 'Saving Audio...'
                : content.customAudioMeta
                  ? 'Replace Audio (Max 20 MB)'
                  : 'Upload Audio (Max 20 MB)'}
            </span>
            <input
              type="file"
              accept="audio/*,.mp3,.wav,.m4a,.aac,.ogg,.flac,.webm"
              className="sr-only"
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = '';
                void handleAudioUpload(file);
              }}
            />
          </label>

          {content.customAudioMeta && (
            <button
              type="button"
              onClick={handleResetAudio}
              style={{
                backgroundColor: theme.inputBg,
                borderColor: theme.borderColor,
                color: theme.inkSecondary,
              }}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 text-xs font-medium whitespace-nowrap transition-opacity active:opacity-75"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Default</span>
            </button>
          )}
        </div>

        {audioError && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-red-400/45 bg-red-500/10 px-3 py-2 text-xs text-red-600 dark:text-red-300"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{audioError}</span>
          </div>
        )}
      </section>

      {/* ==================== TEMPLATE IMAGES (MAX 50 MB EACH) ==================== */}
      <section className="space-y-3.5">
        <div>
          <div className="flex items-center gap-1.5">
            <ImageIcon
              className="h-4 w-4 shrink-0"
              style={{ color: theme.accent }}
            />
            <h3
              className="text-xs font-semibold tracking-[0.08em] uppercase"
              style={{ color: theme.accent }}
            >
              Template Photos (Max 50 MB Each)
            </h3>
          </div>
          <p className="mt-1 text-xs leading-relaxed" style={{ color: theme.inkMuted }}>
            Replace any image below. Every photo automatically scales and fits its frame—adjust Fill/Fit or framing anytime.
          </p>
        </div>

        <div className="space-y-3.5">
          {imageSlots.map((slot) => {
            const override = getSlotOverride(slot);
            const resolvedOverrideUrl = getResolvedUrl(
              override?.mediaRef,
              resolvedMediaMap,
            );
            const previewSrc = resolvedOverrideUrl || slot.defaultUrl;
            const slotError = slotErrors[slot.key];
            const isUploading = uploadingSlotKey === slot.key;

            return (
              <div
                key={slot.key}
                style={cardStyle}
                className="space-y-3 rounded-2xl border p-3.5"
              >
                <div className="flex items-start gap-3">
                  {/* Live Fitted Thumbnail Preview */}
                  <div
                    style={{
                      backgroundColor: theme.subtleSurfaceBg,
                      borderColor: theme.borderColor,
                    }}
                    className={`relative shrink-0 overflow-hidden rounded-xl border ${
                      slot.isCover ? 'h-28 w-[72px]' : 'h-20 w-24'
                    }`}
                  >
                    {previewSrc ? (
                      <img
                        src={previewSrc}
                        alt={slot.label}
                        style={{
                          objectFit: override?.fit ?? 'cover',
                          objectPosition: override?.position ?? 'center',
                        }}
                        className="h-full w-full"
                      />
                    ) : (
                      <div
                        className="flex h-full w-full flex-col items-center justify-center gap-1 px-1 text-center"
                        style={{ color: theme.inkMuted }}
                      >
                        <ImageIcon className="h-5 w-5 opacity-60" />
                        <span className="text-[10px] leading-tight">
                          No photo
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Slot Details */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h4
                        className="text-sm leading-snug font-semibold"
                        style={{ color: theme.inkPrimary }}
                      >
                        {slot.label}
                      </h4>
                      <button
                        type="button"
                        onClick={() => onFocusSection(slot.section, slot.label)}
                        style={{ color: theme.accent }}
                        aria-label={`Locate ${slot.label} in preview`}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-[11px] font-medium hover:underline"
                      >
                        <Crosshair className="h-3 w-3" />
                        <span>View</span>
                      </button>
                    </div>
                    <p
                      className="mt-0.5 text-[11px] leading-snug"
                      style={{ color: theme.inkMuted }}
                    >
                      {slot.description}
                    </p>
                    {override && (
                      <p
                        className="mt-1.5 truncate text-[11px] font-medium tabular-nums"
                        style={{ color: theme.accent }}
                      >
                        {override.fileName} · {formatFileSize(override.fileSize)}
                      </p>
                    )}
                  </div>
                </div>

                {/* Upload & Reset Actions */}
                <div className="flex flex-wrap items-center gap-2">
                  <label
                    style={{
                      backgroundColor: theme.accent,
                      color: theme.accentContrastText,
                    }}
                    className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-3.5 text-xs font-semibold whitespace-nowrap transition-opacity active:opacity-85"
                  >
                    <Upload className="h-3.5 w-3.5 shrink-0" />
                    <span>
                      {isUploading
                        ? 'Saving Photo...'
                        : override
                          ? 'Replace Photo (Max 50 MB)'
                          : slot.isOptionalSlot
                            ? 'Add Photo (Max 50 MB)'
                            : 'Upload Photo (Max 50 MB)'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        e.target.value = '';
                        void handleImageUpload(slot, file);
                      }}
                    />
                  </label>

                  {override && (
                    <button
                      type="button"
                      onClick={() => handleResetSlot(slot)}
                      style={{
                        backgroundColor: theme.inputBg,
                        borderColor: theme.borderColor,
                        color: theme.inkSecondary,
                      }}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border px-3 text-xs font-medium whitespace-nowrap transition-opacity active:opacity-75"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>{slot.isOptionalSlot ? 'Remove' : 'Default'}</span>
                    </button>
                  )}
                </div>

                {/* Frame Fit & Focal Framing Controls (visible whenever custom image is uploaded) */}
                {override && (
                  <div
                    style={{
                      backgroundColor: theme.subtleSurfaceBg,
                      borderColor: theme.borderColor,
                    }}
                    className="space-y-2.5 rounded-xl border p-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-[11px] font-medium"
                        style={{ color: theme.inkSecondary }}
                      >
                        Frame Fit
                      </span>
                      <div className="grid grid-cols-2 gap-1.5">
                        {(
                          [
                            { id: 'cover' as ImageFitMode, label: 'Fill Frame' },
                            { id: 'contain' as ImageFitMode, label: 'Fit Whole' },
                          ] as const
                        ).map((opt) => {
                          const active = override.fit === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() =>
                                handleUpdateImageFit(slot, { fit: opt.id })
                              }
                              style={
                                active
                                  ? {
                                      backgroundColor: theme.accent,
                                      color: theme.accentContrastText,
                                      borderColor: theme.strongBorderColor,
                                    }
                                  : {
                                      backgroundColor: theme.cardBg,
                                      color: theme.inkSecondary,
                                      borderColor: theme.borderColor,
                                    }
                              }
                              className="min-h-[34px] cursor-pointer rounded-lg border px-2.5 text-[11px] font-medium whitespace-nowrap transition-colors"
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span
                        className="block text-[11px] font-medium"
                        style={{ color: theme.inkSecondary }}
                      >
                        Focus Position
                      </span>
                      <div className="grid grid-cols-5 gap-1">
                        {FOCAL_POSITIONS.map((pos) => {
                          const active = override.position === pos.id;
                          return (
                            <button
                              key={pos.id}
                              type="button"
                              onClick={() =>
                                handleUpdateImageFit(slot, { position: pos.id })
                              }
                              style={
                                active
                                  ? {
                                      backgroundColor: theme.accent,
                                      color: theme.accentContrastText,
                                      borderColor: theme.strongBorderColor,
                                    }
                                  : {
                                      backgroundColor: theme.cardBg,
                                      color: theme.inkSecondary,
                                      borderColor: theme.borderColor,
                                    }
                              }
                              className="min-h-[34px] cursor-pointer rounded-lg border px-1 text-[11px] font-medium transition-colors"
                            >
                              {pos.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {slotError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-red-400/45 bg-red-500/10 px-3 py-2 text-xs text-red-600 dark:text-red-300"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{slotError}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
