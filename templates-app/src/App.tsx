import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import type {
  EditSectionId,
  InvitationContent,
  OpeningPhase,
  RsvpSubmission,
  SupportedLanguage,
} from './types/invitation';
import {
  LANTERN_LOTUS_TEMPLATE_ID,
  TEMPLATE_REGISTRY,
  getTemplateById,
} from './templates/registry';
import {
  EDIT_SECTION_LABELS,
  focusSectionInPreview,
  getTemplateUiTheme,
  normalizeRsvpConfig,
} from './templates/templateTheme';
import { TemplateRenderer } from './templates/TemplateRenderer';
import { RsvpModal } from './components/RsvpModal';
import {
  InvitationEditorDrawer,
  type MobileSheetSize,
} from './components/InvitationEditorDrawer';

const STORAGE_CONTENT_MAP_KEY = 'wedding-atelier:content-by-template:v2';
const STORAGE_RSVPS_KEY = 'petal-atelier:rsvps:v1';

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

export default function App() {
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(() => {
    const requestedTemplateId = new URLSearchParams(window.location.search).get('template');
    return requestedTemplateId &&
      TEMPLATE_REGISTRY.some((item) => item.id === requestedTemplateId)
      ? requestedTemplateId
      : LANTERN_LOTUS_TEMPLATE_ID;
  });
  const [contentByTemplate, setContentByTemplate] =
    useState<ContentByTemplate>(loadStoredContentMap);
  const [rsvps, setRsvps] = useState<RsvpSubmission[]>(loadStoredRsvps);
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [activeEditSection, setActiveEditSection] =
    useState<EditSectionId>('cover');
  const [mobileSheetSize, setMobileSheetSize] =
    useState<MobileSheetSize>('split');
  const [replayKey, setReplayKey] = useState(0);
  const [phase, setPhase] = useState<OpeningPhase>('opening');

  const previewStageRef = useRef<HTMLDivElement | null>(null);

  const activeTemplate = getTemplateById(selectedTemplateId);
  const theme = useMemo(
    () => getTemplateUiTheme(activeTemplate),
    [activeTemplate],
  );
  const content =
    contentByTemplate[activeTemplate.id] ?? activeTemplate.defaultContent;

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_CONTENT_MAP_KEY,
        JSON.stringify(contentByTemplate),
      );
    } catch {
      // Ignore storage quota errors in restricted iframe environments
    }
  }, [contentByTemplate]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_RSVPS_KEY, JSON.stringify(rsvps));
    } catch {
      // Ignore storage quota errors
    }
  }, [rsvps]);

  // Live visual preview scroll-sync & spotlight whenever user edits or switches sections
  useEffect(() => {
    if (!editorOpen) {
      previewStageRef.current
        ?.querySelectorAll<HTMLElement>('.live-edit-spotlight')
        .forEach((el) => el.classList.remove('live-edit-spotlight'));
      return;
    }

    const timer = window.setTimeout(() => {
      focusSectionInPreview(
        previewStageRef.current,
        activeEditSection,
        theme,
      );
    }, 140);

    return () => window.clearTimeout(timer);
  }, [editorOpen, activeEditSection, activeTemplate.id, mobileSheetSize, theme]);

  const handleChangeContent = useCallback(
    (next: InvitationContent) => {
      setContentByTemplate((prev) => ({
        ...prev,
        [activeTemplate.id]: next,
      }));
    },
    [activeTemplate.id],
  );

  const handleSelectTemplate = useCallback((templateId: string) => {
    // A gallery selection must always launch the selected template's opening.
    // Close the editor first so TemplateRenderer does not receive skipOpening.
    setSelectedTemplateId(templateId);
    setEditorOpen(false);
    setActiveEditSection('cover');
    setPhase('opening');
    setReplayKey((prev) => prev + 1);
  }, []);

  const handleReplayOpening = useCallback(() => {
    setEditorOpen(false);
    setPhase('opening');
    setReplayKey((prev) => prev + 1);
  }, []);

  const handleResetDefaults = useCallback(() => {
    setContentByTemplate((prev) => ({
      ...prev,
      [activeTemplate.id]: {
        ...activeTemplate.defaultContent,
        rsvpConfig: normalizeRsvpConfig(activeTemplate.defaultContent.rsvpConfig),
      },
    }));
  }, [activeTemplate]);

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

  const editorTrigger = (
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
      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border shadow-[0_6px_18px_rgba(0,0,0,0.18)] backdrop-blur-md transition-all duration-200 active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <SlidersHorizontal
        className="h-4 w-4"
        style={{ color: theme.triggerIcon }}
      />
    </button>
  );

  // Mobile split-view preview pane height when editor is open
  const mobilePreviewHeightClass = !editorOpen
    ? 'h-full flex-1'
    : mobileSheetSize === 'compact'
      ? 'h-[54dvh] shrink-0 lg:h-full lg:flex-1'
      : mobileSheetSize === 'tall'
        ? 'h-[22dvh] shrink-0 lg:h-full lg:flex-1'
        : 'h-[42dvh] shrink-0 lg:h-full lg:flex-1';

  return (
    <main
      style={{ backgroundColor: theme.appCanvasBg }}
      className="relative flex h-[100dvh] w-full max-w-full flex-col overflow-hidden lg:flex-row"
    >
      {/* Primary Invitation Stage (becomes Live Split-View Preview on top when editing on mobile) */}
      <div
        ref={previewStageRef}
        className={`relative min-w-0 overflow-hidden transition-[height] duration-300 ${mobilePreviewHeightClass} ${
          editorOpen ? 'live-edit-preview-mode' : ''
        }`}
      >
        <TemplateRenderer
          template={activeTemplate}
          content={content}
          replayKey={replayKey}
          skipOpening={editorOpen}
          onOpenRsvp={() => setRsvpOpen(true)}
          onSubmitRsvp={handleSubmitRsvp}
          onChangeLanguage={handleChangeLanguage}
          onReplayOpening={handleReplayOpening}
          onPhaseChange={setPhase}
          topLeftSlot={editorTrigger}
        />

        {/* Subtle Live-Editing Section Bar at bottom edge of Preview */}
        {editorOpen && (
          <div
            style={{
              backgroundColor: theme.sheetHeaderBg,
              borderColor: theme.borderColor,
              color: theme.inkPrimary,
            }}
            className="font-ui pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-center justify-between border-t px-4 py-1.5 text-[11px] backdrop-blur-md lg:hidden"
          >
            <span className="truncate font-medium">
              Live Preview · {EDIT_SECTION_LABELS[activeEditSection]}
            </span>
            <span
              className="shrink-0 font-medium"
              style={{ color: theme.accent }}
            >
              {phase === 'invitation' ? 'Synced' : 'Live'}
            </span>
          </div>
        )}
      </div>

      {/* Responsive Mobile-First Split-View Live Editor & 10-Template Gallery */}
      <InvitationEditorDrawer
        open={editorOpen}
        template={activeTemplate}
        content={content}
        rsvps={rsvps}
        activeSection={activeEditSection}
        mobileSheetSize={mobileSheetSize}
        onFocusSection={setActiveEditSection}
        onChangeMobileSheetSize={setMobileSheetSize}
        onChangeContent={handleChangeContent}
        onSelectTemplate={handleSelectTemplate}
        onReplayOpening={handleReplayOpening}
        onResetDefaults={handleResetDefaults}
        onDeleteRsvp={handleDeleteRsvp}
        onClose={() => setEditorOpen(false)}
      />

      {/* Interactive Multi-Guest Customizable RSVP Modal */}
      <RsvpModal
        open={rsvpOpen}
        templateId={activeTemplate.id}
        content={content}
        onClose={() => setRsvpOpen(false)}
        onSubmit={handleSubmitRsvp}
      />
    </main>
  );
}
