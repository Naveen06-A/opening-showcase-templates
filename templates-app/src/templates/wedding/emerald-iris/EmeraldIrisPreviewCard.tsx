import React from 'react';
import { Check } from 'lucide-react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';
import { EmeraldLilyDivider, ImperialFiligreeCrest } from './EmeraldIrisArtwork';

interface EmeraldIrisPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

/**
 * Static stationery preview card for the Studio Template Gallery.
 * Never loads or plays the opening video.
 */
export const EmeraldIrisPreviewCard: React.FC<EmeraldIrisPreviewCardProps> = ({
  template,
  content,
  selected,
  onSelect,
}) => {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group relative flex w-full flex-col overflow-hidden rounded-2xl border text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A048] ${
        selected
          ? 'border-[#164632] bg-[#FAF5EA] shadow-[0_12px_30px_rgba(14,52,36,0.18)] ring-1 ring-[#C9A048]/60'
          : 'border-[#DFCBB9] bg-[#FCF9F4] hover:border-[#C9A048]/80 hover:shadow-md'
      }`}
    >
      {/* Static Imperial Emerald & Porcelain Lily miniature stationery preview */}
      <div className="relative flex aspect-[16/11] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A271B] via-[#133D2B] to-[#0E3122] p-4">
        <img
          src={template.finalBloomFrameUrl}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55 mix-blend-luminosity transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = 'none';
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(212,175,84,0.22) 0%, rgba(10,39,27,0.72) 78%)',
          }}
        />

        {/* Miniature Porcelain & Gold Iris Medallion Card */}
        <div className="relative z-10 flex w-[144px] flex-col items-center rounded-[18px] border border-[#D6B05B]/90 bg-[#FAF5EA]/96 px-3.5 py-3 text-center shadow-[0_10px_24px_rgba(6,22,15,0.45)]">
          <ImperialFiligreeCrest className="h-7 w-7" />
          <p className="font-script mt-1 truncate text-lg leading-tight text-[#123D2B]">
            {content.partnerOne} &amp; {content.partnerTwo}
          </p>
          <EmeraldLilyDivider className="my-1 h-2.5 w-20" variant="light" />
          <p className="font-editorial text-[9px] font-medium tracking-[0.06em] text-[#5B4B36]">
            {content.weddingDate}
          </p>
          <p className="font-ui mt-0.5 truncate text-[8px] tracking-[0.12em] text-[#1D523B] uppercase">
            {content.venueName}
          </p>
        </div>

        {selected && (
          <span className="font-ui absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#123D2B] px-2.5 py-1 text-[10px] font-medium tracking-wide text-[#F5DFA0] shadow-sm">
            <Check className="h-3 w-3" />
            Active
          </span>
        )}
      </div>

      {/* Editorial caption */}
      <div className="flex flex-col gap-1 px-4 py-3.5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-editorial text-lg font-semibold text-[#123D2B]">
            {template.name}
          </h3>
          <span className="font-ui text-[11px] font-medium text-[#9A7428]">
            {template.subtitle}
          </span>
        </div>
        <p className="font-ui line-clamp-2 text-xs leading-relaxed text-[#5F5447]">
          {template.description}
        </p>
      </div>
    </button>
  );
};
