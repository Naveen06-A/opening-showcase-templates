import React from 'react';
import { Check, Compass } from 'lucide-react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface RiadZelligePreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const RiadZelligePreviewCard: React.FC<RiadZelligePreviewCardProps> = ({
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
          ? 'border-[#1A4B84] bg-[#FBF7F0] shadow-[0_12px_28px_rgba(26,75,132,0.22)] ring-1 ring-[#E3A02B]/70'
          : 'border-[#D6C8B4] bg-[#F7F1E7]/95 hover:border-[#1A4B84]/75'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden rounded-xl bg-[#E2E9F2]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} invitation preview`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />

        <div className="pointer-events-none absolute inset-x-[17%] top-[26%] bottom-[24%] flex flex-col items-center justify-center text-center">
          <span className="font-ui text-[7px] font-medium tracking-[0.22em] text-[#C45735] uppercase">
            Marrakech Riad
          </span>
          <span className="font-editorial mt-1 text-[11px] leading-tight font-semibold tracking-[0.14em] text-[#173252] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-script text-[12px] leading-none text-[#D83C74]">
            &amp;
          </span>
          <span className="font-editorial text-[11px] leading-tight font-semibold tracking-[0.14em] text-[#173252] uppercase">
            {content.partnerTwo}
          </span>
        </div>

        {selected && (
          <div className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#1A4B84] text-[#FBF7F0] shadow-md">
            <Check className="h-3.5 w-3.5 stroke-[2.6]" />
          </div>
        )}
      </div>

      <div className="mt-2.5 px-1">
        <div className="flex items-center justify-between gap-1.5">
          <p className="font-editorial truncate text-[15px] font-semibold text-[#173252]">
            {template.name}
          </p>
          <Compass className="h-3.5 w-3.5 shrink-0 text-[#E3A02B]" />
        </div>
        <p className="font-ui mt-0.5 truncate text-[11px] text-[#566E88]">
          {template.subtitle}
        </p>
      </div>
    </button>
  );
};
