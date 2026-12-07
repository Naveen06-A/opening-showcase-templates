import React from 'react';
import { Check, Music } from 'lucide-react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface GrandOverturePreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const GrandOverturePreviewCard: React.FC<GrandOverturePreviewCardProps> = ({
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
          ? 'border-[#E2BC6C] bg-[#421019] shadow-[0_12px_28px_rgba(22,3,7,0.52)] ring-1 ring-[#F3D792]/60'
          : 'border-[#E2BC6C]/30 bg-[#2C0910]/95 hover:border-[#E2BC6C]/75'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden rounded-xl bg-[#26080D]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} invitation preview`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />

        <div className="pointer-events-none absolute inset-x-[16%] top-[23%] bottom-[23%] flex flex-col items-center justify-center text-center">
          <span className="font-ui text-[7px] font-medium tracking-[0.22em] text-[#8E2A35] uppercase">
            Royal Opera
          </span>
          <span className="font-editorial mt-1 text-[11px] leading-tight font-semibold tracking-[0.14em] text-[#3A0C14] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-script text-[12px] leading-none text-[#A37425]">
            &amp;
          </span>
          <span className="font-editorial text-[11px] leading-tight font-semibold tracking-[0.14em] text-[#3A0C14] uppercase">
            {content.partnerTwo}
          </span>
        </div>

        {selected && (
          <div className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#E2BC6C] text-[#26080D] shadow-md">
            <Check className="h-3.5 w-3.5 stroke-[2.6]" />
          </div>
        )}
      </div>

      <div className="mt-2.5 px-1">
        <div className="flex items-center justify-between gap-1.5">
          <p className="font-editorial truncate text-[15px] font-semibold text-[#FAF2E3]">
            {template.name}
          </p>
          <Music className="h-3.5 w-3.5 shrink-0 text-[#E2BC6C]" />
        </div>
        <p className="font-ui mt-0.5 truncate text-[11px] text-[#DEC8A8]">
          {template.subtitle}
        </p>
      </div>
    </button>
  );
};
