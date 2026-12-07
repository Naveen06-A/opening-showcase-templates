import React from 'react';
import { Check, Sun } from 'lucide-react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface SaharaSolsticePreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const SaharaSolsticePreviewCard: React.FC<SaharaSolsticePreviewCardProps> = ({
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
          ? 'border-[#C66B43] bg-[#FBF5EC] shadow-[0_12px_28px_rgba(145,74,40,0.22)] ring-1 ring-[#C66B43]/55'
          : 'border-[#DFC5AA] bg-[#F7EEE2]/95 hover:border-[#C66B43]/80'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden rounded-xl bg-[#EAD7C4]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} invitation preview`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />

        <div className="pointer-events-none absolute inset-x-[16%] top-[22%] bottom-[24%] flex flex-col items-center justify-center text-center">
          <span className="font-ui text-[7px] font-medium tracking-[0.22em] text-[#9A5A3A] uppercase">
            Desert Solstice
          </span>
          <span className="font-editorial mt-1 text-[11px] leading-tight font-semibold tracking-[0.14em] text-[#4B2F20] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-script text-[12px] leading-none text-[#B85B35]">
            &amp;
          </span>
          <span className="font-editorial text-[11px] leading-tight font-semibold tracking-[0.14em] text-[#4B2F20] uppercase">
            {content.partnerTwo}
          </span>
        </div>

        {selected && (
          <div className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#B85B35] text-[#FFFBF5] shadow-md">
            <Check className="h-3.5 w-3.5 stroke-[2.6]" />
          </div>
        )}
      </div>

      <div className="mt-2.5 px-1">
        <div className="flex items-center justify-between gap-1.5">
          <p className="font-editorial truncate text-[15px] font-semibold text-[#4B2F20]">
            {template.name}
          </p>
          <Sun className="h-3.5 w-3.5 shrink-0 text-[#C66B43]" />
        </div>
        <p className="font-ui mt-0.5 truncate text-[11px] text-[#7D5742]">
          {template.subtitle}
        </p>
      </div>
    </button>
  );
};
