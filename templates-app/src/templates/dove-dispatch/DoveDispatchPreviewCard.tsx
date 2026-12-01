import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../types/invitation';
import { SoaringDoveCrest } from './DoveDispatchArtwork';

interface DoveDispatchPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

/**
 * Static marble & wax stationery preview for Dove Dispatch in the template gallery.
 */
export const DoveDispatchPreviewCard: React.FC<DoveDispatchPreviewCardProps> = ({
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
      className={`group relative flex w-full flex-col overflow-hidden rounded-2xl border text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963F] ${
        selected
          ? 'border-[#C4963F] bg-[#FAF6EE] shadow-[0_10px_28px_rgba(92,72,34,0.18)]'
          : 'border-[#E2D6C0] bg-[#FDFBF6] hover:border-[#C4963F]/80'
      }`}
    >
      <div className="relative aspect-[9/11] w-full overflow-hidden bg-[#EFE8DA]">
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
              'radial-gradient(circle at 50% 44%, rgba(252,249,241,0.36) 0%, rgba(246,239,225,0.12) 62%, rgba(45,40,32,0.12) 100%)',
          }}
        />

        {/* Mini stationery typography positioned cleanly inside the risen ivory card above the wax seal */}
        <div className="pointer-events-none absolute inset-x-0 top-[14%] bottom-[26%] flex flex-col items-center justify-center px-6 text-center">
          <SoaringDoveCrest className="h-8 w-8 opacity-95" />
          <p className="font-editorial mt-1.5 text-base font-semibold tracking-[0.14em] text-[#2D2820] uppercase">
            {content.partnerOne}
          </p>
          <span className="font-script -my-1 text-lg text-[#4A6648]">&amp;</span>
          <p className="font-editorial text-base font-semibold tracking-[0.14em] text-[#2D2820] uppercase">
            {content.partnerTwo}
          </p>
          <p className="font-editorial mt-1 text-[11px] font-medium text-[#635D4E]">
            {content.weddingDate}
          </p>
        </div>
      </div>

      {/* Clean unboxed editorial metadata footer */}
      <div className="flex items-start justify-between gap-3 px-4 py-3.5">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[11px] text-[#5B7059]">
            <span>{template.collection}</span>
            <span aria-hidden="true">·</span>
            <span>{template.aspectRatio}</span>
          </div>
          <h4 className="font-editorial mt-0.5 truncate text-lg font-semibold text-[#2D2820]">
            {template.name}
          </h4>
          <p className="truncate text-xs text-[#6B6353]">{template.subtitle}</p>
        </div>

        <span
          className={`shrink-0 pt-1 text-xs font-medium whitespace-nowrap ${
            selected ? 'text-[#4A6648]' : 'text-[#8B7D65]'
          }`}
        >
          {selected ? 'Active' : 'Select'}
        </span>
      </div>
    </button>
  );
};
