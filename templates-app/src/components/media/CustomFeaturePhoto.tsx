import React from 'react';
import type { CustomImageOverride } from '../../types/invitation';
import { getCachedMediaUrl } from '../../utils/mediaStore';

interface CustomFeaturePhotoProps {
  override?: CustomImageOverride;
  alt: string;
  aspectClassName?: string;
  borderClassName?: string;
  className?: string;
}

/**
 * Renders a user-uploaded custom photo neatly fitted into Birthday & Anniversary
 * template sections (with exact cover/contain fitting and focal alignment).
 */
export const CustomFeaturePhoto: React.FC<CustomFeaturePhotoProps> = ({
  override,
  alt,
  aspectClassName = 'aspect-[16/10]',
  borderClassName = 'border-white/25',
  className = '',
}) => {
  if (!override?.mediaRef) return null;
  const src = getCachedMediaUrl(override.mediaRef) ?? override.mediaRef;
  if (!src || src.startsWith('idb://')) return null;

  return (
    <div
      className={`mt-4 w-full overflow-hidden rounded-2xl border shadow-sm ${borderClassName} ${aspectClassName} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        data-custom-feature-slot="true"
        style={{
          objectFit: override.fit,
          objectPosition: override.position,
        }}
        className="h-full w-full"
      />
    </div>
  );
};
