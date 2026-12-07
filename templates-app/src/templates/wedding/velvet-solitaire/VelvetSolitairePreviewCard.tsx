import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';
import { PlatinumFiligreeDivider } from './VelvetSolitaireArtwork';

interface VelvetSolitairePreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

/**
 * Static haute-joaillerie pearl & diamond stationery preview for Velvet Solitaire in the template gallery.
 */
export const VelvetSolitairePreviewCard: React.FC<
  VelvetSolitairePreviewCardProps
> = ({ template, content, selected, onSelect }) => {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`group relative flex w-full flex-col overflow-hidden rounded-2xl border text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E6B7B] ${
        selected
          ? 'border-[#9E6B7B] bg-[#F5F7FB] shadow-[0_10px_28px_rgba(92,56,71,0.18)]'
          : 'border-[#D4DCE8] bg-[#FAFBFD] hover:border-[#9E6B7B]/75'
      }`}
    >
      <div className="relative aspect-[9/11] w-full overflow-hidden bg-[#E9EEF5]">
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
              'radial-gradient(circle at 50% 54%, rgba(252,248,246,0.34) 0%, rgba(235,240,248,0.1) 62%, rgba(36,43,58,0.14) 100%)',
          }}
        />

        {/* Mini stationery typography positioned cleanly below the diamond ring crown */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 pt-12 text-center">
          <p className="font-editorial text-base font-semibold tracking-[0.14em] text-[#242B3A] uppercase">
            {content.partnerOne}
          </p>
          <span className="font-script -my-1 text-lg text-[#8D5B6B]">&amp;</span>
          <p className="font-editorial text-base font-semibold tracking-[0.14em] text-[#242B3A] uppercase">
            {content.partnerTwo}
          </p>
          <PlatinumFiligreeDivider className="my-1.5 h-3 w-24" />
          <p className="font-editorial text-[11px] font-medium text-[#535E73]">
            {content.weddingDate}
          </p>
        </div>
      </div>

      {/* Clean unboxed editorial metadata footer */}
      <div className="flex items-start justify-between gap-3 px-4 py-3.5">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[11px] text-[#667B99]">
            <span>{template.collection}</span>
            <span aria-hidden="true">·</span>
            <span>{template.aspectRatio}</span>
          </div>
          <h4 className="font-editorial mt-0.5 truncate text-lg font-semibold text-[#242B3A]">
            {template.name}
          </h4>
          <p className="truncate text-xs text-[#6B5A65]">{template.subtitle}</p>
        </div>

        <span
          className={`shrink-0 pt-1 text-xs font-medium whitespace-nowrap ${
            selected ? 'text-[#7F4F60]' : 'text-[#78849A]'
          }`}
        >
          {selected ? 'Active' : 'Select'}
        </span>
      </div>
    </button>
  );
};
