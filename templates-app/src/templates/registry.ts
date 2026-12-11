import type { InvitationTemplateDefinition } from '../types/invitation';
import { GRADUATION_TEMPLATES } from './graduation/registry';
import { ANNIVERSARY_TEMPLATES } from './anniversary/registry';
import { BIRTHDAY_TEMPLATES } from './birthday/registry';
import { WEDDING_TEMPLATES, LANTERN_LOTUS_TEMPLATE } from './wedding/registry';

export * from './graduation/registry';
export * from './anniversary/registry';
export * from './birthday/registry';
export * from './wedding/registry';

export const TEMPLATE_REGISTRY: readonly InvitationTemplateDefinition[] = [
  ...GRADUATION_TEMPLATES,
  ...ANNIVERSARY_TEMPLATES,
  ...BIRTHDAY_TEMPLATES,
  ...WEDDING_TEMPLATES,
];

export function getTemplateById(id: string): InvitationTemplateDefinition {
  return (
    TEMPLATE_REGISTRY.find((template) => template.id === id) ??
    GRADUATION_TEMPLATES[0] ??
    ANNIVERSARY_TEMPLATES[0] ??
    BIRTHDAY_TEMPLATES[0] ??
    LANTERN_LOTUS_TEMPLATE
  );
}

export function buildMapsUrl(
  venueName: string,
  venueLocation: string,
  customUrl?: string,
): string {
  const trimmedCustom = customUrl?.trim();
  if (trimmedCustom && /^https?:\/\//i.test(trimmedCustom)) {
    return trimmedCustom;
  }
  const query = [venueName.trim(), venueLocation.trim()].filter(Boolean).join(', ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    query || 'Villa Balbiano, Lake Como, Italy',
  )}`;
}
