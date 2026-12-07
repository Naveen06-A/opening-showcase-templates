import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface ArcanaOfTwoPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const ArcanaOfTwoPreviewCard: React.FC<ArcanaOfTwoPreviewCardProps> = ({
  template,
  content,
  selected,
  onSelect,
}) => {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border p-3 text-left transition-all ${
        selected
          ? 'border-[#E0B866] bg-[#291333] shadow-[0_10px_28px_rgba(14,4,18,0.45)]'
          : 'border-[#E0B866]/30 bg-[#1F0D27] hover:border-[#E0B866]/70'
      }`}
    >
      <div className="relative h-28 w-[64px] shrink-0 overflow-hidden rounded-xl border border-[#E0B866]/65 bg-[#190B1F]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} tarot invitation preview`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-x-1.5 top-[34%] flex flex-col items-center text-center">
          <span className="font-editorial text-[6px] font-semibold tracking-[0.06em] text-[#3B1F2E]">
            {content.partnerOne}
          </span>
          <span className="font-script text-[7px] leading-none text-[#A37328]">
            &amp;
          </span>
          <span className="font-editorial text-[6px] font-semibold tracking-[0.06em] text-[#3B1F2E]">
            {content.partnerTwo}
          </span>
        </div>
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-editorial truncate text-base font-semibold text-[#FAF0DC]">
            {template.name}
          </h4>
          {selected && (
            <span className="font-ui shrink-0 text-[10px] font-semibold tracking-[0.12em] text-[#F0CE84] uppercase">
              Active
            </span>
          )}
        </div>
        <p className="font-ui mt-0.5 text-[11px] font-medium text-[#E0B866]">
          {template.subtitle}
        </p>
        <p className="font-ui mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#D8C7AE]">
          {template.description}
        </p>
      </div>
    </button>
  );
};
