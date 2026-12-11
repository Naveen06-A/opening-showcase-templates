import { toPng } from 'html-to-image';

export interface ExportInvitationPngOptions {
  previewRoot: HTMLElement | null;
  templateName: string;
  backgroundColor: string;
  mode?: 'full' | 'cover';
}

const MAX_INLINE_IMAGE_DIMENSION = 1800;
const EXPORT_LOGICAL_WIDTH = 430;
const EXPORT_COVER_HEIGHT = 764; // 9:16 portrait ratio for 430px width

function slugifyFileName(name: string): string {
  const cleaned = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || 'invitation-template';
}

async function waitForImageLoaded(img: HTMLImageElement): Promise<boolean> {
  if (img.complete && img.naturalWidth > 0) return true;
  return new Promise((resolve) => {
    const onDone = () => {
      img.removeEventListener('load', onDone);
      img.removeEventListener('error', onDone);
      resolve(img.naturalWidth > 0);
    };
    img.addEventListener('load', onDone);
    img.addEventListener('error', onDone);
    window.setTimeout(() => {
      img.removeEventListener('load', onDone);
      img.removeEventListener('error', onDone);
      resolve(img.naturalWidth > 0);
    }, 3500);
  });
}

/**
 * Converts an image element's source (including large 50 MB blob: URLs or local assets)
 * into a safely sized inline data URL so SVG foreignObject rendering never drops photos
 * or hits mobile browser memory limits.
 */
