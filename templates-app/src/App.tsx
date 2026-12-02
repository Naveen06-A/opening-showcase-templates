import { useCallback, useEffect, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import type {
  InvitationContent,
  OpeningPhase,
  RsvpSubmission,
  SupportedLanguage,
} from './types/invitation';
import {
  AQUA_BLOOM_TEMPLATE_ID,
  DOVE_DISPATCH_TEMPLATE_ID,
  EMERALD_IRIS_TEMPLATE_ID,
  GILDED_KEEPSAKE_TEMPLATE_ID,
  LILAC_LUMIERE_TEMPLATE_ID,
  VELVET_SOLITAIRE_TEMPLATE_ID,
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
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(
    AQUA_BLOOM_TEMPLATE_ID,
  );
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

  const isAquaTheme = activeTemplate.id === AQUA_BLOOM_TEMPLATE_ID;
  const isVelvetTheme = activeTemplate.id === VELVET_SOLITAIRE_TEMPLATE_ID;
  const isDoveTheme = activeTemplate.id === DOVE_DISPATCH_TEMPLATE_ID;
  const isLilacTheme = activeTemplate.id === LILAC_LUMIERE_TEMPLATE_ID;
  const isEmeraldTheme = activeTemplate.id === EMERALD_IRIS_TEMPLATE_ID;
  const isGildedTheme = activeTemplate.id === GILDED_KEEPSAKE_TEMPLATE_ID;

  const editorTrigger =
    phase !== 'opening' || editorOpen ? (
      <button
        type="button"
        onClick={() => setEditorOpen((prev) => !prev)}
        aria-label={editorOpen ? 'Close invitation editor' : 'Customize invitation and templates'}
        aria-expanded={editorOpen}
        title="Customize Invitation & Templates"
        className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 ${
          isAquaTheme
            ? 'border-[#A8D1D0] bg-[#F8FCFB]/88 text-[#163C40] shadow-[0_6px_18px_rgba(22,60,64,0.16)] hover:bg-[#FFFFFF] focus-visible:outline-[#4F9697]'
            : isVelvetTheme
              ? 'border-[#C7D2E3] bg-[#FAFBFD]/88 text-[#5C3847] shadow-[0_6px_18px_rgba(36,43,58,0.18)] hover:bg-[#FFFFFF] focus-visible:outline-[#9E6B7B]'
              : isDoveTheme
                ? 'border-[#C9A865] bg-[#FFFDF8]/88 text-[#355138] shadow-[0_6px_18px_rgba(68,54,30,0.2)] hover:bg-[#FFFDF8] focus-visible:outline-[#C4963F]'
                : isLilacTheme
                  ? 'border-[#C6B7E0] bg-[#FDFBFE]/88 text-[#4B3A63] shadow-[0_6px_18px_rgba(59,46,77,0.18)] hover:bg-[#FDFBFE] focus-visible:outline-[#8B7BB8]'
                  : isEmeraldTheme
                    ? 'border-[#D6B05B]/90 bg-[#0F3526]/88 text-[#F5DFA0] shadow-[0_6px_18px_rgba(6,22,15,0.34)] hover:bg-[#164632] focus-visible:outline-[#E4C476]'
                    : isGildedTheme
                      ? 'border-[#C9A660]/90 bg-[#FBF7EF]/88 text-[#4A392B] shadow-[0_6px_18px_rgba(62,50,40,0.22)] hover:bg-[#FBF7EF] focus-visible:outline-[#B8934A]'
                      : 'border-[#C7A56B]/85 bg-[#F6EEE5]/88 text-[#6B5147] shadow-[0_6px_18px_rgba(60,41,37,0.22)] hover:bg-[#F6EEE5] focus-visible:outline-[#C7A56B]'
        }`}
      >
        <SlidersHorizontal
          className={`h-4 w-4 ${
            isAquaTheme
              ? 'text-[#2C7274]'
              : isVelvetTheme
                ? 'text-[#7F4F60]'
                : isDoveTheme
                  ? 'text-[#4A6648]'
                  : isLilacTheme
                    ? 'text-[#7D6BA8]'
                    : isEmeraldTheme
                      ? 'text-[#F5DFA0]'
                      : isGildedTheme
                        ? 'text-[#9E7834]'
                        : 'text-[#8C4F50]'
          }`}
        />
      </button>
    ) : null;

  return (
    <main
      className={`relative flex h-[100dvh] w-full max-w-full overflow-hidden ${
        isAquaTheme
          ? 'bg-[#DFEEED]'
          : isVelvetTheme
            ? 'bg-[#E9EEF5]'
            : isDoveTheme
              ? 'bg-[#EFE8DA]'
              : isLilacTheme
                ? 'bg-[#EFEAF5]'
                : isEmeraldTheme
                  ? 'bg-[#0E2E21]'
                  : isGildedTheme
                    ? 'bg-[#EAE0D2]'
                    : 'bg-[#E6D3C9]'
      }`}
    >
      {/* Primary Full-Screen Invitation Experience */}
      <div className="relative min-w-0 flex-1">
        <TemplateRenderer
          template={activeTemplate}
          content={content}
          replayKey={replayKey}
          onOpenRsvp={() => setRsvpOpen(true)}
          onSubmitRsvp={handleSubmitRsvp}
          onChangeLanguage={handleChangeLanguage}
          onReplayOpening={handleReplayOpening}
          onPhaseChange={setPhase}
          topLeftSlot={isDoveTheme || isLilacTheme ? null : editorTrigger}
        />
      </div>

      {/* Responsive Live Editor & Template Collection Panel */}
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
