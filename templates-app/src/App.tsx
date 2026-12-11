import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  Download,
  Loader2,
  SlidersHorizontal,
} from 'lucide-react';
import type {
  EditSectionId,
  InvitationContent,
  RsvpSubmission,
  SupportedLanguage,
} from './types/invitation';
import {
  GOLDEN_TASSEL_TEMPLATE_ID,
  TEMPLATE_REGISTRY,
  getTemplateById,
} from './templates/registry';
import {
  focusSectionInPreview,
  getEditSectionLabel,
  getTemplateUiTheme,
  normalizeRsvpConfig,
} from './templates/templateTheme';
import { TemplateRenderer } from './templates/TemplateRenderer';
import { RsvpModal } from './components/rsvp/RsvpModal';
import {
  InvitationEditorDrawer,
  type EditChangeMeta,
  type MobileSheetSize,
} from './components/editor/InvitationEditorDrawer';
import {
  applyCustomImagesToPreview,
  getResolvedUrl,
  useResolvedTemplateMedia,
} from './hooks/useResolvedTemplateMedia';
import { exportInvitationAsPng } from './utils/exportInvitationPng';
import { deleteMediaRef } from './utils/mediaStore';
import {
  createPublishedInvitation,
  loadPublishedRecordMap,
  readPublishedInviteFromUrl,
  type PublishedInvitationRecord,
} from './utils/publishInvitation';
import { PublishInvitationModal } from './components/editor/PublishInvitationModal';

const STORAGE_CONTENT_MAP_KEY = 'wedding-atelier:content-by-template:v2';
const STORAGE_RSVPS_KEY = 'petal-atelier:rsvps:v1';

const ORDERED_EDIT_SECTIONS: EditSectionId[] = [
  'cover',
  'countdown',
  'story',
  'welcome',
  'timeline',
  'attire',
  'stay',
  'gift',
  'rsvp',
];

const VALID_EDIT_SECTIONS = new Set<string>(ORDERED_EDIT_SECTIONS);

type ContentByTemplate = Record<string, InvitationContent>;

function buildDefaultContentMap(): ContentByTemplate {
  const map: ContentByTemplate = {};
  for (const tpl of TEMPLATE_REGISTRY) {
    map[tpl.id] = {
      ...tpl.defaultContent,
      rsvpConfig: normalizeRsvpConfig(tpl.defaultContent.rsvpConfig),
    };
  }
  return map;
}

function loadStoredContentMap(): ContentByTemplate {
  const defaults = buildDefaultContentMap();
  try {
    const raw = window.localStorage.getItem(STORAGE_CONTENT_MAP_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Record<string, Partial<InvitationContent>>;
    const merged: ContentByTemplate = { ...defaults };
    for (const tpl of TEMPLATE_REGISTRY) {
      const saved = parsed?.[tpl.id];
      if (!saved) continue;
      merged[tpl.id] = {
        ...tpl.defaultContent,
        ...saved,
        language: 'en',
        rsvpConfig: normalizeRsvpConfig(saved.rsvpConfig),
        loveStory:
          Array.isArray(saved.loveStory) && saved.loveStory.length > 0
            ? saved.loveStory
            : tpl.defaultContent.loveStory,
        timeline:
          Array.isArray(saved.timeline) && saved.timeline.length > 0
            ? saved.timeline
            : tpl.defaultContent.timeline,
        hotels:
          Array.isArray(saved.hotels) && saved.hotels.length > 0
            ? saved.hotels
            : tpl.defaultContent.hotels,
      };
    }
    return merged;
  } catch {
    return defaults;
  }
}

function loadStoredRsvps(): RsvpSubmission[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_RSVPS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as RsvpSubmission[]) : [];
  } catch {
    return [];
  }
}

interface FocusRequest {
  section: EditSectionId;
  fieldLabel?: string;
  matchText?: string;
  isEditPulse?: boolean;
  nonce: number;
}

function readTemplateIdFromUrl(): string | null {
  try {
    const requestedId = new URLSearchParams(window.location.search).get('template');
    if (!requestedId) return null;
    return TEMPLATE_REGISTRY.find((template) => template.id === requestedId)?.id ?? null;
  } catch {
    return null;
  }
}

