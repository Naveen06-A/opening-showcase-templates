import React, { useState } from 'react';
import {
  RotateCcw,
  Trash2,
  X,
  Play,
  ExternalLink,
} from 'lucide-react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
  RsvpSubmission,
} from '../types/invitation';
import {
  AQUA_BLOOM_TEMPLATE_ID,
  DOVE_DISPATCH_TEMPLATE_ID,
  EMERALD_IRIS_TEMPLATE_ID,
  GILDED_KEEPSAKE_TEMPLATE_ID,
  LILAC_LUMIERE_TEMPLATE_ID,
  VELVET_SOLITAIRE_TEMPLATE_ID,
  TEMPLATE_REGISTRY,
  buildMapsUrl,
} from '../templates/registry';
import { PetalAtelierPreviewCard } from '../templates/petal-atelier/PetalAtelierPreviewCard';
import { GildedKeepsakePreviewCard } from '../templates/gilded-keepsake/GildedKeepsakePreviewCard';
import { EmeraldIrisPreviewCard } from '../templates/emerald-iris/EmeraldIrisPreviewCard';
import { LilacLumierePreviewCard } from '../templates/lilac-lumiere/LilacLumierePreviewCard';
import { DoveDispatchPreviewCard } from '../templates/dove-dispatch/DoveDispatchPreviewCard';
import { VelvetSolitairePreviewCard } from '../templates/velvet-solitaire/VelvetSolitairePreviewCard';
import { AquaBloomPreviewCard } from '../templates/aqua-bloom/AquaBloomPreviewCard';

type EditorTab = 'details' | 'suite' | 'rsvp' | 'templates';

interface InvitationEditorDrawerProps {
  open: boolean;
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  rsvps: RsvpSubmission[];
  onChangeContent: (next: InvitationContent) => void;
  onSelectTemplate: (templateId: string) => void;
  onReplayOpening: () => void;
  onResetDefaults: () => void;
  onDeleteRsvp: (id: string) => void;
  onClose: () => void;
}

