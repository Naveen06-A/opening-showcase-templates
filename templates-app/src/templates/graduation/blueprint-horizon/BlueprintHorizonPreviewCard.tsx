import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface BlueprintHorizonPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const BlueprintHorizonPreviewCard: React.FC<
  BlueprintHorizonPreviewCardProps
> = ({ template, content, selected, onSelect }) => {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border text-left transition-all duration-300 ${
        selected
          ? 'border-[#C86428] bg-[#FAF9F6] shadow-[0_14px_30px_rgba(200,100,40,0.2)] ring-2 ring-[#C86428]/50'
          : 'border-[#D4CFC6] bg-white hover:border-[#C86428]/70'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#E5E3DD]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} architectural graduation invitation preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-[15%] top-[27%] bottom-[38%] flex flex-col items-center justify-center text-center">
          <span className="font-mono text-[7px] font-bold tracking-[0.2em] text-[#C86428] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial mt-1 text-[11px] leading-tight font-bold tracking-[0.06em] text-[#1E293B] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-ui mt-0.5 line-clamp-1 text-[7px] font-semibold tracking-[0.08em] text-[#C86428] uppercase">
            {content.partnerTwo}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="font-editorial truncate text-sm font-semibold text-[#1E293B]">
            {template.name}
          </p>
          <p className="truncate text-[11px] text-[#64748B]">
            {template.subtitle}
          </p>
        </div>
        {selected && (
          <span className="shrink-0 text-[10px] font-bold tracking-[0.1em] text-[#C86428] uppercase">
            Active
          </span>
        )}
      </div>
    </button>
  );
};
