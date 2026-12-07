import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';
import { AquaLotusCrest, AquaRippleDivider } from './AquaBloomArtwork';

interface AquaBloomPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

/**
 * Static watercolour & ripple stationery preview for Aqua Bloom in the template gallery.
 */
export const AquaBloomPreviewCard: React.FC<AquaBloomPreviewCardProps> = ({
  template,
  content,
  selected,
  onSelect,
}) => {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`group relative flex w-full flex-col overflow-hidden rounded-2xl border text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F9697] ${
        selected
          ? 'border-[#5CA4A4] bg-[#EFF8F7] shadow-[0_10px_28px_rgba(22,60,64,0.16)]'
          : 'border-[#CFE3E2] bg-[#F8FCFB] hover:border-[#6FB2B2]'
      }`}
    >
      <div className="relative aspect-[9/11] w-full overflow-hidden bg-[#DFEEED]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} — ${template.subtitle} static stationery preview`}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
        />

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(252,250,246,0.34) 0%, rgba(235,246,245,0.12) 64%, rgba(22,60,64,0.12) 100%)',
          }}
        />

        {/* Mini stationery typography centered cleanly inside the scalloped porcelain card */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-7 text-center">
          <AquaLotusCrest className="h-9 w-9 opacity-95" />
          <p className="font-editorial mt-1 text-base font-semibold tracking-[0.14em] text-[#163C40] uppercase">
            {content.partnerOne}
          </p>
          <span className="font-script -my-1 text-lg text-[#D97362]">&amp;</span>
          <p className="font-editorial text-base font-semibold tracking-[0.14em] text-[#163C40] uppercase">
            {content.partnerTwo}
          </p>
          <AquaRippleDivider className="my-1.5 h-3 w-24" />
          <p className="font-editorial text-[11px] font-medium text-[#3C6164]">
            {content.weddingDate}
          </p>
        </div>
      </div>

      {/* Clean unboxed editorial metadata footer */}
      <div className="flex items-start justify-between gap-3 px-4 py-3.5">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[11px] text-[#4E8586]">
            <span>{template.collection}</span>
            <span aria-hidden="true">·</span>
            <span>{template.aspectRatio}</span>
          </div>
          <h4 className="font-editorial mt-0.5 truncate text-lg font-semibold text-[#163C40]">
            {template.name}
          </h4>
          <p className="truncate text-xs text-[#4C6D70]">{template.subtitle}</p>
        </div>

        <span
          className={`shrink-0 pt-1 text-xs font-medium whitespace-nowrap ${
            selected ? 'text-[#2B6E70]' : 'text-[#6A888B]'
          }`}
        >
          {selected ? 'Active' : 'Select'}
        </span>
      </div>
    </button>
  );
};
