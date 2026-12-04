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
  ARCANA_OF_TWO_TEMPLATE_ID,
  AZURE_HORIZON_TEMPLATE_ID,
  CHATEAU_GATES_TEMPLATE_ID,
  DOVE_DISPATCH_TEMPLATE_ID,
  EMERALD_IRIS_TEMPLATE_ID,
  GILDED_KEEPSAKE_TEMPLATE_ID,
  GRAND_OVERTURE_TEMPLATE_ID,
  HARMONIA_SONATA_TEMPLATE_ID,
  LANTERN_LOTUS_TEMPLATE_ID,
  LILAC_LUMIERE_TEMPLATE_ID,
  LUMIERE_CINEMA_TEMPLATE_ID,
  PETAL_ATELIER_TEMPLATE_ID,
  RIAD_ZELLIGE_TEMPLATE_ID,
  SAHARA_SOLSTICE_TEMPLATE_ID,
  VELVET_SOLITAIRE_TEMPLATE_ID,
} from './registry';
import { PetalAtelierOrigamiBloom } from './petal-atelier/PetalAtelierOrigamiBloom';
import { GildedKeepsakeFolio } from './gilded-keepsake/GildedKeepsakeFolio';
import { EmeraldIrisAperture } from './emerald-iris/EmeraldIrisAperture';
import { LilacLumiereCamera } from './lilac-lumiere/LilacLumiereCamera';
import { DoveDispatchFlight } from './dove-dispatch/DoveDispatchFlight';
import { VelvetSolitaireReveal } from './velvet-solitaire/VelvetSolitaireReveal';
import { AquaBloomReveal } from './aqua-bloom/AquaBloomReveal';
import { ChateauGatesReveal } from './chateau-gates/ChateauGatesReveal';
import { HarmoniaSonataReveal } from './harmonia-sonata/HarmoniaSonataReveal';
import { AzureHorizonReveal } from './azure-horizon/AzureHorizonReveal';
import { ArcanaOfTwoReveal } from './arcana-of-two/ArcanaOfTwoReveal';
import { LumiereCinemaReveal } from './lumiere-cinema/LumiereCinemaReveal';
import { LanternLotusReveal } from './lantern-lotus/LanternLotusReveal';
import { SaharaSolsticeReveal } from './sahara-solstice/SaharaSolsticeReveal';
import { RiadZelligeReveal } from './riad-zellige/RiadZelligeReveal';
import { GrandOvertureReveal } from './grand-overture/GrandOvertureReveal';

