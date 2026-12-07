import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface StainedHeartPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const StainedHeartPreviewCard: React.FC<StainedHeartPreviewCardProps> = ({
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
          ? 'border-[#DBB25C] bg-[#2D1017] shadow-[0_14px_30px_rgba(219,178,92,0.22)] ring-2 ring-[#DBB25C]/70'
          : 'border-[#54242E] bg-[#220B10] hover:border-[#DBB25C]/75'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#17060A]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} anniversary invitation preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          style={{ transform: 'rotate(-1.8deg)' }}
          className="pointer-events-none absolute inset-x-[17%] top-[44%] bottom-[22%] flex flex-col items-center justify-center text-center"
        >
          <span className="font-ui text-[7px] font-bold tracking-[0.24em] text-[#8E1D2B] uppercase drop-shadow-[0_1px_4px_rgba(255,248,232,0.9)]">
            {content.monogram}
          </span>
          <span className="font-editorial mt-0.5 text-[11px] leading-tight font-bold tracking-[0.12em] text-[#2F0D13] uppercase drop-shadow-[0_1px_5px_rgba(255,248,232,0.92)]">
            {content.partnerOne}
          </span>
          <span className="font-script text-[10px] leading-none text-[#8E1D2B]">
            &amp;
          </span>
          <span className="font-editorial text-[11px] leading-tight font-bold tracking-[0.12em] text-[#2F0D13] uppercase drop-shadow-[0_1px_5px_rgba(255,248,232,0.92)]">
            {content.partnerTwo}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="font-editorial truncate text-sm font-semibold text-[#FBF3E4]">
            {template.name}
          </p>
          <p className="truncate text-[11px] text-[#C8A893]">
            {template.subtitle}
          </p>
        </div>
        {selected && (
          <span className="shrink-0 text-[10px] font-bold tracking-[0.1em] text-[#F2CE7D] uppercase">
            Active
          </span>
        )}
      </div>
    </button>
  );
};
