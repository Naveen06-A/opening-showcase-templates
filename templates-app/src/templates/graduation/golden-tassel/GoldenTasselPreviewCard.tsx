import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface GoldenTasselPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const GoldenTasselPreviewCard: React.FC<GoldenTasselPreviewCardProps> = ({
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
          ? 'border-[#C6922B] bg-[#FAF5E8] shadow-[0_14px_30px_rgba(198,146,43,0.24)] ring-2 ring-[#C6922B]/55'
          : 'border-[#DFCCA4] bg-white hover:border-[#C6922B]/70'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#EFE5D0]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} graduation invitation preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-[16%] top-[27%] bottom-[34%] flex flex-col items-center justify-center text-center">
          <span className="font-ui text-[7px] font-bold tracking-[0.22em] text-[#9E6E16] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial mt-1 text-[11px] leading-tight font-bold tracking-[0.06em] text-[#241D14] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-ui mt-0.5 line-clamp-1 text-[7px] font-semibold tracking-[0.08em] text-[#8F641B] uppercase">
            {content.partnerTwo}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="font-editorial truncate text-sm font-semibold text-[#241D14]">
            {template.name}
          </p>
          <p className="truncate text-[11px] text-[#78664E]">
            {template.subtitle}
          </p>
        </div>
        {selected && (
          <span className="shrink-0 text-[10px] font-bold tracking-[0.1em] text-[#B88320] uppercase">
            Active
          </span>
        )}
      </div>
    </button>
  );
};