import { PetalAtelierPreviewCard } from './petal-atelier/PetalAtelierPreviewCard';
import { GildedKeepsakePreviewCard } from './gilded-keepsake/GildedKeepsakePreviewCard';
import { EmeraldIrisPreviewCard } from './emerald-iris/EmeraldIrisPreviewCard';
import { LilacLumierePreviewCard } from './lilac-lumiere/LilacLumierePreviewCard';
import { DoveDispatchPreviewCard } from './dove-dispatch/DoveDispatchPreviewCard';
import { VelvetSolitairePreviewCard } from './velvet-solitaire/VelvetSolitairePreviewCard';
import { AquaBloomPreviewCard } from './aqua-bloom/AquaBloomPreviewCard';
import { ChateauGatesPreviewCard } from './chateau-gates/ChateauGatesPreviewCard';
import { HarmoniaSonataPreviewCard } from './harmonia-sonata/HarmoniaSonataPreviewCard';
import { AzureHorizonPreviewCard } from './azure-horizon/AzureHorizonPreviewCard';
import { ArcanaOfTwoPreviewCard } from './arcana-of-two/ArcanaOfTwoPreviewCard';
import { LumiereCinemaPreviewCard } from './lumiere-cinema/LumiereCinemaPreviewCard';
import { LanternLotusPreviewCard } from './lantern-lotus/LanternLotusPreviewCard';
import { SaharaSolsticePreviewCard } from './sahara-solstice/SaharaSolsticePreviewCard';
import { RiadZelligePreviewCard } from './riad-zellige/RiadZelligePreviewCard';
import { GrandOverturePreviewCard } from './grand-overture/GrandOverturePreviewCard';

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
  const sharedProps = {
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
  };

  switch (template.id) {
    case LANTERN_LOTUS_TEMPLATE_ID:
      return <LanternLotusReveal key={template.id} {...sharedProps} />;
    case SAHARA_SOLSTICE_TEMPLATE_ID:
      return <SaharaSolsticeReveal key={template.id} {...sharedProps} />;
    case RIAD_ZELLIGE_TEMPLATE_ID:
      return <RiadZelligeReveal key={template.id} {...sharedProps} />;
    case GRAND_OVERTURE_TEMPLATE_ID:
      return <GrandOvertureReveal key={template.id} {...sharedProps} />;
    case ARCANA_OF_TWO_TEMPLATE_ID:
      return <ArcanaOfTwoReveal key={template.id} {...sharedProps} />;
    case LUMIERE_CINEMA_TEMPLATE_ID:
      return <LumiereCinemaReveal key={template.id} {...sharedProps} />;
    case CHATEAU_GATES_TEMPLATE_ID:
      return <ChateauGatesReveal key={template.id} {...sharedProps} />;
    case HARMONIA_SONATA_TEMPLATE_ID:
      return <HarmoniaSonataReveal key={template.id} {...sharedProps} />;
    case AZURE_HORIZON_TEMPLATE_ID:
      return <AzureHorizonReveal key={template.id} {...sharedProps} />;
    case AQUA_BLOOM_TEMPLATE_ID:
      return <AquaBloomReveal key={template.id} {...sharedProps} />;
    case VELVET_SOLITAIRE_TEMPLATE_ID:
      return <VelvetSolitaireReveal key={template.id} {...sharedProps} />;
    case DOVE_DISPATCH_TEMPLATE_ID:
      return <DoveDispatchFlight key={template.id} {...sharedProps} />;
    case LILAC_LUMIERE_TEMPLATE_ID:
      return <LilacLumiereCamera key={template.id} {...sharedProps} />;
    case EMERALD_IRIS_TEMPLATE_ID:
      return <EmeraldIrisAperture key={template.id} {...sharedProps} />;
    case GILDED_KEEPSAKE_TEMPLATE_ID:
      return <GildedKeepsakeFolio key={template.id} {...sharedProps} />;
    case PETAL_ATELIER_TEMPLATE_ID:
    default:
      return <PetalAtelierOrigamiBloom key={template.id} {...sharedProps} />;
  }
};

interface TemplatePreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

/**
 * Unified gallery card dispatcher so the mobile & desktop editor automatically
 * renders any registered template preview without duplicating switch logic.
 */
export const TemplatePreviewCard: React.FC<TemplatePreviewCardProps> = ({
  template,
  content,
  selected,
  onSelect,
}) => {
  const props = { template, content, selected, onSelect };
  switch (template.id) {
    case LANTERN_LOTUS_TEMPLATE_ID:
      return <LanternLotusPreviewCard {...props} />;
    case SAHARA_SOLSTICE_TEMPLATE_ID:
      return <SaharaSolsticePreviewCard {...props} />;
    case RIAD_ZELLIGE_TEMPLATE_ID:
      return <RiadZelligePreviewCard {...props} />;
    case GRAND_OVERTURE_TEMPLATE_ID:
      return <GrandOverturePreviewCard {...props} />;
    case ARCANA_OF_TWO_TEMPLATE_ID:
      return <ArcanaOfTwoPreviewCard {...props} />;
    case LUMIERE_CINEMA_TEMPLATE_ID:
      return <LumiereCinemaPreviewCard {...props} />;
    case CHATEAU_GATES_TEMPLATE_ID:
      return <ChateauGatesPreviewCard {...props} />;
    case HARMONIA_SONATA_TEMPLATE_ID:
      return <HarmoniaSonataPreviewCard {...props} />;
    case AZURE_HORIZON_TEMPLATE_ID:
      return <AzureHorizonPreviewCard {...props} />;
    case AQUA_BLOOM_TEMPLATE_ID:
      return <AquaBloomPreviewCard {...props} />;
    case VELVET_SOLITAIRE_TEMPLATE_ID:
      return <VelvetSolitairePreviewCard {...props} />;
    case DOVE_DISPATCH_TEMPLATE_ID:
      return <DoveDispatchPreviewCard {...props} />;
    case LILAC_LUMIERE_TEMPLATE_ID:
      return <LilacLumierePreviewCard {...props} />;
    case EMERALD_IRIS_TEMPLATE_ID:
      return <EmeraldIrisPreviewCard {...props} />;
    case GILDED_KEEPSAKE_TEMPLATE_ID:
      return <GildedKeepsakePreviewCard {...props} />;
    case PETAL_ATELIER_TEMPLATE_ID:
    default:
      return <PetalAtelierPreviewCard {...props} />;
  }
};
