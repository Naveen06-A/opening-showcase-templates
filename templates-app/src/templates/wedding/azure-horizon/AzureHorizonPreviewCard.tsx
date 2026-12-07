import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';
import { AzureCompassCrest } from './AzureHorizonArtwork';

interface AzureHorizonPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const AzureHorizonPreviewCard: React.FC<
  AzureHorizonPreviewCardProps
> = ({ template, content, selected, onSelect }) => {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EA5] ${
        selected
          ? 'border-[#3B6EA5] bg-[#F4F9FD] shadow-[0_10px_28px_rgba(26,52,82,0.16)]'
          : 'border-[#C8DBEC] bg-[#FFFFFF] hover:border-[#8FB2D4]'
      }`}
    >
      <div className="relative aspect-[9/12] w-full overflow-hidden bg-[#E3EDF5]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} Mediterranean powder-blue hydrangea invitation preview`}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-9 text-center"
          aria-hidden="true"
        >
          <AzureCompassCrest className="h-7 w-7 opacity-90" />
          <span className="font-ui mt-1 text-[8px] font-semibold tracking-[0.22em] text-[#3B6EA5] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial mt-1.5 text-[15px] font-semibold leading-tight tracking-[0.14em] text-[#1A3452] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-script -my-0.5 text-[15px] text-[#5B8CC2]">
            &amp;
          </span>
          <span className="font-editorial text-[15px] font-semibold leading-tight tracking-[0.14em] text-[#1A3452] uppercase">
            {content.partnerTwo}
          </span>
          <span className="font-editorial mt-2 text-[10px] font-medium text-[#3C5978]">
            {content.weddingDate}
          </span>
          <span className="font-ui mt-0.5 text-[8px] tracking-[0.12em] text-[#3B6EA5] uppercase">
            {content.venueName}
          </span>
        </div>
      </div>

      <div className="flex items-start justify-between gap-3 px-4 py-3.5">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[11px] text-[#5A7896]">
            <span>{template.collection}</span>
            <span aria-hidden="true">·</span>
            <span>{template.subtitle}</span>
          </div>
          <h4 className="font-editorial mt-0.5 truncate text-lg font-semibold text-[#1A3452]">
            {template.name}
          </h4>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#4C6987]">
            {template.description}
          </p>
        </div>

        <span
          className={`mt-1 shrink-0 text-xs font-semibold ${
            selected ? 'text-[#285485]' : 'text-[#6A88A8]'
          }`}
        >
          {selected ? 'Active' : 'Use'}
        </span>
      </div>
    </button>
  );
};
