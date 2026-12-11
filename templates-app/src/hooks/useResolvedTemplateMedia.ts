import { useEffect, useState } from 'react';
import type {
  CustomImageOverride,
  InvitationContent,
  InvitationTemplateDefinition,
} from '../types/invitation';
import {
  getCachedMediaUrl,
  isIdbMediaRef,
  resolveMediaUrl,
} from '../utils/mediaStore';

/**
 * Resolves all IndexedDB media references (custom cover image, custom section photos,
 * and custom audio tracks) into ready-to-render blob object URLs so edits persist
 * across page reloads and play/render with zero lag.
 */
export function useResolvedTemplateMedia(
  content: InvitationContent,
): Record<string, string> {
  const [resolvedMap, setResolvedMap] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    const refs = collectRefs(content);
    for (const ref of refs) {
      const cached = getCachedMediaUrl(ref);
      if (cached) initial[ref] = cached;
    }
    return initial;
  });

  useEffect(() => {
    let cancelled = false;
    const refs = collectRefs(content);
    if (refs.length === 0) return;

    const missing: string[] = [];
    const immediate: Record<string, string> = {};

    for (const ref of refs) {
      const cached = getCachedMediaUrl(ref);
      if (cached) {
        immediate[ref] = cached;
      } else if (isIdbMediaRef(ref)) {
        missing.push(ref);
      }
    }

    if (Object.keys(immediate).length > 0) {
      setResolvedMap((prev) => {
        let changed = false;
        const next = { ...prev };
        for (const [k, v] of Object.entries(immediate)) {
          if (next[k] !== v) {
            next[k] = v;
            changed = true;
          }
        }
        return changed ? next : prev;
      });
    }

    if (missing.length === 0) return;

    void Promise.all(
      missing.map(async (ref) => {
        const url = await resolveMediaUrl(ref);
        return [ref, url] as const;
      }),
    ).then((entries) => {
      if (cancelled) return;
      setResolvedMap((prev) => {
        const next = { ...prev };
        let changed = false;
        for (const [ref, url] of entries) {
          if (url && next[ref] !== url) {
            next[ref] = url;
            changed = true;
          }
        }
        return changed ? next : prev;
      });
    });

    return () => {
      cancelled = true;
    };
  }, [
    content.customCoverImage,
    content.customImages,
    content.customAudioMeta,
    content.musicUrl,
  ]);

  return resolvedMap;
}

function collectRefs(content: InvitationContent): string[] {
  const refs = new Set<string>();
  if (content.customCoverImage?.mediaRef) {
    refs.add(content.customCoverImage.mediaRef);
  }
  if (content.customAudioMeta?.mediaRef) {
    refs.add(content.customAudioMeta.mediaRef);
  }
  if (isIdbMediaRef(content.musicUrl)) {
    refs.add(content.musicUrl);
  }
  if (content.customImages) {
    for (const entry of Object.values(content.customImages)) {
      if (entry?.mediaRef) refs.add(entry.mediaRef);
    }
  }
  return Array.from(refs);
}

export function getResolvedUrl(
  ref: string | undefined,
  resolvedMap: Record<string, string>,
): string | undefined {
  if (!ref) return undefined;
  if (!isIdbMediaRef(ref)) return ref;
  return resolvedMap[ref] ?? getCachedMediaUrl(ref);
}

function normalizeImagePath(rawSrc: string): string {
  try {
    const parsed = new URL(rawSrc, window.location.origin);
    return parsed.pathname + parsed.search;
  } catch {
    return rawSrc;
  }
}

/**
 * Synchronizes user-uploaded cover & editorial images (including exact object-fit &
 * focal position) onto every matching <img> inside the active template preview so
 * ALL 22 templates support instant image customization and proper slot fitting.
 */
export function applyCustomImagesToPreview(
  previewRoot: HTMLElement | null,
  template: InvitationTemplateDefinition,
  content: InvitationContent,
  resolvedMap: Record<string, string>,
): void {
  if (!previewRoot) return;

  const coverOverride = content.customCoverImage;
  const customImages = content.customImages ?? {};
  const defaultCoverNorm = normalizeImagePath(template.finalBloomFrameUrl);

  const imgs = previewRoot.querySelectorAll<HTMLImageElement>('img');
  imgs.forEach((img) => {
    // Capture original template src once so reverting always restores cleanly
    if (!img.dataset.originalTemplateSrc) {
      const attrSrc = img.getAttribute('src') ?? '';
      if (attrSrc && !attrSrc.startsWith('blob:')) {
        img.dataset.originalTemplateSrc = attrSrc;
      }
    }

    const origSrc = img.dataset.originalTemplateSrc ?? '';
    const origNorm = origSrc ? normalizeImagePath(origSrc) : '';

    // 1. Check Cover Background Artwork fitting (the effective template already swaps src)
    const isCoverImg =
      origNorm === defaultCoverNorm ||
      img.closest('.full-screen-feathered-stage') !== null;

    if (isCoverImg && coverOverride) {
      const resolved = getResolvedUrl(coverOverride.mediaRef, resolvedMap);
      if (resolved && img.src !== resolved) {
        img.src = resolved;
      }
      img.style.objectFit = coverOverride.fit;
      img.style.objectPosition = coverOverride.position;
      return;
    }

    if (isCoverImg && !coverOverride) {
      img.style.objectFit = '';
      img.style.objectPosition = '';
    }

    // 2. Check Editorial / Section Artwork overrides by original asset path
    let matchedOverride: CustomImageOverride | undefined;
    if (origSrc && customImages[origSrc]) {
      matchedOverride = customImages[origSrc];
    } else if (origNorm && customImages[origNorm]) {
      matchedOverride = customImages[origNorm];
    } else if (origNorm) {
      const stripped = origNorm.split('?')[0];
      if (customImages[stripped]) {
        matchedOverride = customImages[stripped];
      }
    }

    if (matchedOverride) {
      const resolved = getResolvedUrl(matchedOverride.mediaRef, resolvedMap);
      if (resolved && img.src !== resolved) {
        img.src = resolved;
      }
      img.style.objectFit = matchedOverride.fit;
      img.style.objectPosition = matchedOverride.position;
    } else if (
      origSrc &&
      img.src !== new URL(origSrc, window.location.origin).href &&
      !isCoverImg &&
      !img.dataset.customFeatureSlot
    ) {
      // User reset this image back to default
      img.src = origSrc;
      img.style.objectFit = '';
      img.style.objectPosition = '';
    }
  });
}
