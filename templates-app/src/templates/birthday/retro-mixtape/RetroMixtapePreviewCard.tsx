import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface RetroMixtapePreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const RetroMixtapePreviewCard: React.FC<RetroMixtapePreviewCardProps> = ({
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
          ? 'border-[#F3B552] bg-[#2C1E16] shadow-[0_14px_30px_rgba(226,115,50,0.28)] ring-2 ring-[#E27332]'
          : 'border-[#543D2D] bg-[#221710] hover:border-[#F3B552]/70'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#1B120D]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} birthday invitation preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-[15%] top-[36.5%] bottom-[32%] flex flex-col items-center justify-center text-center">
          <span className="font-ui text-[7px] font-bold tracking-[0.22em] text-[#1C6F74] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial mt-0.5 text-[12px] font-bold tracking-[0.14em] text-[#2C1B12] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-ui text-[8px] font-semibold tracking-[0.18em] text-[#C8561F] uppercase">
            {content.partnerTwo}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="font-editorial truncate text-sm font-semibold text-[#FAF1DC]">
            {template.name}
          </p>
          <p className="truncate text-[11px] text-[#C9AE8B]">
            {template.subtitle}
          </p>
        </div>
        {selected && (
          <span className="shrink-0 rounded-full bg-[#E27332] px-2 py-0.5 text-[10px] font-semibold text-white">
            Active
          </span>
        )}
      </div>
    </button>
  );
};
