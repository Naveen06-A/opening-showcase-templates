import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface SugarAtelierPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const SugarAtelierPreviewCard: React.FC<SugarAtelierPreviewCardProps> = ({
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
          ? 'border-[#C43E67] bg-[#FFF4F7] shadow-[0_14px_30px_rgba(196,62,103,0.22)] ring-2 ring-[#E89EB5]'
          : 'border-[#F0C3D0] bg-white hover:border-[#D66B88]'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#FCE3EA]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} birthday invitation preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-[27%] top-[20%] bottom-[48.5%] flex flex-col items-center justify-center text-center">
          <span className="font-ui text-[7px] font-bold tracking-[0.22em] text-[#B8385E] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial mt-0.5 text-[11px] font-bold tracking-[0.12em] text-[#3D1C12] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-script text-[10px] text-[#C43E67]">
            {content.partnerTwo}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="font-editorial truncate text-sm font-semibold text-[#452016]">
            {template.name}
          </p>
          <p className="truncate text-[11px] text-[#8E574C]">
            {template.subtitle}
          </p>
        </div>
        {selected && (
          <span className="shrink-0 rounded-full bg-[#C43E67] px-2 py-0.5 text-[10px] font-semibold text-white">
            Active
          </span>
        )}
      </div>
    </button>
  );
};
