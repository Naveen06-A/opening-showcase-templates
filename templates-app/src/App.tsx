import { useCallback, useEffect, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import type {
  InvitationContent,
  OpeningPhase,
  RsvpSubmission,
  SupportedLanguage,
} from './types/invitation';
import {
  GILDED_KEEPSAKE_TEMPLATE_ID,
  PETAL_ATELIER_TEMPLATE_ID,
  TEMPLATE_REGISTRY,
  getTemplateById,
} from './templates/registry';
import { TemplateRenderer } from './templates/TemplateRenderer';
import { RsvpModal } from './components/RsvpModal';
import { InvitationEditorDrawer } from './components/InvitationEditorDrawer';

const STORAGE_CONTENT_MAP_KEY = 'wedding-atelier:content-by-template:v1';
const STORAGE_RSVPS_KEY = 'petal-atelier:rsvps:v1';

type ContentByTemplate = Record<string, InvitationContent>;

function buildDefaultContentMap(): ContentByTemplate {
  const map: ContentByTemplate = {};
  for (const tpl of TEMPLATE_REGISTRY) {
    map[tpl.id] = tpl.defaultContent;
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
  const requestedTemplateId = new URLSearchParams(window.location.search).get('template');
  const initialTemplateId = TEMPLATE_REGISTRY.some((template) => template.id === requestedTemplateId)
    ? requestedTemplateId!
    : PETAL_ATELIER_TEMPLATE_ID;
  const isStandalone = new URLSearchParams(window.location.search).get('standalone') === '1';

  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(initialTemplateId);
  const [contentByTemplate, setContentByTemplate] =
    useState<ContentByTemplate>(loadStoredContentMap);
  const [rsvps, setRsvps] = useState<RsvpSubmission[]>(loadStoredRsvps);
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [phase, setPhase] = useState<OpeningPhase>('opening');

  const activeTemplate = getTemplateById(selectedTemplateId);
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
    setSelectedTemplateId(templateId);
    setPhase('opening');
    setReplayKey((prev) => prev + 1);
  }, []);

  const handleReplayOpening = useCallback(() => {
    setReplayKey((prev) => prev + 1);
  }, []);

  const handleResetDefaults = useCallback(() => {
    setContentByTemplate((prev) => ({
      ...prev,
      [activeTemplate.id]: activeTemplate.defaultContent,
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

  const isGildedTheme = activeTemplate.id === GILDED_KEEPSAKE_TEMPLATE_ID;

  const editorTrigger =
    phase !== 'opening' || editorOpen ? (
      <button
        type="button"
        onClick={() => setEditorOpen((prev) => !prev)}
        aria-label={editorOpen ? 'Close invitation editor' : 'Customize invitation and templates'}
        aria-expanded={editorOpen}
        title="Customize Invitation & Templates"
        className={`flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 ${
          isGildedTheme
            ? 'border-[#C9A660]/90 bg-[#FBF7EF]/88 text-[#4A392B] shadow-[0_6px_18px_rgba(62,50,40,0.22)] hover:bg-[#FBF7EF] focus-visible:outline-[#B8934A]'
            : 'border-[#C7A56B]/85 bg-[#F6EEE5]/88 text-[#6B5147] shadow-[0_6px_18px_rgba(60,41,37,0.22)] hover:bg-[#F6EEE5] focus-visible:outline-[#C7A56B]'
        }`}
      >
        <SlidersHorizontal
          className={`h-4 w-4 ${isGildedTheme ? 'text-[#9E7834]' : 'text-[#8C4F50]'}`}
        />
      </button>
    ) : null;

  return (
    <main
      className={`relative flex h-[100dvh] w-full items-center justify-center overflow-hidden ${
        isStandalone ? 'bg-[#17120f]' : isGildedTheme ? 'bg-[#EAE0D2]' : 'bg-[#E6D3C9]'
      }`}
    >
      {/* Primary Full-Screen Invitation Experience */}
      <div className={`relative h-[100dvh] min-w-0 ${
        isStandalone
          ? 'w-[min(100vw,56.25dvh)] max-w-[56.25dvh] flex-none overflow-hidden shadow-2xl'
          : 'w-full flex-1'
      }`}>
        <TemplateRenderer
          template={activeTemplate}
          content={content}
          replayKey={replayKey}
          onOpenRsvp={() => setRsvpOpen(true)}
          onSubmitRsvp={handleSubmitRsvp}
          onChangeLanguage={handleChangeLanguage}
          onReplayOpening={handleReplayOpening}
          onPhaseChange={setPhase}
          topLeftSlot={isStandalone ? undefined : editorTrigger}
        />
      </div>

      {/* Responsive Live Editor & Template Collection Panel */}
      {!isStandalone && (
        <InvitationEditorDrawer
          open={editorOpen}
          template={activeTemplate}
          content={content}
          rsvps={rsvps}
          onChangeContent={handleChangeContent}
          onSelectTemplate={handleSelectTemplate}
          onReplayOpening={handleReplayOpening}
          onResetDefaults={handleResetDefaults}
          onDeleteRsvp={handleDeleteRsvp}
          onClose={() => setEditorOpen(false)}
        />
      )}

      {/* Interactive Quick RSVP Modal / Bottom Sheet */}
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
