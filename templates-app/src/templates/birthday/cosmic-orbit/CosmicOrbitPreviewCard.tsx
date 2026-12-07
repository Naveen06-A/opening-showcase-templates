import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface CosmicOrbitPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const CosmicOrbitPreviewCard: React.FC<CosmicOrbitPreviewCardProps> = ({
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
          ? 'border-[#38E8FF] bg-[#160D33] shadow-[0_14px_30px_rgba(56,232,255,0.28)] ring-2 ring-[#E639B5]'
          : 'border-[#3A2766] bg-[#110826] hover:border-[#38E8FF]/70'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#090418]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} birthday invitation preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-[21%] top-[21.5%] bottom-[63%] flex flex-col items-center justify-center rounded-lg bg-[#09041B]/50 text-center backdrop-blur-[1px]">
          <span className="font-ui text-[6.5px] font-bold tracking-[0.22em] text-[#5CF0FF] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial text-[11px] font-bold tracking-[0.14em] text-white uppercase">
            {content.partnerOne}
          </span>
          <span className="font-ui text-[7.5px] font-semibold tracking-[0.2em] text-[#FF8BE0] uppercase">
            {content.partnerTwo}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="font-editorial truncate text-sm font-semibold text-[#F4F7FF]">
            {template.name}
          </p>
          <p className="truncate text-[11px] text-[#9EAAD8]">
            {template.subtitle}
          </p>
        </div>
        {selected && (
          <span className="shrink-0 rounded-full bg-[#E639B5] px-2 py-0.5 text-[10px] font-semibold text-white">
            Active
          </span>
        )}
      </div>
    </button>
  );
};
