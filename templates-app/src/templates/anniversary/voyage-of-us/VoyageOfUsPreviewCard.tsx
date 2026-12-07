import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface VoyageOfUsPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const VoyageOfUsPreviewCard: React.FC<VoyageOfUsPreviewCardProps> = ({
  template,
  content,
  selected,
  onSelect,
}) => {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border text-left transition-all duration-300 ${
        selected
          ? 'border-[#1E737D] bg-[#F4FAF9] shadow-[0_14px_30px_rgba(30,115,125,0.22)] ring-2 ring-[#1E737D]/55'
          : 'border-[#D6CEBC] bg-white hover:border-[#1E737D]/70'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#1D4E59]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} anniversary invitation preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-[23%] top-[25%] bottom-[40%] flex flex-col items-center justify-center text-center">
          <span className="font-ui text-[7px] font-bold tracking-[0.22em] text-[#C94B3E] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial mt-0.5 text-[11px] leading-tight font-bold tracking-[0.1em] text-[#1D3A42] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-script text-[10px] leading-none text-[#C94B3E]">
            &amp;
          </span>
          <span className="font-editorial text-[11px] leading-tight font-bold tracking-[0.1em] text-[#1D3A42] uppercase">
            {content.partnerTwo}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="font-editorial truncate text-sm font-semibold text-[#1D3A42]">
            {template.name}
          </p>
          <p className="truncate text-[11px] text-[#5B7277]">
            {template.subtitle}
          </p>
        </div>
        {selected && (
          <span className="shrink-0 text-[10px] font-bold tracking-[0.1em] text-[#1E737D] uppercase">
            Active
          </span>
        )}
      </div>
    </button>
  );
};
