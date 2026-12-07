import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';
import { GoldenHarpCrest } from './HarmoniaSonataArtwork';

interface HarmoniaSonataPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const HarmoniaSonataPreviewCard: React.FC<
  HarmoniaSonataPreviewCardProps
> = ({ template, content, selected, onSelect }) => {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B94726] ${
        selected
          ? 'border-[#C99648] bg-[#FCF7F1] shadow-[0_10px_28px_rgba(71,37,24,0.16)]'
          : 'border-[#E5CFAF] bg-[#FFFDF9] hover:border-[#C99648]'
      }`}
    >
      <div className="relative aspect-[9/12] w-full overflow-hidden bg-[#F2E5D8]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} porcelain music box and crimson lily invitation preview`}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-9 text-center"
          aria-hidden="true"
        >
          <GoldenHarpCrest className="h-7 w-7 opacity-95" />
          <span className="font-ui mt-1 text-[8px] font-semibold tracking-[0.22em] text-[#B94726] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial mt-1.5 text-[15px] font-semibold leading-tight tracking-[0.14em] text-[#472518] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-script -my-0.5 text-[15px] text-[#C99648]">
            &amp;
          </span>
          <span className="font-editorial text-[15px] font-semibold leading-tight tracking-[0.14em] text-[#472518] uppercase">
            {content.partnerTwo}
          </span>
          <span className="font-editorial mt-2 text-[10px] font-medium text-[#6F402B]">
            {content.weddingDate}
          </span>
          <span className="font-ui mt-0.5 text-[8px] tracking-[0.12em] text-[#B94726] uppercase">
            {content.venueName}
          </span>
        </div>
      </div>

      <div className="flex items-start justify-between gap-3 px-4 py-3.5">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[11px] text-[#8D5F49]">
            <span>{template.collection}</span>
            <span aria-hidden="true">·</span>
            <span>{template.subtitle}</span>
          </div>
          <h4 className="font-editorial mt-0.5 truncate text-lg font-semibold text-[#472518]">
            {template.name}
          </h4>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#6F402B]">
            {template.description}
          </p>
        </div>

        <span
          className={`mt-1 shrink-0 text-xs font-semibold ${
            selected ? 'text-[#B94726]' : 'text-[#9B7258]'
          }`}
        >
          {selected ? 'Active' : 'Use'}
        </span>
      </div>
    </button>
  );
};
