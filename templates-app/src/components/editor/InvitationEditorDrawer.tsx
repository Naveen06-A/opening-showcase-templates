import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  BookOpen,
  Cake,
  Calendar,
  Check,
  Columns2,
  Download,
  ExternalLink,
  Eye,
  Gem,
  Gift,
  Globe,
  GraduationCap,
  Heart,
  Image as ImageIcon,
  LayoutGrid,
  Loader2,
  Maximize2,
  Minus,
  Music,
  Palette,
  Play,
  Plus,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  Undo2,
  Users,
  X,
} from 'lucide-react';
import type {
  EditSectionId,
  InvitationCategory,
  InvitationContent,
  InvitationTemplateDefinition,
  RsvpCustomField,
  RsvpFormConfig,
  RsvpSubmission,
} from '../../types/invitation';
import {
  ANNIVERSARY_TEMPLATES,
  BIRTHDAY_TEMPLATES,
  GRADUATION_TEMPLATES,
  TEMPLATE_REGISTRY,
  WEDDING_TEMPLATES,
  buildMapsUrl,
} from '../../templates/registry';
import { TemplatePreviewCard } from '../../templates/TemplateRenderer';
import {
  getTemplatePaletteSwatches,
  getTemplateUiTheme,
  normalizeRsvpConfig,
} from '../../templates/templateTheme';
import { MediaEditorTab } from './MediaEditorTab';

export type MobileSheetSize = 'compact' | 'split' | 'tall';

export interface EditChangeMeta {
  section: EditSectionId;
  fieldLabel: string;
  matchText?: string;
}

type EditorTab =
  | 'cover'
  | 'media'
  | 'story'
  | 'events'
  | 'style'
  | 'gift'
  | 'rsvp'
  | 'templates';

interface InvitationEditorDrawerProps {
  open: boolean;
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  resolvedMediaMap?: Record<string, string>;
  rsvps: RsvpSubmission[];
  activeSection: EditSectionId;
  mobileSheetSize: MobileSheetSize;
  lastEditedLabel?: string | null;
  canUndo?: boolean;
  isExportingPng?: boolean;
  exportError?: string | null;
  draftJustSaved?: boolean;
  isPublished?: boolean;
  onUndo?: () => void;
  onSaveDraft?: () => void;
  onPublish?: () => void;
  onDownloadPng?: (mode?: 'full' | 'cover') => void;
  onFocusSection: (
    section: EditSectionId,
    fieldLabel?: string,
    matchText?: string,
  ) => void;
  onChangeMobileSheetSize: (size: MobileSheetSize) => void;
  onChangeContent: (next: InvitationContent, meta?: EditChangeMeta) => void;
  onSelectTemplate: (templateId: string) => void;
  onReplayOpening: () => void;
  onResetDefaults: () => void;
  onDeleteRsvp: (id: string) => void;
  onClose: () => void;
}

