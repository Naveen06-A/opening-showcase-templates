import React from 'react';
import { Check, Flame } from 'lucide-react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface LanternLotusPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const LanternLotusPreviewCard: React.FC<LanternLotusPreviewCardProps> = ({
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
          ? 'border-[#F7B955] bg-[#16294B] shadow-[0_12px_28px_rgba(6,13,26,0.48)] ring-1 ring-[#FFDF9E]/55'
          : 'border-[#F7B955]/30 bg-[#0E1C35]/95 hover:border-[#F7B955]/75'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden rounded-xl bg-[#0B172C]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} invitation preview`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />

        {/* Mini Safe-Area Names Above Glowing Lantern */}
        <div className="pointer-events-none absolute inset-x-[17%] top-[25%] bottom-[38%] flex flex-col items-center justify-center text-center">
          <span className="font-ui text-[7px] font-medium tracking-[0.22em] text-[#8E6230] uppercase">
            Lantern Night
          </span>
          <span className="font-editorial mt-1 text-[11px] leading-tight font-semibold tracking-[0.14em] text-[#352010] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-script text-[12px] leading-none text-[#B87424]">
            &amp;
          </span>
          <span className="font-editorial text-[11px] leading-tight font-semibold tracking-[0.14em] text-[#352010] uppercase">
            {content.partnerTwo}
          </span>
        </div>

        {selected && (
          <div className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#F7B955] text-[#0C1830] shadow-md">
            <Check className="h-3.5 w-3.5 stroke-[2.6]" />
          </div>
        )}
      </div>

      <div className="mt-2.5 px-1">
        <div className="flex items-center justify-between gap-1.5">
          <p className="font-editorial truncate text-[15px] font-semibold text-[#FAF0DA]">
            {template.name}
          </p>
          <Flame className="h-3.5 w-3.5 shrink-0 text-[#F7B955]" />
        </div>
        <p className="font-ui mt-0.5 truncate text-[11px] text-[#C5D2E4]">
          {template.subtitle}
        </p>
      </div>
    </button>
  );
};
