import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';
import { ChateauLilyCrest } from './ChateauGatesArtwork';

interface ChateauGatesPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const ChateauGatesPreviewCard: React.FC<
  ChateauGatesPreviewCardProps
> = ({ template, content, selected, onSelect }) => {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E725E] ${
        selected
          ? 'border-[#4E725E] bg-[#F5F8F4] shadow-[0_10px_28px_rgba(36,56,46,0.16)]'
          : 'border-[#D4DFD3] bg-[#FCFDFB] hover:border-[#8CA897]'
      }`}
    >
      <div className="relative aspect-[9/12] w-full overflow-hidden bg-[#E9EDE8]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} French estate lily invitation preview`}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-9 text-center"
          aria-hidden="true"
        >
          <ChateauLilyCrest className="h-7 w-7 opacity-90" />
          <span className="font-ui mt-1 text-[8px] font-semibold tracking-[0.22em] text-[#4E725E] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial mt-1.5 text-[15px] font-semibold leading-tight tracking-[0.14em] text-[#24382E] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-script -my-0.5 text-[15px] text-[#B89352]">
            &amp;
          </span>
          <span className="font-editorial text-[15px] font-semibold leading-tight tracking-[0.14em] text-[#24382E] uppercase">
            {content.partnerTwo}
          </span>
          <span className="font-editorial mt-2 text-[10px] font-medium text-[#3F5C4D]">
            {content.weddingDate}
          </span>
          <span className="font-ui mt-0.5 text-[8px] tracking-[0.12em] text-[#6B8073] uppercase">
            {content.venueName}
          </span>
        </div>
      </div>

      <div className="flex items-start justify-between gap-3 px-4 py-3.5">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[11px] text-[#5B7567]">
            <span>{template.collection}</span>
            <span aria-hidden="true">·</span>
            <span>{template.subtitle}</span>
          </div>
          <h4 className="font-editorial mt-0.5 truncate text-lg font-semibold text-[#24382E]">
            {template.name}
          </h4>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5A6E63]">
            {template.description}
          </p>
        </div>

        <span
          className={`mt-1 shrink-0 text-xs font-semibold ${
            selected ? 'text-[#385746]' : 'text-[#738A7D]'
          }`}
        >
          {selected ? 'Active' : 'Use'}
        </span>
      </div>
    </button>
  );
};