function isoToLocalDateTimeInput(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

const FIELD_EDIT_META: Partial<
  Record<
    keyof InvitationContent,
    {
      section: EditSectionId;
      label: string;
      birthdayLabel?: string;
      anniversaryLabel?: string;
      graduationLabel?: string;
    }
  >
> = {
  monogram: {
    section: 'cover',
    label: 'Monogram',
    anniversaryLabel: 'Milestone Years',
    graduationLabel: 'Class / Degree',
  },
  partnerOne: {
    section: 'cover',
    label: 'Partner 1',
    birthdayLabel: 'Honoree Name',
    graduationLabel: 'Graduate Name',
  },
  partnerTwo: {
    section: 'cover',
    label: 'Partner 2',
    birthdayLabel: 'Age / Line',
    graduationLabel: 'Degree & Honors',
  },
  weddingDate: {
    section: 'cover',
    label: 'Wedding Date',
    birthdayLabel: 'Party Date',
    anniversaryLabel: 'Anniversary Date',
    graduationLabel: 'Commencement Date',
  },
  weddingTime: {
    section: 'cover',
    label: 'Ceremony Time',
    birthdayLabel: 'Party Time',
    anniversaryLabel: 'Celebration Time',
    graduationLabel: 'Ceremony Time',
  },
  venueName: { section: 'cover', label: 'Venue Name' },
  venueLocation: { section: 'cover', label: 'Venue Location' },
  introStanzaOne: { section: 'cover', label: 'Opening Verse 1' },
  introStanzaTwo: { section: 'cover', label: 'Opening Verse 2' },
  mapsUrl: { section: 'cover', label: 'Venue Maps Link' },
  additionalMessage: { section: 'cover', label: 'Closing Note' },
  celebrationDetails: { section: 'cover', label: 'Celebration Line' },
  familiesLineOne: {
    section: 'countdown',
    label: 'Family Line 1',
    birthdayLabel: 'Host Line 1',
    anniversaryLabel: 'Anniversary Headline',
    graduationLabel: 'Host / Family Line',
  },
  familiesLineTwo: {
    section: 'countdown',
    label: 'Family Line 2',
    birthdayLabel: 'Host Line 2',
    anniversaryLabel: 'Anniversary Subline',
    graduationLabel: 'Graduation Subline',
  },
  weddingIsoDate: { section: 'countdown', label: 'Countdown Timer' },
  loveStory: {
    section: 'story',
    label: 'Story Chapter',
    birthdayLabel: 'Birthday Highlight',
    anniversaryLabel: 'Anniversary Milestone',
    graduationLabel: 'Academic Milestone',
  },
  welcomeEventTitle: { section: 'welcome', label: 'Welcome Event' },
  welcomeEventVenue: { section: 'welcome', label: 'Welcome Venue' },
  welcomeEventDate: { section: 'welcome', label: 'Welcome Date' },
  welcomeEventNote: { section: 'welcome', label: 'Welcome Note' },
  timeline: { section: 'timeline', label: 'Schedule Moment' },
  dressCodeTitle: { section: 'attire', label: 'Dress Code' },
  dressCodeSubtitle: { section: 'attire', label: 'Style Guidance' },
  stayIntro: {
    section: 'stay',
    label: 'Travel Note',
    birthdayLabel: 'Directions Note',
    graduationLabel: 'Campus Arrival Note',
  },
  stayConciergeEmail: {
    section: 'stay',
    label: 'Concierge Email',
    birthdayLabel: 'Host Contact Email',
    graduationLabel: 'Family Contact Email',
  },
  stayBookingCode: {
    section: 'stay',
    label: 'Booking Code',
    birthdayLabel: 'Parking / Access Code',
    graduationLabel: 'Parking / Hotel Code',
  },
  hotels: {
    section: 'stay',
    label: 'Stay & Hotel',
    birthdayLabel: 'Nearby Spot',
    graduationLabel: 'Campus / Hotel Spot',
  },
  giftHeadline: { section: 'gift', label: 'Gift Headline' },
  giftNote: { section: 'gift', label: 'Gift Message' },
  giftRegistryLabel: { section: 'gift', label: 'Registry Title' },
  giftRegistryDetails: { section: 'gift', label: 'Registry Details' },
  rsvpEnabled: { section: 'rsvp', label: 'RSVP Form' },
  rsvpDeadline: { section: 'rsvp', label: 'RSVP Deadline' },
  maxGuestsPerRsvp: { section: 'rsvp', label: 'Max Guests' },
  musicEnabled: { section: 'rsvp', label: 'Music Control' },
  musicTitle: { section: 'rsvp', label: 'Music Title' },
  customCoverImage: { section: 'cover', label: 'Cover Image' },
  customImages: { section: 'story', label: 'Template Photo' },
  customAudioMeta: { section: 'cover', label: 'Custom Audio' },
};

const TAB_DEFAULT_SECTION: Record<EditorTab, EditSectionId> = {
  cover: 'cover',
  media: 'cover',
  story: 'story',
  events: 'timeline',
  style: 'attire',
  gift: 'gift',
  rsvp: 'rsvp',
  templates: 'cover',
};

const SECTION_TO_TAB: Record<EditSectionId, EditorTab> = {
  cover: 'cover',
  countdown: 'story',
  story: 'story',
  welcome: 'events',
  timeline: 'events',
  attire: 'style',
  stay: 'style',
  gift: 'gift',
  rsvp: 'rsvp',
};

export const InvitationEditorDrawer: React.FC<InvitationEditorDrawerProps> = React.memo(({
  open,
  template,
  content,
  resolvedMediaMap = {},
  rsvps,
  activeSection,
  mobileSheetSize,
  lastEditedLabel = null,
  canUndo = false,
  isExportingPng = false,
  exportError = null,
  draftJustSaved = false,
  isPublished = false,
  onUndo,
  onSaveDraft,
  onPublish,
  onDownloadPng,
  onFocusSection,
  onChangeMobileSheetSize,
  onChangeContent,
  onSelectTemplate,
  onReplayOpening,
  onResetDefaults,
  onDeleteRsvp,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<EditorTab>('cover');
  const [galleryCategory, setGalleryCategory] = useState<InvitationCategory>(
    template.category ?? 'wedding',
  );
  const [newFoodOption, setNewFoodOption] = useState('');
  const [newDrinkOption, setNewDrinkOption] = useState('');
  const [newDietaryOption, setNewDietaryOption] = useState('');

  const isBirthday = template.category === 'birthday';
  const isAnniversary = template.category === 'anniversary';
  const isGraduation = template.category === 'graduation';

  useEffect(() => {
    setGalleryCategory(template.category ?? 'wedding');
  }, [template.category]);

  const prevSectionRef = useRef<EditSectionId>(activeSection);
  const bodyScrollRef = useRef<HTMLDivElement | null>(null);
  const tabButtonRefs = useRef<Partial<Record<EditorTab, HTMLButtonElement | null>>>({});

  // Sync editor tab automatically whenever user taps a section in the live preview above
  useEffect(() => {
    if (prevSectionRef.current !== activeSection) {
      prevSectionRef.current = activeSection;
      const targetTab = SECTION_TO_TAB[activeSection];
      if (targetTab) {
        setActiveTab(targetTab);
      }
    }
  }, [activeSection]);

  // Smoothly scroll the active mobile tab into view & reset editor scroll to top
  useEffect(() => {
    if (!open) return;
    tabButtonRefs.current[activeTab]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
    if (bodyScrollRef.current) {
      bodyScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeTab, open]);

  const theme = useMemo(() => getTemplateUiTheme(template), [template]);
  const paletteEntries = useMemo(
    () => getTemplatePaletteSwatches(template),
    [template],
  );
  const rsvpConfig = useMemo(
    () => normalizeRsvpConfig(content.rsvpConfig),
    [content.rsvpConfig],
  );

  const attendingGuestsCount = useMemo(
    () =>
      rsvps.reduce(
        (sum, item) => sum + (item.attending === 'yes' ? item.guestCount : 0),
        0,
      ),
    [rsvps],
  );

  // Live catering tallies across all submitted individual guests
  const cateringSummary = useMemo(() => {
    const foodCounts = new Map<string, number>();
    const drinkCounts = new Map<string, number>();
    for (const entry of rsvps) {
      if (entry.attending !== 'yes' || !entry.guests) continue;
      for (const guest of entry.guests) {
        if (guest.food) {
          foodCounts.set(guest.food, (foodCounts.get(guest.food) ?? 0) + 1);
        }
        if (guest.drink) {
          drinkCounts.set(guest.drink, (drinkCounts.get(guest.drink) ?? 0) + 1);
        }
      }
    }
    return {
      foods: Array.from(foodCounts.entries()),
      drinks: Array.from(drinkCounts.entries()),
    };
  }, [rsvps]);

  if (!open) return null;

  const updateField = <K extends keyof InvitationContent>(
    key: K,
    value: InvitationContent[K],
    matchTextOverride?: string,
    labelOverride?: string,
  ) => {
    const def = FIELD_EDIT_META[key];
    const section = def?.section ?? activeSection;
    const fieldLabel =
      labelOverride ??
      (isGraduation && def?.graduationLabel
        ? def.graduationLabel
        : isBirthday && def?.birthdayLabel
          ? def.birthdayLabel
          : isAnniversary && def?.anniversaryLabel
            ? def.anniversaryLabel
            : def?.label) ??
      'Invitation';
    const matchText =
      matchTextOverride ?? (typeof value === 'string' ? value : undefined);

    onChangeContent(
      {
        ...content,
        [key]: value,
      },
      { section, fieldLabel, matchText },
    );
  };

  const updateRsvpConfig = (
    patch: Partial<RsvpFormConfig>,
    fieldLabel = 'RSVP Form',
    matchText?: string,
  ) => {
    onChangeContent(
      {
        ...content,
        rsvpConfig: {
          ...rsvpConfig,
          ...patch,
        },
      },
      { section: 'rsvp', fieldLabel, matchText },
    );
  };

  const handleSelectTab = (tab: EditorTab) => {
    setActiveTab(tab);
    if (tab !== 'templates') {
      onFocusSection(TAB_DEFAULT_SECTION[tab]);
    }
  };

  const cycleMobileHeight = () => {
    if (mobileSheetSize === 'split') onChangeMobileSheetSize('tall');
    else if (mobileSheetSize === 'tall') onChangeMobileSheetSize('compact');
    else onChangeMobileSheetSize('split');
  };

  const addOptionItem = (
    key: 'foodOptions' | 'drinkOptions' | 'dietaryOptions',
    raw: string,
    clear: () => void,
  ) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const current = rsvpConfig[key];
    const labelMap = {
      foodOptions: 'Food Choices',
      drinkOptions: 'Drink Choices',
      dietaryOptions: 'Dietary Tags',
    };
    if (!current.includes(trimmed)) {
      updateRsvpConfig(
        { [key]: [...current, trimmed] } as Partial<RsvpFormConfig>,
        labelMap[key],
        trimmed,
      );
    }
    clear();
  };

  const removeOptionItem = (
    key: 'foodOptions' | 'drinkOptions' | 'dietaryOptions',
    item: string,
  ) => {
    const labelMap = {
      foodOptions: 'Food Choices',
      drinkOptions: 'Drink Choices',
      dietaryOptions: 'Dietary Tags',
    };
    updateRsvpConfig(
      {
        [key]: rsvpConfig[key].filter((opt) => opt !== item),
      } as Partial<RsvpFormConfig>,
      labelMap[key],
    );
  };

  const addCustomQuestion = () => {
    const nextField: RsvpCustomField = {
      id: `custom-${Date.now().toString(36)}`,
      label: 'Shuttle / Transport Needed?',
      type: 'choice',
      scope: 'guest',
      options: ['Yes, please', 'Arriving independently'],
    };
    updateRsvpConfig(
      {
        customFields: [...rsvpConfig.customFields, nextField],
      },
      'Custom RSVP Question',
      nextField.label,
    );
  };

  const updateCustomQuestion = (
    id: string,
    patch: Partial<RsvpCustomField>,
  ) => {
    updateRsvpConfig(
      {
        customFields: rsvpConfig.customFields.map((f) =>
          f.id === id ? { ...f, ...patch } : f,
        ),
      },
      'Custom RSVP Question',
      patch.label,
    );
  };

  const removeCustomQuestion = (id: string) => {
    updateRsvpConfig(
      {
        customFields: rsvpConfig.customFields.filter((f) => f.id !== id),
      },
      'Custom RSVP Question',
    );
  };

  const inputStyle: React.CSSProperties = {
    backgroundColor: theme.inputBg,
    borderColor: theme.borderColor,
    color: theme.inkPrimary,
  };

  const cardStyle: React.CSSProperties = {
    backgroundColor: theme.cardBg,
    borderColor: theme.borderColor,
  };

  const tabs: Array<{
    id: EditorTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'cover', label: 'Cover', icon: Sparkles },
    { id: 'media', label: 'Photos & Audio', icon: ImageIcon },
    { id: 'story', label: 'Story', icon: BookOpen },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'style', label: 'Style', icon: Palette },
    { id: 'gift', label: 'Gift', icon: Gift },
    { id: 'rsvp', label: `RSVP (${rsvps.length})`, icon: Users },
    {
      id: 'templates',
      label: `Designs (${TEMPLATE_REGISTRY.length})`,
      icon: LayoutGrid,
    },
  ];

  const renderToggle = (
    checked: boolean,
    onToggle: () => void,
    ariaLabel: string,
  ) => (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={onToggle}
      style={{
        backgroundColor: checked ? theme.accent : theme.borderColor,
      }}
      className="relative h-7 w-12 shrink-0 cursor-pointer rounded-full transition-colors"
    >
      <span
        style={{
          backgroundColor: checked ? theme.accentContrastText : theme.cardBg,
        }}
        className={`block h-5 w-5 rounded-full shadow transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );

  return (
    <aside
      aria-label="Live Invitation Editor"
      style={{
        backgroundColor: theme.sheetBg,
        borderColor: theme.borderColor,
        color: theme.inkPrimary,
      }}
      className="font-ui relative z-40 flex min-h-0 flex-1 flex-col rounded-t-2xl border-t shadow-[0_-12px_36px_rgba(0,0,0,0.18)] lg:static lg:h-[100dvh] lg:w-[440px] lg:flex-none lg:shrink-0 lg:rounded-none lg:border-t-0 lg:border-l lg:shadow-none"
    >
      {/* Tactile Mobile Sheet Handle + Header + View-Mode Presets */}
      <div
        style={{
          backgroundColor: theme.sheetHeaderBg,
          borderColor: theme.borderColor,
        }}
        className="rounded-t-2xl border-b px-3.5 pt-2 pb-2.5 lg:rounded-none lg:px-5 lg:py-3.5"
      >
        {/* Mobile Tap-to-Cycle Grab Handle */}
        <button
          type="button"
          onClick={cycleMobileHeight}
          aria-label="Cycle mobile editor sheet height"
          className="mx-auto mb-2 flex w-full cursor-pointer items-center justify-center py-0.5 lg:hidden"
        >
          <span
            style={{ backgroundColor: theme.strongBorderColor }}
            className="h-1 w-11 rounded-full opacity-75 transition-opacity active:opacity-100"
          />
        </button>

        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h2
              className="font-editorial truncate text-lg leading-tight font-semibold lg:text-xl"
              style={{ color: theme.inkPrimary }}
            >
              {template.name}
            </h2>
            <p
              className="truncate text-[11px]"
              style={{
                color: lastEditedLabel ? theme.accent : theme.inkMuted,
              }}
            >
              {lastEditedLabel
                ? `Updated live · ${lastEditedLabel}`
                : `${template.subtitle} · Live Editor`}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {/* Mobile One-Tap Split View Mode Selector (Preview / Split / Full) */}
            <div
              role="group"
              aria-label="Mobile live preview size"
              style={{
                backgroundColor: theme.cardBg,
                borderColor: theme.borderColor,
              }}
              className="flex items-center rounded-lg border p-0.5 lg:hidden"
            >
              {(
                [
                  { id: 'compact', label: 'Large preview', icon: Eye },
                  { id: 'split', label: 'Split live view', icon: Columns2 },
                  { id: 'tall', label: 'Full editor', icon: Maximize2 },
                ] as const
              ).map((preset) => {
                const Icon = preset.icon;
                const active = mobileSheetSize === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onChangeMobileSheetSize(preset.id)}
                    aria-label={preset.label}
                    aria-pressed={active}
                    title={preset.label}
                    style={
                      active
                        ? {
                            backgroundColor: theme.accent,
                            color: theme.accentContrastText,
                          }
                        : { color: theme.inkMuted }
                    }
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md transition-colors"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </button>
                );
              })}
            </div>

            {onDownloadPng && (
              <button
                type="button"
                onClick={() => onDownloadPng('full')}
                disabled={isExportingPng}
                aria-label="Download whole template as PNG"
                title="Download full template PNG"
                style={{
                  backgroundColor: theme.accent,
                  borderColor: theme.strongBorderColor,
                  color: theme.accentContrastText,
                }}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-90 disabled:opacity-55"
              >
                {isExportingPng ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Download className="h-3.5 w-3.5" />
                )}
                <span>{isExportingPng ? 'Exporting' : 'PNG'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                onClose();
                onReplayOpening();
              }}
              aria-label="Replay opening video"
              style={{
                backgroundColor: theme.cardBg,
                borderColor: theme.strongBorderColor,
                color: theme.inkPrimary,
              }}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium whitespace-nowrap transition-opacity hover:opacity-85"
            >
              <Play className="h-3.5 w-3.5" style={{ color: theme.accent }} />
              <span className="hidden sm:inline">Replay</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close live editor"
              style={{
                backgroundColor: theme.cardBg,
                borderColor: theme.borderColor,
                color: theme.inkPrimary,
              }}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border transition-opacity hover:opacity-85"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Thumb-Friendly Icon + Label Section Tabs with Sliding Accent Indicator */}
      <div
        style={{
          backgroundColor: theme.sheetHeaderBg,
          borderColor: theme.borderColor,
        }}
        className="border-b px-3 py-2 lg:px-4"
      >
        <div
          role="tablist"
          aria-label="Invitation editor sections"
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5"
        >
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                ref={(node) => {
                  tabButtonRefs.current[tab.id] = node;
                }}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectTab(tab.id)}
                style={{
                  borderColor: isSelected
                    ? theme.strongBorderColor
                    : theme.borderColor,
                  color: isSelected
                    ? theme.accentContrastText
                    : theme.inkSecondary,
                  backgroundColor: isSelected ? 'transparent' : theme.cardBg,
                }}
                className="relative inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 overflow-hidden rounded-xl border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors active:scale-[0.97]"
              >
                {isSelected && (
                  <motion.span
                    layoutId="mobile-live-editor-tab-bg"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    style={{ backgroundColor: theme.accent }}
                    className="absolute inset-0 -z-0 rounded-[11px]"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {exportError && (
        <div
          role="alert"
          className="flex items-center gap-2 border-b border-red-400/40 bg-red-500/10 px-4 py-2 text-xs text-red-600 dark:text-red-300"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span className="min-w-0 flex-1">{exportError}</span>
        </div>
      )}

      {/* Scrollable Editor Body (vertical scroll only, lively tab transition) */}
      <div
        ref={bodyScrollRef}
        className="flex-1 overflow-x-hidden overflow-y-auto overscroll-x-none touch-pan-y px-4 py-4 lg:px-5 lg:py-5"
      >
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
        >
        {/* ======================== COVER ======================== */}
        {activeTab === 'cover' && (
          <div className="space-y-4" onFocusCapture={() => onFocusSection('cover')}>
            {/* Quick Mobile Shortcuts for Photos (50 MB) & Audio (20 MB) */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleSelectTab('media')}
                style={cardStyle}
                className="flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-opacity active:opacity-75"
              >
                <ImageIcon className="h-4 w-4 shrink-0" style={{ color: theme.accent }} />
                <span className="truncate">Edit Photos (50 MB)</span>
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab('media')}
                style={cardStyle}
                className="flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-opacity active:opacity-75"
              >
                <Music className="h-4 w-4 shrink-0" style={{ color: theme.accent }} />
                <span className="truncate">Custom Audio (20 MB)</span>
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label
                  htmlFor="edit-monogram"
                  className="block text-xs font-medium"
                  style={{ color: theme.inkSecondary }}
                >
                  {isGraduation
                    ? 'Class / Tag'
                    : isAnniversary
                      ? 'Years'
                      : 'Monogram'}
                </label>
                <input
                  id="edit-monogram"
                  type="text"
                  maxLength={16}
                  value={content.monogram}
                  onChange={(e) => updateField('monogram', e.target.value)}
                  style={inputStyle}
                  className="mt-1 min-h-[42px] w-full rounded-xl border px-3 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-partner-one"
                  className="block text-xs font-medium"
                  style={{ color: theme.inkSecondary }}
                >
                  {isGraduation
                    ? 'Graduate'
                    : isBirthday
                      ? 'Honoree'
                      : 'Partner 1'}
                </label>
                <input
                  id="edit-partner-one"
                  type="text"
                  maxLength={32}
                  value={content.partnerOne}
                  onChange={(e) => updateField('partnerOne', e.target.value)}
                  style={inputStyle}
                  className="mt-1 min-h-[42px] w-full rounded-xl border px-3 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-partner-two"
                  className="block text-xs font-medium"
                  style={{ color: theme.inkSecondary }}
                >
                  {isGraduation
                    ? 'Degree / Honors'
                    : isBirthday
                      ? 'Age / Line'
                      : 'Partner 2'}
                </label>
                <input
                  id="edit-partner-two"
                  type="text"
                  maxLength={40}
                  value={content.partnerTwo}
                  onChange={(e) => updateField('partnerTwo', e.target.value)}
                  style={inputStyle}
                  className="mt-1 min-h-[42px] w-full rounded-xl border px-3 text-sm focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="edit-date"
                  className="block text-xs font-medium"
                  style={{ color: theme.inkSecondary }}
                >
                  {isGraduation
                    ? 'Commencement Date'
                    : isBirthday
                      ? 'Party Date'
                      : isAnniversary
                        ? 'Anniversary Date'
                        : 'Wedding Date'}
                </label>
                <input
                  id="edit-date"
                  type="text"
                  value={content.weddingDate}
                  onChange={(e) => updateField('weddingDate', e.target.value)}
                  style={inputStyle}
                  className="mt-1 min-h-[42px] w-full rounded-xl border px-3 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-time"
                  className="block text-xs font-medium"
                  style={{ color: theme.inkSecondary }}
                >
                  {isGraduation
                    ? 'Ceremony Time'
                    : isBirthday
                      ? 'Party Time'
                      : isAnniversary
                        ? 'Celebration Time'
                        : 'Ceremony Time'}
                </label>
                <input
                  id="edit-time"
                  type="text"
                  value={content.weddingTime}
                  onChange={(e) => updateField('weddingTime', e.target.value)}
                  style={inputStyle}
                  className="mt-1 min-h-[42px] w-full rounded-xl border px-3 text-sm focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="edit-venue"
                  className="block text-xs font-medium"
                  style={{ color: theme.inkSecondary }}
                >
                  Venue Name
                </label>
                <input
                  id="edit-venue"
                  type="text"
                  value={content.venueName}
                  onChange={(e) => updateField('venueName', e.target.value)}
                  style={inputStyle}
                  className="mt-1 min-h-[42px] w-full rounded-xl border px-3 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-location"
                  className="block text-xs font-medium"
                  style={{ color: theme.inkSecondary }}
                >
                  Location
                </label>
                <input
                  id="edit-location"
                  type="text"
                  value={content.venueLocation}
                  onChange={(e) => updateField('venueLocation', e.target.value)}
                  style={inputStyle}
                  className="mt-1 min-h-[42px] w-full rounded-xl border px-3 text-sm focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="edit-intro-1"
                className="block text-xs font-medium"
                style={{ color: theme.inkSecondary }}
              >
                Opening Verse (Part 1)
              </label>
              <textarea
                id="edit-intro-1"
                rows={2}
                value={content.introStanzaOne}
                onChange={(e) => updateField('introStanzaOne', e.target.value)}
                style={inputStyle}
                className="mt-1 w-full resize-none rounded-xl border px-3 py-2 text-sm focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="edit-intro-2"
                className="block text-xs font-medium"
                style={{ color: theme.inkSecondary }}
              >
                Opening Verse (Part 2)
              </label>
              <textarea
                id="edit-intro-2"
                rows={2}
                value={content.introStanzaTwo}
                onChange={(e) => updateField('introStanzaTwo', e.target.value)}
                style={inputStyle}
                className="mt-1 w-full resize-none rounded-xl border px-3 py-2 text-sm focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="edit-maps-url"
                  className="block text-xs font-medium"
                  style={{ color: theme.inkSecondary }}
                >
                  Venue Maps Link
                </label>
                <a
                  href={buildMapsUrl(
                    content.venueName,
                    content.venueLocation,
                    content.mapsUrl,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: theme.accent }}
                  className="inline-flex items-center gap-1 text-[11px] font-medium hover:underline"
                >
                  <span>Test link</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <input
                id="edit-maps-url"
                type="url"
                value={content.mapsUrl}
                onChange={(e) => updateField('mapsUrl', e.target.value)}
                placeholder="Auto-generated from venue if left empty"
                style={inputStyle}
                className="mt-1 min-h-[42px] w-full rounded-xl border px-3 text-xs focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="edit-additional-message"
                className="block text-xs font-medium"
                style={{ color: theme.inkSecondary }}
              >
                Additional Message
              </label>
              <textarea
                id="edit-additional-message"
                rows={2}
                value={content.additionalMessage}
                onChange={(e) => updateField('additionalMessage', e.target.value)}
                style={inputStyle}
                className="mt-1 w-full resize-none rounded-xl border px-3 py-2 text-sm focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="edit-celebration"
                className="block text-xs font-medium"
                style={{ color: theme.inkSecondary }}
              >
                Celebration Details Line
              </label>
              <input
                id="edit-celebration"
                type="text"
                value={content.celebrationDetails}
                onChange={(e) => updateField('celebrationDetails', e.target.value)}
                style={inputStyle}
                className="mt-1 min-h-[44px] w-full rounded-xl border px-3 text-base focus:outline-none sm:text-sm"
              />
            </div>
          </div>
        )}

        {/* ======================== PHOTOS & AUDIO (50 MB / 20 MB) ======================== */}
        {activeTab === 'media' && (
          <div className="space-y-5">
            <MediaEditorTab
              template={template}
              content={content}
              theme={theme}
              resolvedMediaMap={resolvedMediaMap}
              onChangeContent={onChangeContent}
              onFocusSection={onFocusSection}
              renderToggle={renderToggle}
            />

            {onDownloadPng && (
              <section
                style={cardStyle}
                className="space-y-3 rounded-2xl border p-4"
              >
                <div>
                  <h3
                    className="text-xs font-semibold tracking-[0.08em] uppercase"
                    style={{ color: theme.accent }}
                  >
                    Export Template as PNG
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: theme.inkMuted }}>
                    Download your customized invitation—including uploaded photos and edits—as a crisp PNG image.
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => onDownloadPng('full')}
                    disabled={isExportingPng}
                    style={{
                      backgroundColor: theme.accent,
                      color: theme.accentContrastText,
                    }}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl px-3.5 text-xs font-semibold whitespace-nowrap transition-opacity active:opacity-85 disabled:opacity-55"
                  >
                    {isExportingPng ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Download className="h-4 w-4" />
                    )}
                    <span>{isExportingPng ? 'Rendering PNG...' : 'Full Template PNG'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDownloadPng('cover')}
                    disabled={isExportingPng}
                    style={{
                      backgroundColor: theme.inputBg,
                      borderColor: theme.borderColor,
                      color: theme.inkPrimary,
                    }}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-3.5 text-xs font-semibold whitespace-nowrap transition-opacity active:opacity-80 disabled:opacity-55"
                  >
                    <Download className="h-4 w-4" style={{ color: theme.accent }} />
                    <span>Cover Card PNG</span>
                  </button>
                </div>
              </section>
            )}
          </div>
        )}

        {/* ======================== STORY & COUNTDOWN ======================== */}
        {activeTab === 'story' && (
          <div className="space-y-5">
            <section
              onFocusCapture={() => onFocusSection('countdown')}
              style={{ borderColor: theme.borderColor }}
              className="space-y-3 border-b pb-4"
            >
              <div className="flex items-center justify-between">
                <h3
                  className="text-xs font-semibold tracking-[0.08em] uppercase"
                  style={{ color: theme.accent }}
                >
                  Families &amp; Countdown
                </h3>
                <button
                  type="button"
                  onClick={() => onFocusSection('countdown')}
                  style={{ color: theme.inkMuted }}
                  className="cursor-pointer text-[11px] underline underline-offset-2"
                >
                  Jump to section
                </button>
              </div>
              <div>
                <label
                  htmlFor="edit-family-1"
                  className="block text-xs font-medium"
                  style={{ color: theme.inkSecondary }}
                >
                  {isGraduation
                    ? 'Host / Family Line'
                    : isBirthday
                      ? 'Host Line 1'
                      : isAnniversary
                        ? 'Anniversary Headline'
                        : 'Family Line 1'}
                </label>
                <input
                  id="edit-family-1"
                  type="text"
                  value={content.familiesLineOne}
                  onChange={(e) => updateField('familiesLineOne', e.target.value)}
                  style={inputStyle}
                  className="mt-1 min-h-[40px] w-full rounded-xl border px-3 text-sm focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="edit-family-2"
                  className="block text-xs font-medium"
                  style={{ color: theme.inkSecondary }}
                >
                  {isGraduation
                    ? 'Graduation Subline'
                    : isBirthday
                      ? 'Host Line 2'
                      : isAnniversary
                        ? 'Anniversary Subline'
                        : 'Family Line 2'}
                </label>
                <input
                  id="edit-family-2"
                  type="text"
                  value={content.familiesLineTwo}
                  onChange={(e) => updateField('familiesLineTwo', e.target.value)}
                  style={inputStyle}
                  className="mt-1 min-h-[40px] w-full rounded-xl border px-3 text-sm focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="edit-countdown-picker"
                  className="block text-xs font-medium"
                  style={{ color: theme.inkSecondary }}
                >
                  Countdown Date &amp; Time Picker
                </label>
                <input
                  id="edit-countdown-picker"
                  type="datetime-local"
                  value={isoToLocalDateTimeInput(content.weddingIsoDate)}
                  onChange={(e) => {
                    if (!e.target.value) return;
                    const parsed = new Date(e.target.value);
                    if (!Number.isNaN(parsed.getTime())) {
                      updateField('weddingIsoDate', parsed.toISOString());
                    }
                  }}
                  style={inputStyle}
                  className="mt-1 min-h-[44px] w-full rounded-xl border px-3 text-base tabular-nums focus:outline-none sm:text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="edit-countdown-iso"
                  className="block text-xs font-medium"
                  style={{ color: theme.inkSecondary }}
                >
                  Exact ISO Timestamp
                </label>
                <input
                  id="edit-countdown-iso"
                  type="text"
                  value={content.weddingIsoDate}
                  onChange={(e) => updateField('weddingIsoDate', e.target.value)}
                  style={inputStyle}
                  className="mt-1 min-h-[40px] w-full rounded-xl border px-3 text-xs tabular-nums focus:outline-none"
                />
              </div>
            </section>

            <section
              onFocusCapture={() => onFocusSection('story')}
              className="space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h3
                  className="text-xs font-semibold tracking-[0.08em] uppercase"
                  style={{ color: theme.accent }}
                >
                  {isGraduation
                    ? 'Academic Milestones'
                    : isBirthday
                      ? 'Birthday Highlights'
                      : isAnniversary
                        ? 'Our Years Together'
                        : 'Our Love Story Chapters'}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    const nextNum = String(content.loveStory.length + 1).padStart(2, '0');
                    const next = [
                      ...content.loveStory,
                      {
                        id: `story-${Date.now().toString(36)}`,
                        chapter: nextNum,
                        year: String(new Date().getFullYear()),
                        title: isGraduation
                          ? 'New Academic Milestone'
                          : isBirthday
                            ? 'New Party Highlight'
                            : 'A New Chapter',
                        location: content.venueLocation || 'Together',
                        story: 'Add your favorite memory or special detail here.',
                      },
                    ];
                    updateField('loveStory', next, undefined, 'Story Chapter Added');
                    onFocusSection('story');
                  }}
                  style={{
                    backgroundColor: theme.accentSoftBg,
                    color: theme.accent,
                  }}
                  className="inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1 rounded-lg px-2.5 text-xs font-medium"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Chapter</span>
                </button>
              </div>

              {content.loveStory.map((milestone, idx) => (
                <div
                  key={milestone.id}
                  style={cardStyle}
                  className="space-y-2.5 rounded-xl border p-3"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={milestone.chapter}
                      onChange={(e) => {
                        const next = content.loveStory.map((m) =>
                          m.id === milestone.id
                            ? { ...m, chapter: e.target.value }
                            : m,
                        );
                        updateField(
                          'loveStory',
                          next,
                          e.target.value,
                          `Chapter ${idx + 1} Label`,
                        );
                      }}
                      aria-label={`Chapter ${idx + 1} label`}
                      placeholder={`0${idx + 1}`}
                      style={inputStyle}
                      className="h-9 w-20 rounded-lg border px-2 text-center text-xs font-semibold uppercase focus:outline-none"
                    />
                    <input
                      type="text"
                      value={milestone.year}
                      onChange={(e) => {
                        const next = content.loveStory.map((m) =>
                          m.id === milestone.id ? { ...m, year: e.target.value } : m,
                        );
                        updateField(
                          'loveStory',
                          next,
                          e.target.value,
                          `Chapter 0${idx + 1} Year`,
                        );
                      }}
                      aria-label={`Chapter ${idx + 1} year`}
                      placeholder="Year"
                      style={inputStyle}
                      className="h-9 min-w-0 flex-1 rounded-lg border px-2.5 text-xs tabular-nums focus:outline-none"
                    />
                    {content.loveStory.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          updateField(
                            'loveStory',
                            content.loveStory.filter((m) => m.id !== milestone.id),
                            undefined,
                            'Story Chapter Removed',
                          )
                        }
                        aria-label={`Remove ${milestone.title}`}
                        style={{ color: theme.inkMuted }}
                        className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg hover:opacity-75"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    value={milestone.title}
                    onChange={(e) => {
                      const next = content.loveStory.map((m) =>
                        m.id === milestone.id ? { ...m, title: e.target.value } : m,
                      );
                      updateField(
                        'loveStory',
                        next,
                        e.target.value,
                        `Chapter 0${idx + 1} Title`,
                      );
                    }}
                    placeholder="Chapter title"
                    style={inputStyle}
                    className="min-h-[38px] w-full rounded-lg border px-2.5 text-xs font-medium focus:outline-none"
                  />
                  <input
                    type="text"
                    value={milestone.location}
                    onChange={(e) => {
                      const next = content.loveStory.map((m) =>
                        m.id === milestone.id ? { ...m, location: e.target.value } : m,
                      );
                      updateField(
                        'loveStory',
                        next,
                        e.target.value,
                        `Chapter 0${idx + 1} Location`,
                      );
                    }}
                    placeholder="Location"
                    style={inputStyle}
                    className="min-h-[36px] w-full rounded-lg border px-2.5 text-xs focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    value={milestone.story}
                    onChange={(e) => {
                      const next = content.loveStory.map((m) =>
                        m.id === milestone.id ? { ...m, story: e.target.value } : m,
                      );
                      updateField(
                        'loveStory',
                        next,
                        e.target.value,
                        `Chapter 0${idx + 1} Note`,
                      );
                    }}
                    placeholder="Write the memory..."
                    style={inputStyle}
                    className="w-full resize-none rounded-lg border px-2.5 py-2 text-xs focus:outline-none"
                  />
                </div>
              ))}
            </section>
          </div>
        )}

        {/* ======================== EVENTS & SCHEDULE ======================== */}
        {activeTab === 'events' && (
          <div className="space-y-5">
            <section
              onFocusCapture={() => onFocusSection('welcome')}
              style={{ borderColor: theme.borderColor }}
              className="space-y-3 border-b pb-4"
            >
              <div className="flex items-center justify-between">
                <h3
                  className="text-xs font-semibold tracking-[0.08em] uppercase"
                  style={{ color: theme.accent }}
                >
                  Welcome Celebration
                </h3>
                <button
                  type="button"
                  onClick={() => onFocusSection('welcome')}
                  style={{ color: theme.inkMuted }}
                  className="cursor-pointer text-[11px] underline underline-offset-2"
                >
                  Jump to section
                </button>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="edit-welcome-title"
                    className="block text-xs font-medium"
                    style={{ color: theme.inkSecondary }}
                  >
                    Event Title
                  </label>
                  <input
                    id="edit-welcome-title"
                    type="text"
                    value={content.welcomeEventTitle}
                    onChange={(e) =>
                      updateField('welcomeEventTitle', e.target.value)
                    }
                    style={inputStyle}
                    className="mt-1 min-h-[40px] w-full rounded-xl border px-3 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="edit-welcome-venue"
                    className="block text-xs font-medium"
                    style={{ color: theme.inkSecondary }}
                  >
                    Venue
                  </label>
                  <input
                    id="edit-welcome-venue"
                    type="text"
                    value={content.welcomeEventVenue}
                    onChange={(e) =>
                      updateField('welcomeEventVenue', e.target.value)
                    }
                    style={inputStyle}
                    className="mt-1 min-h-[40px] w-full rounded-xl border px-3 text-sm focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="edit-welcome-date"
                  className="block text-xs font-medium"
                  style={{ color: theme.inkSecondary }}
                >
                  Date &amp; Time
                </label>
                <input
                  id="edit-welcome-date"
                  type="text"
                  value={content.welcomeEventDate}
                  onChange={(e) => updateField('welcomeEventDate', e.target.value)}
                  style={inputStyle}
                  className="mt-1 min-h-[40px] w-full rounded-xl border px-3 text-sm focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="edit-welcome-note"
                  className="block text-xs font-medium"
                  style={{ color: theme.inkSecondary }}
                >
                  Short Note
                </label>
                <input
                  id="edit-welcome-note"
                  type="text"
                  value={content.welcomeEventNote}
                  onChange={(e) => updateField('welcomeEventNote', e.target.value)}
                  style={inputStyle}
                  className="mt-1 min-h-[40px] w-full rounded-xl border px-3 text-sm focus:outline-none"
                />
              </div>
            </section>

            <section
              onFocusCapture={() => onFocusSection('timeline')}
              className="space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3
                  className="text-xs font-semibold tracking-[0.08em] uppercase"
                  style={{ color: theme.accent }}
                >
                  {isBirthday
                    ? 'Birthday Party Schedule'
                    : isAnniversary
                      ? 'Anniversary Evening Schedule'
                      : 'Wedding Day Schedule'}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    const next = [
                      ...content.timeline,
                      {
                        id: `evt-${Date.now().toString(36)}`,
                        time: '11:30 PM',
                        title: 'Late Night Toast',
                        subtitle: 'Sparkling cocktails & sweet bites',
                      },
                    ];
                    updateField('timeline', next);
                    onFocusSection('timeline');
                  }}
                  style={{
                    backgroundColor: theme.accentSoftBg,
                    color: theme.accent,
                  }}
                  className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-lg px-2.5 text-xs font-medium"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Moment</span>
                </button>
              </div>

              {content.timeline.map((item) => (
                <div
                  key={item.id}
                  style={cardStyle}
                  className="space-y-2 rounded-xl border p-3"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={item.time}
                      onChange={(e) => {
                        updateField(
                          'timeline',
                          content.timeline.map((t) =>
                            t.id === item.id ? { ...t, time: e.target.value } : t,
                          ),
                          e.target.value,
                          `${item.title || 'Schedule'} Time`,
                        );
                      }}
                      placeholder="5:00 PM"
                      style={inputStyle}
                      className="min-h-[36px] w-24 shrink-0 rounded-lg border px-2 text-xs font-medium tabular-nums focus:outline-none"
                    />
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        updateField(
                          'timeline',
                          content.timeline.map((t) =>
                            t.id === item.id ? { ...t, title: e.target.value } : t,
                          ),
                          e.target.value,
                          'Schedule Moment',
                        );
                      }}
                      placeholder="Moment title"
                      style={inputStyle}
                      className="min-h-[36px] min-w-0 flex-1 rounded-lg border px-2.5 text-xs font-medium focus:outline-none"
                    />
                    {content.timeline.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          updateField(
                            'timeline',
                            content.timeline.filter((t) => t.id !== item.id),
                            undefined,
                            'Schedule Updated',
                          )
                        }
                        aria-label={`Remove ${item.title}`}
                        style={{ color: theme.inkMuted }}
                        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg hover:opacity-75"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    value={item.subtitle}
                    onChange={(e) => {
                      updateField(
                        'timeline',
                        content.timeline.map((t) =>
                          t.id === item.id ? { ...t, subtitle: e.target.value } : t,
                        ),
                        e.target.value,
                        `${item.title || 'Schedule'} Note`,
                      );
                    }}
                    placeholder="Brief description"
                    style={inputStyle}
                    className="min-h-[34px] w-full rounded-lg border px-2.5 text-xs focus:outline-none"
                  />
                </div>
              ))}
            </section>
          </div>
        )}

        {/* ======================== STYLE & STAY ======================== */}
        {activeTab === 'style' && (
          <div className="space-y-5">
            <section
              onFocusCapture={() => onFocusSection('attire')}
              style={{ borderColor: theme.borderColor }}
              className="space-y-3 border-b pb-4"
            >
              <div className="flex items-center justify-between">
                <h3
                  className="text-xs font-semibold tracking-[0.08em] uppercase"
                  style={{ color: theme.accent }}
                >
                  Dress Code
                </h3>
                <button
                  type="button"
                  onClick={() => onFocusSection('attire')}
                  style={{ color: theme.inkMuted }}
                  className="cursor-pointer text-[11px] underline underline-offset-2"
                >
                  Jump to section
                </button>
              </div>
              <div>
                <label
                  htmlFor="edit-dress-title"
                  className="block text-xs font-medium"
                  style={{ color: theme.inkSecondary }}
                >
                  Attire Title
                </label>
                <input
                  id="edit-dress-title"
                  type="text"
                  value={content.dressCodeTitle}
                  onChange={(e) => updateField('dressCodeTitle', e.target.value)}
                  style={inputStyle}
                  className="mt-1 min-h-[40px] w-full rounded-xl border px-3 text-sm focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="edit-dress-note"
                  className="block text-xs font-medium"
                  style={{ color: theme.inkSecondary }}
                >
                  Style Guidance
                </label>
                <textarea
                  id="edit-dress-note"
                  rows={2}
                  value={content.dressCodeSubtitle}
                  onChange={(e) =>
                    updateField('dressCodeSubtitle', e.target.value)
                  }
                  style={inputStyle}
                  className="mt-1 w-full resize-none rounded-xl border px-3 py-2 text-sm focus:outline-none"
                />
              </div>
            </section>

            <section
              onFocusCapture={() => onFocusSection('stay')}
              className="space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3
                  className="text-xs font-semibold tracking-[0.08em] uppercase"
                  style={{ color: theme.accent }}
                >
                  Travel &amp; Stay
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    updateField('hotels', [
                      ...content.hotels,
                      {
                        id: `hotel-${Date.now().toString(36)}`,
                        name: 'Boutique Residence',
                        distance: '10 min by car',
                        note: 'Charming guest suites nearby',
                        mapsUrl: '',
                      },
                    ]);
                    onFocusSection('stay');
                  }}
                  style={{
                    backgroundColor: theme.accentSoftBg,
                    color: theme.accent,
                  }}
                  className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-lg px-2.5 text-xs font-medium"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Stay</span>
                </button>
              </div>
              <div>
                <label
                  htmlFor="edit-stay-intro"
                  className="block text-xs font-medium"
                  style={{ color: theme.inkSecondary }}
                >
                  Travel Note
                </label>
                <textarea
                  id="edit-stay-intro"
                  rows={2}
                  value={content.stayIntro}
                  onChange={(e) => updateField('stayIntro', e.target.value)}
                  style={inputStyle}
                  className="mt-1 w-full resize-none rounded-xl border px-3 py-2 text-base focus:outline-none sm:text-sm"
                />
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="edit-stay-email"
                    className="block text-xs font-medium"
                    style={{ color: theme.inkSecondary }}
                  >
                    {isBirthday ? 'Host Contact Email' : 'Concierge Email'}
                  </label>
                  <input
                    id="edit-stay-email"
                    type="email"
                    value={content.stayConciergeEmail}
                    onChange={(e) =>
                      updateField('stayConciergeEmail', e.target.value)
                    }
                    placeholder="concierge@example.com"
                    style={inputStyle}
                    className="mt-1 min-h-[42px] w-full rounded-xl border px-3 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="edit-stay-code"
                    className="block text-xs font-medium"
                    style={{ color: theme.inkSecondary }}
                  >
                    {isBirthday ? 'Parking / Access Code' : 'Hotel Booking Code'}
                  </label>
                  <input
                    id="edit-stay-code"
                    type="text"
                    value={content.stayBookingCode}
                    onChange={(e) =>
                      updateField('stayBookingCode', e.target.value)
                    }
                    placeholder="Optional group code"
                    style={inputStyle}
                    className="mt-1 min-h-[42px] w-full rounded-xl border px-3 text-sm focus:outline-none"
                  />
                </div>
              </div>

              {content.hotels.map((hotel) => (
                <div
                  key={hotel.id}
                  style={cardStyle}
                  className="space-y-2 rounded-xl border p-3"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={hotel.name}
                      onChange={(e) =>
                        updateField(
                          'hotels',
                          content.hotels.map((h) =>
                            h.id === hotel.id ? { ...h, name: e.target.value } : h,
                          ),
                          e.target.value,
                          isBirthday ? 'Nearby Spot' : 'Hotel Name',
                        )
                      }
                      placeholder="Hotel or spot name"
                      style={inputStyle}
                      className="min-h-[38px] min-w-0 flex-1 rounded-lg border px-2.5 text-xs font-medium focus:outline-none"
                    />
                    {content.hotels.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          updateField(
                            'hotels',
                            content.hotels.filter((h) => h.id !== hotel.id),
                            undefined,
                            'Stay List Updated',
                          )
                        }
                        aria-label={`Remove ${hotel.name}`}
                        style={{ color: theme.inkMuted }}
                        className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    value={hotel.distance}
                    onChange={(e) =>
                      updateField(
                        'hotels',
                        content.hotels.map((h) =>
                          h.id === hotel.id ? { ...h, distance: e.target.value } : h,
                        ),
                        e.target.value,
                        'Distance Note',
                      )
                    }
                    placeholder="Distance from venue"
                    style={inputStyle}
                    className="min-h-[36px] w-full rounded-lg border px-2.5 text-xs focus:outline-none"
                  />
                  <input
                    type="text"
                    value={hotel.note}
                    onChange={(e) =>
                      updateField(
                        'hotels',
                        content.hotels.map((h) =>
                          h.id === hotel.id ? { ...h, note: e.target.value } : h,
                        ),
                        e.target.value,
                        'Stay Details',
                      )
                    }
                    placeholder="Short stay note"
                    style={inputStyle}
                    className="min-h-[36px] w-full rounded-lg border px-2.5 text-xs focus:outline-none"
                  />
                  <input
                    type="url"
                    value={hotel.mapsUrl}
                    onChange={(e) =>
                      updateField(
                        'hotels',
                        content.hotels.map((h) =>
                          h.id === hotel.id ? { ...h, mapsUrl: e.target.value } : h,
                        ),
                        undefined,
                        'Stay Map Link',
                      )
                    }
                    placeholder="Google Maps link (optional)"
                    style={inputStyle}
                    className="min-h-[36px] w-full rounded-lg border px-2.5 text-xs focus:outline-none"
                  />
                </div>
              ))}
            </section>
          </div>
        )}

        {/* ======================== GIFT & REGISTRY ======================== */}
        {activeTab === 'gift' && (
          <div className="space-y-4" onFocusCapture={() => onFocusSection('gift')}>
            <div>
              <label
                htmlFor="edit-gift-headline"
                className="block text-xs font-medium"
                style={{ color: theme.inkSecondary }}
              >
                Gift Headline
              </label>
              <input
                id="edit-gift-headline"
                type="text"
                value={content.giftHeadline}
                onChange={(e) => updateField('giftHeadline', e.target.value)}
                style={inputStyle}
                className="mt-1 min-h-[42px] w-full rounded-xl border px-3 text-sm focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="edit-gift-note"
                className="block text-xs font-medium"
                style={{ color: theme.inkSecondary }}
              >
                Gift Message
              </label>
              <textarea
                id="edit-gift-note"
                rows={2}
                value={content.giftNote}
                onChange={(e) => updateField('giftNote', e.target.value)}
                style={inputStyle}
                className="mt-1 w-full resize-none rounded-xl border px-3 py-2 text-sm focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="edit-gift-label"
                className="block text-xs font-medium"
                style={{ color: theme.inkSecondary }}
              >
                Registry Title
              </label>
              <input
                id="edit-gift-label"
                type="text"
                value={content.giftRegistryLabel}
                onChange={(e) => updateField('giftRegistryLabel', e.target.value)}
                style={inputStyle}
                className="mt-1 min-h-[42px] w-full rounded-xl border px-3 text-sm focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="edit-gift-details"
                className="block text-xs font-medium"
                style={{ color: theme.inkSecondary }}
              >
                Registry Details / Reference
              </label>
              <textarea
                id="edit-gift-details"
                rows={3}
                value={content.giftRegistryDetails}
                onChange={(e) =>
                  updateField('giftRegistryDetails', e.target.value)
                }
                style={inputStyle}
                className="mt-1 w-full resize-none rounded-xl border px-3 py-2 text-xs focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* ======================== RSVP CUSTOMIZER & RESPONSES ======================== */}
        {activeTab === 'rsvp' && (
          <div className="space-y-5" onFocusCapture={() => onFocusSection('rsvp')}>
            {/* Core RSVP Settings */}
            <section
              style={{ borderColor: theme.borderColor }}
              className="space-y-3 border-b pb-5"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold" style={{ color: theme.inkPrimary }}>
                    Enable RSVP Form
                  </h3>
                  <p className="text-xs" style={{ color: theme.inkMuted }}>
                    Show interactive guest confirmation on this invitation.
                  </p>
                </div>
                {renderToggle(
                  content.rsvpEnabled,
                  () => updateField('rsvpEnabled', !content.rsvpEnabled),
                  'Toggle RSVP form',
                )}
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <div>
                  <h4 className="text-xs font-semibold" style={{ color: theme.inkPrimary }}>
                    Collect Additional Guest Names
                  </h4>
                  <p className="text-[11px]" style={{ color: theme.inkMuted }}>
                    Automatically asks for Guest 2, Guest 3 names when count increases.
                  </p>
                </div>
                {renderToggle(
                  rsvpConfig.collectGuestNames,
                  () =>
                    updateRsvpConfig({
                      collectGuestNames: !rsvpConfig.collectGuestNames,
                    }),
                  'Toggle collecting additional guest names',
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="edit-rsvp-deadline"
                    className="block text-xs font-medium"
                    style={{ color: theme.inkSecondary }}
                  >
                    RSVP Deadline Line
                  </label>
                  <input
                    id="edit-rsvp-deadline"
                    type="text"
                    value={content.rsvpDeadline}
                    onChange={(e) => updateField('rsvpDeadline', e.target.value)}
                    style={inputStyle}
                    className="mt-1 min-h-[40px] w-full rounded-xl border px-3 text-sm focus:outline-none"
                  />
                </div>

                <div>
                  <span
                    className="block text-xs font-medium"
                    style={{ color: theme.inkSecondary }}
                  >
                    Max Guests per RSVP
                  </span>
                  <div
                    style={cardStyle}
                    className="mt-1 flex min-h-[40px] items-center justify-between rounded-xl border px-2"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        updateField(
                          'maxGuestsPerRsvp',
                          Math.max(1, content.maxGuestsPerRsvp - 1),
                        )
                      }
                      aria-label="Decrease max guests"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="text-sm font-semibold tabular-nums">
                      {content.maxGuestsPerRsvp}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateField(
                          'maxGuestsPerRsvp',
                          Math.min(12, content.maxGuestsPerRsvp + 1),
                        )
                      }
                      aria-label="Increase max guests"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Food Options Customizer */}
            <section
              style={cardStyle}
              className="space-y-3 rounded-2xl border p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.06em] uppercase" style={{ color: theme.accent }}>
                    Food / Meal Choices
                  </h3>
                  <p className="text-[11px]" style={{ color: theme.inkMuted }}>
                    Each guest chooses their preferred dish.
                  </p>
                </div>
                {renderToggle(
                  rsvpConfig.foodEnabled,
                  () => updateRsvpConfig({ foodEnabled: !rsvpConfig.foodEnabled }),
                  'Toggle food choices',
                )}
              </div>

              {rsvpConfig.foodEnabled && (
                <>
                  <input
                    type="text"
                    value={rsvpConfig.foodLabel}
                    onChange={(e) => updateRsvpConfig({ foodLabel: e.target.value })}
                    placeholder="Food section label"
                    style={inputStyle}
                    className="min-h-[38px] w-full rounded-xl border px-3 text-xs font-medium focus:outline-none"
                  />

                  <div className="flex flex-wrap gap-1.5">
                    {rsvpConfig.foodOptions.map((item) => (
                      <span
                        key={item}
                        style={{
                          backgroundColor: theme.subtleSurfaceBg,
                          borderColor: theme.borderColor,
                          color: theme.inkPrimary,
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs"
                      >
                        <span>{item}</span>
                        <button
                          type="button"
                          onClick={() => removeOptionItem('foodOptions', item)}
                          aria-label={`Remove ${item}`}
                          className="cursor-pointer opacity-65 hover:opacity-100"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newFoodOption}
                      onChange={(e) => setNewFoodOption(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addOptionItem('foodOptions', newFoodOption, () =>
                            setNewFoodOption(''),
                          );
                        }
                      }}
                      placeholder="Add dish (e.g. Grilled Salmon)"
                      style={inputStyle}
                      className="min-h-[38px] min-w-0 flex-1 rounded-xl border px-3 text-xs focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        addOptionItem('foodOptions', newFoodOption, () =>
                          setNewFoodOption(''),
                        )
                      }
                      style={{
                        backgroundColor: theme.accent,
                        color: theme.accentContrastText,
                      }}
                      className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1 rounded-xl px-3 text-xs font-medium"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </>
              )}
            </section>

            {/* Drink Options Customizer */}
            <section
              style={cardStyle}
              className="space-y-3 rounded-2xl border p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.06em] uppercase" style={{ color: theme.accent }}>
                    Drink / Beverage Choices
                  </h3>
                  <p className="text-[11px]" style={{ color: theme.inkMuted }}>
                    Let each guest select wine, cocktails, or mocktails.
                  </p>
                </div>
                {renderToggle(
                  rsvpConfig.drinkEnabled,
                  () =>
                    updateRsvpConfig({ drinkEnabled: !rsvpConfig.drinkEnabled }),
                  'Toggle drink choices',
                )}
              </div>

              {rsvpConfig.drinkEnabled && (
                <>
                  <input
                    type="text"
                    value={rsvpConfig.drinkLabel}
                    onChange={(e) =>
                      updateRsvpConfig({ drinkLabel: e.target.value })
                    }
                    placeholder="Drink section label"
                    style={inputStyle}
                    className="min-h-[38px] w-full rounded-xl border px-3 text-xs font-medium focus:outline-none"
                  />

                  <div className="flex flex-wrap gap-1.5">
                    {rsvpConfig.drinkOptions.map((item) => (
                      <span
                        key={item}
                        style={{
                          backgroundColor: theme.subtleSurfaceBg,
                          borderColor: theme.borderColor,
                          color: theme.inkPrimary,
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs"
                      >
                        <span>{item}</span>
                        <button
                          type="button"
                          onClick={() => removeOptionItem('drinkOptions', item)}
                          aria-label={`Remove ${item}`}
                          className="cursor-pointer opacity-65 hover:opacity-100"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newDrinkOption}
                      onChange={(e) => setNewDrinkOption(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addOptionItem('drinkOptions', newDrinkOption, () =>
                            setNewDrinkOption(''),
                          );
                        }
                      }}
                      placeholder="Add drink (e.g. Espresso Martini)"
                      style={inputStyle}
                      className="min-h-[38px] min-w-0 flex-1 rounded-xl border px-3 text-xs focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        addOptionItem('drinkOptions', newDrinkOption, () =>
                          setNewDrinkOption(''),
                        )
                      }
                      style={{
                        backgroundColor: theme.accent,
                        color: theme.accentContrastText,
                      }}
                      className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1 rounded-xl px-3 text-xs font-medium"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </>
              )}
            </section>

            {/* Dietary & Allergy Options Customizer */}
            <section
              style={cardStyle}
              className="space-y-3 rounded-2xl border p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.06em] uppercase" style={{ color: theme.accent }}>
                    Dietary &amp; Allergies
                  </h3>
                  <p className="text-[11px]" style={{ color: theme.inkMuted }}>
                    Multi-select dietary tags plus custom allergy note.
                  </p>
                </div>
                {renderToggle(
                  rsvpConfig.dietaryEnabled,
                  () =>
                    updateRsvpConfig({
                      dietaryEnabled: !rsvpConfig.dietaryEnabled,
                    }),
                  'Toggle dietary options',
                )}
              </div>

              {rsvpConfig.dietaryEnabled && (
                <>
                  <input
                    type="text"
                    value={rsvpConfig.dietaryLabel}
                    onChange={(e) =>
                      updateRsvpConfig({ dietaryLabel: e.target.value })
                    }
                    placeholder="Dietary label"
                    style={inputStyle}
                    className="min-h-[38px] w-full rounded-xl border px-3 text-xs font-medium focus:outline-none"
                  />

                  <div className="flex flex-wrap gap-1.5">
                    {rsvpConfig.dietaryOptions.map((item) => (
                      <span
                        key={item}
                        style={{
                          backgroundColor: theme.subtleSurfaceBg,
                          borderColor: theme.borderColor,
                          color: theme.inkPrimary,
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs"
                      >
                        <span>{item}</span>
                        <button
                          type="button"
                          onClick={() => removeOptionItem('dietaryOptions', item)}
                          aria-label={`Remove ${item}`}
                          className="cursor-pointer opacity-65 hover:opacity-100"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newDietaryOption}
                      onChange={(e) => setNewDietaryOption(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addOptionItem('dietaryOptions', newDietaryOption, () =>
                            setNewDietaryOption(''),
                          );
                        }
                      }}
                      placeholder="Add tag (e.g. Kosher, Shellfish-Free)"
                      style={inputStyle}
                      className="min-h-[38px] min-w-0 flex-1 rounded-xl border px-3 text-xs focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        addOptionItem('dietaryOptions', newDietaryOption, () =>
                          setNewDietaryOption(''),
                        )
                      }
                      style={{
                        backgroundColor: theme.accent,
                        color: theme.accentContrastText,
                      }}
                      className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1 rounded-xl px-3 text-xs font-medium"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </>
              )}
            </section>

            {/* Custom Additional Questions ("etc.") */}
            <section
              style={cardStyle}
              className="space-y-3 rounded-2xl border p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.06em] uppercase" style={{ color: theme.accent }}>
                    Custom RSVP Questions
                  </h3>
                  <p className="text-[11px]" style={{ color: theme.inkMuted }}>
                    Add transport, hotel, welcome party, or kids menu fields.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={addCustomQuestion}
                  style={{
                    backgroundColor: theme.accentSoftBg,
                    color: theme.accent,
                  }}
                  className="inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1 rounded-lg px-2.5 text-xs font-medium"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Field</span>
                </button>
              </div>

              {rsvpConfig.customFields.length === 0 ? (
                <p className="text-xs" style={{ color: theme.inkMuted }}>
                  No custom questions added yet. Tap Add Field to ask anything extra.
                </p>
              ) : (
                <div className="space-y-3">
                  {rsvpConfig.customFields.map((field) => (
                    <div
                      key={field.id}
                      style={{
                        backgroundColor: theme.subtleSurfaceBg,
                        borderColor: theme.borderColor,
                      }}
                      className="space-y-2 rounded-xl border p-3"
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={field.label}
                          onChange={(e) =>
                            updateCustomQuestion(field.id, {
                              label: e.target.value,
                            })
                          }
                          placeholder="Question label"
                          style={inputStyle}
                          className="min-h-[36px] min-w-0 flex-1 rounded-lg border px-2.5 text-xs font-medium focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => removeCustomQuestion(field.id)}
                          aria-label={`Remove ${field.label}`}
                          style={{ color: theme.inkMuted }}
                          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <select
                          value={field.type}
                          onChange={(e) =>
                            updateCustomQuestion(field.id, {
                              type: e.target.value as 'choice' | 'text',
                            })
                          }
                          aria-label="Field answer type"
                          style={inputStyle}
                          className="min-h-[34px] rounded-lg border px-2 text-xs focus:outline-none"
                        >
                          <option value="choice">Choice Buttons</option>
                          <option value="text">Short Text</option>
                        </select>
                        <select
                          value={field.scope}
                          onChange={(e) =>
                            updateCustomQuestion(field.id, {
                              scope: e.target.value as 'guest' | 'party',
                            })
                          }
                          aria-label="Field scope"
                          style={inputStyle}
                          className="min-h-[34px] rounded-lg border px-2 text-xs focus:outline-none"
                        >
                          <option value="guest">Ask Per Guest</option>
                          <option value="party">Ask Once / Party</option>
                        </select>
                      </div>

                      {field.type === 'choice' ? (
                        <input
                          type="text"
                          value={field.options.join(', ')}
                          onChange={(e) =>
                            updateCustomQuestion(field.id, {
                              options: e.target.value
                                .split(',')
                                .map((s) => s.trim())
                                .filter(Boolean),
                            })
                          }
                          placeholder="Options separated by commas (e.g. Yes, No)"
                          style={inputStyle}
                          className="min-h-[36px] w-full rounded-lg border px-2.5 text-xs focus:outline-none"
                        />
                      ) : (
                        <input
                          type="text"
                          value={field.placeholder ?? ''}
                          onChange={(e) =>
                            updateCustomQuestion(field.id, {
                              placeholder: e.target.value,
                            })
                          }
                          placeholder="Optional input hint"
                          style={inputStyle}
                          className="min-h-[36px] w-full rounded-lg border px-2.5 text-xs focus:outline-none"
                        />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Song Request, Wishes & Ambient Music */}
            <section
              style={cardStyle}
              className="space-y-3 rounded-2xl border p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium" style={{ color: theme.inkPrimary }}>
                  Song Request Field
                </span>
                {renderToggle(
                  rsvpConfig.songRequestEnabled,
                  () =>
                    updateRsvpConfig({
                      songRequestEnabled: !rsvpConfig.songRequestEnabled,
                    }),
                  'Toggle song request field',
                )}
              </div>
              {rsvpConfig.songRequestEnabled && (
                <input
                  type="text"
                  value={rsvpConfig.songRequestLabel}
                  onChange={(e) =>
                    updateRsvpConfig({ songRequestLabel: e.target.value })
                  }
                  style={inputStyle}
                  className="min-h-[36px] w-full rounded-lg border px-2.5 text-xs focus:outline-none"
                />
              )}

              <div
                style={{ borderColor: theme.borderColor }}
                className="flex items-center justify-between gap-2 border-t pt-3"
              >
                <span className="text-xs font-medium" style={{ color: theme.inkPrimary }}>
                  Personal Wishes Note
                </span>
                {renderToggle(
                  rsvpConfig.messageEnabled,
                  () =>
                    updateRsvpConfig({
                      messageEnabled: !rsvpConfig.messageEnabled,
                    }),
                  'Toggle personal wishes note',
                )}
              </div>
              {rsvpConfig.messageEnabled && (
                <input
                  type="text"
                  value={rsvpConfig.messageLabel}
                  onChange={(e) =>
                    updateRsvpConfig({ messageLabel: e.target.value })
                  }
                  style={inputStyle}
                  className="min-h-[36px] w-full rounded-lg border px-2.5 text-xs focus:outline-none"
                />
              )}

              <div
                style={{ borderColor: theme.borderColor }}
                className="flex items-center justify-between gap-2 border-t pt-3"
              >
                <span className="text-xs font-medium" style={{ color: theme.inkPrimary }}>
                  Background Music Control
                </span>
                {renderToggle(
                  content.musicEnabled,
                  () => updateField('musicEnabled', !content.musicEnabled),
                  'Toggle background music control',
                )}
              </div>
              {content.musicEnabled && (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={content.musicTitle}
                    onChange={(e) => updateField('musicTitle', e.target.value)}
                    style={inputStyle}
                    className="min-h-[38px] w-full rounded-lg border px-2.5 text-xs focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleSelectTab('media')}
                    style={{
                      backgroundColor: theme.accentSoftBg,
                      color: theme.accent,
                    }}
                    className="inline-flex min-h-[38px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-opacity active:opacity-80"
                  >
                    <Music className="h-3.5 w-3.5" />
                    <span>Upload Custom Audio Track (Max 20 MB)</span>
                  </button>
                </div>
              )}
            </section>

            {/* Received RSVPs & Catering Summary */}
            <section className="space-y-3">
              <div className="flex items-baseline justify-between">
                <h3 className="text-sm font-semibold" style={{ color: theme.inkPrimary }}>
                  Guest Responses
                </h3>
                <span className="text-xs tabular-nums" style={{ color: theme.inkMuted }}>
                  {rsvps.length} total · {attendingGuestsCount} attending
                </span>
              </div>

              {(cateringSummary.foods.length > 0 ||
                cateringSummary.drinks.length > 0) && (
                <div
                  style={cardStyle}
                  className="space-y-2 rounded-xl border p-3 text-xs"
                >
                  <p
                    className="text-[11px] font-semibold tracking-[0.08em] uppercase"
                    style={{ color: theme.accent }}
                  >
                    Live Food &amp; Drink Tally
                  </p>
                  {cateringSummary.foods.length > 0 && (
                    <p style={{ color: theme.inkSecondary }}>
                      <strong style={{ color: theme.inkPrimary }}>Food:</strong>{' '}
                      {cateringSummary.foods
                        .map(([label, count]) => `${label} (${count})`)
                        .join(' · ')}
                    </p>
                  )}
                  {cateringSummary.drinks.length > 0 && (
                    <p style={{ color: theme.inkSecondary }}>
                      <strong style={{ color: theme.inkPrimary }}>Drinks:</strong>{' '}
                      {cateringSummary.drinks
                        .map(([label, count]) => `${label} (${count})`)
                        .join(' · ')}
                    </p>
                  )}
                </div>
              )}

              {rsvps.length === 0 ? (
                <p
                  style={{
                    backgroundColor: theme.cardBg,
                    borderColor: theme.borderColor,
                    color: theme.inkMuted,
                  }}
                  className="rounded-xl border border-dashed px-4 py-5 text-center text-xs"
                >
                  No RSVPs recorded yet. Submit a response on the invitation preview to test multi-guest menu tracking.
                </p>
              ) : (
                <ul
                  style={{
                    backgroundColor: theme.cardBg,
                    borderColor: theme.borderColor,
                  }}
                  className="divide-y rounded-xl border"
                >
                  {rsvps.map((entry) => (
                    <li
                      key={entry.id}
                      style={{ borderColor: theme.borderColor }}
                      className="flex items-start justify-between gap-3 px-3.5 py-3"
                    >
                      <div className="min-w-0 space-y-1">
                        <p
                          className="truncate text-sm font-semibold"
                          style={{ color: theme.inkPrimary }}
                        >
                          {entry.guestName}
                        </p>
                        <p
                          className="text-xs tabular-nums"
                          style={{ color: theme.inkMuted }}
                        >
                          {entry.attending === 'yes'
                            ? `Attending · ${entry.guestCount} ${
                                entry.guestCount === 1 ? 'guest' : 'guests'
                              }`
                            : 'Regretfully declines'}
                        </p>

                        {entry.guests && entry.guests.length > 0 && (
                          <div className="space-y-1 pt-1">
                            {entry.guests.map((g, gIdx) => (
                              <p
                                key={`${entry.id}-g-${gIdx}`}
                                className="text-[11px] leading-snug"
                                style={{ color: theme.inkSecondary }}
                              >
                                <strong style={{ color: theme.inkPrimary }}>
                                  {gIdx + 1}. {g.name}:
                                </strong>{' '}
                                {[
                                  g.food,
                                  g.drink,
                                  g.dietary?.join(', '),
                                  g.dietaryNote,
                                  g.customAnswers
                                    ? Object.values(g.customAnswers)
                                        .filter(Boolean)
                                        .join(', ')
                                    : null,
                                ]
                                  .filter(Boolean)
                                  .join(' · ') || 'Confirmed'}
                              </p>
                            ))}
                          </div>
                        )}

                        {entry.songRequest && (
                          <p className="text-xs" style={{ color: theme.accent }}>
                            Song: {entry.songRequest}
                          </p>
                        )}
                        {entry.message && (
                          <p
                            className="text-xs italic"
                            style={{ color: theme.inkSecondary }}
                          >
                            “{entry.message}”
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onDeleteRsvp(entry.id)}
                        aria-label={`Remove RSVP from ${entry.guestName}`}
                        style={{ color: theme.inkMuted }}
                        className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg hover:opacity-75"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        )}

        {/* ======================== TEMPLATES GALLERY ======================== */}
        {activeTab === 'templates' && (
          <div className="space-y-5">
            <div>
              <h3
                className="font-editorial text-lg font-semibold"
                style={{ color: theme.inkPrimary }}
              >
                {galleryCategory === 'graduation'
                  ? `Graduation Collection (${GRADUATION_TEMPLATES.length})`
                  : galleryCategory === 'anniversary'
                    ? `Anniversary Collection (${ANNIVERSARY_TEMPLATES.length})`
                    : galleryCategory === 'birthday'
                      ? `Birthday Collection (${BIRTHDAY_TEMPLATES.length})`
                      : `Wedding Collection (${WEDDING_TEMPLATES.length})`}
              </h3>
              <p
                className="mt-0.5 text-xs leading-relaxed"
                style={{ color: theme.inkMuted }}
              >
                Switch between Graduation, Anniversary, Birthday, and Wedding collections — the live editor and RSVP form adapt automatically.
              </p>
            </div>

            {/* Dedicated Graduation / Anniversary / Birthday / Wedding Collection Switcher */}
            <div
              role="tablist"
              aria-label="Template occasion collections"
              style={{
                backgroundColor: theme.cardBg,
                borderColor: theme.borderColor,
              }}
              className="grid grid-cols-2 gap-1 rounded-xl border p-1 sm:grid-cols-4"
            >
              {(
                [
                  {
                    id: 'graduation' as const,
                    label: `Graduation (${GRADUATION_TEMPLATES.length})`,
                    icon: GraduationCap,
                  },
                  {
                    id: 'anniversary' as const,
                    label: `Anniversary (${ANNIVERSARY_TEMPLATES.length})`,
                    icon: Gem,
                  },
                  {
                    id: 'birthday' as const,
                    label: `Birthday (${BIRTHDAY_TEMPLATES.length})`,
                    icon: Cake,
                  },
                  {
                    id: 'wedding' as const,
                    label: `Wedding (${WEDDING_TEMPLATES.length})`,
                    icon: Heart,
                  },
                ] as const
              ).map((cat) => {
                const Icon = cat.icon;
                const active = galleryCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setGalleryCategory(cat.id)}
                    style={
                      active
                        ? {
                            backgroundColor: theme.accent,
                            color: theme.accentContrastText,
                          }
                        : { color: theme.inkSecondary }
                    }
                    className="flex min-h-[40px] cursor-pointer items-center justify-center gap-1 rounded-lg px-2 text-[11px] font-semibold whitespace-nowrap transition-all active:scale-[0.98]"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{cat.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-4">
              {(galleryCategory === 'graduation'
                ? GRADUATION_TEMPLATES
                : galleryCategory === 'anniversary'
                  ? ANNIVERSARY_TEMPLATES
                  : galleryCategory === 'birthday'
                    ? BIRTHDAY_TEMPLATES
                    : WEDDING_TEMPLATES
              ).map((item) => {
                const previewContent =
                  item.id === template.id ? content : item.defaultContent;
                return (
                  <TemplatePreviewCard
                    key={item.id}
                    template={item}
                    content={previewContent}
                    selected={item.id === template.id}
                    onSelect={() => onSelectTemplate(item.id)}
                  />
                );
              })}
            </div>

            {/* Active Template Palette */}
            <div
              style={{ borderColor: theme.borderColor }}
              className="border-t pt-4"
            >
              <p
                className="text-xs font-medium"
                style={{ color: theme.inkPrimary }}
              >
                {template.name} Palette
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {paletteEntries.map((swatch) => (
                  <div
                    key={swatch.label}
                    style={cardStyle}
                    className="flex items-center gap-2 rounded-lg border px-2.5 py-2"
                  >
                    <span
                      className="h-4 w-4 shrink-0 rounded-full border border-black/15"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span
                      className="truncate text-[11px]"
                      style={{ color: theme.inkSecondary }}
                    >
                      {swatch.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        </motion.div>
      </div>

      {/* Footer Action Bar: Save Draft + Publish + Reset Sample */}
      <div
        style={{
          backgroundColor: theme.sheetHeaderBg,
          borderColor: theme.borderColor,
        }}
        className="space-y-2 border-t px-4 pt-3 pb-3 pb-safe lg:px-5"
      >
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onSaveDraft ?? onClose}
            style={{
              backgroundColor: theme.cardBg,
              borderColor: theme.strongBorderColor,
              color: theme.inkPrimary,
            }}
            className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-sm font-semibold whitespace-nowrap transition-opacity active:scale-[0.98] hover:opacity-85"
          >
            {draftJustSaved ? (
              <>
                <Check className="h-4 w-4 shrink-0" style={{ color: theme.accent }} />
                <span>Draft Saved</span>
              </>
            ) : (
              <>
                <Save className="h-4 w-4 shrink-0" style={{ color: theme.accent }} />
                <span>Save Draft</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onPublish ?? onClose}
            style={{
              backgroundColor: theme.accent,
              borderColor: theme.strongBorderColor,
              color: theme.accentContrastText,
            }}
            className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-sm font-semibold whitespace-nowrap shadow-[0_4px_14px_rgba(0,0,0,0.14)] transition-opacity active:scale-[0.98] hover:opacity-92"
          >
            <Globe className="h-4 w-4 shrink-0" />
            <span>{isPublished ? 'Update Publish' : 'Publish'}</span>
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onResetDefaults}
              style={{ color: theme.inkSecondary }}
              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 text-xs font-medium whitespace-nowrap transition-opacity hover:opacity-75"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Sample</span>
            </button>

            {canUndo && onUndo && (
              <button
                type="button"
                onClick={onUndo}
                style={{ color: theme.inkSecondary }}
                className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 text-xs font-medium whitespace-nowrap transition-opacity hover:opacity-75"
              >
                <Undo2 className="h-3.5 w-3.5" style={{ color: theme.accent }} />
                <span>Undo</span>
              </button>
            )}
          </div>

          {onDownloadPng && (
            <button
              type="button"
              onClick={() => onDownloadPng('full')}
              disabled={isExportingPng}
              style={{ color: theme.accent }}
              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-80 disabled:opacity-55"
            >
              {isExportingPng ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              <span>{isExportingPng ? 'Exporting...' : 'Download PNG'}</span>
            </button>
          )}
        </div>
      </div>
    </aside>
  );
});