export const InvitationEditorDrawer: React.FC<InvitationEditorDrawerProps> = ({
  open,
  template,
  content,
  rsvps,
  onChangeContent,
  onSelectTemplate,
  onReplayOpening,
  onResetDefaults,
  onDeleteRsvp,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<EditorTab>('details');

  if (!open) return null;

  const updateField = <K extends keyof InvitationContent>(
    key: K,
    value: InvitationContent[K],
  ) => {
    onChangeContent({
      ...content,
      [key]: value,
    });
  };

  const attendingGuestsCount = rsvps.reduce(
    (sum, item) => sum + (item.attending === 'yes' ? item.guestCount : 0),
    0,
  );

  const isAquaTemplate = template.id === AQUA_BLOOM_TEMPLATE_ID;
  const isVelvetTemplate = template.id === VELVET_SOLITAIRE_TEMPLATE_ID;
  const isDoveTemplate = template.id === DOVE_DISPATCH_TEMPLATE_ID;
  const isLilacTemplate = template.id === LILAC_LUMIERE_TEMPLATE_ID;
  const isEmeraldTemplate = template.id === EMERALD_IRIS_TEMPLATE_ID;
  const isGildedTemplate = template.id === GILDED_KEEPSAKE_TEMPLATE_ID;
  const paletteEntries = isAquaTemplate
    ? [
        { label: 'Seafoam Aqua', hex: template.palette.primaryBlush },
        { label: 'Coral Lotus', hex: template.palette.dustyRose },
        { label: 'Blush Petal', hex: template.palette.peach },
        { label: 'Celadon', hex: template.palette.champagneGold },
        { label: 'Porcelain Dew', hex: template.palette.ivory },
        { label: 'Lagoon Teal', hex: template.palette.deepRose },
      ]
    : isVelvetTemplate
    ? [
        { label: 'Rose Velvet', hex: template.palette.primaryBlush },
        { label: 'Plum Velvet', hex: template.palette.dustyRose },
        { label: 'Glacier Silk', hex: template.palette.peach },
        { label: 'Platinum', hex: template.palette.champagneGold },
        { label: 'Pearl Ivory', hex: template.palette.ivory },
        { label: 'Riviera Blue', hex: template.palette.deepRose },
      ]
    : isDoveTemplate
    ? [
        { label: 'Carrara Ivory', hex: template.palette.primaryBlush },
        { label: 'Olive Laurel', hex: template.palette.dustyRose },
        { label: 'Sunset Apricot', hex: template.palette.peach },
        { label: 'Beeswax Gold', hex: template.palette.champagneGold },
        { label: 'Warm Marble', hex: template.palette.ivory },
        { label: 'Coastal Cypress', hex: template.palette.deepRose },
      ]
    : isLilacTemplate
      ? [
          { label: 'Wisteria Silk', hex: template.palette.primaryBlush },
          { label: 'Eucalyptus Sage', hex: template.palette.dustyRose },
          { label: 'Lavender Mist', hex: template.palette.peach },
          { label: 'Periwinkle', hex: template.palette.champagneGold },
          { label: 'Pearl Paper', hex: template.palette.ivory },
          { label: 'Plum Ink', hex: template.palette.warmCocoa },
        ]
      : isEmeraldTemplate
        ? [
            { label: 'Emerald Velvet', hex: template.palette.primaryBlush },
            { label: 'Tuscan Cypress', hex: template.palette.dustyRose },
            { label: 'Porcelain Silk', hex: template.palette.ivory },
            { label: '24k Gold', hex: template.palette.champagneGold },
            { label: 'Gilded Glow', hex: template.palette.lightGold },
            { label: 'Deep Forest', hex: template.palette.warmCocoa },
          ]
        : isGildedTemplate
          ? [
              { label: 'Linen', hex: template.palette.primaryBlush },
              { label: 'Gardenia Sage', hex: template.palette.dustyRose },
              { label: 'Champagne', hex: template.palette.peach },
              { label: 'Antique Gold', hex: template.palette.champagneGold },
              { label: 'Alabaster', hex: template.palette.ivory },
              { label: 'Espresso', hex: template.palette.warmCocoa },
            ]
          : [
              { label: 'Blush', hex: template.palette.primaryBlush },
              { label: 'Dusty Rose', hex: template.palette.dustyRose },
              { label: 'Peach', hex: template.palette.peach },
              { label: 'Gold', hex: template.palette.champagneGold },
              { label: 'Ivory', hex: template.palette.ivory },
              { label: 'Deep Rose', hex: template.palette.deepRose },
            ];

  return (
    <aside
      aria-label="Invitation Editor"
      className="font-ui fixed inset-y-0 right-0 z-40 flex w-full max-w-[440px] flex-col border-l border-[#DFCBB9] bg-[#FAF5EE] text-[#6B5147] shadow-[-16px_0_40px_rgba(35,25,23,0.28)] lg:static lg:h-[100dvh] lg:w-[430px] lg:shrink-0 lg:shadow-none"
    >
      {/* Top Studio Header */}
      <div className="flex items-center justify-between gap-3 border-b border-[#E7D7C9] px-5 py-4">
        <div className="min-w-0">
          <h2 className="font-editorial truncate text-xl font-semibold text-[#6B5147]">
            {template.name}
          </h2>
          <p className="truncate text-xs text-[#8A6D62]">
            {template.subtitle} · Live Editor
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => {
              onReplayOpening();
              if (window.innerWidth < 1024) onClose();
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#C7A56B]/80 bg-[#F6EEE5] px-3 py-1.5 text-xs font-medium whitespace-nowrap text-[#6B5147] transition-colors hover:bg-[#EFE2D5]"
          >
            <Play className="h-3.5 w-3.5 text-[#8C4F50]" />
            <span>Replay Opening</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#DFCBB9] bg-[#FCF9F4] text-[#6B5147] transition-colors hover:bg-[#EFE2D5]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Segmented Navigation Tabs */}
      <div className="border-b border-[#E7D7C9] px-5 py-3">
        <div
          role="tablist"
          aria-label="Editor sections"
          className="grid grid-cols-4 gap-1 rounded-xl bg-[#EFE4D8] p-1"
        >
          {(
            [
              { id: 'details', label: 'Cover' },
              { id: 'suite', label: 'Suite' },
              { id: 'rsvp', label: `RSVP (${rsvps.length})` },
              { id: 'templates', label: 'Gallery' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[38px] rounded-lg px-2 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#FCF9F4] text-[#6B5147] shadow-xs'
                  : 'text-[#8A6D62] hover:text-[#6B5147]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable Editor Content (vertical scroll only) */}
      <div className="flex-1 overflow-x-hidden overflow-y-auto overscroll-x-none touch-pan-y px-5 py-5">
        {activeTab === 'details' && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-1">
                <label
                  htmlFor="edit-monogram"
                  className="block text-xs font-medium text-[#6B5147]"
                >
                  Monogram
                </label>
                <input
                  id="edit-monogram"
                  type="text"
                  maxLength={12}
                  value={content.monogram}
                  onChange={(e) => updateField('monogram', e.target.value)}
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="edit-partner-one"
                  className="block text-xs font-medium text-[#6B5147]"
                >
                  Partner 1
                </label>
                <input
                  id="edit-partner-one"
                  type="text"
                  maxLength={28}
                  value={content.partnerOne}
                  onChange={(e) => updateField('partnerOne', e.target.value)}
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="edit-partner-two"
                  className="block text-xs font-medium text-[#6B5147]"
                >
                  Partner 2
                </label>
                <input
                  id="edit-partner-two"
                  type="text"
                  maxLength={28}
                  value={content.partnerTwo}
                  onChange={(e) => updateField('partnerTwo', e.target.value)}
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="edit-intro-1"
                className="block text-xs font-medium text-[#6B5147]"
              >
                Introductory Verse (Part 1)
              </label>
              <textarea
                id="edit-intro-1"
                rows={2}
                value={content.introStanzaOne}
                onChange={(e) => updateField('introStanzaOne', e.target.value)}
                className="mt-1 w-full resize-none rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 py-2 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="edit-intro-2"
                className="block text-xs font-medium text-[#6B5147]"
              >
                Introductory Verse (Part 2)
              </label>
              <textarea
                id="edit-intro-2"
                rows={2}
                value={content.introStanzaTwo}
                onChange={(e) => updateField('introStanzaTwo', e.target.value)}
                className="mt-1 w-full resize-none rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 py-2 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="edit-date"
                  className="block text-xs font-medium text-[#6B5147]"
                >
                  Wedding Date
                </label>
                <input
                  id="edit-date"
                  type="text"
                  value={content.weddingDate}
                  onChange={(e) => updateField('weddingDate', e.target.value)}
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-time"
                  className="block text-xs font-medium text-[#6B5147]"
                >
                  Ceremony Time
                </label>
                <input
                  id="edit-time"
                  type="text"
                  value={content.weddingTime}
                  onChange={(e) => updateField('weddingTime', e.target.value)}
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="edit-venue"
                  className="block text-xs font-medium text-[#6B5147]"
                >
                  Venue Name
                </label>
                <input
                  id="edit-venue"
                  type="text"
                  value={content.venueName}
                  onChange={(e) => updateField('venueName', e.target.value)}
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-location"
                  className="block text-xs font-medium text-[#6B5147]"
                >
                  Location
                </label>
                <input
                  id="edit-location"
                  type="text"
                  value={content.venueLocation}
                  onChange={(e) => updateField('venueLocation', e.target.value)}
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="edit-maps-url"
                  className="block text-xs font-medium text-[#6B5147]"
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
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#8C4F50] hover:underline"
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
                className="mt-1 min-h-[42px] w-full rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 text-xs text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="edit-additional-message"
                className="block text-xs font-medium text-[#6B5147]"
              >
                Additional Message
              </label>
              <textarea
                id="edit-additional-message"
                rows={2}
                value={content.additionalMessage}
                onChange={(e) => updateField('additionalMessage', e.target.value)}
                className="mt-1 w-full resize-none rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 py-2 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="edit-celebration"
                className="block text-xs font-medium text-[#6B5147]"
              >
                Celebration Details
              </label>
              <input
                id="edit-celebration"
                type="text"
                value={content.celebrationDetails}
                onChange={(e) => updateField('celebrationDetails', e.target.value)}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
              />
            </div>
          </div>
        )}

        {activeTab === 'suite' && (
          <div className="space-y-5">
            {/* Families & Countdown */}
            <section className="space-y-3 border-b border-[#E7D7C9] pb-4">
              <h3 className="text-xs font-semibold tracking-[0.06em] text-[#8C4F50] uppercase">
                Families &amp; Live Countdown
              </h3>
              <div>
                <label
                  htmlFor="edit-family-1"
                  className="block text-xs font-medium text-[#6B5147]"
                >
                  Family Line 1
                </label>
                <input
                  id="edit-family-1"
                  type="text"
                  value={content.familiesLineOne}
                  onChange={(e) => updateField('familiesLineOne', e.target.value)}
                  className="mt-1 min-h-[40px] w-full rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="edit-family-2"
                  className="block text-xs font-medium text-[#6B5147]"
                >
                  Family Line 2
                </label>
                <input
                  id="edit-family-2"
                  type="text"
                  value={content.familiesLineTwo}
                  onChange={(e) => updateField('familiesLineTwo', e.target.value)}
                  className="mt-1 min-h-[40px] w-full rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="edit-countdown-iso"
                  className="block text-xs font-medium text-[#6B5147]"
                >
                  Countdown Date &amp; Time (ISO)
                </label>
                <input
                  id="edit-countdown-iso"
                  type="text"
                  value={content.weddingIsoDate}
                  onChange={(e) => updateField('weddingIsoDate', e.target.value)}
                  className="mt-1 min-h-[40px] w-full rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 text-xs tabular-nums text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                />
              </div>
            </section>

            {/* Welcome Event */}
            <section className="space-y-3 border-b border-[#E7D7C9] pb-4">
              <h3 className="text-xs font-semibold tracking-[0.06em] text-[#8C4F50] uppercase">
                Welcome Celebration
              </h3>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="edit-welcome-title"
                    className="block text-xs font-medium text-[#6B5147]"
                  >
                    Event Title
                  </label>
                  <input
                    id="edit-welcome-title"
                    type="text"
                    value={content.welcomeEventTitle}
                    onChange={(e) => updateField('welcomeEventTitle', e.target.value)}
                    className="mt-1 min-h-[40px] w-full rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="edit-welcome-venue"
                    className="block text-xs font-medium text-[#6B5147]"
                  >
                    Venue
                  </label>
                  <input
                    id="edit-welcome-venue"
                    type="text"
                    value={content.welcomeEventVenue}
                    onChange={(e) => updateField('welcomeEventVenue', e.target.value)}
                    className="mt-1 min-h-[40px] w-full rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="edit-welcome-date"
                  className="block text-xs font-medium text-[#6B5147]"
                >
                  Date &amp; Time
                </label>
                <input
                  id="edit-welcome-date"
                  type="text"
                  value={content.welcomeEventDate}
                  onChange={(e) => updateField('welcomeEventDate', e.target.value)}
                  className="mt-1 min-h-[40px] w-full rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="edit-welcome-note"
                  className="block text-xs font-medium text-[#6B5147]"
                >
                  Short Note
                </label>
                <input
                  id="edit-welcome-note"
                  type="text"
                  value={content.welcomeEventNote}
                  onChange={(e) => updateField('welcomeEventNote', e.target.value)}
                  className="mt-1 min-h-[40px] w-full rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                />
              </div>
            </section>

            {/* Dress Code */}
            <section className="space-y-3 border-b border-[#E7D7C9] pb-4">
              <h3 className="text-xs font-semibold tracking-[0.06em] text-[#8C4F50] uppercase">
                Dress Code
              </h3>
              <div>
                <label
                  htmlFor="edit-dress-title"
                  className="block text-xs font-medium text-[#6B5147]"
                >
                  Style Title
                </label>
                <input
                  id="edit-dress-title"
                  type="text"
                  value={content.dressCodeTitle}
                  onChange={(e) => updateField('dressCodeTitle', e.target.value)}
                  className="mt-1 min-h-[40px] w-full rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="edit-dress-note"
                  className="block text-xs font-medium text-[#6B5147]"
                >
                  Guidance
                </label>
                <textarea
                  id="edit-dress-note"
                  rows={2}
                  value={content.dressCodeSubtitle}
                  onChange={(e) => updateField('dressCodeSubtitle', e.target.value)}
                  className="mt-1 w-full resize-none rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 py-2 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                />
              </div>
            </section>

            {/* Travel & Stay */}
            <section className="space-y-3 border-b border-[#E7D7C9] pb-4">
              <h3 className="text-xs font-semibold tracking-[0.06em] text-[#8C4F50] uppercase">
                Travel &amp; Stay
              </h3>
              <div>
                <label
                  htmlFor="edit-stay-intro"
                  className="block text-xs font-medium text-[#6B5147]"
                >
                  Travel Note
                </label>
                <textarea
                  id="edit-stay-intro"
                  rows={2}
                  value={content.stayIntro}
                  onChange={(e) => updateField('stayIntro', e.target.value)}
                  className="mt-1 w-full resize-none rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 py-2 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                />
              </div>
            </section>

            {/* Wedding Gift */}
            <section className="space-y-3">
              <h3 className="text-xs font-semibold tracking-[0.06em] text-[#8C4F50] uppercase">
                Wedding Gift &amp; Registry
              </h3>
              <div>
                <label
                  htmlFor="edit-gift-headline"
                  className="block text-xs font-medium text-[#6B5147]"
                >
                  Gift Headline
                </label>
                <input
                  id="edit-gift-headline"
                  type="text"
                  value={content.giftHeadline}
                  onChange={(e) => updateField('giftHeadline', e.target.value)}
                  className="mt-1 min-h-[40px] w-full rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="edit-gift-label"
                  className="block text-xs font-medium text-[#6B5147]"
                >
                  Registry Title
                </label>
                <input
                  id="edit-gift-label"
                  type="text"
                  value={content.giftRegistryLabel}
                  onChange={(e) =>
                    updateField('giftRegistryLabel', e.target.value)
                  }
                  className="mt-1 min-h-[40px] w-full rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="edit-gift-details"
                  className="block text-xs font-medium text-[#6B5147]"
                >
                  Registry Details / Account
                </label>
                <textarea
                  id="edit-gift-details"
                  rows={2}
                  value={content.giftRegistryDetails}
                  onChange={(e) =>
                    updateField('giftRegistryDetails', e.target.value)
                  }
                  className="mt-1 w-full resize-none rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 py-2 text-xs text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                />
              </div>
            </section>
          </div>
        )}

        {activeTab === 'rsvp' && (
          <div className="space-y-5">
            {/* RSVP Settings */}
            <section className="space-y-3 border-b border-[#E7D7C9] pb-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-[#6B5147]">
                    RSVP Controls
                  </h3>
                  <p className="text-xs text-[#8A6D62]">
                    Allow guests to confirm attendance directly on the invitation.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={content.rsvpEnabled}
                  onClick={() => updateField('rsvpEnabled', !content.rsvpEnabled)}
                  className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                    content.rsvpEnabled ? 'bg-[#8C4F50]' : 'bg-[#D7C5B8]'
                  }`}
                >
                  <span
                    className={`block h-5 w-5 rounded-full bg-[#FAF5EE] shadow transition-transform ${
                      content.rsvpEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div>
                <label
                  htmlFor="edit-rsvp-deadline"
                  className="block text-xs font-medium text-[#6B5147]"
                >
                  RSVP Deadline Line
                </label>
                <input
                  id="edit-rsvp-deadline"
                  type="text"
                  value={content.rsvpDeadline}
                  onChange={(e) => updateField('rsvpDeadline', e.target.value)}
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-max-guests"
                  className="block text-xs font-medium text-[#6B5147]"
                >
                  Max Guests per RSVP
                </label>
                <input
                  id="edit-max-guests"
                  type="number"
                  min={1}
                  max={12}
                  value={content.maxGuestsPerRsvp}
                  onChange={(e) =>
                    updateField(
                      'maxGuestsPerRsvp',
                      Math.max(1, Math.min(12, Number(e.target.value) || 1)),
                    )
                  }
                  className="mt-1 min-h-[42px] w-28 rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 text-sm tabular-nums text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                />
              </div>
            </section>

            {/* Music Settings */}
            <section className="space-y-3 border-b border-[#E7D7C9] pb-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-[#6B5147]">
                    Ambient Wedding Music
                  </h3>
                  <p className="text-xs text-[#8A6D62]">
                    Show discreet circular music control on the invitation.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={content.musicEnabled}
                  onClick={() => updateField('musicEnabled', !content.musicEnabled)}
                  className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                    content.musicEnabled ? 'bg-[#8C4F50]' : 'bg-[#D7C5B8]'
                  }`}
                >
                  <span
                    className={`block h-5 w-5 rounded-full bg-[#FAF5EE] shadow transition-transform ${
                      content.musicEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div>
                <label
                  htmlFor="edit-music-title"
                  className="block text-xs font-medium text-[#6B5147]"
                >
                  Soundtrack Label
                </label>
                <input
                  id="edit-music-title"
                  type="text"
                  value={content.musicTitle}
                  onChange={(e) => updateField('musicTitle', e.target.value)}
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-[#DFCBB9] bg-[#FCF9F4] px-3 text-sm text-[#6B5147] focus:border-[#C7A56B] focus:outline-none"
                />
              </div>
            </section>

            {/* Received RSVPs */}
            <section className="space-y-3">
              <div className="flex items-baseline justify-between">
                <h3 className="text-sm font-semibold text-[#6B5147]">
                  Guest Responses
                </h3>
                <span className="text-xs text-[#8A6D62] tabular-nums">
                  {rsvps.length} total · {attendingGuestsCount} attending
                </span>
              </div>

              {rsvps.length === 0 ? (
                <p className="rounded-xl border border-dashed border-[#DFCBB9] bg-[#FCF9F4] px-4 py-5 text-center text-xs text-[#8A6D62]">
                  No RSVPs recorded yet. Tap the RSVP button on the invitation to test a guest submission.
                </p>
              ) : (
                <ul className="divide-y divide-[#E7D7C9] rounded-xl border border-[#E7D7C9] bg-[#FCF9F4]">
                  {rsvps.map((entry) => (
                    <li
                      key={entry.id}
                      className="flex items-start justify-between gap-3 px-4 py-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#6B5147]">
                          {entry.guestName}
                        </p>
                        <p className="mt-0.5 text-xs text-[#8A6D62] tabular-nums">
                          {entry.attending === 'yes'
                            ? `Attending · ${entry.guestCount} ${
                                entry.guestCount === 1 ? 'guest' : 'guests'
                              }`
                            : 'Regretfully declines'}
                        </p>
                        {entry.songRequest && (
                          <p className="mt-1 text-xs text-[#8C4F50]">
                            Song request: {entry.songRequest}
                          </p>
                        )}
                        {entry.message && (
                          <p className="mt-1 text-xs italic text-[#7B6056]">
                            “{entry.message}”
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteRsvp(entry.id)}
                        aria-label={`Remove RSVP from ${entry.guestName}`}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#9C7D72] transition-colors hover:bg-[#EFE2D5] hover:text-[#8C4F50]"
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

        {activeTab === 'templates' && (
          <div className="space-y-5">
            <div>
              <h3 className="font-editorial text-lg font-semibold text-[#6B5147]">
                Designer Collection
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed text-[#8A6D62]">
                Static stationery previews reflect your live invitation copy without triggering opening videos.
              </p>
            </div>

            <div className="space-y-4">
              {TEMPLATE_REGISTRY.map((item) => {
                const previewContent =
                  item.id === template.id ? content : item.defaultContent;
                const handleChoose = () => {
                  onSelectTemplate(item.id);
                  if (window.innerWidth < 1024) onClose();
                };
                if (item.id === AQUA_BLOOM_TEMPLATE_ID) {
                  return (
                    <AquaBloomPreviewCard
                      key={item.id}
                      template={item}
                      content={previewContent}
                      selected={item.id === template.id}
                      onSelect={handleChoose}
                    />
                  );
                }
                if (item.id === VELVET_SOLITAIRE_TEMPLATE_ID) {
                  return (
                    <VelvetSolitairePreviewCard
                      key={item.id}
                      template={item}
                      content={previewContent}
                      selected={item.id === template.id}
                      onSelect={handleChoose}
                    />
                  );
                }
                if (item.id === DOVE_DISPATCH_TEMPLATE_ID) {
                  return (
                    <DoveDispatchPreviewCard
                      key={item.id}
                      template={item}
                      content={previewContent}
                      selected={item.id === template.id}
                      onSelect={handleChoose}
                    />
                  );
                }
                if (item.id === LILAC_LUMIERE_TEMPLATE_ID) {
                  return (
                    <LilacLumierePreviewCard
                      key={item.id}
                      template={item}
                      content={previewContent}
                      selected={item.id === template.id}
                      onSelect={handleChoose}
                    />
                  );
                }
                if (item.id === EMERALD_IRIS_TEMPLATE_ID) {
                  return (
                    <EmeraldIrisPreviewCard
                      key={item.id}
                      template={item}
                      content={previewContent}
                      selected={item.id === template.id}
                      onSelect={handleChoose}
                    />
                  );
                }
                return item.id === GILDED_KEEPSAKE_TEMPLATE_ID ? (
                  <GildedKeepsakePreviewCard
                    key={item.id}
                    template={item}
                    content={previewContent}
                    selected={item.id === template.id}
                    onSelect={handleChoose}
                  />
                ) : (
                  <PetalAtelierPreviewCard
                    key={item.id}
                    template={item}
                    content={previewContent}
                    selected={item.id === template.id}
                    onSelect={handleChoose}
                  />
                );
              })}
            </div>

            {/* Curated Palette Reference */}
            <div className="border-t border-[#E7D7C9] pt-4">
              <p className="text-xs font-medium text-[#6B5147]">
                {template.name} Palette
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {paletteEntries.map((swatch) => (
                  <div
                    key={swatch.label}
                    className="flex items-center gap-2 rounded-lg border border-[#E7D7C9] bg-[#FCF9F4] px-2.5 py-2"
                  >
                    <span
                      className="h-4 w-4 shrink-0 rounded-full border border-black/10"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span className="truncate text-[11px] text-[#6B5147]">
                      {swatch.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Utility Bar */}
      <div className="flex items-center justify-between gap-3 border-t border-[#E7D7C9] bg-[#F6EEE5] px-5 py-3.5 pb-safe">
        <button
          type="button"
          onClick={onResetDefaults}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium whitespace-nowrap text-[#7D6156] transition-colors hover:bg-[#EFE2D5] hover:text-[#6B5147]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Sample</span>
        </button>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#C7A56B] bg-[#8C4F50] px-5 py-2 text-xs font-medium whitespace-nowrap text-[#F6EEE5] transition-colors hover:bg-[#7A4243]"
        >
          Done Editing
        </button>
      </div>
    </aside>
  );
};