export default function App() {
  const initialSharedInvite = useMemo(() => readPublishedInviteFromUrl(), []);

  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(
    () =>
      initialSharedInvite?.templateId ??
      readTemplateIdFromUrl() ??
      GOLDEN_TASSEL_TEMPLATE_ID,
  );
  const [contentByTemplate, setContentByTemplate] = useState<ContentByTemplate>(
    () => {
      const base = loadStoredContentMap();
      if (initialSharedInvite) {
        return {
          ...base,
          [initialSharedInvite.templateId]: initialSharedInvite.content,
        };
      }
      return base;
    },
  );
  const [undoHistory, setUndoHistory] = useState<
    Record<string, InvitationContent[]>
  >({});
  const [rsvps, setRsvps] = useState<RsvpSubmission[]>(loadStoredRsvps);
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [activeEditSection, setActiveEditSection] =
    useState<EditSectionId>('cover');
  const [lastEditedLabel, setLastEditedLabel] = useState<string | null>(null);
  const [focusRequest, setFocusRequest] = useState<FocusRequest>({
    section: 'cover',
    nonce: 0,
  });
  const [mobileSheetSize, setMobileSheetSize] =
    useState<MobileSheetSize>('split');
  const [replayKey, setReplayKey] = useState(0);
  const [isExportingPng, setIsExportingPng] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const [draftJustSaved, setDraftJustSaved] = useState(false);
  const [publishedRecords, setPublishedRecords] = useState<
    Record<string, PublishedInvitationRecord>
  >(loadPublishedRecordMap);
  const [publishModalOpen, setPublishModalOpen] = useState(false);

  const previewStageRef = useRef<HTMLDivElement | null>(null);
  const syncLabelTimerRef = useRef<number | null>(null);
  const draftTimerRef = useRef<number | null>(null);
  const storageTimerRef = useRef<number | null>(null);
  const focusRafRef = useRef<number | null>(null);
  const latestContentMapRef = useRef<ContentByTemplate>(contentByTemplate);
  const lastUndoPushTimeRef = useRef<number>(0);

  latestContentMapRef.current = contentByTemplate;

  const activeTemplate = getTemplateById(selectedTemplateId);
  const theme = useMemo(
    () => getTemplateUiTheme(activeTemplate),
    [activeTemplate],
  );
  const content =
    contentByTemplate[activeTemplate.id] ?? activeTemplate.defaultContent;

  const resolvedMediaMap = useResolvedTemplateMedia(content);

  // Build effective template with custom uploaded cover photo seamlessly fitted
  const effectiveTemplate = useMemo(() => {
    const coverRef = content.customCoverImage?.mediaRef;
    const resolvedCover = getResolvedUrl(coverRef, resolvedMediaMap);
    if (!resolvedCover) return activeTemplate;
    return {
      ...activeTemplate,
      finalBloomFrameUrl: resolvedCover,
    };
  }, [activeTemplate, content.customCoverImage?.mediaRef, resolvedMediaMap]);

  // Build effective content with resolved blob URLs for custom audio & feature photos
  const effectiveContent = useMemo<InvitationContent>(() => {
    const resolvedAudio =
      getResolvedUrl(content.customAudioMeta?.mediaRef, resolvedMediaMap) ??
      getResolvedUrl(content.musicUrl, resolvedMediaMap) ??
      content.musicUrl;

    let resolvedCustomImages = content.customImages;
    if (content.customImages) {
      const mapped: NonNullable<InvitationContent['customImages']> = {};
      for (const [key, entry] of Object.entries(content.customImages)) {
        const resolvedUrl = getResolvedUrl(entry.mediaRef, resolvedMediaMap);
        mapped[key] = resolvedUrl ? { ...entry, mediaRef: resolvedUrl } : entry;
      }
      resolvedCustomImages = mapped;
    }

    return {
      ...content,
      musicUrl: resolvedAudio,
      customImages: resolvedCustomImages,
    };
  }, [content, resolvedMediaMap]);

  // Keep every built-in editorial photo & cover fit synced inside the active template DOM
  useEffect(() => {
    const root = previewStageRef.current;
    if (!root) return;

    let rafId: number | null = null;
    const syncImages = () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        applyCustomImagesToPreview(
          previewStageRef.current,
          activeTemplate,
          content,
          resolvedMediaMap,
        );
      });
    };

    syncImages();

    const observer = new MutationObserver(() => {
      syncImages();
    });
    observer.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [activeTemplate, content, resolvedMediaMap, editorOpen, replayKey]);

  // Debounced localStorage persistence so typing never blocks the main thread
  useEffect(() => {
    if (storageTimerRef.current) {
      window.clearTimeout(storageTimerRef.current);
    }
    storageTimerRef.current = window.setTimeout(() => {
      try {
        window.localStorage.setItem(
          STORAGE_CONTENT_MAP_KEY,
          JSON.stringify(latestContentMapRef.current),
        );
      } catch {
        // Ignore storage quota errors in restricted iframe environments
      }
    }, 450);

    return () => {
      if (storageTimerRef.current) {
        window.clearTimeout(storageTimerRef.current);
      }
    };
  }, [contentByTemplate]);

  // Flush unsaved edits on pagehide so nothing is ever lost
  useEffect(() => {
    const flushStorage = () => {
      try {
        window.localStorage.setItem(
          STORAGE_CONTENT_MAP_KEY,
          JSON.stringify(latestContentMapRef.current),
        );
      } catch {
        // Ignore storage errors
      }
    };
    window.addEventListener('pagehide', flushStorage);
    return () => {
      window.removeEventListener('pagehide', flushStorage);
      flushStorage();
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_RSVPS_KEY, JSON.stringify(rsvps));
    } catch {
      // Ignore storage quota errors
    }
  }, [rsvps]);

  useEffect(() => {
    return () => {
      if (syncLabelTimerRef.current) {
        window.clearTimeout(syncLabelTimerRef.current);
      }
      if (draftTimerRef.current) {
        window.clearTimeout(draftTimerRef.current);
      }
      if (focusRafRef.current) {
        window.cancelAnimationFrame(focusRafRef.current);
      }
    };
  }, []);

  // Fast, frame-synced auto-scroll & live spotlight whenever user focuses or edits any field
  useEffect(() => {
    if (!editorOpen) {
      previewStageRef.current
        ?.querySelectorAll<HTMLElement>('.live-edit-spotlight')
        .forEach((el) => {
          el.classList.remove('live-edit-spotlight', 'live-edit-spotlight-pulse');
          el.removeAttribute('data-editing-label');
        });
      previewStageRef.current
        ?.querySelectorAll<HTMLElement>('.live-edit-field-flash')
        .forEach((el) => el.classList.remove('live-edit-field-flash'));
      return;
    }

    if (focusRafRef.current) {
      window.cancelAnimationFrame(focusRafRef.current);
    }

    // Run on the next paint frame right after React commits the updated text
    focusRafRef.current = window.requestAnimationFrame(() => {
      focusSectionInPreview(
        previewStageRef.current,
        focusRequest.section,
        theme,
        {
          fieldLabel: focusRequest.fieldLabel,
          matchText: focusRequest.matchText,
          isEditPulse: focusRequest.isEditPulse,
          category: activeTemplate.category,
        },
      );
    });

    return () => {
      if (focusRafRef.current) {
        window.cancelAnimationFrame(focusRafRef.current);
      }
    };
  }, [
    editorOpen,
    focusRequest,
    activeTemplate.id,
    activeTemplate.category,
    mobileSheetSize,
    theme,
  ]);

  const showEditLabelBriefly = useCallback((label: string) => {
    setLastEditedLabel(label);
    if (syncLabelTimerRef.current) {
      window.clearTimeout(syncLabelTimerRef.current);
    }
    syncLabelTimerRef.current = window.setTimeout(() => {
      setLastEditedLabel(null);
    }, 1800);
  }, []);

  const handleFocusSection = useCallback(
    (section: EditSectionId, fieldLabel?: string, matchText?: string) => {
      setActiveEditSection(section);
      setFocusRequest((prev) => ({
        section,
        fieldLabel,
        matchText,
        isEditPulse: false,
        nonce: prev.nonce + 1,
      }));
    },
    [],
  );

  const handleChangeContent = useCallback(
    (next: InvitationContent, meta?: EditChangeMeta) => {
      const now = Date.now();
      const shouldPushSnapshot = now - lastUndoPushTimeRef.current > 800;
      if (shouldPushSnapshot) {
        lastUndoPushTimeRef.current = now;
        const previousSnapshot =
          latestContentMapRef.current[activeTemplate.id] ??
          activeTemplate.defaultContent;
        setUndoHistory((prev) => {
          const stack = prev[activeTemplate.id] ?? [];
          return {
            ...prev,
            [activeTemplate.id]: [...stack.slice(-14), previousSnapshot],
          };
        });
      }

      setContentByTemplate((prev) => ({
        ...prev,
        [activeTemplate.id]: next,
      }));

      const targetSection = meta?.section ?? activeEditSection;
      const fieldLabel =
        meta?.fieldLabel ??
        getEditSectionLabel(targetSection, activeTemplate.category);

      if (meta?.section && meta.section !== activeEditSection) {
        setActiveEditSection(meta.section);
      }

      showEditLabelBriefly(fieldLabel);

      // Immediately move preview to the changed section/text and pulse-highlight it
      setFocusRequest((prev) => ({
        section: targetSection,
        fieldLabel,
        matchText: meta?.matchText,
        isEditPulse: true,
        nonce: prev.nonce + 1,
      }));
    },
    [
      activeEditSection,
      activeTemplate.category,
      activeTemplate.defaultContent,
      activeTemplate.id,
      showEditLabelBriefly,
    ],
  );

  const canUndo = (undoHistory[activeTemplate.id]?.length ?? 0) > 0;

  const handleUndoLastEdit = useCallback(() => {
    const stack = undoHistory[activeTemplate.id];
    if (!stack || stack.length === 0) return;
    const restored = stack[stack.length - 1];
    setUndoHistory((prev) => ({
      ...prev,
      [activeTemplate.id]: (prev[activeTemplate.id] ?? []).slice(0, -1),
    }));
    setContentByTemplate((prev) => ({
      ...prev,
      [activeTemplate.id]: restored,
    }));
    showEditLabelBriefly('Undid last change');
    setFocusRequest((prev) => ({
      section: activeEditSection,
      fieldLabel: 'Restored',
      isEditPulse: true,
      nonce: prev.nonce + 1,
    }));
  }, [activeEditSection, activeTemplate.id, showEditLabelBriefly, undoHistory]);

  // Direct Tap-to-Edit inside the top live preview on mobile & desktop
  const handlePreviewTapToEdit = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!editorOpen) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (
        target.closest(
          'button, input, textarea, select, [data-live-preview-bar]',
        )
      ) {
        return;
      }

      const sectionEl = target.closest<HTMLElement>('[data-edit-section]');
      if (!sectionEl) return;

      const rawId = sectionEl.dataset.editSection;
      if (!rawId || !VALID_EDIT_SECTIONS.has(rawId)) return;

      if (target.closest('a')) {
        e.preventDefault();
      }

      const sectionId = rawId as EditSectionId;
      handleFocusSection(sectionId);
    },
    [editorOpen, handleFocusSection],
  );

  const stepActiveSection = useCallback(
    (delta: number) => {
      const idx = ORDERED_EDIT_SECTIONS.indexOf(activeEditSection);
      const safeIdx = idx === -1 ? 0 : idx;
      const nextSection =
        ORDERED_EDIT_SECTIONS[
          (safeIdx + delta + ORDERED_EDIT_SECTIONS.length) %
            ORDERED_EDIT_SECTIONS.length
        ];
      handleFocusSection(nextSection);
    },
    [activeEditSection, handleFocusSection],
  );

  const handleSelectTemplate = useCallback(
    (templateId: string) => {
      setSelectedTemplateId(templateId);
      if (editorOpen) {
        handleFocusSection('cover');
        showEditLabelBriefly('Switched template');
      } else {
        setReplayKey((prev) => prev + 1);
      }
    },
    [editorOpen, handleFocusSection, showEditLabelBriefly],
  );

  const handleReplayOpening = useCallback(() => {
    setEditorOpen(false);
    setReplayKey((prev) => prev + 1);
  }, []);

  const handleResetDefaults = useCallback(() => {
    const current =
      latestContentMapRef.current[activeTemplate.id] ??
      activeTemplate.defaultContent;
    if (current.customCoverImage?.mediaRef) {
      void deleteMediaRef(current.customCoverImage.mediaRef);
    }
    if (current.customAudioMeta?.mediaRef) {
      void deleteMediaRef(current.customAudioMeta.mediaRef);
    }
    if (current.customImages) {
      Object.values(current.customImages).forEach((item) => {
        if (item?.mediaRef) void deleteMediaRef(item.mediaRef);
      });
    }

    setContentByTemplate((prev) => ({
      ...prev,
      [activeTemplate.id]: {
        ...activeTemplate.defaultContent,
        rsvpConfig: normalizeRsvpConfig(activeTemplate.defaultContent.rsvpConfig),
      },
    }));
    setUndoHistory((prev) => ({ ...prev, [activeTemplate.id]: [] }));
    showEditLabelBriefly('Reset to sample');
    setFocusRequest((prev) => ({
      section: activeEditSection,
      fieldLabel: 'Sample restored',
      isEditPulse: true,
      nonce: prev.nonce + 1,
    }));
  }, [activeEditSection, activeTemplate, showEditLabelBriefly]);

  const handleDownloadPng = useCallback(
    async (mode: 'full' | 'cover' = 'full') => {
      if (isExportingPng) return;
      setExportError(null);
      setIsExportingPng(true);
      try {
        await exportInvitationAsPng({
          previewRoot: previewStageRef.current,
          templateName: activeTemplate.name,
          backgroundColor: theme.appCanvasBg,
          mode,
        });
        showEditLabelBriefly(
          mode === 'cover' ? 'Cover PNG saved' : 'Full template PNG saved',
        );
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : 'Could not export PNG. Please try again.';
        setExportError(message);
      } finally {
        setIsExportingPng(false);
      }
    },
    [
      activeTemplate.name,
      isExportingPng,
      showEditLabelBriefly,
      theme.appCanvasBg,
    ],
  );

  const handleSaveDraft = useCallback(() => {
    try {
      window.localStorage.setItem(
        STORAGE_CONTENT_MAP_KEY,
        JSON.stringify(latestContentMapRef.current),
      );
    } catch {
      // Ignore storage quota errors
    }
    setDraftJustSaved(true);
    showEditLabelBriefly('Draft saved');
    if (draftTimerRef.current) {
      window.clearTimeout(draftTimerRef.current);
    }
    draftTimerRef.current = window.setTimeout(() => {
      setDraftJustSaved(false);
    }, 2200);
  }, [showEditLabelBriefly]);

  const handlePublish = useCallback(() => {
    try {
      window.localStorage.setItem(
        STORAGE_CONTENT_MAP_KEY,
        JSON.stringify(latestContentMapRef.current),
      );
    } catch {
      // Ignore storage quota errors
    }
    const record = createPublishedInvitation(activeTemplate, content);
    setPublishedRecords((prev) => ({
      ...prev,
      [activeTemplate.id]: record,
    }));
    setPublishModalOpen(true);
    showEditLabelBriefly('Invitation published');
  }, [activeTemplate, content, showEditLabelBriefly]);

  const handlePreviewPublished = useCallback(() => {
    setPublishModalOpen(false);
    setEditorOpen(false);
    setReplayKey((prev) => prev + 1);
  }, []);

  const handleSubmitRsvp = useCallback((submission: RsvpSubmission) => {
    setRsvps((prev) => [submission, ...prev]);
  }, []);

  const handleDeleteRsvp = useCallback((id: string) => {
    setRsvps((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleChangeLanguage = useCallback(
    (language: SupportedLanguage) => {
      setContentByTemplate((prev) => ({
        ...prev,
        [activeTemplate.id]: {
          ...(prev[activeTemplate.id] ?? activeTemplate.defaultContent),
          language,
        },
      }));
    },
    [activeTemplate],
  );

  const handleOpenRsvp = useCallback(() => {
    setRsvpOpen(true);
  }, []);

  const handleCloseEditor = useCallback(() => {
    setEditorOpen(false);
  }, []);

  const editorTrigger = useMemo(
    () => (
      <button
        type="button"
        onClick={() => {
          setEditorOpen((prev) => !prev);
        }}
        aria-label={
          editorOpen
            ? 'Close live invitation editor'
            : 'Customize invitation and templates'
        }
        aria-expanded={editorOpen}
        title="Customize Invitation & Templates"
        style={{
          backgroundColor: theme.triggerBg,
          borderColor: theme.triggerBorder,
          color: theme.inkPrimary,
        }}
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border shadow-[0_6px_18px_rgba(0,0,0,0.18)] backdrop-blur-md transition-transform duration-150 active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <SlidersHorizontal
          className="h-4 w-4"
          style={{ color: theme.triggerIcon }}
        />
      </button>
    ),
    [editorOpen, theme.inkPrimary, theme.triggerBg, theme.triggerBorder, theme.triggerIcon],
  );

  const activeSectionLabel = getEditSectionLabel(
    activeEditSection,
    activeTemplate.category,
  );

  // Mobile split-view preview pane height when editor is open
  const mobilePreviewHeightClass = !editorOpen
    ? 'h-full flex-1'
    : mobileSheetSize === 'compact'
      ? 'h-[56dvh] shrink-0 lg:h-full lg:flex-1'
      : mobileSheetSize === 'tall'
        ? 'h-[24dvh] shrink-0 lg:h-full lg:flex-1'
        : 'h-[44dvh] shrink-0 lg:h-full lg:flex-1';

  return (
    <main
      style={{ backgroundColor: theme.appCanvasBg }}
      className="relative flex h-[100dvh] w-full max-w-full flex-col overflow-hidden lg:flex-row"
    >
      {/* Primary Invitation Stage (Interactive Live Split-View Preview while editing) */}
      <div
        ref={previewStageRef}
        onClickCapture={handlePreviewTapToEdit}
        className={`relative min-w-0 overflow-hidden transition-[height] duration-200 ease-out ${mobilePreviewHeightClass} ${
          editorOpen ? 'live-edit-preview-mode' : ''
        }`}
      >
        <TemplateRenderer
          template={effectiveTemplate}
          content={effectiveContent}
          replayKey={replayKey}
          skipOpening={editorOpen}
          onOpenRsvp={handleOpenRsvp}
          onSubmitRsvp={handleSubmitRsvp}
          onChangeLanguage={handleChangeLanguage}
          onReplayOpening={handleReplayOpening}
          topLeftSlot={editorTrigger}
        />

        {/* Responsive Live-Edit Locator Bar (Mobile bottom edge + Desktop floating footer pill) */}
        {editorOpen && (
          <div
            data-live-preview-bar
            style={{
              backgroundColor: theme.sheetHeaderBg,
              borderColor: theme.borderColor,
              color: theme.inkPrimary,
            }}
            className="font-ui absolute inset-x-0 bottom-0 z-30 flex items-center justify-between gap-2 border-t px-3 py-1.5 text-[11px] backdrop-blur-md lg:inset-x-auto lg:bottom-4 lg:left-1/2 lg:w-auto lg:min-w-[340px] lg:-translate-x-1/2 lg:rounded-xl lg:border lg:px-3.5 lg:py-2 lg:shadow-[0_10px_28px_rgba(0,0,0,0.22)]"
          >
            <div className="flex min-w-0 items-center gap-2">
              {lastEditedLabel ? (
                <span
                  className="inline-flex items-center gap-1 truncate font-semibold"
                  style={{ color: theme.accent }}
                >
                  <Check className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">Updated: {lastEditedLabel}</span>
                </span>
              ) : (
                <>
                  <span className="truncate font-semibold">
                    {activeSectionLabel}
                  </span>
                  <span
                    className="hidden truncate text-[10px] sm:inline"
                    style={{ color: theme.inkMuted }}
                  >
                    · Tap preview to edit
                  </span>
                </>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => void handleDownloadPng('full')}
                disabled={isExportingPng}
                aria-label="Download full invitation template as PNG"
                title="Download full template PNG"
                style={{
                  backgroundColor: theme.accent,
                  borderColor: theme.strongBorderColor,
                  color: theme.accentContrastText,
                }}
                className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md border px-2 text-[10px] font-semibold transition-opacity active:opacity-70 disabled:opacity-55"
              >
                {isExportingPng ? (
                  <Loader2 className="h-3 w-3 shrink-0 animate-spin" />
                ) : (
                  <Download className="h-3 w-3 shrink-0" />
                )}
                <span>{isExportingPng ? 'Saving' : 'PNG'}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setFocusRequest((prev) => ({
                    section: activeEditSection,
                    fieldLabel: activeSectionLabel,
                    isEditPulse: true,
                    nonce: prev.nonce + 1,
                  }))
                }
                aria-label={`Locate ${activeSectionLabel} in preview`}
                title="Jump to active section"
                style={{
                  backgroundColor: theme.cardBg,
                  borderColor: theme.borderColor,
                  color: theme.accent,
                }}
                className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md border px-2 text-[10px] font-semibold transition-opacity active:opacity-70"
              >
                <Crosshair className="h-3 w-3 shrink-0" />
                <span>Locate</span>
              </button>

              <div
                style={{
                  backgroundColor: theme.cardBg,
                  borderColor: theme.borderColor,
                }}
                className="flex items-center overflow-hidden rounded-md border"
              >
                <button
                  type="button"
                  onClick={() => stepActiveSection(-1)}
                  aria-label="Previous invitation section"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center transition-opacity active:opacity-60"
                  style={{ color: theme.inkPrimary }}
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => stepActiveSection(1)}
                  aria-label="Next invitation section"
                  style={{
                    borderColor: theme.borderColor,
                    color: theme.inkPrimary,
                  }}
                  className="flex h-7 w-7 cursor-pointer items-center justify-center border-l transition-opacity active:opacity-60"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Fast, Change-Tracking Mobile & Desktop Live Editor */}
      <InvitationEditorDrawer
        open={editorOpen}
        template={activeTemplate}
        content={content}
        resolvedMediaMap={resolvedMediaMap}
        rsvps={rsvps}
        activeSection={activeEditSection}
        mobileSheetSize={mobileSheetSize}
        lastEditedLabel={lastEditedLabel}
        canUndo={canUndo}
        isExportingPng={isExportingPng}
        exportError={exportError}
        draftJustSaved={draftJustSaved}
        isPublished={Boolean(publishedRecords[activeTemplate.id])}
        onUndo={handleUndoLastEdit}
        onSaveDraft={handleSaveDraft}
        onPublish={handlePublish}
        onDownloadPng={handleDownloadPng}
        onFocusSection={handleFocusSection}
        onChangeMobileSheetSize={setMobileSheetSize}
        onChangeContent={handleChangeContent}
        onSelectTemplate={handleSelectTemplate}
        onReplayOpening={handleReplayOpening}
        onResetDefaults={handleResetDefaults}
        onDeleteRsvp={handleDeleteRsvp}
        onClose={handleCloseEditor}
      />

      {/* Published Invitation Share & Preview Dialog */}
      <PublishInvitationModal
        open={publishModalOpen}
        template={activeTemplate}
        content={effectiveContent}
        record={publishedRecords[activeTemplate.id] ?? null}
        isExportingPng={isExportingPng}
        onDownloadPng={handleDownloadPng}
        onPreviewPublished={handlePreviewPublished}
        onClose={() => setPublishModalOpen(false)}
      />

      {/* Interactive Multi-Guest Customizable RSVP Modal */}
      <RsvpModal
        open={rsvpOpen}
        templateId={activeTemplate.id}
        content={effectiveContent}
        onClose={() => setRsvpOpen(false)}
        onSubmit={handleSubmitRsvp}
      />
    </main>
  );
}
