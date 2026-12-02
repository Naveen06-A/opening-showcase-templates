import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
  OpeningPhase,
  RsvpSubmission,
  SupportedLanguage,
} from '../types/invitation';
import {
  AQUA_BLOOM_TEMPLATE_ID,
  DOVE_DISPATCH_TEMPLATE_ID,
  EMERALD_IRIS_TEMPLATE_ID,
  GILDED_KEEPSAKE_TEMPLATE_ID,
  LILAC_LUMIERE_TEMPLATE_ID,
  PETAL_ATELIER_TEMPLATE_ID,
  VELVET_SOLITAIRE_TEMPLATE_ID,
} from './registry';
import { PetalAtelierOrigamiBloom } from './petal-atelier/PetalAtelierOrigamiBloom';
import { GildedKeepsakeFolio } from './gilded-keepsake/GildedKeepsakeFolio';
import { EmeraldIrisAperture } from './emerald-iris/EmeraldIrisAperture';
import { LilacLumiereCamera } from './lilac-lumiere/LilacLumiereCamera';
import { DoveDispatchFlight } from './dove-dispatch/DoveDispatchFlight';
import { VelvetSolitaireReveal } from './velvet-solitaire/VelvetSolitaireReveal';
import { AquaBloomReveal } from './aqua-bloom/AquaBloomReveal';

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
    case AQUA_BLOOM_TEMPLATE_ID:
      return (
        <AquaBloomReveal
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
    case VELVET_SOLITAIRE_TEMPLATE_ID:
      return (
        <VelvetSolitaireReveal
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
    case DOVE_DISPATCH_TEMPLATE_ID:
      return (
        <DoveDispatchFlight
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
    case LILAC_LUMIERE_TEMPLATE_ID:
      return (
        <LilacLumiereCamera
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
