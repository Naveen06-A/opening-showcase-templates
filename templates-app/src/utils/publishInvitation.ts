import type { InvitationContent, InvitationTemplateDefinition } from '../types/invitation';
import { getTemplateById } from '../templates/registry';
import { normalizeRsvpConfig } from '../templates/templateTheme';
import { isIdbMediaRef } from './mediaStore';

const PUBLISHED_STORAGE_KEY = 'wedding-atelier:published-meta:v1';
const INVITE_HASH_PREFIX = '#invite=';

export interface PublishedInvitationRecord {
  templateId: string;
  publishedAt: string;
  shareUrl: string;
  hasLocalMedia: boolean;
}

interface EncodedInvitePayload {
  t: string;
  d: Partial<InvitationContent>;
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(base64url: string): string {
  const padded =
    base64url.replace(/-/g, '+').replace(/_/g, '/') +
    '==='.slice((base64url.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

/**
 * Builds a minimal diff between the user's edited content and the template defaults
 * so the published shareable URL stays short, clean, and reliable.
 */
function buildShareableContentDiff(
  template: InvitationTemplateDefinition,
  content: InvitationContent,
): Partial<InvitationContent> {
  const defaults = template.defaultContent;
  const diff: Record<string, unknown> = {};

  const skipKeys = new Set<keyof InvitationContent>([
    'customCoverImage',
    'customImages',
    'customAudioMeta',
  ]);

  (Object.keys(content) as Array<keyof InvitationContent>).forEach((key) => {
    if (skipKeys.has(key)) return;
    const val = content[key];
    if (key === 'musicUrl' && typeof val === 'string' && isIdbMediaRef(val)) {
      return;
    }
    const defVal = defaults[key];
    if (JSON.stringify(val) !== JSON.stringify(defVal)) {
      diff[key] = val;
    }
  });

  return diff as Partial<InvitationContent>;
}

export function hasLocalUploadedMedia(content: InvitationContent): boolean {
  if (content.customCoverImage?.mediaRef) return true;
  if (content.customAudioMeta?.mediaRef) return true;
  if (content.customImages && Object.keys(content.customImages).length > 0) {
    return true;
  }
  return false;
}

export function createPublishedInvitation(
  template: InvitationTemplateDefinition,
  content: InvitationContent,
): PublishedInvitationRecord {
  const diff = buildShareableContentDiff(template, content);
  const payload: EncodedInvitePayload = {
    t: template.id,
    d: diff,
  };

  let shareUrl = `${window.location.origin}${window.location.pathname}`;
  try {
    const encoded = toBase64Url(JSON.stringify(payload));
    shareUrl = `${window.location.origin}${window.location.pathname}${INVITE_HASH_PREFIX}${encoded}`;
  } catch {
    shareUrl = `${window.location.origin}${window.location.pathname}#template=${encodeURIComponent(template.id)}`;
  }

  const record: PublishedInvitationRecord = {
    templateId: template.id,
    publishedAt: new Date().toISOString(),
    shareUrl,
    hasLocalMedia: hasLocalUploadedMedia(content),
  };

  try {
    const raw = window.localStorage.getItem(PUBLISHED_STORAGE_KEY);
    const existing = raw
      ? (JSON.parse(raw) as Record<string, PublishedInvitationRecord>)
      : {};
    existing[template.id] = record;
    window.localStorage.setItem(PUBLISHED_STORAGE_KEY, JSON.stringify(existing));
  } catch {
    // Ignore storage quota errors
  }

  return record;
}

export function loadPublishedRecordMap(): Record<string, PublishedInvitationRecord> {
  try {
    const raw = window.localStorage.getItem(PUBLISHED_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object'
      ? (parsed as Record<string, PublishedInvitationRecord>)
      : {};
  } catch {
    return {};
  }
}

export interface ParsedPublishedUrl {
  templateId: string;
  content: InvitationContent;
}

/**
 * Reads an incoming published invitation URL (#invite=...) when a guest opens a
 * shared link so they immediately see the host's exact template and details.
 */
export function readPublishedInviteFromUrl(): ParsedPublishedUrl | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash || '';
  if (!hash.startsWith(INVITE_HASH_PREFIX)) return null;

  try {
    const encoded = hash.slice(INVITE_HASH_PREFIX.length);
    const decoded = JSON.parse(fromBase64Url(encoded)) as EncodedInvitePayload;
    if (!decoded || typeof decoded.t !== 'string') return null;

    const template = getTemplateById(decoded.t);
    const merged: InvitationContent = {
      ...template.defaultContent,
      ...(decoded.d ?? {}),
      language: 'en',
      rsvpConfig: normalizeRsvpConfig(
        decoded.d?.rsvpConfig ?? template.defaultContent.rsvpConfig,
      ),
    };

    return {
      templateId: template.id,
      content: merged,
    };
  } catch {
    return null;
  }
}
