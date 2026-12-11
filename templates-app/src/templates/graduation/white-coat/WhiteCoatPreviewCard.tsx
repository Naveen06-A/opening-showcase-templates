import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface WhiteCoatPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const WhiteCoatPreviewCard: React.FC<WhiteCoatPreviewCardProps> = ({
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
          ? 'border-[#2CE3EA] bg-[#103040] shadow-[0_14px_30px_rgba(44,227,234,0.24)] ring-2 ring-[#2CE3EA]/50'
          : 'border-[#1E4658] bg-[#0B2330] hover:border-[#2CE3EA]/70'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#061822]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} medical graduation invitation preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-[17%] top-[30%] bottom-[32%] flex flex-col items-center justify-center text-center">
          <span className="font-ui text-[7px] font-bold tracking-[0.22em] text-[#167A85] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial mt-1 text-[11px] leading-tight font-bold tracking-[0.06em] text-[#0A2431] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-ui mt-0.5 line-clamp-1 text-[7px] font-semibold tracking-[0.08em] text-[#A27922] uppercase">
            {content.partnerTwo}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="font-editorial truncate text-sm font-semibold text-[#F7F5EE]">
            {template.name}
          </p>
          <p className="truncate text-[11px] text-[#9BC0CC]">
            {template.subtitle}
          </p>
        </div>
        {selected && (
          <span className="shrink-0 text-[10px] font-bold tracking-[0.1em] text-[#2CE3EA] uppercase">
            Active
          </span>
        )}
      </div>
    </button>
  );
};
