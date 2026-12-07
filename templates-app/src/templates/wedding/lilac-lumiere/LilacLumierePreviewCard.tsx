import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';
import { HydrangeaApertureCrest } from './LilacLumiereArtwork';

interface LilacLumierePreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

/**
 * Static instant-print stationery preview for Lilac Lumière in the template gallery.
 * Never auto-plays opening video inside the gallery drawer.
 */
export const LilacLumierePreviewCard: React.FC<LilacLumierePreviewCardProps> = ({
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
      className={`group relative flex w-full flex-col overflow-hidden rounded-2xl border text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B7BB8] ${
        selected
          ? 'border-[#8B7BB8] bg-[#F7F3FC] shadow-[0_10px_28px_rgba(92,74,132,0.18)]'
          : 'border-[#DFD5EC] bg-[#FCF9FE] hover:border-[#9F8EC9]'
      }`}
    >
      {/* Static instant-film hydrangea frame thumbnail */}
      <div className="relative aspect-[9/11] w-full overflow-hidden bg-[#EFE9F6]">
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
              'radial-gradient(circle at 50% 48%, rgba(250,247,253,0.42) 0%, rgba(244,238,250,0.14) 65%, rgba(59,46,77,0.1) 100%)',
          }}
        />

        {/* Mini stationery typography inside the hydrangea border */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <HydrangeaApertureCrest className="h-9 w-9 opacity-90" />
          <p className="font-editorial mt-2 text-base font-semibold tracking-[0.14em] text-[#3B2E4D] uppercase">
            {content.partnerOne}
          </p>
          <span className="font-script -my-1 text-lg text-[#7D6BA8]">&amp;</span>
          <p className="font-editorial text-base font-semibold tracking-[0.14em] text-[#3B2E4D] uppercase">
            {content.partnerTwo}
          </p>
          <p className="font-editorial mt-1.5 text-[11px] font-medium text-[#6A5D7B]">
            {content.weddingDate}
          </p>
        </div>
      </div>

      {/* Clean unboxed editorial metadata footer */}
      <div className="flex items-start justify-between gap-3 px-4 py-3.5">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[11px] text-[#78689C]">
            <span>{template.collection}</span>
            <span aria-hidden="true">·</span>
            <span>{template.aspectRatio}</span>
          </div>
          <h4 className="font-editorial mt-0.5 truncate text-lg font-semibold text-[#3B2E4D]">
            {template.name}
          </h4>
          <p className="truncate text-xs text-[#6B5D7D]">{template.subtitle}</p>
        </div>

        <span
          className={`shrink-0 pt-1 text-xs font-medium whitespace-nowrap ${
            selected ? 'text-[#6A569C]' : 'text-[#887A9E]'
          }`}
        >
          {selected ? 'Active' : 'Select'}
        </span>
      </div>
    </button>
  );
};
