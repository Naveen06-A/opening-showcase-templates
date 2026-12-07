import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface JungleSafariPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const JungleSafariPreviewCard: React.FC<JungleSafariPreviewCardProps> = ({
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
          ? 'border-[#2D6A4F] bg-[#F7F1DD] shadow-[0_14px_30px_rgba(45,106,79,0.22)] ring-2 ring-[#E89B2D]'
          : 'border-[#DFD2AE] bg-[#FBF7E9] hover:border-[#2D6A4F]/70'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#264D39]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} birthday invitation preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Calibrated Center Parchment Safe Area (between Elephant/Lion & Giraffe/Zebra) */}
        <div className="pointer-events-none absolute inset-x-[16%] top-[39.5%] bottom-[31.5%] flex flex-col items-center justify-center text-center">
          <span className="font-ui text-[6.5px] font-bold tracking-[0.2em] text-[#2D6A4F] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial text-[13px] leading-tight font-bold tracking-[0.12em] text-[#3B2614] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-ui text-[7.5px] font-bold tracking-[0.2em] text-[#C87616] uppercase">
            {content.partnerTwo}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="font-editorial truncate text-sm font-semibold text-[#2A3B28]">
            {template.name}
          </p>
          <p className="truncate text-[11px] text-[#667359]">
            {template.subtitle}
          </p>
        </div>
        {selected && (
          <span className="shrink-0 rounded-full bg-[#2D6A4F] px-2 py-0.5 text-[10px] font-semibold text-[#FFFDF5]">
            Active
          </span>
        )}
      </div>
    </button>
  );
};
