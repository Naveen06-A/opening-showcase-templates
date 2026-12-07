import React, { useState } from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';
import {
  AntiqueSkeletonKeySvg,
  HeirloomFolioDivider,
} from './GildedKeepsakeArtwork';

interface GildedKeepsakePreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected?: boolean;
  onSelect?: () => void;
}

function toScriptCase(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (trimmed === trimmed.toUpperCase() && /[A-Z]/.test(trimmed)) {
    return trimmed
      .toLowerCase()
      .replace(
        /(^|[\s'-])([a-z])/g,
        (_, sep: string, char: string) => `${sep}${char.toUpperCase()}`,
      );
  }
  return trimmed;
}

/**
 * Static stationery preview of Gilded Keepsake — Secret Folio showing live
 * invitation copy nestled inside the opened baroque gilded arch.
 */
export const GildedKeepsakePreviewCard: React.FC<GildedKeepsakePreviewCardProps> = ({
  template,
  content,
  selected = false,
  onSelect,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group relative block w-full overflow-hidden rounded-2xl border text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8934A] ${
        selected
          ? 'border-[#B8934A] shadow-[0_12px_30px_rgba(62,50,40,0.18)]'
          : 'border-[#E2D3BC] hover:border-[#B8934A]/80'
      }`}
    >
      {/* Static 9:16 visual representation of the opened gilded folio cover */}
      <div className="relative aspect-[9/15] w-full overflow-hidden bg-[#E8DEC9]">
        {!imageError ? (
          <img
            src={template.finalBloomFrameUrl}
            alt={`${template.name} — ${template.subtitle} static preview`}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className="h-full w-full"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, #FBF7EF 0%, #EFE5D3 52%, #DECFA9 100%)',
            }}
          />
        )}

        {/* Typography aligned cleanly inside the opened gilded baroque arch */}
        <div className="absolute inset-x-[18%] top-[28%] bottom-[24%] flex flex-col items-center justify-center px-3 text-center">
          <AntiqueSkeletonKeySvg className="mb-1.5 h-5 w-14 opacity-90" />

          <div className="font-script flex flex-col items-center text-[26px] leading-[0.94] text-[#4A392B]">
            <span>{toScriptCase(content.partnerOne) || 'Clara'}</span>
            <span className="font-editorial my-0.5 text-[11px] italic text-[#B8934A]">
              &amp;
            </span>
            <span>{toScriptCase(content.partnerTwo) || 'Julian'}</span>
          </div>

          <HeirloomFolioDivider className="my-2 h-2.5 w-24" />

          <p className="font-editorial text-[10.5px] font-semibold tracking-[0.06em] text-[#4A392B]">
            {content.weddingDate}
          </p>
          <p className="font-editorial mt-0.5 text-[10px] font-medium text-[#6B5645]">
            {content.venueName}
          </p>
          <p className="font-editorial text-[8.5px] tracking-[0.08em] text-[#9E7834] uppercase">
            {content.venueLocation}
          </p>
        </div>
      </div>

      {/* Clean unboxed editorial metadata footer */}
      <div className="bg-[#FAF5EB] px-4 py-3.5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-editorial text-lg font-semibold text-[#4A392B]">
            {template.name}
          </h3>
          <span className="font-ui text-xs font-medium text-[#9E7834]">
            {selected ? 'Active' : 'Select'}
          </span>
        </div>
        <p className="font-ui mt-0.5 text-xs text-[#7D6A57]">
          {template.subtitle} · {template.collection}
        </p>
        <p className="font-ui mt-2 text-xs leading-relaxed text-[#5C493A]/85">
          {template.description}
        </p>
      </div>
    </button>
  );
};