async function inlineImageAsDataUrl(img: HTMLImageElement): Promise<void> {
  const src = img.currentSrc || img.src;
  if (!src || src.startsWith('data:')) return;

  try {
    const loader = new Image();
    loader.crossOrigin = 'anonymous';
    loader.decoding = 'sync';
    loader.src = src;

    const loaded = await waitForImageLoaded(loader);
    if (!loaded || loader.naturalWidth === 0 || loader.naturalHeight === 0) {
      return;
    }

    const scale = Math.min(
      1,
      MAX_INLINE_IMAGE_DIMENSION /
        Math.max(loader.naturalWidth, loader.naturalHeight),
    );
    const w = Math.max(1, Math.round(loader.naturalWidth * scale));
    const h = Math.max(1, Math.round(loader.naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(loader, 0, 0, w, h);
    const isPngLike = /\.png(\?|$)/i.test(src);
    const dataUrl = isPngLike
      ? canvas.toDataURL('image/png')
      : canvas.toDataURL('image/jpeg', 0.92);

    img.src = dataUrl;
    img.removeAttribute('srcset');
    img.loading = 'eager';
  } catch {
    // Keep original src if cross-origin canvas export isn't permitted
  }
}

/**
 * Captures the entire invitation template (Cover + all scrollable chapters) or just
 * the Cover Card as a high-resolution PNG and triggers a clean browser download.
 */
export async function exportInvitationAsPng({
  previewRoot,
  templateName,
  backgroundColor,
  mode = 'full',
}: ExportInvitationPngOptions): Promise<void> {
  if (!previewRoot) {
    throw new Error('Invitation preview is not ready to export yet.');
  }

  const scrollEl =
    previewRoot.querySelector<HTMLElement>('[data-invitation-scroll]') ??
    previewRoot;

  // Build an offscreen export sandbox completely outside .live-edit-preview-mode
  // so mobile split-view height clamps, live spotlights, and floating controls never leak in.
  const sandbox = document.createElement('div');
  sandbox.setAttribute('aria-hidden', 'true');
  sandbox.style.position = 'fixed';
  sandbox.style.left = '-20000px';
  sandbox.style.top = '0';
  sandbox.style.width = `${EXPORT_LOGICAL_WIDTH}px`;
  sandbox.style.zIndex = '-1';
  sandbox.style.pointerEvents = 'none';
  sandbox.style.backgroundColor = backgroundColor;
  sandbox.style.overflow = 'visible';

  const clone = scrollEl.cloneNode(true) as HTMLElement;
  clone.style.position = 'relative';
  clone.style.width = `${EXPORT_LOGICAL_WIDTH}px`;
  clone.style.height = 'auto';
  clone.style.minHeight = `${EXPORT_COVER_HEIGHT}px`;
  clone.style.maxHeight = 'none';
  clone.style.overflow = 'visible';
  clone.style.backgroundColor = backgroundColor;

  // Strip live-edit highlight rings, videos, audio tags, and export-ignored UI controls
  clone
    .querySelectorAll<HTMLElement>(
      '[data-export-ignore], [data-live-preview-bar], video, audio, [aria-label*="Scroll down"], [aria-label*="Scroll back"]',
    )
    .forEach((el) => el.remove());

  clone
    .querySelectorAll<HTMLElement>('.live-edit-spotlight, .live-edit-field-flash')
    .forEach((el) => {
      el.classList.remove(
        'live-edit-spotlight',
        'live-edit-spotlight-pulse',
        'live-edit-field-flash',
      );
      el.removeAttribute('data-editing-label');
      el.style.outline = 'none';
      el.style.boxShadow = '';
    });

  // Ensure the primary Cover section renders at exact crisp 9:16 portrait dimensions
  const firstSection = clone.querySelector<HTMLElement>('section');
  if (firstSection) {
    firstSection.style.height = `${EXPORT_COVER_HEIGHT}px`;
    firstSection.style.minHeight = `${EXPORT_COVER_HEIGHT}px`;
    firstSection.style.maxHeight = `${EXPORT_COVER_HEIGHT}px`;
    firstSection.style.width = `${EXPORT_LOGICAL_WIDTH}px`;
    firstSection.style.overflow = 'hidden';

    // Remove mobile feathered mask constraints if any
    firstSection
      .querySelectorAll<HTMLElement>('.full-screen-feathered-stage')
      .forEach((stage) => {
        stage.style.width = '100%';
        stage.style.maxWidth = '100%';
        stage.style.height = `${EXPORT_COVER_HEIGHT}px`;
      });
  }

  // If user specifically asked for Cover-only PNG, remove chapters after the cover section
  if (mode === 'cover' && firstSection) {
    const children = Array.from(clone.children);
    for (const child of children) {
      if (child !== firstSection && !child.contains(firstSection)) {
        child.remove();
      }
    }
  }

  // Reveal all below-the-fold sections (neutralizing content-visibility & scroll-triggered opacity:0)
  clone.querySelectorAll<HTMLElement>('section, article, div').forEach((el) => {
    const inlineHeight = el.style.height;
    // Preserve intentionally closed accordions (height: 0px)
    if (inlineHeight === '0px' || inlineHeight === '0') return;

    el.style.contentVisibility = 'visible';
    if (el.style.opacity === '0') {
      el.style.opacity = '1';
    }
    if (
      el.style.transform &&
      (el.style.transform.includes('translateY') ||
        el.style.transform.includes('translate3d'))
    ) {
      // Keep deliberate rotations/centerings; only clear scroll-reveal vertical offsets on sections
      if (el.tagName === 'SECTION') {
        el.style.transform = 'none';
      }
    }
  });

  // Remove any fixed-positioned floating chrome captured inside the clone
  clone.querySelectorAll<HTMLElement>('.fixed').forEach((el) => {
    el.remove();
  });

  // Disable running animations inside the export snapshot so text/cards render crisp
  clone.querySelectorAll<HTMLElement>('*').forEach((el) => {
    el.style.animation = 'none';
    el.style.transition = 'none';
  });

  sandbox.appendChild(clone);
  document.body.appendChild(sandbox);

  try {
    // Inline and downscale all images inside the export clone so 50 MB user uploads export cleanly
    const images = Array.from(clone.querySelectorAll<HTMLImageElement>('img'));
    await Promise.all(images.map((img) => inlineImageAsDataUrl(img)));

    // Wait two frames for layout & decoded images to settle cleanly
    await new Promise<void>((resolve) =>
      window.requestAnimationFrame(() =>
        window.requestAnimationFrame(() => resolve()),
      ),
    );

    const exportWidth = EXPORT_LOGICAL_WIDTH;
    const exportHeight = Math.max(
      EXPORT_COVER_HEIGHT,
      Math.ceil(clone.scrollHeight),
    );

    // Stay safely inside iOS Safari & Chrome max canvas pixel budget while maximizing sharpness
    const maxPixels = 11_500_000;
    const safeRatio = Math.min(
      2,
      Math.max(1.25, Math.sqrt(maxPixels / Math.max(1, exportWidth * exportHeight))),
    );

    let dataUrl: string;
    try {
      dataUrl = await toPng(clone, {
        width: exportWidth,
        height: exportHeight,
        pixelRatio: safeRatio,
        backgroundColor,
        cacheBust: false,
      });
    } catch {
      // Fallback without external stylesheet font embedding if cross-origin CSS rules block access
      dataUrl = await toPng(clone, {
        width: exportWidth,
        height: exportHeight,
        pixelRatio: Math.min(1.5, safeRatio),
        backgroundColor,
        cacheBust: false,
        skipFonts: true,
      });
    }

    const suffix = mode === 'cover' ? 'cover' : 'full-invitation';
    const fileName = `${slugifyFileName(templateName)}-${suffix}.png`;

    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = fileName;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
  } finally {
    sandbox.remove();
  }
}
