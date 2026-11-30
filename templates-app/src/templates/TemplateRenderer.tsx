import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
  OpeningPhase,
  RsvpSubmission,
  SupportedLanguage,
} from '../types/invitation';
import {
  EMERALD_IRIS_TEMPLATE_ID,
  GILDED_KEEPSAKE_TEMPLATE_ID,
  PETAL_ATELIER_TEMPLATE_ID,
} from './registry';
import { EmeraldIrisAperture } from './emerald-iris/EmeraldIrisAperture';
import { PetalAtelierOrigamiBloom } from './petal-atelier/PetalAtelierOrigamiBloom';
import { GildedKeepsakeFolio } from './gilded-keepsake/GildedKeepsakeFolio';

interface TemplateRendererProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  replayKey: number;
  skipOpening?: boolean;
  onOpenRsvp: () => void;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
  onPhaseChange?: (phase: OpeningPhase) => void;
  topLeftSlot?: React.ReactNode;
}

/**
 * Isolated template renderer that dispatches by unique template ID so each
 * template maintains independent animations, styling, and video handoffs.
 */
export const TemplateRenderer: React.FC<TemplateRendererProps> = ({
  template,
  content,
  replayKey,
  skipOpening,
  onOpenRsvp,
  onSubmitRsvp,
  onChangeLanguage,
  onReplayOpening,
  onPhaseChange,
  topLeftSlot,
}) => {
  switch (template.id) {
    case EMERALD_IRIS_TEMPLATE_ID:
      return (
        <EmeraldIrisAperture
          key={template.id}
          template={template}
          content={content}
          replayKey={replayKey}
          skipOpening={skipOpening}
          onOpenRsvp={onOpenRsvp}
          onSubmitRsvp={onSubmitRsvp}
          onChangeLanguage={onChangeLanguage}
          onReplayOpening={onReplayOpening}
          onPhaseChange={onPhaseChange}
          topLeftSlot={topLeftSlot}
        />
      );
    case GILDED_KEEPSAKE_TEMPLATE_ID:
      return (
        <GildedKeepsakeFolio
          key={template.id}
          template={template}
          content={content}
          replayKey={replayKey}
          skipOpening={skipOpening}
          onOpenRsvp={onOpenRsvp}
          onSubmitRsvp={onSubmitRsvp}
          onChangeLanguage={onChangeLanguage}
          onReplayOpening={onReplayOpening}
          onPhaseChange={onPhaseChange}
          topLeftSlot={topLeftSlot}
        />
      );
    case PETAL_ATELIER_TEMPLATE_ID:
    default:
      return (
        <PetalAtelierOrigamiBloom
          key={template.id}
          template={template}
          content={content}
          replayKey={replayKey}
          skipOpening={skipOpening}
          onOpenRsvp={onOpenRsvp}
          onSubmitRsvp={onSubmitRsvp}
          onChangeLanguage={onChangeLanguage}
          onReplayOpening={onReplayOpening}
          onPhaseChange={onPhaseChange}
          topLeftSlot={topLeftSlot}
        />
      );
  }
};
