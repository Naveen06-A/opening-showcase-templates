import React from 'react';
import { Check, Film } from 'lucide-react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface LumiereCinemaPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const LumiereCinemaPreviewCard: React.FC<LumiereCinemaPreviewCardProps> = ({
  template,
  content,
  selected,
  onSelect,
}) => {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group relative w-full cursor-pointer overflow-hidden rounded-2xl border p-2.5 text-left transition-all duration-300 ${
        selected
          ? 'border-[#C4A47C] bg-[#24363F] shadow-[0_12px_28px_rgba(18,30,36,0.34)] ring-1 ring-[#F2B8B8]/50'
          : 'border-[#4A6873]/40 bg-[#1D2C34]/95 hover:border-[#C4A47C]/80'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden rounded-xl bg-[#2B3E47]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} invitation preview`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />

        {/* Mini Safe-Area Premiere Names Preview */}
        <div className="pointer-events-none absolute inset-x-[17%] top-[24%] bottom-[22%] flex flex-col items-center justify-center text-center">
          <span className="font-ui text-[7px] font-medium tracking-[0.22em] text-[#6E5C50] uppercase">
            Premiere
          </span>
          <span className="font-editorial mt-1 text-[11px] leading-tight font-semibold tracking-[0.14em] text-[#2A3C45] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-script text-[12px] leading-none text-[#A77E58]">
            &amp;
          </span>
          <span className="font-editorial text-[11px] leading-tight font-semibold tracking-[0.14em] text-[#2A3C45] uppercase">
            {content.partnerTwo}
          </span>
          <span className="font-ui mt-1.5 text-[6.5px] tracking-[0.12em] text-[#5B6F78] uppercase">
            {content.venueLocation}
          </span>
        </div>

        {/* Selected indicator */}
        {selected && (
          <div className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#C4A47C] text-[#1A2830] shadow-md">
            <Check className="h-3.5 w-3.5 stroke-[2.6]" />
          </div>
        )}
      </div>

      <div className="mt-2.5 px-1">
        <div className="flex items-center justify-between gap-1.5">
          <p className="font-editorial truncate text-[15px] font-semibold text-[#FAF6F1]">
            {template.name}
          </p>
          <Film className="h-3.5 w-3.5 shrink-0 text-[#F2B8B8]" />
        </div>
        <p className="font-ui mt-0.5 truncate text-[11px] text-[#C8D8DE]">
          {template.subtitle}
        </p>
      </div>
    </button>
  );
};
