import React, { useState } from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';
import { PETAL_ATELIER_WATERCOLOR_ASSETS } from '../../registry';
import {
  CornerBlossomCluster,
  GoldFiligreeDivider,
  ScallopedInvitationFrame,
} from './PetalAtelierArtwork';

interface PetalAtelierPreviewCardProps {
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
 * Static, accurate visual preview of the refined Petal Atelier — Origami Bloom cover:
 * bloomed origami petals + scalloped ivory paper + watercolor floral crest +
 * couple names, date, and place only.
 */
export const PetalAtelierPreviewCard: React.FC<PetalAtelierPreviewCardProps> = ({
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
      className={`group relative block w-full overflow-hidden rounded-2xl border text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A56B] ${
        selected
          ? 'border-[#C7A56B] shadow-[0_12px_30px_rgba(107,81,71,0.18)]'
          : 'border-[#E5D5C8] hover:border-[#C7A56B]/80'
      }`}
    >
      {/* Static 9:16 visual representation of the pure cover invitation */}
      <div className="relative aspect-[9/15] w-full overflow-hidden bg-[#E5C9BE]">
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
                'radial-gradient(circle at 50% 48%, #F6EEE5 0%, #EACDB4 36%, #DFA8A4 72%, #C68B87 100%)',
            }}
          />
        )}

        {/* Scalloped ivory invitation preview nestled in the flower */}
        <div className="absolute inset-0 flex items-center justify-center p-[11%]">
          <div className="relative flex h-[84%] w-full flex-col items-center justify-center">
            <ScallopedInvitationFrame className="pointer-events-none absolute inset-0 h-full w-full" />

            {/* Watercolor botanical crest seamlessly fused onto ivory paper */}
            <div className="pointer-events-none absolute inset-x-4 top-8 aspect-square overflow-hidden rounded-full opacity-55 mix-blend-multiply">
              <img
                src={PETAL_ATELIER_WATERCOLOR_ASSETS.floralCrest}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full scale-[1.24] object-cover"
              />
            </div>

            <CornerBlossomCluster
              position="top-left"
              className="pointer-events-none absolute -top-1 -left-1 h-14 w-14"
            />
            <CornerBlossomCluster
              position="bottom-right"
              className="pointer-events-none absolute -right-1 -bottom-1 h-14 w-14"
            />

            <div className="relative z-10 flex flex-col items-center px-5 text-center">
              <div className="font-script flex flex-col items-center text-[28px] leading-[0.95] text-[#8C4F50]">
                <span>{toScriptCase(content.partnerOne) || 'Sofia'}</span>
                <span className="font-editorial my-0.5 text-[12px] italic text-[#C7A56B]">
                  &amp;
                </span>
                <span>{toScriptCase(content.partnerTwo) || 'Matteo'}</span>
              </div>
              <GoldFiligreeDivider className="my-2.5 h-2.5 w-24" />
              <p className="font-editorial text-[11px] font-semibold tracking-[0.06em] text-[#6B5147]">
                {content.weddingDate}
              </p>
              <p className="font-editorial mt-1 text-[10.5px] font-medium text-[#7D6156]">
                {content.venueName}
              </p>
              <p className="font-editorial text-[9px] tracking-[0.08em] text-[#8C4F50]">
                {content.venueLocation}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Clean unboxed editorial metadata footer */}
      <div className="bg-[#FAF5EE] px-4 py-3.5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-editorial text-lg font-semibold text-[#6B5147]">
            {template.name}
          </h3>
          <span className="font-ui text-xs font-medium text-[#8C4F50]">
            {selected ? 'Active' : 'Select'}
          </span>
        </div>
        <p className="font-ui mt-0.5 text-xs text-[#8A6D62]">
          {template.subtitle} · {template.collection}
        </p>
        <p className="font-ui mt-2 text-xs leading-relaxed text-[#6B5147]/85">
          {template.description}
        </p>
      </div>
    </button>
  );
};
